/**
 * Integrity.kt — startup integrity gate for the IMuslim Browser desktop shell.
 *
 * BismiLLAH Ar-Rahman Ar-Raheem.
 *
 * Re-hashes every staged runtime asset (BirrBrowserEngine bundle + the real
 * Qur'an/Hadith corpora) against resources/integrity-manifest.json and refuses
 * to boot on ANY mismatch. This is the desktop mirror of the Android gate:
 * the manifest is a supply-chain contract, not decoration. No mock fallback,
 * no "continue anyway" — an honest failure screen is the only alternative.
 */
package com.imuslim.browser.desktop

import java.security.MessageDigest

object Integrity {

    private const val MANIFEST_RESOURCE = "/integrity-manifest.json"

    /**
     * Returns null when every manifest entry matches the classpath bytes,
     * otherwise a human-readable failure description. Never silent.
     */
    fun verify(): String? {
        return try {
            val manifestText = readResource(MANIFEST_RESOURCE)
                ?: return "integrity manifest missing from the application resources (staged by scripts/build-desktop-assets.sh)"
            val manifest = Json.parseObject(manifestText)
            val entries = Json.arr(manifest["entries"])
                ?: return "integrity manifest has no entries array"
            if (entries.isEmpty()) return "integrity manifest entries array is empty"
            for (entryRaw in entries) {
                val entry = Json.obj(entryRaw) ?: return "integrity manifest entry is not an object"
                val path = Json.str(entry["path"])
                    ?: return "integrity manifest entry missing path"
                val expected = Json.str(entry["sha256"])
                    ?: return "integrity manifest entry missing sha256: $path"
                val expectedBytes = Json.long(entry["bytes"], -1L)
                val bytes = readResourceBytes("/$path")
                    ?: return "asset missing from this build: $path (staged by scripts/build-desktop-assets.sh)"
                if (expectedBytes >= 0 && bytes.size.toLong() != expectedBytes) {
                    return "size mismatch for $path: manifest says $expectedBytes bytes, resource has ${bytes.size}"
                }
                val actual = sha256Hex(bytes)
                if (!actual.equals(expected, ignoreCase = true)) {
                    return "sha256 mismatch for $path: expected $expected, actual $actual"
                }
            }
            null
        } catch (e: Exception) {
            "integrity manifest unreadable or unverifiable: ${e.message}"
        }
    }

    /**
     * Reads a classpath resource as UTF-8 text after the gate has verified its
     * bytes (used to load birr-engine.js / imuslim-app.js for evaluation).
     */
    fun readResource(name: String): String? {
        val bytes = readResourceBytes(name) ?: return null
        return String(bytes, Charsets.UTF_8)
    }

    fun readResourceBytes(name: String): ByteArray? {
        if (name.contains("..")) return null // path traversal is never allowed
        val stream = Integrity::class.java.getResourceAsStream(name) ?: return null
        return stream.use { it.readBytes() }
    }

    fun sha256Hex(bytes: ByteArray): String {
        val digest = MessageDigest.getInstance("SHA-256").digest(bytes)
        return digest.joinToString("") { "%02x".format(it) }
    }
}
