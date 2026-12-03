/**
 * QuickJsHost.kt — the JS VM host of the IMuslim Browser desktop shell.
 *
 * BismiLLAH Ar-Rahman Ar-Raheem.
 *
 * One process, one JS VM: QuickJS compiled from upstream unpatched C sources
 * into `birrquickjs` (JNI, see src/main/cpp/birr_quickjs_jni.c and
 * QUICKJS-BUILD.md). There is NO WebView anywhere in this shell — this class
 * is the ONLY channel between JS and the platform, implementing the same
 * contract as the Android QuickJsEngine and the iOS EngineHost:
 *
 *   - birrHost.httpFetch  -> java.net.http.HttpClient (platform audited TLS,
 *                            Core_Working_Protocol 3.10; redirects stay
 *                            manual — the engine drives its own policy);
 *   - birrHost.storage    -> HostStorage (JSON file anchored by
 *                            java.util.prefs, atomic writes);
 *   - birrHost.patch      -> Swing renderer, hopped to the EDT;
 *   - birrHost.event      -> the shell's host-event listener;
 *   - UI events           -> engine thread queue -> BirrApp.onEvent(json).
 *
 * Threading (must stay exactly this, the C host depends on it):
 *   - QuickJS state is touched ONLY on the engine thread (the thread that
 *     calls nativeCreate / loadScript / runLoop — see start());
 *   - cross-thread entries (postEvent, enqueueEval, nativeTimerFired,
 *     nativeFetchCompleted) only push into the C-side queue;
 *   - the C host calls the public callback methods of this class back ON the
 *     engine thread; emitPatch/emitHostEvent hop to their target threads.
 *
 * The bundles (engine + app) and the glue below are loaded from the staged
 * resources AFTER Integrity.verify() has re-hashed every manifest entry.
 * Nothing is invented at runtime: a missing bundle is an honest failure
 * screen, never a substitute.
 */
package com.imuslim.browser.desktop

import java.awt.Toolkit
import java.awt.datatransfer.DataFlavor
import java.awt.datatransfer.StringSelection
import java.net.URI
import java.net.ConnectException
import java.net.UnknownHostException
import java.net.http.HttpClient
import java.net.http.HttpRequest
import java.net.http.HttpResponse
import java.time.Duration
import java.util.Base64
import java.util.concurrent.ConcurrentHashMap
import java.util.concurrent.CountDownLatch
import java.util.concurrent.Executors
import java.util.concurrent.ScheduledFuture
import java.util.concurrent.TimeUnit
import javax.net.ssl.SSLException
import javax.swing.SwingUtilities

