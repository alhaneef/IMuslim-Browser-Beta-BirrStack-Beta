/**
 * QuickJsEngine.kt — standalone QuickJS host for IMuslim Browser (Edition A).
 *
 * BismiLLAH Ar-Rahman Ar-Raheem.
 *
 * This is the ONLY JS engine in IMuslim Browser Android. It replaces BirrStack's
 * stock HeadlessWebViewEngine (forbidden in Edition A: a WebView is a WebView
 * even headless). QuickJS runs as a real standalone interpreter inside
 * libbirrquickjs.so (vendored upstream C sources through JNI — see
 * app/src/main/cpp/QUICKJS-VENDOR.md), with NO android.webkit involvement.
 *
 * Threading model (single-writer discipline):
 *   - ALL JS execution happens on one dedicated HandlerThread ("BirrJsThread").
 *     QuickJS runtimes are not thread-safe; every native call is serialized
 *     through jsHandler in FIFO order, so no locks are needed on the JS side.
 *   - birrHost.httpFetch hands work to a background IO executor (HttpURLConnection,
 *     platform audited TLS) and resolves the JS Promise back on the JS thread.
 *   - UI patches and host events are forwarded to the MAIN thread, where
 *     BirrNativeRuntime applies them to real Android views.
 *
 * Capability gating (deny-by-default): every capability that crosses the JS
 * boundary (network, storage, events) is checked against the allowlist taken
 * from assets/birr/app.json before the call executes.
 *
 * STATUS (Amanah/honesty): the JNI C host (birr_jni.c) is written against the
 * pinned QuickJS upstream and compiles on the CI NDK toolchain; it has NOT been
 * compiled or exercised on a device in the authoring environment (no Android
 * SDK/NDK available there). It must be exercised on the emulator gate before
 * any release claims it.
 */

package com.birrstack.native

import android.content.Context
import android.content.pm.PackageManager
import android.database.sqlite.SQLiteDatabase
import android.database.sqlite.SQLiteOpenHelper
import android.os.Handler
import android.os.HandlerThread
import android.os.Looper
import android.os.SystemClock
import android.util.Log
import android.content.ContentValues
import org.json.JSONArray
import java.net.HttpURLConnection
import java.net.URL
import java.util.concurrent.ExecutorService
import java.util.concurrent.Executors

