// BismiLLAH Ar-Rahman Ar-Raheem.
//
// IMuslim Browser — desktop native shell (Edition A), Kotlin JVM Gradle build.
//
// Law compliance (docs/ARCHITECTURE-EDITION-A.md):
//   - rendering is 100% Swing (no JEditorPane, no HTML rendering of any kind,
//     no WebView2 / WebKitGTK / WKWebView anywhere in the build graph);
//   - all scripting runs in QuickJS compiled from upstream unpatched C sources
//     into `birrquickjs` (JNI) — see src/main/cpp/QUICKJS-BUILD.md;
//   - transport is Java 17 java.net.http.HttpClient (platform audited TLS);
//   - the staged bundle resources (engine + real corpora) live in resources/
//     and are pinned by resources/integrity-manifest.json (verified at startup).
//
// Distribution: the `application` plugin builds a fat jar; jpackage tasks turn
// it into a Windows exe installer, a Linux app-image (wrapped into an AppImage
// by appimagetool), and a macOS dmg. No third-party plugins are used.

import org.gradle.internal.os.OperatingSystem
import org.gradle.api.tasks.JavaExec

plugins {
    kotlin("jvm") version "1.9.24"
    application
}

group = "com.imuslim.browser"
version = "1.0.0"

repositories {
    mavenCentral()
}

java {
    toolchain {
        // 21: the local build host (and CI) ships JDK 21; the desktop shell
        // uses only java.net.http (17+) APIs, so 21 stays compatible.
        languageVersion.set(JavaLanguageVersion.of(21))
    }
}

application {
    mainClass.set("com.imuslim.browser.desktop.MainKt")
    applicationDefaultJvmArgs = listOf("-Xms64m", "-Xmx1g")
}

// ---------------------------------------------------------------------------
// Platform detection (build host)
// ---------------------------------------------------------------------------

val isWindows = OperatingSystem.current().isWindows
val isMac = OperatingSystem.current().isMacOsX

val jniOsArch: String = run {
    val osName = when {
        isWindows -> "win"
        isMac -> "mac"
        else -> "linux"
    }
    val arch = System.getProperty("os.arch", "amd64").lowercase()
    val archName = if (arch == "x86_64" || arch == "amd64") "x64" else arch
    "$osName-$archName"
}

val nativeLibName = when {
    isWindows -> "birrquickjs.dll"
    isMac -> "libbirrquickjs.dylib"
    else -> "libbirrquickjs.so"
}

val jniOutputDir = layout.buildDirectory.dir("jni")
val jniLibFile = jniOutputDir.map { it.dir(jniOsArch).file(nativeLibName) }

// ---------------------------------------------------------------------------
// Sources and resources
// ---------------------------------------------------------------------------

sourceSets {
    main {
        resources {
            // Staged runtime assets (engine bundle, real corpora, integrity
            // manifest, optional CI-built app bundle) — produced by
            // apps/imuslim-browser/scripts/build-desktop-assets.sh.
            srcDir(layout.projectDirectory.dir("resources"))
        }
    }
}

// ---------------------------------------------------------------------------
// JNI native library (upstream QuickJS + birr_quickjs_jni.c) built via CMake
// ---------------------------------------------------------------------------

val jniSources = layout.projectDirectory.dir("src/main/cpp")
val quickjsSources = jniSources.dir("quickjs")

tasks.register("checkQuickjsVendored") {
    group = "birr"
    description = "Verifies the vendored upstream QuickJS sources exist (CI vendors them per QUICKJS-BUILD.md)."
    doFirst {
        val required = listOf(
            "quickjs.c", "quickjs.h", "quickjs-atom.h", "quickjs-opcode.h",
            "cutils.c", "cutils.h", "libregexp.c", "libregexp.h", "libregexp-opcode.h",
            "libunicode.c", "libunicode.h", "libunicode-table.h", "list.h",
            "dtoa.c", "dtoa.h",
        )
        val missing = required.filterNot { quickjsSources.file(it).asFile.isFile }
        if (missing.isNotEmpty()) {
            throw GradleException(
                "Vendored QuickJS sources missing: ${missing.joinToString()}. " +
                    "Vendor them at the pinned commit exactly as documented in " +
                    "src/main/cpp/QUICKJS-BUILD.md (CI does this automatically). " +
                    "Never substitute a WebView-based JS VM — Edition A Law 2."
            )
        }
    }
}

tasks.register<Exec>("cmakeConfigure") {
    group = "birr"
    description = "Configures the JNI library build (cmake -S cpp -B build/jni/<os-arch>)."
    dependsOn("checkQuickjsVendored")
    val javaHome = System.getenv("JAVA_HOME") ?: System.getProperty("java.home")
    val outDir = jniOutputDir.get().dir(jniOsArch).asFile
    // Extra generator/toolchain arguments, e.g. -Pbirr.cmake.args="-G MinGW Makefiles"
    // (the release-desktop workflow passes this on Windows, where upstream
    // QuickJS requires a GCC-family compiler rather than MSVC).
    // Split per OPTION (on whitespace before a '-'), so "-G MinGW Makefiles"
    // stays one argument: cmake requires the generator name as a single value.
    val extraCmakeArgs = (findProperty("birr.cmake.args") as String?)
        ?.trim()?.split(Regex("\\s+(?=-)"))?.map { it.trim() }
        ?.filter { it.isNotBlank() } ?: emptyList()
    inputs.dir(jniSources)
    outputs.file(outDir.resolve("CMakeCache.txt"))
    commandLine(
        listOf(
            "cmake", "-S", jniSources.asFile.absolutePath, "-B", outDir.absolutePath,
            "-DJAVA_HOME=$javaHome",
            "-DCMAKE_BUILD_TYPE=Release",
        ) + extraCmakeArgs
    )
}

