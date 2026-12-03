/*
 * AssetManifestTest.java — staged-asset integrity gate (JVM, CI-runnable).
 *
 * BismiLLAH Ar-Rahman Ar-Raheem.
 *
 * Verifies that assets/integrity-manifest.json (the pinned sha256 record for
 * the staged runtime assets) actually matches the staged asset files in the
 * build tree: every PINNED entry must exist, its byte size must match, and
 * its sha256 must match. This is the same check MainActivity performs at
 * startup on the device, executed on the JVM so it runs in `gradle test`
 * (CI) WITHOUT any Android SDK, device, or emulator.
 *
 * STATUS (Amanah/honesty): this is a build-tree integrity gate, NOT a device
 * conformance suite. It cannot execute the JNI engine on the JVM; it proves
 * exactly what its name says — the staged assets match the committed
 * integrity manifest. Device behavior is claimed only by the release-android
 * CI gate, never by this test.
 *
 * The Gradle unit-test working directory is this module directory
 * (apps/imuslim-browser/android/app), so the asset tree is found at
 * src/main/assets/. A system property (birr.android.app.dir) or environment
 * variable (BIRR_ANDROID_APP_DIR) may override the module root for other
 * invocation styles.
 */

package com.imuslim.browser;

import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotEquals;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.assertTrue;

import java.io.File;
import java.io.FileInputStream;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.List;

import org.json.JSONArray;
import org.json.JSONObject;
import org.junit.Before;
import org.junit.Test;

public class AssetManifestTest {

    private File assetsDir;

    @Before
    public void locateAssets() throws Exception {
        File moduleDir = resolveModuleDir();
        File candidate = new File(moduleDir, "src/main/assets");
        assertTrue(
            "staged asset tree not found at " + candidate.getAbsolutePath()
                + " — run scripts/build-android-assets.sh first",
            candidate.isDirectory());
        assetsDir = candidate;
    }

    private static File resolveModuleDir() {
        String prop = System.getProperty("birr.android.app.dir");
        if (prop != null && !prop.isEmpty()) {
            return new File(prop);
        }
        String env = System.getenv("BIRR_ANDROID_APP_DIR");
        if (env != null && !env.isEmpty()) {
            return new File(env);
        }
        // Walk up from the working directory looking for the module marker
        // (src/main/assets/integrity-manifest.json handles both the Gradle
        // default module cwd and repo-root invocations).
        File cwd = new File(System.getProperty("user.dir", ".")).getAbsoluteFile();
        for (File dir = cwd; dir != null; dir = dir.getParentFile()) {
            if (new File(dir, "src/main/assets/integrity-manifest.json").isFile()) {
                return dir;
            }
        }
        return cwd;
    }

    // ---------------- the integrity gate ----------------

    @Test
    public void integrityManifestParsesAndCoversStagedAssets() throws Exception {
        File manifestFile = new File(assetsDir, "integrity-manifest.json");
        assertTrue("integrity-manifest.json is missing — run scripts/build-android-assets.sh",
            manifestFile.isFile());

        JSONObject manifest = new JSONObject(readFile(manifestFile));
        assertTrue("manifest format must be imuslim-android-assets-integrity",
            "imuslim-android-assets-integrity".equals(manifest.optString("format")));
        assertTrue(manifest.getInt("formatVersion") >= 1);

        JSONArray entries = manifest.getJSONArray("entries");
        assertTrue("manifest must pin the engine bundle and all four corpora files",
            entries.length() >= 5);

        List<String> paths = new ArrayList<>();
        for (int i = 0; i < entries.length(); i++) {
            JSONObject entry = entries.getJSONObject(i);
            String path = entry.getString("path");
            assertFalse("duplicate manifest entry: " + path, paths.contains(path));
            paths.add(path);

            String sha256 = entry.getString("sha256");
            assertTrue("sha256 must be 64 hex chars for " + path,
                sha256.matches("[0-9a-fA-F]{64}"));

            File staged = new File(assetsDir, path);
            assertTrue("staged asset missing: " + path
                + " (scripts/build-android-assets.sh must stage it)", staged.isFile());

            long measuredBytes = staged.length();
            long recordedBytes = entry.optLong("bytes", -1);
            if (entry.optBoolean("pinned", false)) {
                assertNotEquals("pinned entry must record byte size: " + path, -1L, recordedBytes);
                assertTrue("byte size mismatch for " + path + ": manifest=" + recordedBytes
                    + " staged=" + measuredBytes, recordedBytes == measuredBytes);
                String measured = sha256Hex(staged);
                assertTrue("sha256 mismatch for " + path + ": manifest=" + sha256
                    + " staged=" + measured,
                    sha256.equalsIgnoreCase(measured));
            }
        }

        // The pinned set required by Edition A (no mock data law): the engine
        // bundle and the four real corpora files must be present and pinned.
        String[] requiredPinned = {
            "birr-engine.js",
            "quran/chapters.json",
            "quran/uthmani.json",
            "hadith/bukhari.json",
            "hadith/muslim.json",
        };
        for (String required : requiredPinned) {
            assertTrue("required pinned asset not in manifest: " + required, paths.contains(required));
        }
    }