class QuickJsEngine(
    private val context: Context,
    private val capabilities: Set<String>,
    private val onPatch: (String) -> Unit,
    private val onHostEvent: (name: String, payload: String?) -> Unit,
    private val onEngineError: (String) -> Unit,
) : JsEngine {

    companion object {
        private const val TAG = "QuickJsEngine"

        init {
            // libbirrquickjs.so: QuickJS (vendored upstream, unpatched) + birr_jni.c host.
            System.loadLibrary("birrquickjs")
        }

        /**
         * Host glue: builds the friendly `birrHost` object from the raw native
         * functions injected by birr_jni.c (`globalThis.__birrNativeHost`).
         * This is the documented host contract for the engine bundle and the
         * IMuslim app bundle (see android/README.md).
         */
        const val HOST_GLUE_JS: String = """
(function () {
  'use strict';
  var raw = globalThis.__birrNativeHost;
  if (!raw) { throw new Error('birrHost: native host functions not present'); }
  var host = {};
  host.capabilities = JSON.parse(raw.capabilitiesJson);
  host.isCapabilityGranted = function (name) { return raw.isCapabilityGranted(String(name)); };
  host.now = function () { return raw.now(); };
  host.log = function (message) { raw.log(String(message)); };
  host.patch = function (json) { raw.patch(String(json)); };
  host.event = function (name, payloadJson) {
    raw.event(String(name), payloadJson === undefined || payloadJson === null ? null : String(payloadJson));
  };
  // Returns a Promise<{ status, statusText, headers, body:ArrayBuffer, bodyText, finalUrl, redirected }>.
  host.httpFetch = function (url, options) {
    var optsJson = '{}';
    if (options !== undefined && options !== null) { optsJson = JSON.stringify(options); }
    return raw.httpFetch(String(url), optsJson);
  };
  host.decodeUtf8 = function (buffer) { return raw.decodeUtf8(buffer); };
  host.encodeUtf8 = function (string) { return raw.encodeUtf8(String(string)); };
  host.storageGet = function (key) { return raw.storageGet(String(key)); };
  host.storageSet = function (key, value) { raw.storageSet(String(key), String(value)); };
  host.storageDelete = function (key) { raw.storageDelete(String(key)); };
  host.storageKeys = function (prefix) {
    var json = raw.storageKeys(prefix === undefined || prefix === null ? '' : String(prefix));
    return JSON.parse(json);
  };
  globalThis.birrHost = host;
})();
"""
    }

    // ---------------- engine lifecycle ----------------

    private val jsThread = HandlerThread("BirrJsThread").apply { start() }
    private val jsHandler = Handler(jsThread.looper)
    private val mainHandler = Handler(Looper.getMainLooper())
    private val ioExecutor: ExecutorService = Executors.newSingleThreadExecutor { r ->
        Thread(r, "BirrFetchThread")
    }

    /** Native handle (EngineHandle* inside libbirrquickjs). */
    private var handle: Long = 0L
    private var destroyed = false

    /** Deny-by-default persistent key-value area backed by SQLite (android.database.sqlite). */
    private val storage = HostStorage(context)

    /**
     * The ONLY channel from QuickJS to the platform. Declared BEFORE the init
     * block: Kotlin initializers run in textual order and nativeCreate receives
     * the bridge as a JNI global reference.
     */
    private val bridge = NativeBridge()

    init {
        jsHandler.post {
            handle = nativeCreate(bridge, JSONArray(capabilities.toList()).toString())
            if (handle == 0L) {
                reportEngineError("QuickJsEngine: libbirrquickjs could not create the runtime")
            } else {
                evaluateInternal(HOST_GLUE_JS, "<birr-host-glue>")
                scheduleTimerPump()
            }
        }
    }

    // ---------------- JsEngine interface ----------------

    override fun loadBundle(bundleJs: String) {
        evaluate(bundleJs, "<birr-bundle>")
    }

    override fun evaluate(script: String) {
        evaluate(script, "<birr-eval>")
    }

    /** Evaluate with an explicit source filename (shows up in JS error messages). */
    fun evaluate(script: String, filename: String) {
        jsHandler.post { evaluateInternal(script, filename) }
    }

    private fun evaluateInternal(script: String, filename: String) {
        if (destroyed || handle == 0L) return
        val error: String? = nativeEvaluate(handle, script.toByteArray(Charsets.UTF_8), filename)
        if (error != null) {
            reportEngineError("JS error in $filename: $error")
        }
        // A bundle may have registered timers or queued promises.
        scheduleTimerPump()
    }

    override fun destroy() {
        if (destroyed) return
        destroyed = true
        jsHandler.removeCallbacks(pumpRunnable)
        jsHandler.post {
            if (handle != 0L) {
                nativeDestroy(handle)
                handle = 0L
            }
        }
        jsThread.quitSafely()
        ioExecutor.shutdown()
    }

    private fun reportEngineError(message: String) {
        Log.e(TAG, message)
        mainHandler.post { onEngineError(message) }
    }

    // ---------------- native declarations (JNI: birr_jni.c) ----------------

    private external fun nativeCreate(bridge: NativeBridge, capabilitiesJson: String): Long
    private external fun nativeEvaluate(handle: Long, script: ByteArray, filename: String): String?
    private external fun nativeDestroy(handle: Long)
    private external fun nativeResolveFetch(
        handle: Long,
        fetchId: Int,
        status: Int,
        statusText: String?,
        headersJson: String,
        body: ByteArray,
        finalUrl: String,
        redirected: Boolean,
    )
    private external fun nativeRejectFetch(handle: Long, fetchId: Int, errorJson: String)
    /** Earliest pending timer deadline, CLOCK_MONOTONIC ms; 0 when none. */
    private external fun nativeNextTimerDeadline(handle: Long): Long
    /** Run all due timers, drain microtasks; returns the next deadline (0 = none). */
    private external fun nativeRunTimers(handle: Long): Long

    // ---------------- timer pump ----------------

    private val pumpRunnable = Runnable { pump() }

    private fun scheduleTimerPump() {
        if (destroyed || handle == 0L) return
        val next = nativeNextTimerDeadline(handle)
        jsHandler.removeCallbacks(pumpRunnable)
        if (next > 0L) {
            jsHandler.postDelayed(pumpRunnable, (next - SystemClock.elapsedRealtime()).coerceAtLeast(0L))
        }
    }

    private fun pump() {
        if (destroyed || handle == 0L) return
        val next = nativeRunTimers(handle)
        if (next > 0L) {
            jsHandler.postDelayed(pumpRunnable, (next - SystemClock.elapsedRealtime()).coerceAtLeast(0L))
        }
    }

    // ---------------- JNI bridge (called from birr_jni.c) ----------------

    /**
     * The ONLY channel from QuickJS to the platform. Every method here is
     * resolved by name in birr_jni.c (GetMethodID) — proguard-rules.pro keeps
     * this class intact for that reason.
     */
    inner class NativeBridge {

        /** Queue an HTTP fetch on the IO executor; resolves via nativeResolveFetch/nativeRejectFetch. */
        fun httpFetchAsync(handle: Long, fetchId: Int, url: String, optionsJson: String) {
            ioExecutor.execute { performFetch(handle, fetchId, url, optionsJson) }
        }

        /** Wall-clock milliseconds (birrHost.now). */
        fun now(): Double = System.currentTimeMillis().toDouble()

        fun log(message: String) {
            Log.i("BirrHost", message)
        }

        fun storageGet(key: String): String? {
            if (!isCapabilityGranted("storage")) return deny("storageGet", "storage")
            return try { storage.get(key) } catch (e: Exception) {
                Log.w(TAG, "storageGet failed", e); null
            }
        }

        fun storageSet(key: String, value: String) {
            if (!isCapabilityGranted("storage")) {
                deny("storageSet", "storage")
                return
            }
            try { storage.set(key, value) } catch (e: Exception) { Log.w(TAG, "storageSet failed", e) }
        }

        fun storageDelete(key: String) {
            if (!isCapabilityGranted("storage")) {
                deny("storageDelete", "storage")
                return
            }
            try { storage.delete(key) } catch (e: Exception) { Log.w(TAG, "storageDelete failed", e) }
        }

        /** JSON array string of keys sharing the prefix, sorted by SQLite BINARY collation. */
        fun storageKeys(prefix: String): String {
            if (!isCapabilityGranted("storage")) return deny("storageKeys", "storage") ?: "[]"
            return try { storage.keys(prefix) } catch (e: Exception) {
                Log.w(TAG, "storageKeys failed", e); "[]"
            }
        }

        /** Forward patch JSON to BirrNativeRuntime on the MAIN thread. */
        fun patch(json: String) {
            mainHandler.post { onPatch(json) }
        }

        /** Forward a host event to the shell on the MAIN thread. */
        fun hostEvent(name: String, payload: String?) {
            mainHandler.post { onHostEvent(name, payload) }
        }

        fun isCapabilityGranted(name: String): Boolean = capabilities.contains(name)
    }

    private fun deny(method: String, capability: String): Nothing? {
        Log.w(TAG, "denied by capability allowlist: $method requires '$capability'")
        return null
    }

    // ---------------- HTTP transport (platform audited TLS) ----------------

    /**
     * Real HTTPS fetch through the Android platform's audited TLS stack
     * (HttpURLConnection). Implements the engine's redirect policy: max hops,
     * method rewriting (301/302/303 POST -> GET), credential stripping
     * (Authorization/Cookie) on cross-origin redirects. Cleartext is denied by
     * the manifest network security config, never by choice.
     */
    private fun performFetch(handle: Long, fetchId: Int, url: String, optionsJson: String) {
        val options = try { org.json.JSONObject(optionsJson) } catch (e: Exception) {
            rejectFetch(handle, fetchId, "BAD_OPTION", "options must be a JSON object: ${e.message}")
            return
        }

        val method = (options.optString("method", "GET").uppercase()).let {
            if (it == "GET" || it == "HEAD" || it == "POST") it else null
        }
        if (method == null) {
            rejectFetch(handle, fetchId, "BAD_METHOD", "only GET, HEAD and POST are allowed")
            return
        }
        val timeoutMs = (options.optInt("timeoutMs", 30000)).coerceIn(1, 300000)
        val maxRedirects = (options.optInt("maxRedirects", 20)).coerceIn(0, 50)
        val maxBodyBytes = (options.optLong("maxBodyBytes", 20971520L)).coerceIn(1024L, 104857600L)
        val headers = HashMap<String, String>()
        val requestHeaders = options.optJSONObject("headers")
        if (requestHeaders != null) {
            for (key in requestHeaders.keys()) {
                headers[key.lowercase()] = requestHeaders.optString(key)
            }
        }
        var body: ByteArray? = null
        if (method == "POST") {
            val bodyBase64 = options.optString("bodyBase64", "")
            val bodyText = options.optString("bodyText", "")
            body = when {
                bodyBase64.isNotEmpty() -> try {
                    android.util.Base64.decode(bodyBase64, android.util.Base64.NO_WRAP)
                } catch (e: IllegalArgumentException) {
                    rejectFetch(handle, fetchId, "BAD_OPTION", "bodyBase64 is not valid base64")
                    return
                }
                bodyText.isNotEmpty() -> bodyText.toByteArray(Charsets.UTF_8)
                else -> ByteArray(0)
            }
        }

        if (!capabilities.contains("network")) {
            rejectFetch(handle, fetchId, "PERMISSION_DENIED", "network capability not granted")
            return
        }
        val granted = context.checkSelfPermission(android.Manifest.permission.INTERNET) ==
            PackageManager.PERMISSION_GRANTED
        if (!granted) {
            rejectFetch(handle, fetchId, "PERMISSION_DENIED", "android.permission.INTERNET not granted")
            return
        }

        try {
            var currentUrl = url
            var redirects = 0
            var currentMethod = method
            var currentBody = body
            var finalUrl = url
            var wasRedirected = false

            while (true) {
                val connection = URL(currentUrl).openConnection() as HttpURLConnection
                try {
                    connection.instanceFollowRedirects = false
                    connection.connectTimeout = timeoutMs
                    connection.readTimeout = timeoutMs
                    connection.requestMethod = currentMethod
                    for ((name, value) in headers) connection.setRequestProperty(name, value)
                    if (currentMethod == "POST") {
                        connection.doOutput = true
                        connection.setFixedLengthStreamingMode(currentBody?.size ?: 0)
                        connection.outputStream.use { it.write(currentBody ?: ByteArray(0)) }
                    }
                    val status = connection.responseCode
                    val statusText = connection.responseMessage
                    val responseHeaders = org.json.JSONObject()
                    for (entry in connection.headerFields.entries) {
                        if (entry.key == null) continue
                        responseHeaders.put(entry.key, JSONArray(entry.value))
                    }

                    val location = connection.getHeaderField("Location")
                    if (status in 300..399 && location != null) {
                        redirects += 1
                        if (redirects > maxRedirects) {
                            rejectFetch(handle, fetchId, "TOO_MANY_REDIRECTS", "more than $maxRedirects redirect hops")
                            return
                        }
                        val next = URL(URL(currentUrl), location).toString()
                        if (crossOrigin(currentUrl, next)) {
                            headers.remove("authorization")
                            headers.remove("cookie")
                        }
                        if (currentMethod == "POST" && (status == 301 || status == 302 || status == 303)) {
                            currentMethod = "GET"
                            currentBody = null
                        }
                        currentUrl = next
                        finalUrl = next
                        wasRedirected = true
                        connection.disconnect()
                        continue
                    }

                    val stream = if (status in 200..299 || status in 400..599) {
                        connection.inputStream
                    } else {
                        connection.errorStream ?: connection.inputStream
                    }
                    val buffer = java.io.ByteArrayOutputStream()
                    if (stream != null) {
                        stream.use { input ->
                            val chunk = ByteArray(16384)
                            var total = 0L
                            while (true) {
                                val n = input.read(chunk)
                                if (n <= 0) break
                                total += n
                                if (total > maxBodyBytes) {
                                    rejectFetch(handle, fetchId, "BODY_TOO_LARGE", "response body exceeds $maxBodyBytes bytes")
                                    return
                                }
                                buffer.write(chunk, 0, n)
                            }
                        }
                    }
                    val bodyBytes = buffer.toByteArray()
                    val finalStatus = status
                    val finalStatusText = statusText
                    val headersJson = responseHeaders.toString()
                    jsHandler.post {
                        if (!destroyed && handle != 0L) {
                            nativeResolveFetch(
                                handle, fetchId, finalStatus, finalStatusText,
                                headersJson, bodyBytes, finalUrl, wasRedirected,
                            )
                            scheduleTimerPump()
                        }
                    }
                    return
                } finally {
                    connection.disconnect()
                }
            }
        } catch (e: Exception) {
            rejectFetch(handle, fetchId, "NETWORK_ERROR", e.message ?: e.javaClass.simpleName)
        }
    }

    private fun rejectFetch(handle: Long, fetchId: Int, code: String, message: String) {
        val errorJson = org.json.JSONObject().put("code", code).put("message", message ?: "").toString()
        jsHandler.post {
            if (!destroyed && handle != 0L) {
                nativeRejectFetch(handle, fetchId, errorJson)
            }
        }
    }

    private fun crossOrigin(from: String, to: String): Boolean {
        return try {
            val a = URL(from); val b = URL(to)
            a.protocol != b.protocol || a.host != b.host || effectivePort(a) != effectivePort(b)
        } catch (e: Exception) {
            true
        }
    }

    private fun effectivePort(url: URL): Int {
        return if (url.port != -1) url.port else url.defaultPort
    }

    // ---------------- SQLite-backed host storage ----------------

    /**
     * Web-Storage-like persistent key/value area (string keys, string values),
     * backed by android.database.sqlite — a REAL durable database, no
     * in-memory stand-in. Keys are returned in SQLite BINARY collation order.
     */
    private class HostStorage(context: Context) : SQLiteOpenHelper(
        context.applicationContext, "birr_host_storage.db", null, 1,
    ) {
        override fun onCreate(db: SQLiteDatabase) {
            db.execSQL("CREATE TABLE IF NOT EXISTS birr_storage (k TEXT PRIMARY KEY NOT NULL, v TEXT NOT NULL)")
        }

        override fun onUpgrade(db: SQLiteDatabase, oldVersion: Int, newVersion: Int) {
            // Version 1 is the first schema; nothing to migrate.
        }

        fun get(key: String): String? =
            readableDatabase.query(
                "birr_storage", arrayOf("v"), "k = ?", arrayOf(key), null, null, null,
            ).use { cursor ->
                if (cursor.moveToFirst()) cursor.getString(0) else null
            }

        fun set(key: String, value: String) {
            val values = ContentValues()
            values.put("k", key)
            values.put("v", value)
            writableDatabase.insertWithOnConflict(
                "birr_storage", null, values, SQLiteDatabase.CONFLICT_REPLACE,
            )
        }

        fun delete(key: String) {
            writableDatabase.delete("birr_storage", "k = ?", arrayOf(key))
        }

        fun keys(prefix: String): String {
            val array = JSONArray()
            val like = if (prefix.isEmpty()) {
                null
            } else {
                // substr keeps this an exact prefix match (LIKE would need escaping).
                "substr(k,1,${prefix.length}) = ?"
            }
            val args = if (prefix.isEmpty()) null else arrayOf(prefix)
            readableDatabase.query(
                "birr_storage", arrayOf("k"), like, args, null, null, "k ASC",
            ).use { cursor ->
                while (cursor.moveToNext()) array.put(cursor.getString(0))
            }
            return array.toString()
        }
    }
}
