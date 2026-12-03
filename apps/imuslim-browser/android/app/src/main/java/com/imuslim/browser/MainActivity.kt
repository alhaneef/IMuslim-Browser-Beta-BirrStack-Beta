/**
 * MainActivity.kt — IMuslim Browser Android shell (Edition A).
 *
 * BismiLLAH Ar-Rahman Ar-Raheem.
 *
 * Boot sequence, in order, each step failing fast and honestly (no mock
 * fallback, no WebView, ever):
 *
 *   1. INTEGRITY GATE: every staged asset is re-hashed at startup and compared
 *      against assets/integrity-manifest.json (pinned sha256 records). Any
 *      mismatch shows an honest failure screen and the app does not start.
 *   2. BUNDLE DESCRIPTOR: assets/birr/app.json supplies the deny-by-default
 *      capability allowlist ("network", "storage", "events").
 *   3. RENDERER: BirrNativeRuntime materializes REAL Android views inside a
 *      FrameLayout from JSON patches. No android.webkit class is used.
 *   4. ENGINE: QuickJsEngine (libbirrquickjs.so — vendored QuickJS through JNI)
 *      is created, the host glue installs `birrHost`, then:
 *        - assets/birr-engine.js  (BirrBrowserEngine bundle, pinned by manifest)
 *        - assets/imuslim-app.js  (BirrStack app bundle, built by CI)
 *      are evaluated, and `BirrApp.mount(birrHost)` boots the app.
 *   5. EVENTS: UI events from native views flow back to the bundle through
 *      BirrApp.onEvent(...) — gated on the "events" capability.
 *   6. NAVIGATION: ACTION_VIEW http/https intents (external links, other
 *      apps) are forwarded to BirrApp.navigate(url) — the documented shell
 *      contract (see android/README.md).
 *
 * STATUS (Amanah/honesty): authored without a local Android SDK; exercised on
 * the CI emulator gate before any release claims it.
 */

package com.imuslim.browser

import android.app.Activity
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.view.Gravity
import android.view.ViewGroup
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import com.birrstack.native.BirrNativeRuntime
import com.birrstack.native.QuickJsEngine
import org.json.JSONObject
import java.security.MessageDigest

class MainActivity : Activity() {

    private var runtime: BirrNativeRuntime? = null
    private var engine: QuickJsEngine? = null
    private var capabilities: Set<String> = emptySet()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val root = FrameLayout(this)
        setContentView(root)

        // 1. Integrity gate — refuse to start on any pinned-asset mismatch.
        val integrityFailure = verifyIntegrity()
        if (integrityFailure != null) {
            showFailureScreen(integrityFailure)
            return
        }

        // 2. Bundle descriptor — deny-by-default capability allowlist.
        val descriptor: JSONObject = try {
            JSONObject(loadAsset("birr/app.json"))
        } catch (e: Exception) {
            showFailureScreen("Missing or invalid bundle descriptor assets/birr/app.json: ${e.message}")
            return
        }
        capabilities = readCapabilities(descriptor)

        // 3. Native renderer (real Android views) + 4. QuickJS engine host.
        runtime = BirrNativeRuntime(this, root) { event -> dispatchUiEvent(event) }

        val engineInstance = QuickJsEngine(
            context = this,
            capabilities = capabilities,
            onPatch = { json -> runtime?.applyPatches(json) },
            onHostEvent = { _, _ ->
                // Host->app events are surfaced to the bundle through the JS
                // layer (birrHost.event); this sink exists for shell-level
                // diagnostics and stays a no-op by design.
            },
            onEngineError = { message -> showFailureScreen(message) },
        )
        engine = engineInstance

        val engineBundle = try {
            loadAsset("birr-engine.js")
        } catch (e: Exception) {
            showFailureScreen("Engine bundle missing (assets/birr-engine.js): ${e.message}")
            return
        }
        engineInstance.loadBundle(engineBundle)

        // 5. The IMuslim app bundle — built by the BirrStack compiler in CI.
        //    Its loader throws honestly if the asset is absent.
        val appBundle = try {
            loadAsset("imuslim-app.js")
        } catch (e: Exception) {
            showFailureScreen(
                "Application bundle missing (assets/imuslim-app.js). This asset is " +
                    "produced by the BirrStack compiler during the release build " +
                    "(scripts/build-android-assets.sh stages it). Raw error: ${e.message}",
            )
            return
        }
        engineInstance.evaluate(appBundle, "<imuslim-app>")

        engineInstance.evaluate(
            "if (typeof BirrApp === 'undefined') { " +
                "throw new Error('imuslim-app.js must define the global BirrApp object " +
                "(BirrApp.mount/onEvent/navigate/openApp contract — see android/README.md)'); " +
                "} BirrApp.mount(birrHost);",
            "<imuslim-app-mount>",
        )