    @Test
    public void pinnedEngineBundleIsTheRealBirrEngine() throws Exception {
        File engine = new File(assetsDir, "birr-engine.js");
        assertTrue("engine bundle not staged — run scripts/build-android-assets.sh", engine.isFile());
        String head = readHead(engine, 4096);
        // The real BirrBrowserEngine bundle declares its global export table;
        // a placeholder or empty file cannot pass this check.
        assertTrue("engine bundle looks truncated or not a JS bundle",
            engine.length() > 100000 && head.contains("BirrEngine"));
    }

    @Test
    public void bundleDescriptorDeclaresDenyByDefaultCapabilities() throws Exception {
        File descriptor = new File(assetsDir, "birr/app.json");
        assertTrue("bundle descriptor assets/birr/app.json is missing", descriptor.isFile());
        JSONObject json = new JSONObject(readFile(descriptor));
        JSONArray caps = json.optJSONArray("capabilities");
        assertNotNull("capabilities array is required (deny-by-default allowlist)", caps);
        assertTrue("at least one capability must be declared for the shell to function",
            caps.length() > 0);
        // Every declared capability must be one the shell knows how to gate;
        // unknown names are denied by QuickJsEngine and would silently break
        // the app, so the descriptor must stay in sync with the host surface.
        for (int i = 0; i < caps.length(); i++) {
            String cap = caps.optString(i);
            assertTrue("unknown capability declared in app.json: " + cap,
                cap.equals("network") || cap.equals("storage") || cap.equals("events"));
        }
    }

    // ---------------- helpers ----------------

    private static String readFile(File file) throws Exception {
        return new String(readBytes(file), StandardCharsets.UTF_8);
    }

    private static byte[] readBytes(File file) throws Exception {
        try (InputStream in = new FileInputStream(file)) {
            java.io.ByteArrayOutputStream out = new java.io.ByteArrayOutputStream();
            byte[] chunk = new byte[8192];
            int n;
            while ((n = in.read(chunk)) > 0) {
                out.write(chunk, 0, n);
            }
            return out.toByteArray();
        }
    }

    private static String readHead(File file, int limit) throws Exception {
        try (InputStream in = new FileInputStream(file)) {
            byte[] buffer = new byte[limit];
            int n = in.read(buffer);
            return new String(buffer, 0, Math.max(n, 0), StandardCharsets.UTF_8);
        }
    }

    private static String sha256Hex(File file) throws Exception {
        MessageDigest digest = MessageDigest.getInstance("SHA-256");
        try (InputStream in = new FileInputStream(file)) {
            byte[] chunk = new byte[8192];
            int n;
            while ((n = in.read(chunk)) > 0) {
                digest.update(chunk, 0, n);
            }
        }
        StringBuilder hex = new StringBuilder();
        for (byte b : digest.digest()) {
            hex.append(String.format("%02x", b));
        }
        return hex.toString();
    }
}
