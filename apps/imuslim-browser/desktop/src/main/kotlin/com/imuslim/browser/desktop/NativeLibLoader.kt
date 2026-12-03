/**
 * NativeLibLoader.kt — loads libbirrquickjs (upstream QuickJS + JNI host) for
 * the IMuslim Browser desktop shell.
 *
 * BismiLLAH Ar-Rahman Ar-Raheem.
 *
 * Loading order, first match wins:
 *   1. System.loadLibrary("birrquickjs") — works under `gradle run` (the run
 *      task sets -Djava.library.path) and inside a jpackage app image (the
 *      launcher adds the app dir to java.library.path).
 *   2. Classpath extraction: the jar carries natives/<os>-<arch>/libbirrquickjs
 *      (packed by the Gradle build); the library is extracted to
 *      ~/.imuslim-browser/natives/<os>-<arch>/ and System.load'd from there.
 *
 * If both fail, the shell shows its honest native failure screen — it never
 * falls back to any WebView-based JS VM (Edition A Law 2).
 */
package com.imuslim.browser.desktop

import java.nio.file.Files
import java.nio.file.Path
import java.nio.file.StandardCopyOption

object NativeLibLoader {

    @Volatile
    private var loaded = false

    fun load() {
        if (loaded) return
        synchronized(this) {
            if (loaded) return
            try {
                System.loadLibrary("birrquickjs")
                loaded = true
                return
            } catch (e: UnsatisfiedLinkError) {
                // fall through to classpath extraction
            }
            val libName = when {
                isWindows -> "birrquickjs.dll"
                isMac -> "libbirrquickjs.dylib"
                else -> "libbirrquickjs.so"
            }
            val resource = "/natives/$osArch/$libName"
            val stream = NativeLibLoader::class.java.getResourceAsStream(resource)
                ?: throw UnsatisfiedLinkError(
                    "birrquickjs native library not found (loadLibrary failed and classpath resource $resource is absent). " +
                        "Build it with `gradle buildJni` (see src/main/cpp/QUICKJS-BUILD.md)."
                )
            val home = Path.of(System.getProperty("user.home", "."))
            val target = home.resolve(".imuslim-browser").resolve("natives").resolve(osArch)
            Files.createDirectories(target)
            val libFile = target.resolve(libName)
            stream.use { Files.copy(it, libFile, StandardCopyOption.REPLACE_EXISTING) }
            System.load(libFile.toAbsolutePath().toString())
            loaded = true
        }
    }

    val isWindows: Boolean = System.getProperty("os.name", "").lowercase().contains("windows")
    val isMac: Boolean = System.getProperty("os.name", "").lowercase().contains("mac")

    val osArch: String = run {
        val osName = when {
            isWindows -> "win"
            isMac -> "mac"
            else -> "linux"
        }
        val arch = System.getProperty("os.arch", "amd64").lowercase()
        val archName = if (arch == "x86_64" || arch == "amd64") "x64" else arch
        "$osName-$archName"
    }
}
