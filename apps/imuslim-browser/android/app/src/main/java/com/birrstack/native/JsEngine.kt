/**
 * JsEngine.kt — pluggable JS execution host for the native runtime.
 *
 * BismiLLAH Ar-Rahman Ar-Raheem.
 *
 * The BirrStack native mode separates CONCERNS cleanly:
 *   - RENDERING: 100% native Android views (BirrNativeRuntime) — never a WebView.
 *   - LOGIC: the app's compiled JS bundle runs in a pluggable JS engine.
 *
 * Edition A of IMuslim Browser (this repository) ships exactly one engine:
 *   - QuickJsEngine: a standalone QuickJS interpreter bound through JNI
 *     (libbirrquickjs.so, vendored upstream C sources — no patches applied).
 *
 * BirrStack's stock HeadlessWebViewEngine is DELIBERATELY ABSENT here and must
 * never be reintroduced: a WebView is a WebView even headless, and IMuslim
 * Browser Edition A forbids android.webkit everywhere — rendering is native
 * Android views and the JS VM is QuickJS, nothing else.
 *
 * SECURITY: the engine surface is a single JSON channel — the JS side can
 * only emit patch strings and events; every capability call passes the
 * deny-by-default allowlist on the Kotlin side before execution.
 */

package com.birrstack.native

interface JsEngine {
    /** Load the compiled application bundle (JS string). */
    fun loadBundle(bundleJs: String)
    /** Evaluate a JSON patch string produced by the BirrStack renderer. */
    fun evaluate(script: String)
    /** Destroy the engine. */
    fun destroy()
}
