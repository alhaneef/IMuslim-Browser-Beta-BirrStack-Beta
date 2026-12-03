# IMuslim Browser — Android native shell (Edition A)

BismiLLAH Ar-Rahman Ar-Raheem.

This directory is the complete Gradle project for the ANDROID native shell of
IMuslim Browser (Edition A). It is a fully-fledged native application: rendering
is 100% real Android views, scripting runs in a real standalone QuickJS
interpreter through JNI, and transport uses the Android platform's audited TLS
stack. There is NO WebView anywhere in this project — `android.webkit` is not
referenced by any file here, neither for rendering nor as a JS VM. BirrStack's
stock `HeadlessWebViewEngine` is deliberately absent and must never be
reintroduced (a WebView is a WebView even headless).

## Architecture at a glance

```
+--------------------------------------------------------------+
| MainActivity (native shell)                                   |
|   1. integrity gate: re-hashes every staged asset against     |
|      assets/integrity-manifest.json; refuses to start on any  |
|      mismatch (honest failure screen, no mock fallback)       |
|   2. reads the deny-by-default capability allowlist from      |
|      assets/birr/app.json                                     |
|   3. BirrNativeRuntime -> REAL android.view widgets           |
|   4. QuickJsEngine (libbirrquickjs.so = vendored upstream     |
|      QuickJS + birr_jni.c JNI host) evaluates:                |
|        - assets/birr-engine.js   (BirrBrowserEngine bundle)   |
|        - assets/imuslim-app.js   (BirrStack app bundle, CI)   |
|        - BirrApp.mount(birrHost)                              |
|   5. ACTION_VIEW http/https intents -> BirrApp.navigate(url)  |
|   6. native UI events -> BirrApp.onEvent(json)                |
|   7. onDestroy -> engine.destroy()                            |
+--------------------------------------------------------------+
```

- `com.birrstack.native.BirrNativeRuntime` — vendored VERBATIM from
  BirrStack `packages/birrstack-native/kotlin/.../BirrNativeRuntime.kt`
  (byte-identical; verified by diff at vendoring time). It applies the
  BirrStack NativeDOM patch protocol to real Android views.
- `com.birrstack.native.JsEngine` — the pluggable engine interface
  (interface only).
- `com.birrstack.native.QuickJsEngine` — the ONLY engine shipped: QuickJS
  through JNI. Single JS thread (`BirrJsThread`), IO executor for fetches,
  main-thread patch delivery. Storage is a real SQLite database
  (`android.database.sqlite`, `birr_host_storage.db`). Every capability
  crossing the JS boundary is checked against the allowlist read from
  `assets/birr/app.json` (deny-by-default).
- `app/src/main/cpp/birr_jni.c` — the JNI host. Exposes `__birrNativeHost`
  to QuickJS and resolves promises for `httpFetch`. See
  `app/src/main/cpp/QUICKJS-VENDOR.md` for the exact upstream QuickJS files
  CI must vendor (pinned commit + sha256 table; sources are staged fresh in
  CI, never committed).

## The BirrApp contract (documented API the app bundle must satisfy)

`assets/imuslim-app.js` is produced by the BirrStack compiler from
`apps/imuslim-browser/app` and MUST define a single global object `BirrApp`
with exactly this contract. The shell calls it; the app calls back into the
shell only through `birrHost`.

| Member | Signature | Called by | Purpose |
|---|---|---|---|
| `BirrApp.mount` | `mount(host: object)` | MainActivity, once after both bundles are evaluated | Boots the app, receives the host object, renders the first patch tree through `host.patch(...)`. |
| `BirrApp.navigate` | `navigate(url: string)` | MainActivity for every ACTION_VIEW http/https intent (external links, other apps, user-typed intents) | Navigates the browser surface to `url` exactly as if entered in the address bar; fetches through `birrHost.httpFetch` (platform TLS), parses with BirrBrowserEngine, emits patches. |
| `BirrApp.onEvent` | `onEvent(eventJson: string)` | MainActivity for every native UI event | Receives a JSON string `{"target":string,"type":string,"value":string|null}` from the native view tree (taps, text input, scrolls). |
| `BirrApp.openApp` | `openApp(name: string)` | the app layer itself (via its own event routing after `onEvent`) | Opens one of the Islamic suite surfaces. The shell does not call it directly; it is part of the contract so any shell (this one, desktop, iOS) can drive it uniformly. |

The suite applications that `openApp` must accept (exact names):

`Quran`, `Hadith`, `Adhkar`, `Salah`, `Khatm`, `Azm`, `Hijri`, `Qibla`,
`Notes`, `Todo`, `Search`.

- Quran and Hadith read the real bundled corpora (`assets/quran/*.json`,
  `assets/hadith/*.json` — pinned in the integrity manifest; 114 surahs /
  6236 ayat Uthmani, Sahih al-Bukhari, Sahih Muslim). No mock data anywhere.
- Adhkar, Salah (+ Iqamah), Khatm, Azm, Hijri, Qibla are computed from real
  algorithms and user state in host storage — never hardcoded result tables.
- Notes, Todo persist in `birrHost.storage` (SQLite-backed).
- Search operates over the bundled corpora and engine index.

### The `birrHost` object (host bindings injected by QuickJsEngine)

QuickJsEngine evaluates its host glue BEFORE the bundles, installing
`globalThis.birrHost` from raw JNI functions. Surface:

| Method | Description | Capability |
|---|---|---|
| `birrHost.httpFetch(url, optionsJson) -> Promise` | Real HTTPS fetch over `HttpURLConnection` (platform audited TLS, Core_Working_Protocol 3.10). Resolves `{status, statusText, headers, body:ArrayBuffer, bodyText, finalUrl, redirected}`; rejects with `{code, message}`. Methods GET/HEAD/POST only; engine redirect policy (max hops, POST->GET on 301/302/303, credential stripping cross-origin). | `network` |
| `birrHost.now() -> number` | Wall-clock epoch milliseconds. | (always) |
| `birrHost.log(message)` | Logs to the platform log. | (always) |
| `birrHost.patch(json)` | Applies a BirrStack patch JSON to the native view tree (main thread). | (always) |
| `birrHost.event(name, payloadJson)` | Emits a host event to the shell. | `events` |
| `birrHost.storageGet(key) -> string|null` | SQLite-backed persistent read. | `storage` |
| `birrHost.storageSet(key, value)` | SQLite-backed persistent write. | `storage` |
| `birrHost.storageDelete(key)` | SQLite-backed persistent delete. | `storage` |
| `birrHost.storageKeys(prefix) -> string[]` | Prefix-filtered key list (BINARY collation). | `storage` |
| `birrHost.encodeUtf8(s) / decodeUtf8(buffer)` | UTF-8 boundary helpers. | (always) |
| `birrHost.capabilities -> string[]` / `birrHost.isCapabilityGranted(name)` | Introspection of the deny-by-default allowlist. | (always) |

Timers: `setTimeout/setTimeout`-style scheduling is provided by the engine
host (`birr_jni.c` timer wheel + `QuickJsEngine` pump) so `Promise`
resolution and delayed work run without any WebView event loop.

## Staged assets and the integrity manifest

`scripts/build-android-assets.sh` (repo root: `apps/imuslim-browser/scripts/`)
stages into `app/src/main/assets/`:

- `birr-engine.js` — the BirrBrowserEngine bundle
  (`BirrBrowserEngine-Modern-Lightweight-Browser-Engine-Beta/dist/birr-engine.js`).
- `quran/chapters.json`, `quran/uthmani.json` — from `corpora/quran/`.
- `hadith/bukhari.json`, `hadith/muslim.json` — from `corpora/hadith/`.
- `imuslim-app.js` — OPTIONAL, passed via `BIRR_APP_BUNDLE` when the
  BirrStack compiler output is available (CI).
- `integrity-manifest.json` — generated: path -> sha256 + byte size for every
  staged file; the engine bundle and corpora entries are PINNED (the script
  fails if the files drift from the committed pins), the app bundle entry is
  appended unpinned at staging time.

`MainActivity` re-verifies every manifest entry against the installed APK
assets at every startup and refuses to start on any mismatch. The committed
`assets/birr/app.json` is the bundle descriptor (capabilities:
`network`, `storage`, `events` — deny-by-default).

## Building

Requirements: JDK 17, Android SDK (platform 35, build-tools), NDK
`26.1.10909125`, CMake `3.22.1`, Gradle 8.9, and the vendored QuickJS sources
in `app/src/main/cpp/quickjs/` (see `QUICKJS-VENDOR.md` — CI vendors them
automatically; for a local build run the clone/copy step from that document).

```sh
# stage assets (from the repository root)
apps/imuslim-browser/scripts/build-android-assets.sh

# build
cd apps/imuslim-browser/android
gradle --no-daemon :app:assembleRelease :app:bundleRelease
```

Release signing comes ONLY from the environment: `BIRR_KEYSTORE_PATH`,
`BIRR_KEYSTORE_PASSWORD`, `BIRR_KEY_ALIAS`, `BIRR_KEY_PASSWORD`. No credential
is hardcoded anywhere in this repository, ever (Amanah). Without those
variables `assembleRelease` produces an unsigned APK.

CI (`.github/workflows/release-android.yml`) does the whole pipeline:
vendor QuickJS at the pinned commit -> stage assets -> JVM unit test
(`AssetManifestTest`) -> `./gradlew assembleRelease bundleRelease` with the
keystore decoded from the `BIRR_KEYSTORE_BASE64` secret -> SHA256SUMS ->
GitHub Release on `v*` tags.

## Honest status (Amanah ledger)

- Authored without a local Android SDK/NDK in the authoring sandbox; the
  Kotlin/C sources are written against the pinned toolchain versions above
  and the JNI C host was compile+link-verified on Linux gcc against real JNI
  and QuickJS headers. Device/emulator behavior claims are CI-produced only
  and must come from the `release-android` workflow gate before any release
  claims them.
- `app/src/test/java/com/imuslim/browser/AssetManifestTest.java` is a JVM
  (JUnit 4) test: it verifies the committed integrity manifest against the
  staged asset files in the working tree. It is CI-runnable with no device
  and no emulator; it is honestly a build-tree integrity gate, not a device
  conformance suite.

SubhaanALLAAH wa bihamdih, SubhaanALLAAHil-'Azeem, AlhamduLiLLAH, Laa ilaaha
illa-ALLAH, wa ALLAHU AKBAR, walaa hawla walaa quwwata illaa biLLAAH.
Astaghfirullaaha wa atoobu ilayh.