tasks.register<Exec>("buildJni") {
    group = "birr"
    description = "Compiles the configured JNI library (cmake --build)."
    dependsOn("cmakeConfigure")
    val outDir = jniOutputDir.get().dir(jniOsArch).asFile
    outputs.file(outDir.resolve(nativeLibName))
    commandLine("cmake", "--build", outDir.absolutePath, "--config", "Release")
}

// ---------------------------------------------------------------------------
// Fat jar (the single distribution unit fed to jpackage)
// ---------------------------------------------------------------------------

tasks.jar {
    // The jar bundles the JNI library from buildJni's output — declare it.
    dependsOn("buildJni")
    manifest {
        attributes(
            "Main-Class" to "com.imuslim.browser.desktop.MainKt",
            "Implementation-Title" to "IMuslim Browser",
            "Implementation-Version" to project.version,
        )
    }
    duplicatesStrategy = DuplicatesStrategy.EXCLUDE
    from(configurations.runtimeClasspath.get().map { if (it.isDirectory) it else zipTree(it) })
    // The native library rides inside the jar; NativeLibLoader extracts it at
    // startup when java.library.path does not already carry it (jpackage puts
    // it next to the launcher, gradle run uses -Djava.library.path).
    from(jniOutputDir.map { it.dir(jniOsArch) }) {
        include(nativeLibName)
        into("natives/$jniOsArch")
    }
    archiveFileName.set("imuslim-browser-desktop.jar")
}

tasks.processResources {
    // The staged resources dir is the truth for bundle content; fail early
    // (honest build) when asset staging has not been executed.
    doFirst {
        val manifest = layout.projectDirectory.file("resources/integrity-manifest.json").asFile
        if (!manifest.isFile) {
            throw GradleException(
                "resources/integrity-manifest.json is missing — run " +
                    "apps/imuslim-browser/scripts/build-desktop-assets.sh first."
            )
        }
    }
}

tasks.named("assemble") {
    dependsOn("buildJni")
}

tasks.named<JavaExec>("run") {
    dependsOn("buildJni")
    jvmArgs("-Djava.library.path=${jniOutputDir.get().dir(jniOsArch).asFile.absolutePath}")
}

// ---------------------------------------------------------------------------
// jpackage installers (JDK 17+ ships jpackage on all three platforms)
// ---------------------------------------------------------------------------

val iconsDir = layout.projectDirectory.dir("icons")

fun jpackageArgs(type: String, extra: List<String>): List<String> {
    val jarFile = tasks.jar.get().archiveFile.get().asFile
    return mutableListOf<String>().apply {
        addAll(
            listOf(
                "--name", "IMuslimBrowser",
                "--app-version", project.version.toString(),
                "--vendor", "IMuslim Browser (BirrStack Edition A)",
                "--description", "IMuslim Browser — native BirrStack browser shell (no WebView)",
                "--input", jarFile.parentFile.absolutePath,
                "--main-jar", jarFile.name,
                "--dest", layout.buildDirectory.dir("jpackage").get().asFile.absolutePath,
                "--type", type,
                "--java-options", "-Xmx1g",
            )
        )
        addAll(extra)
    }
}

tasks.register<Exec>("jpackageWin") {
    group = "birr"
    description = "jpackage Windows exe installer (requires WiX on the build host; CI windows-latest has it)."
    dependsOn(tasks.jar)
    val extra = listOf(
        "--icon", iconsDir.file("imuslim.ico").asFile.absolutePath,
        "--win-shortcut", "--win-menu", "--win-dir-chooser",
    )
    commandLine(listOf("${System.getProperty("java.home")}/bin/jpackage") + jpackageArgs("exe", extra))
}

tasks.register<Exec>("jpackageLinuxAppImage") {
    group = "birr"
    description = "jpackage Linux app-image directory (input for the AppImage wrapper)."
    dependsOn(tasks.jar)
    commandLine(
        listOf("${System.getProperty("java.home")}/bin/jpackage") + jpackageArgs("app-image", emptyList())
    )
}

tasks.register<Exec>("jpackageMacDmg") {
    group = "birr"
    description = "jpackage macOS dmg (icon converted from PNG by makeMacIcon on macOS runners)."
    dependsOn(tasks.jar)
    dependsOn("makeMacIcon")
    val extra = if (iconsDir.file("imuslim.icns").asFile.isFile) {
        listOf("--icon", iconsDir.file("imuslim.icns").asFile.absolutePath)
    } else {
        emptyList<String>()
    }
    commandLine(listOf("${System.getProperty("java.home")}/bin/jpackage") + jpackageArgs("dmg", extra))
}