class QuickJsHost(
    /** Called on the EDT with every birrHost.patch JSON string. */
    private val patchSink: (String) -> Unit,
    /** Called on the engine thread for every birrHost.event(name, payloadJson). */
    private val hostEventSink: (name: String, payloadJson: String?) -> Unit,
    /** Called on the engine thread (and boot thread) for every log line. */
    private val logSink: (String) -> Unit,
) {

    // ---------------- native declarations (JNI: birr_quickjs_jni.c) ----------------
    // Private: resolved by name from the C host; never called directly here
    // except from the engine thread inside start()'s body.

    private external fun nativeCreate(memoryLimitMb: Int): Boolean
    private external fun loadScript(name: String, code: String): Boolean
    private external fun postEvent(json: String)
    private external fun enqueueEval(script: String)
    private external fun nativeTimerFired(id: Long)
    private external fun nativeFetchCompleted(id: Long, responseJson: String?, error: String?)
    private external fun runLoop()
    private external fun shutdown()
    private external fun nativeDispose()

    // ---------------- lifecycle ----------------

    private val engineReady = CountDownLatch(1)
    private lateinit var engineThread: Thread

    /** Non-null when the engine thread failed before runLoop() could start. */
    @Volatile
    var bootError: String? = null
        private set

    private val ioExecutor = Executors.newSingleThreadExecutor { r -> Thread(r, "BirrFetchIO") }
    private val timerScheduler = Executors.newSingleThreadScheduledExecutor { r ->
        Thread(r, "BirrTimerScheduler").apply { isDaemon = true }
    }
    private val timerFutures = ConcurrentHashMap<Long, ScheduledFuture<*>>()
    private val httpClient: HttpClient = HttpClient.newBuilder()
        .followRedirects(HttpClient.Redirect.NEVER) // the engine drives its own redirect policy
        .connectTimeout(Duration.ofSeconds(15))
        .build()

    /**
     * Creates the QuickJS runtime, evaluates the glue + bundles in order, and
     * starts the engine loop on a dedicated 16 MB-stack thread (the C host
     * caps QuickJS at 6 MB of JS stack). Blocks the caller until the runtime
     * is created and every script has been evaluated (or boot failed). Every
     * subsequent call (enqueueMount, enqueueNavigate, postEvent, ...) is
     * thread-safe and only queued.
     *
     * scripts: ordered (filename, source) pairs — glue, engine bundle, app
     * bundle. A script that throws is a boot error (surfaced, never hidden).
     */
    fun start(memoryLimitMb: Int, scripts: List<Pair<String, String>>) {
        engineThread = Thread(null, {
            if (!nativeCreate(memoryLimitMb)) {
                bootError = "libbirrquickjs could not create the QuickJS runtime (see log)"
                logSink(bootError!!)
                engineReady.countDown()
                return@Thread // nothing was created; nothing to dispose
            }
            for ((name, code) in scripts) {
                if (!loadScript(name, code)) {
                    bootError = "script evaluation failed: $name (see log)"
                    logSink(bootError!!)
                    break // stop loading further scripts; the runtime stays for a clean shutdown
                }
                logSink("engine: loaded $name")
            }
            engineReady.countDown()
            runLoop()
            nativeDispose()
        }, "BirrJsEngine", ENGINE_STACK_BYTES)
        engineThread.start()
        try {
            engineReady.await()
        } catch (e: InterruptedException) {
            Thread.currentThread().interrupt()
            bootError = "interrupted while waiting for the engine to boot"
        }
    }

    /** Queues BirrApp.mount(birrHost) with honest mount-failure reporting. */
    fun enqueueMount() {
        enqueueEval(MOUNT_SCRIPT)
    }

    /** Queues BirrApp.navigate(url) — the address-bar / external-link path. */
    fun enqueueNavigate(url: String) {
        enqueueEval(
            "typeof BirrApp!=='undefined'&&typeof BirrApp.navigate==='function'" +
                "&&BirrApp.navigate(" + Json.quote(url) + ");"
        )
    }

    /** Queues {"target","type","value"} for BirrApp.onEvent — called from the EDT. */
    fun postUiEvent(target: String, type: String, value: String?) {
        postEvent(
            Json.write(
                linkedMapOf(
                    "target" to target,
                    "type" to type,
                    "value" to value,
                )
            )
        )
    }

    /** Politely asks the engine loop to quit; the engine thread disposes itself. */
    fun requestShutdown() {
        try {
            shutdown()
        } catch (e: Throwable) {
            logSink("engine: shutdown request failed: ${e.message}")
        }
    }

    fun joinEngine(timeoutMs: Long = 3000) {
        if (::engineThread.isInitialized) engineThread.join(timeoutMs)
    }

    fun closeExecutors() {
        ioExecutor.shutdownNow()
        timerScheduler.shutdownNow()
    }

    // ---------------- callbacks called by the C host (engine thread) ----------------
    // Signatures MUST match the GetMethodID lookups in birr_quickjs_jni.c.

    fun httpFetch(id: Long, url: String, optionsJson: String) {
        ioExecutor.execute { performFetch(id, url, optionsJson) }
    }

    fun scheduleTimer(id: Long, ms: Long, isInterval: Boolean) {
        val delay = ms.coerceAtLeast(0)
        val future: ScheduledFuture<*> = if (isInterval) {
            timerScheduler.scheduleAtFixedRate({ nativeTimerFired(id) }, delay, delay, TimeUnit.MILLISECONDS)
        } else {
            timerScheduler.schedule({ nativeTimerFired(id) }, delay, TimeUnit.MILLISECONDS)
        }
        timerFutures[id] = future
    }

    fun cancelTimer(id: Long) {
        timerFutures.remove(id)?.cancel(false)
    }

    fun storageGet(key: String): String? = storage.get(key)

    fun storageSet(key: String, value: String) {
        try {
            storage.set(key, value)
        } catch (e: Exception) {
            logSink("storage: set failed for ${key.take(64)}: ${e.message}")
        }
    }

    fun storageRemove(key: String) {
        storage.remove(key)
    }

    /** JSON array string of every storage key (BINARY order). */
    fun storageKeys(): String = Json.write(storage.keys())

    fun readAsset(name: String): String? {
        if (name.isEmpty() || name.contains("..") || name.startsWith("/")) return null
        return Integrity.readResource("/$name")
    }

    fun hostLog(message: String) {
        logSink(message)
    }

    fun clipboardRead(): String? {
        return try {
            val contents = Toolkit.getDefaultToolkit().systemClipboard.getContents(null) ?: return null
            contents.getTransferData(DataFlavor.stringFlavor) as? String
        } catch (e: Throwable) {
            null
        }
    }

    fun clipboardWrite(value: String) {
        try {
            Toolkit.getDefaultToolkit().systemClipboard.setContents(StringSelection(value), null)
        } catch (e: Throwable) {
            logSink("clipboard: write failed: ${e.message}")
        }
    }

    /** birrHost.patch — engine thread -> EDT -> Swing renderer. */
    fun emitPatch(json: String) {
        SwingUtilities.invokeLater { patchSink(json) }
    }

    /** birrHost.event — stays on the engine thread; the sink hops if it must. */
    fun emitHostEvent(name: String, payloadJson: String?) {
        hostEventSink(name, payloadJson)
    }

    // ---------------- fetch implementation ----------------
    // Response object (same shape the Android host resolves, byte-faithful via
    // base64 because this bridge is a JSON channel):
    //   { status, statusText, headers, bodyBase64, finalUrl, redirected }
    // Errors are rejected as "CODE: message" so the JS glue can restore the
    // AbortError name for TIMEOUT/ABORTED and the engine reports honestly.

    private fun performFetch(id: Long, url: String, optionsJson: String) {
        val options = try {
            Json.parseObject(optionsJson)
        } catch (e: Exception) {
            nativeFetchCompleted(id, null, "INVALID_OPTIONS: fetch options are not valid JSON")
            return
        }

        val method = (Json.str(options["method"], "GET") ?: "GET").uppercase()
        if (method != "GET" && method != "HEAD" && method != "POST") {
            nativeFetchCompleted(id, null, "INVALID_METHOD: method $method not allowed (GET/HEAD/POST only)")
            return
        }
        val timeoutMs = (Json.num(options["timeoutMs"], DEFAULT_TIMEOUT_MS) ?: DEFAULT_TIMEOUT_MS).toLong()
            .coerceIn(1, MAX_TIMEOUT_MS)
        val maxBodyBytes = (Json.num(options["maxBodyBytes"], DEFAULT_MAX_BODY_BYTES) ?: DEFAULT_MAX_BODY_BYTES)
            .toLong().coerceIn(1, MAX_BODY_HARD_LIMIT)

        val bodyBytes: ByteArray? = when {
            method != "POST" -> null
            (Json.str(options["bodyBase64"], "") ?: "").isNotEmpty() -> try {
                Base64.getDecoder().decode(Json.str(options["bodyBase64"], ""))
            } catch (e: IllegalArgumentException) {
                nativeFetchCompleted(id, null, "INVALID_BODY: bodyBase64 is not valid base64")
                return
            }
            else -> (Json.str(options["bodyText"], "") ?: "").toByteArray(Charsets.UTF_8)
        }

        val builder: HttpRequest.Builder = try {
            HttpRequest.newBuilder()
                .uri(URI.create(url))
                .timeout(Duration.ofMillis(timeoutMs))
        } catch (e: Exception) {
            nativeFetchCompleted(id, null, "INVALID_URL: ${e.message ?: "malformed URL"}")
            return
        }

        val headers = Json.obj(options["headers"]) ?: emptyMap()
        for ((key, value) in headers) {
            if (value == null) continue
            try {
                builder.header(key, value.toString())
            } catch (e: IllegalArgumentException) {
                nativeFetchCompleted(id, null, "INVALID_HEADER: ${e.message}")
                return
            }
        }

        val request: HttpRequest = try {
            if (bodyBytes != null) {
                builder.method(method, HttpRequest.BodyPublishers.ofByteArray(bodyBytes)).build()
            } else {
                builder.method(method, HttpRequest.BodyPublishers.noBody()).build()
            }
        } catch (e: Exception) {
            nativeFetchCompleted(id, null, "INVALID_REQUEST: ${e.message ?: "request could not be built"}")
            return
        }

        val response: HttpResponse<ByteArray> = try {
            httpClient.send(request, HttpResponse.BodyHandlers.ofByteArray())
        } catch (e: java.net.http.HttpTimeoutException) {
            nativeFetchCompleted(id, null, "TIMEOUT: no response within ${timeoutMs}ms")
            return
        } catch (e: ConnectException) {
            nativeFetchCompleted(id, null, "NETWORK: connection failed: ${e.message ?: "connection refused"}")
            return
        } catch (e: UnknownHostException) {
            nativeFetchCompleted(id, null, "NETWORK: host could not be resolved: ${e.message ?: url.take(128)}")
            return
        } catch (e: SSLException) {
            nativeFetchCompleted(id, null, "TLS: ${e.message ?: "TLS handshake failed"}")
            return
        } catch (e: java.io.IOException) {
            nativeFetchCompleted(id, null, "NETWORK: ${e.javaClass.simpleName}: ${e.message ?: "transport error"}")
            return
        } catch (e: IllegalArgumentException) {
            nativeFetchCompleted(id, null, "INVALID_URL: ${e.message ?: "request could not be sent"}")
            return
        }

        val body = response.body()
        if (body.size.toLong() > maxBodyBytes) {
            nativeFetchCompleted(id, null, "BODY_TOO_LARGE: response body exceeds $maxBodyBytes bytes")
            return
        }

        val headersJson = LinkedHashMap<String, String>()
        for ((key, values) in response.headers().map()) {
            if (values.isEmpty()) continue
            headersJson[key.lowercase()] = values.joinToString(", ")
        }

        val responseJson = Json.write(
            linkedMapOf<String, Any?>(
                "status" to response.statusCode().toDouble(),
                "statusText" to "", // java.net.http does not expose reason phrases
                "headers" to headersJson,
                "bodyBase64" to Base64.getEncoder().encodeToString(body),
                "finalUrl" to response.uri().toString(),
                "redirected" to (response.uri() != request.uri()),
            )
        )
        nativeFetchCompleted(id, responseJson, null)
    }

    // ---------------- storage ----------------

    private val storage: HostStorage by lazy { HostStorage() }

    // ---------------- JS glue ----------------
    // Evaluated FIRST on the engine thread (the C host has already injected
    // birrHost + TextEncoder/TextDecoder at nativeCreate). This glue installs
    // the platform globals the engine bundle requires (fetch over
    // birrHost.httpFetch, AbortController, timer globals, console) and the
    // android-compatible flat birrHost aliases, so one app bundle runs on all
    // shells unchanged. No DOM, no WebView, no mock APIs.

    companion object {
        /** > the 6 MB QuickJS stack cap set by the C host. */
        private const val ENGINE_STACK_BYTES: Long = 16L * 1024L * 1024L

        private const val DEFAULT_TIMEOUT_MS: Double = 30_000.0
        private const val MAX_TIMEOUT_MS: Long = 120_000L
        private const val DEFAULT_MAX_BODY_BYTES: Double = 16.0 * 1024.0 * 1024.0
        private const val MAX_BODY_HARD_LIMIT: Long = 64L * 1024L * 1024L

        /** BirrStack platform flag for this shell. */
        private val PLATFORM: String = when {
            NativeLibLoader.isWindows -> "windows"
            NativeLibLoader.isMac -> "macos"
            else -> "linux"
        }

        private val GLUE_SOURCE: String = """
(function () {
  'use strict';
  var host = globalThis.birrHost;
  if (!host) { throw new Error('birrHost: the native host object is not present'); }

  // ---- platform flag (BirrStack getPlatform()) ----
  globalThis.__birrPlatform = '$PLATFORM';

  // ---- android-compatible flat birrHost surface ----
  host.storageGet = function (key) { return host.storage.get(String(key)); };
  host.storageSet = function (key, value) { host.storage.set(String(key), String(value)); };
  host.storageDelete = function (key) { host.storage.remove(String(key)); };
  host.storageKeys = function (prefix) {
    var keys = host.storage.keys();
    if (prefix !== undefined && prefix !== null && prefix !== '') {
      var p = String(prefix);
      keys = keys.filter(function (k) { return k.indexOf(p) === 0; });
    }
    return keys;
  };
  host.encodeUtf8 = function (string) { return new TextEncoder().encode(String(string)).buffer; };
  host.decodeUtf8 = function (buffer) { return new TextDecoder().decode(new Uint8Array(buffer)); };

  // Capability allowlist — the same deny-by-default set the Android shell
  // declares in assets/birr/app.json. Introspection only; the C host enforces
  // what exists.
  var CAPABILITIES = ['network', 'storage', 'events'];
  host.capabilities = CAPABILITIES.slice();
  host.isCapabilityGranted = function (name) { return CAPABILITIES.indexOf(String(name)) !== -1; };

  // ---- console (the only diagnostic channel is birrHost.log) ----
  function logAll(level, args) {
    var parts = [];
    for (var i = 0; i < args.length; i++) {
      var a = args[i];
      if (typeof a === 'string') { parts.push(a); continue; }
      try { parts.push(JSON.stringify(a)); } catch (e) { parts.push(String(a)); }
    }
    host.log(level + (parts.length ? ': ' + parts.join(' ') : ''));
  }
  globalThis.console = {
    log: function () { logAll('log', arguments); },
    info: function () { logAll('log', arguments); },
    warn: function () { logAll('warn', arguments); },
    error: function () { logAll('error', arguments); },
    debug: function () { logAll('debug', arguments); }
  };

  // ---- timer globals (QuickJS core ships none; the C host schedules) ----
  globalThis.setTimeout = function (fn, ms) {
    return host.timers.setTimeout(fn, typeof ms === 'number' ? ms : 0);
  };
  globalThis.setInterval = function (fn, ms) {
    return host.timers.setInterval(fn, typeof ms === 'number' ? ms : 0);
  };
  globalThis.clearTimeout = function (id) { return host.timers.clearTimeout(id); };
  globalThis.clearInterval = function (id) { return host.timers.clearInterval(id); };

  // ---- AbortController (the engine's per-hop timeout depends on it) ----
  function AbortSignal() {
    this.aborted = false;
    this.reason = undefined;
    this._listeners = [];
  }
  AbortSignal.prototype.addEventListener = function (type, fn) {
    if (type === 'abort' && typeof fn === 'function') this._listeners.push(fn);
  };
  AbortSignal.prototype.removeEventListener = function (type, fn) {
    if (type !== 'abort') return;
    var out = [];
    for (var i = 0; i < this._listeners.length; i++) {
      if (this._listeners[i] !== fn) out.push(this._listeners[i]);
    }
    this._listeners = out;
  };
  function AbortController() { this.signal = new AbortSignal(); }
  AbortController.prototype.abort = function (reason) {
    if (this.signal.aborted) return;
    this.signal.aborted = true;
    this.signal.reason = reason === undefined ? new Error('AbortError') : reason;
    var listeners = this.signal._listeners;
    this.signal._listeners = [];
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](); } catch (e) { host.log('abort-listener error: ' + e); }
    }
  };
  globalThis.AbortController = AbortController;

  // ---- base64 (bridges body bytes through the JSON channel) ----
  var B64_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  var B64_LOOKUP = {};
  (function () {
    for (var i = 0; i < B64_ALPHABET.length; i++) { B64_LOOKUP[B64_ALPHABET.charAt(i)] = i; }
    B64_LOOKUP['-'] = 62; B64_LOOKUP['_'] = 63;
  })();
  function base64Decode(text) {
    var clean = String(text).replace(/[\s=]+/g, '');
    var out = new Uint8Array((clean.length * 3 >> 2) + 3);
    var o = 0, buffer = 0, bits = 0;
    for (var i = 0; i < clean.length; i++) {
      var v = B64_LOOKUP[clean.charAt(i)];
      if (v === undefined) throw new Error('base64: invalid character');
      buffer = (buffer << 6) | v; bits += 6;
      if (bits >= 8) { bits -= 8; out[o++] = (buffer >> bits) & 0xFF; }
    }
    return out.subarray(0, o);
  }
  function base64Encode(bytes) {
    var out = '';
    var i;
    for (i = 0; i + 2 < bytes.length; i += 3) {
      var n = (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2];
      out += B64_ALPHABET.charAt((n >> 18) & 63) + B64_ALPHABET.charAt((n >> 12) & 63) +
             B64_ALPHABET.charAt((n >> 6) & 63) + B64_ALPHABET.charAt(n & 63);
    }
    var rem = bytes.length - i;
    if (rem === 1) {
      var n1 = bytes[i] << 16;
      out += B64_ALPHABET.charAt((n1 >> 18) & 63) + B64_ALPHABET.charAt((n1 >> 12) & 63) + '==';
    } else if (rem === 2) {
      var n2 = (bytes[i] << 16) | (bytes[i + 1] << 8);
      out += B64_ALPHABET.charAt((n2 >> 18) & 63) + B64_ALPHABET.charAt((n2 >> 12) & 63) +
             B64_ALPHABET.charAt((n2 >> 6) & 63) + '=';
    }
    return out;
  }

  // ---- fetch: WHATWG-shaped adapter over birrHost.httpFetch ----
  // The engine bundle calls global fetch(url, {method, headers, body,
  // redirect:'manual', signal}) and reads {status, statusText, headers,
  // body(stream), url}. Redirects stay manual (the engine drives its own
  // policy); the host never follows them.
  function headersObject(jsonHeaders) {
    var store = {};
    if (jsonHeaders) {
      for (var k in jsonHeaders) {
        if (Object.prototype.hasOwnProperty.call(jsonHeaders, k)) {
          store[String(k).toLowerCase()] = String(jsonHeaders[k]);
        }
      }
    }
    return {
      get: function (name) {
        var v = store[String(name).toLowerCase()];
        return v === undefined ? null : v;
      },
      has: function (name) { return store[String(name).toLowerCase()] !== undefined; },
      forEach: function (callback) {
        for (var key in store) {
          if (Object.prototype.hasOwnProperty.call(store, key)) callback(store[key], key);
        }
      }
    };
  }
  function bodyReader(bytes) {
    var consumed = false;
    return {
      getReader: function () {
        return {
          read: function () {
            if (consumed) return Promise.resolve({ done: true, value: undefined });
            consumed = true;
            return Promise.resolve({ done: false, value: bytes });
          },
          cancel: function () { consumed = true; return Promise.resolve(); }
        };
      }
    };
  }
  globalThis.fetch = function (url, options) {
    var opts = options || {};
    var init = {
      method: typeof opts.method === 'string' ? opts.method.toUpperCase() : 'GET',
      headers: {},
      bodyText: '',
      bodyBase64: ''
    };
    if (opts.headers) {
      for (var hk in opts.headers) {
        if (Object.prototype.hasOwnProperty.call(opts.headers, hk)) {
          init.headers[hk] = String(opts.headers[hk]);
        }
      }
    }
    if (opts.body !== undefined && opts.body !== null &&
        init.method !== 'GET' && init.method !== 'HEAD') {
      if (typeof opts.body === 'string') {
        init.bodyText = opts.body;
      } else if (opts.body instanceof Uint8Array) {
        init.bodyBase64 = base64Encode(opts.body);
      } else if (opts.body && opts.body.buffer instanceof ArrayBuffer) {
        init.bodyBase64 = base64Encode(new Uint8Array(
          opts.body.buffer, opts.body.byteOffset || 0, opts.body.byteLength));
      }
    }
    var signal = opts.signal;
    return new Promise(function (resolve, reject) {
      function abortedError() {
        var e = new Error('ABORTED: fetch aborted by caller signal');
        e.name = 'AbortError';
        return e;
      }
      if (signal && signal.aborted) { reject(abortedError()); return; }
      var promise;
      try {
        promise = host.httpFetch(String(url), init);
      } catch (err) { reject(err); return; }
      promise.then(function (res) {
        if (signal && signal.aborted) { reject(abortedError()); return; }
        var bytes = res.bodyBase64 ? base64Decode(res.bodyBase64) : new Uint8Array(0);
        resolve({
          status: res.status,
          statusText: res.statusText || '',
          url: res.finalUrl || String(url),
          redirected: res.redirected === true,
          headers: headersObject(res.headers),
          body: bodyReader(bytes)
        });
      }, function (err) {
        var e = (err instanceof Error) ? err : new Error(String(err && err.message ? err.message : err));
        var msg = typeof e.message === 'string' ? e.message : '';
        if (msg.indexOf('TIMEOUT:') === 0 || msg.indexOf('ABORTED:') === 0) e.name = 'AbortError';
        reject(e);
      });
    });
  };
})();
"""

        /** (filename, source) of the host glue — evaluated before every bundle. */
        val GLUE: Pair<String, String> = "<birr-host-glue>" to GLUE_SOURCE

        private val MOUNT_SCRIPT = """
(function () {
  if (typeof BirrApp === 'undefined' || typeof BirrApp.mount !== 'function') {
    birrHost.event('imuslim.mount-failed',
      JSON.stringify({ reason: 'the app bundle did not define BirrApp.mount' }));
    return;
  }
  try {
    BirrApp.mount(birrHost);
    birrHost.event('imuslim.mounted', '{}');
  } catch (err) {
    birrHost.event('imuslim.mount-failed',
      JSON.stringify({ reason: String(err && err.message ? err.message : err) }));
  }
})();
""".trimIndent()
    }
}
