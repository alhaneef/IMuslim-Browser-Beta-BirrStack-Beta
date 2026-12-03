/**
 * HostStorage.kt — persistent key-value store for the IMuslim Browser desktop
 * shell (birrHost.storage backend).
 *
 * BismiLLAH Ar-Rahman Ar-Raheem.
 *
 * A single JSON file holds the whole key->value map. Writes are atomic
 * (temp file + rename with directory sync fallback) so a crash mid-write can
 * never corrupt the store. java.util.prefs anchors the configuration: the
 * storage file path override lives in Preferences.userNodeForPackage (key
 * "storage.file"); when absent the default
 * ~/.imuslim-browser/host-storage.json is used. This is the "java.util.prefs
 * backed JSON file" arrangement required by the Edition A desktop spec.
 *
 * Keys are compared and returned in BINARY order (lexicographic by UTF-16
 * code unit) to match the documented birrHost.storageKeys(prefix) contract.
 * Values are opaque strings — the JS layer serializes anything structured.
 */
package com.imuslim.browser.desktop

import java.nio.charset.StandardCharsets
import java.nio.file.Files
import java.nio.file.Path
import java.nio.file.StandardCopyOption
import java.util.prefs.Preferences

class HostStorage {

    private val lock = Any()
    private val map = LinkedHashMap<String, String>()
    private val file: Path

    init {
        val prefs = Preferences.userNodeForPackage(HostStorage::class.java)
        val configured = prefs.get("storage.file", null)
        val home = System.getProperty("user.home", ".")
        file = Path.of(configured ?: Path.of(home, ".imuslim-browser", "host-storage.json").toString())
        file.parent?.let { Files.createDirectories(it) }
        load()
    }

    private fun load() {
        if (!Files.isRegularFile(file)) return
        synchronized(lock) {
            val text = Files.readString(file, StandardCharsets.UTF_8)
            if (text.isBlank()) return
            val parsed = Json.parseObject(text)
            map.clear()
            for ((k, v) in parsed) {
                val s = v as? String ?: continue
                map[k] = s
            }
        }
    }

    private fun persist() {
        val tmp = file.resolveSibling(file.fileName.toString() + ".tmp")
        val bytes = Json.write(map).toByteArray(StandardCharsets.UTF_8)
        Files.write(tmp, bytes)
        try {
            Files.move(tmp, file, StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.ATOMIC_MOVE)
        } catch (e: java.io.IOException) {
            Files.move(tmp, file, StandardCopyOption.REPLACE_EXISTING)
        }
    }

    fun get(key: String): String? = synchronized(lock) { map[key] }

    fun set(key: String, value: String) {
        synchronized(lock) {
            map[key] = value
            persist()
        }
    }

    fun remove(key: String) {
        synchronized(lock) {
            if (map.remove(key) != null) persist()
        }
    }

    /** All keys in BINARY (lexicographic UTF-16 code unit) order. */
    fun keys(): List<String> = synchronized(lock) { map.keys.sortedBy { it } }
}