// ---------------------------------------------------------------------------
// Linux AppImage wrapper: assembleAppImageDir adds AppRun/.desktop/icon to the
// jpackage app-image directory; makeAppImage runs appimagetool over it.
// ---------------------------------------------------------------------------

val appImageDir = layout.buildDirectory.dir("appimage/AppDir")

tasks.register<Copy>("assembleAppImageDir") {
    group = "birr"
    description = "Assembles the AppDir skeleton (AppRun, .desktop, icon) for appimagetool."
    dependsOn("jpackageLinuxAppImage")
    from(layout.buildDirectory.dir("jpackage/IMuslimBrowser"))
    into(appImageDir)
    doLast {
        val dir = appImageDir.get().asFile
        val appRun = dir.resolve("AppRun")
        appRun.writeText(
            "#!/bin/sh\n" +
                "# AppRun for IMuslim Browser (generated by the Gradle build).\n" +
                "HERE=\"\$(dirname \"\$0\")\"\n" +
                "exec \"\$HERE/bin/IMuslimBrowser\" \"\$@\"\n"
        )
        appRun.setExecutable(true, false)
        dir.resolve(".DirIcon").writeText("imuslim.png")
        val png = dir.resolve("imuslim.png")
        if (!png.exists()) {
            iconsDir.file("imuslim.png").asFile.copyTo(png, overwrite = true)
        }
        dir.resolve("IMuslimBrowser.desktop").writeText(
            listOf(
                "[Desktop Entry]",
                "Name=IMuslim Browser",
                "Comment=Native BirrStack browser shell (no WebView)",
                "Exec=AppRun",
                "Icon=imuslim",
                "Type=Application",
                "Categories=Network;",
                "",
            ).joinToString("\n")
        )
    }
}

tasks.register<Exec>("makeAppImage") {
    group = "birr"
    description = "Runs appimagetool over the assembled AppDir to produce the Linux AppImage."
    dependsOn("assembleAppImageDir")
    val tool = (findProperty("birr.appimagetool") as String?) ?: "tools/appimagetool-x86_64.AppImage"
    val out = layout.buildDirectory.file("dist/IMuslimBrowser-x86_64.AppImage").get().asFile
    outputs.file(out)
    val toolFile = File(tool)
    doFirst {
        out.parentFile.mkdirs()
        if (!toolFile.isFile) {
            throw GradleException(
                "appimagetool not found at '$tool'. Pass -Pbirr.appimagetool=<path> " +
                    "(CI downloads it from the appimagetool GitHub releases)."
            )
        }
    }
    commandLine(toolFile.absolutePath, appImageDir.get().asFile.absolutePath, out.absolutePath)
}

tasks.register("makeMacIcon") {
    group = "birr"
    description = "Converts icons/imuslim.png into icons/imuslim.icns via iconset + iconutil (macOS only)."
    onlyIf { isMac }
    val iconsDirFile = iconsDir.asFile
    outputs.file(iconsDirFile.resolve("imuslim.icns"))
    doLast {
        val iconset = layout.buildDirectory.dir("iconset").get().asFile
        iconset.deleteRecursively()
        iconset.mkdirs()
        val png = iconsDirFile.resolve("imuslim.png")
        val sizes = listOf(
            "16x16" to 16, "16x16@2x" to 32, "32x32" to 32, "32x32@2x" to 64,
            "128x128" to 128, "128x128@2x" to 256, "256x256" to 256,
            "256x256@2x" to 512, "512x512" to 512, "512x512@2x" to 1024,
        )
        for ((name, size) in sizes) {
            val target = iconset.resolve("icon_$name.png")
            png.copyTo(target, overwrite = true)
            // Downscale with sips (macOS ships it); no third-party image tooling.
            val p = ProcessBuilder(
                "sips", "-z", size.toString(), size.toString(), target.absolutePath
            ).redirectErrorStream(true)
            val proc = p.start()
            proc.inputStream.readBytes()
            if (proc.waitFor() != 0) {
                throw GradleException("sips failed for $name (exit ${proc.exitValue()})")
            }
        }
        val p2 = ProcessBuilder(
            "iconutil", "-c", "icns", iconset.absolutePath,
            "-o", iconsDirFile.resolve("imuslim.icns").absolutePath,
        ).redirectErrorStream(true)
        val proc2 = p2.start()
        val out2 = proc2.inputStream.readBytes().decodeToString()
        if (proc2.waitFor() != 0) {
            // Icon is cosmetic: a failed conversion must not fail the dmg
            // build. jpackageMacDmg omits --icon when the icns is absent.
            logger.lifecycle("makeMacIcon: iconutil failed (icon skipped): $out2")
        }
    }
}

tasks.register("jpackageAll") {
    group = "birr"
    description = "Builds the installer for the CURRENT platform (workflow picks per matrix OS)."
    dependsOn(
        when {
            isWindows -> listOf("jpackageWin")
            isMac -> listOf("jpackageMacDmg")
            else -> listOf("makeAppImage")
        }
    )
}