        // 6. The browser honors external navigation intents (a real browser
        //    contract, not decoration): ACTION_VIEW http/https from other apps.
        handleViewIntent(intent)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        handleViewIntent(intent)
    }

    /**
     * Forwards an http/https ACTION_VIEW target to BirrApp.navigate(url)
     * (the documented BirrApp contract). Non-http schemes are ignored by the
     * shell — the engine transport is http/https only.
     */
    private fun handleViewIntent(intent: Intent?) {
        if (intent?.action != Intent.ACTION_VIEW) return
        val uri: Uri = intent.data ?: return
        val scheme = uri.scheme ?: return
        if (scheme != "http" && scheme != "https") return
        val url = uri.toString()
        engine?.evaluate(
            "if (typeof BirrApp !== 'undefined' && BirrApp.navigate) { BirrApp.navigate(" +
                JSONObject.quote(url) + "); }",
            "<imuslim-navigate>",
        )
    }

    override fun onDestroy() {
        engine?.destroy()
        engine = null
        runtime = null
        super.onDestroy()
    }

    // ---------------- integrity gate ----------------

    /**
     * Returns null when every manifest entry matches the installed asset bytes,
     * otherwise a human-readable failure description. Never silent.
     */
    private fun verifyIntegrity(): String? {
        return try {
            val manifest = JSONObject(loadAsset("integrity-manifest.json"))
            val entries = manifest.getJSONArray("entries")
            for (i in 0 until entries.length()) {
                val entry = entries.getJSONObject(i)
                val path = entry.getString("path")
                val expected = entry.getString("sha256")
                val expectedBytes = entry.optInt("bytes", -1)
                val bytes = try {
                    assets.open(path).use { it.readBytes() }
                } catch (e: Exception) {
                    return "asset missing from this build: $path (staged by scripts/build-android-assets.sh)"
                }
                if (expectedBytes >= 0 && bytes.size != expectedBytes) {
                    return "size mismatch for $path: manifest says $expectedBytes bytes, asset has ${bytes.size}"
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

    private fun readCapabilities(descriptor: JSONObject): Set<String> {
        val declared = LinkedHashSet<String>()
        val caps = descriptor.optJSONArray("capabilities") ?: return declared
        for (i in 0 until caps.length()) {
            val name = caps.optString(i)
            if (name.isNotEmpty()) declared.add(name)
        }
        return declared
    }

    // ---------------- UI event flow (permission-gated) ----------------

    /**
     * Native UI event -> JS. Gated on the "events" capability declared in
     * assets/birr/app.json (deny-by-default) and serialized as a JSON payload
     * through org.json's quote() so no value can break out of the string.
     */
    private fun dispatchUiEvent(event: BirrNativeRuntime.NativeEvent) {
        val currentEngine = engine ?: return
        if (!capabilities.contains("events")) return
        val payload = JSONObject()
        payload.put("target", event.target)
        payload.put("type", event.type)
        payload.put("value", event.value ?: JSONObject.NULL)
        currentEngine.evaluate(
            "if (typeof BirrApp !== 'undefined' && BirrApp.onEvent) { BirrApp.onEvent(" +
                JSONObject.quote(payload.toString()) + "); }",
            "<imuslim-ui-event>",
        )
    }

    // ---------------- honest failure screens (native views only) ----------------

    private fun showFailureScreen(message: String) {
        val screen = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(Color.parseColor("#1F5C45"))
            setPadding(dp(24), dp(24), dp(24), dp(24))
        }
        val title = TextView(this).apply {
            text = getStringResourceByName("integrity_failure_title")
            textSize = 20f
            setTextColor(Color.parseColor("#F4EFE6"))
        }
        val body = TextView(this).apply {
            text = getStringResourceByName("integrity_failure_body") + "\n\n" + message
            textSize = 15f
            setTextColor(Color.parseColor("#E9E2D4"))
        }
        screen.addView(title)
        screen.addView(ScrollView(this).apply {
            addView(body)
        }, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f))
        val root = findViewById<ViewGroup>(android.R.id.content)
        root.removeAllViews()
        root.addView(
            screen,
            FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT,
            ),
        )
        // Keep the engine (if any) alive but idle: no further patches flow.
        android.util.Log.e("IMuslimShell", message)
    }

    private fun getStringResourceByName(name: String): String {
        val id = resources.getIdentifier(name, "string", packageName)
        return if (id != 0) getString(id) else name
    }

    private fun dp(value: Int): Int {
        return (value * resources.displayMetrics.density).toInt()
    }

    // ---------------- assets ----------------

    private fun loadAsset(path: String): String =
        assets.open(path).bufferedReader().use { it.readText() }

    private fun sha256Hex(bytes: ByteArray): String {
        val digest = MessageDigest.getInstance("SHA-256").digest(bytes)
        return digest.joinToString("") { "%02x".format(it) }
    }
}
