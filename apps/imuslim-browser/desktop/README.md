# IMuslim Browser — Desktop native shell (Edition A)

BismiLLAH Ar-Rahman Ar-Raheem.

This directory is the complete Gradle project for the DESKTOP native shell of
IMuslim Browser (Edition A) — Windows, Linux, macOS. It is a fully-fledged
native application: rendering is 100% Swing (real `javax.swing` widgets),
scripting runs in a real standalone QuickJS interpreter compiled from
unpatched upstream C sources through JNI, and transport uses Java 17's
`java.net.http.HttpClient` with the platform's audited TLS stack. There is NO
WebView anywhere in this project: no WebView2, no WebKitGTK, no JavaFX Web
view, no `JEditorPane`/`HTMLEditorKit` (an HTML renderer is a web renderer by
another name), and no browser-embedded JS VM. BirrStack's stock
`HeadlessWebViewEngine` is deliberately absent and must never be
reintroduced (a WebView is a WebView even headless). Rendering is
JPanel/JLabel/JTextField/JButton/JScrollPane/JList — nothing else.

## Architecture at a glance

```
+--------------------------------------------------------------------+
| Main.kt (native shell, browser chrome)                              |
|   1. integrity gate: re-hashes every staged resource against        |
|      resources/integrity-manifest.json; refuses to boot on any      |
|      mismatch (honest failure window, no mock fallback)             |
|   2. loads libbirrquickjs (NativeLibLoader; classpath extraction    |
|      fallback for jpackage images)                                  |
|   3. SwingRenderer -> REAL Swing components (patch protocol)        |
|   4. QuickJsHost (JNI: libbirrquickjs = vendored upstream QuickJS   |
|      + birr_quickjs_jni.c) evaluates, on one engine thread:         |
|        - <birr-host-glue>       (globals: fetch/timers/console/     |
|                                  AbortController + flat birrHost)   |
|        - resources/birr-engine.js  (BirrBrowserEngine bundle)       |
|        - resources/imuslim-app.js  (BirrStack app bundle, CI)       |
|        - BirrApp.mount(birrHost)                                    |
|   5. address bar (Enter / Go) -> BirrApp.navigate(url)              |
|   6. Swing events -> BirrApp.onEvent({"target","type","value"})     |
|   7. birrHost.patch -> EDT -> SwingRenderer.applyPatches            |
|   8. window close -> engine shutdown + dispose                      |
+--------------------------------------------------------------------+
```

- `SwingRenderer.kt` — the desktop implementation of the BirrStack NativeDOM
  patch protocol: the SAME contract the Android `BirrNativeRuntime`
  (android.view widgets) and the iOS `Renderer.swift` (UIKit views)
  implement, and the same the BirrStack executable spec
  (`packages/birrstack-native/src/renderer`) conformance-tests. Patches:

  ```
  { op: "setRoot",  node: ViewNode }
  { op: "setProps", path: number[], props: object }
  { op: "replace",  path: number[], node: ViewNode }
  { op: "insert",   path: number[], node: ViewNode }
  { op: "remove",   path: number[] }
  { op: "move",     path: number[], from: number, to: number }
  ```

  (paths address CHILDREN; move's path addresses the PARENT container —
  exactly the semantics of the BirrStack `apply.ts` executable spec).
  Materialization is real Swing: view->JPanel/RoundedPanel, text->JLabel /
  wrapped JTextArea (plain text only), input->JTextField/JPasswordField/
  JTextArea, button->JButton, scroll->JScrollPane, list->JList (text
  children) with a column-panel fallback, image->ImageIcon (data: URI or
  ImageIO). NO JEditorPane, NO HTMLEditorKit, NO HTML of any kind.
- `QuickJsHost.kt` — the ONLY channel between JS and the platform. One
  process, one JS VM, one engine thread (16 MB JVM stack; QuickJS capped at
  6 MB). Cross-thread entries (events, eval, timers, fetch completions) only
  enqueue into the C-side queue; the C host calls this class's public
  callbacks back on the engine thread; patches hop to the EDT.
- `birr_quickjs_jni.c` — the JNI host: embeds upstream QuickJS, injects the
  `birrHost` object, resolves `httpFetch` promises, runs a timer wheel, and
  bridges UTF-8/UTF-16 (Arabic corpora survive the boundary byte-exact).
  quickjs-libc is deliberately NOT linked: the JS side has no std/os
  surface. See `src/main/cpp/QUICKJS-BUILD.md` for the exact vendored file
  list, the pinned commit, the sha256 verification CI performs, and the
  measured build flags (GCC-family compilers only; MSVC is not used because
  upstream QuickJS relies on GCC extensions).
- `HostStorage.kt` — birrHost.storage backend: a single JSON file
  (`~/.imuslim-browser/host-storage.json`, path overridable via
  `java.util.prefs`) with atomic temp-file+rename writes; keys returned in
  BINARY order, matching the documented `storageKeys(prefix)` contract.
- `Integrity.kt` — the startup integrity gate (same model as the Android
  `AssetManifestTest` gate and the iOS gate): every manifest entry is
  re-hashed from the classpath at every boot; any mismatch is an honest
  failure window. No mock fallback, no "continue anyway".
- `NativeLibLoader.kt` — loads `birrquickjs`: `System.loadLibrary` under
  `gradle run` / jpackage, or classpath extraction
  (`natives/<os>-<arch>/`) to `~/.imuslim-browser/natives/` inside jpackage
  images. Both failing is an honest failure window — never a WebView
  substitute.

## The BirrApp contract (documented API the app bundle must satisfy)

`resources/imuslim-app.js` is produced by the BirrStack compiler from
`apps/imuslim-browser/app` and MUST define a single global object `BirrApp`
with exactly this contract. The shell calls it; the app calls back into the
shell only through `birrHost`. This is the SAME contract the Android shell
documents (apps/imuslim-browser/android/README.md) — one app bundle runs on
every shell unchanged.

| Member | Signature | Called by | Purpose |
|---|---|---|---|
| `BirrApp.mount` | `mount(host: object)` | Main.kt, once after both bundles are evaluated | Boots the app, receives the host object, renders the first patch tree through `host.patch(...)`. |
| `BirrApp.navigate` | `navigate(url: string)` | Main.kt for every address-bar navigation (Enter or Go) | Navigates the browser surface to `url` exactly as if entered in the address bar; fetches through `birrHost.httpFetch` (platform TLS), parses with BirrBrowserEngine, emits patches. |
| `BirrApp.onEvent` | `onEvent(eventJson: string)` | Main.kt for every native UI event | Receives a JSON string `{"target":string,"type":string,"value":string|null}` from the Swing view tree (presses, long presses, text input, submits, focus changes, list selections). |
| `BirrApp.openApp` | `openApp(name: string)` | the app layer itself (via its own event routing after `onEvent`) | Opens one of the Islamic suite surfaces. The shell does not call it directly; it is part of the contract so any shell (Android, this one, iOS) can drive it uniformly. |

The suite applications that `openApp` must accept (exact names):

`Quran`, `Hadith`, `Adhkar`, `Salah`, `Khatm`, `Azm`, `Hijri`, `Qibla`,
`Notes`, `Todo`, `Search`.

- Quran and Hadith read the real bundled corpora
  (`resources/quran/*.json`, `resources/hadith/*.json` — pinned in the
  integrity manifest; 114 surahs / 6236 ayat Uthmani, Sahih al-Bukhari,
  Sahih Muslim), through `birrHost.readAsset`. No mock data anywhere.
- Adhkar, Salah (+ Iqamah), Khatm, Azm, Hijri, Qibla are computed from real
  algorithms and user state in host storage — never hardcoded result tables.
- Notes, Todo persist in `birrHost.storage` (JSON-file backed).
- Search operates over the bundled corpora and engine index.

### The `birrHost` object (host bindings injected by the JNI host)

`birr_quickjs_jni.c` injects `globalThis.birrHost` at runtime creation; the
host glue (evaluated before every bundle) adds the platform globals and the
android-compatible flat aliases. Surface:

| Method | Description |
|---|---|
| `birrHost.httpFetch(url, options) -> Promise` | Real HTTP fetch over `java.net.http.HttpClient` (platform audited TLS, Core_Working_Protocol 3.10). Resolves `{status, statusText, headers, bodyBase64, finalUrl, redirected}`; rejects with an Error whose message is `CODE: detail` (`NETWORK`, `TIMEOUT`, `TLS`, `INVALID_URL`, `INVALID_METHOD`, `INVALID_HEADER`, `BODY_TOO_LARGE`). Methods GET/HEAD/POST only; redirects stay MANUAL (Redirect.NEVER — the engine drives its own redirect policy hop by hop); no cookies are stored or sent; body size capped (16 MiB default). |
| `birrHost.patch(json)` | Applies a BirrStack patch JSON to the Swing view tree (EDT). |
| `birrHost.event(name, payloadJson)` | Emits a host event to the shell (e.g. the mount lifecycle events `imuslim.mounted` / `imuslim.mount-failed`). |
| `birrHost.now() -> number` | Wall-clock epoch milliseconds. |
| `birrHost.log(message)` | Logs to the shell log (stdout, prefixed `[birr]`). |
| `birrHost.readAsset(name) -> string|null` | Reads a verified staged resource (`birr-engine.js`, `quran/...`, `hadith/...`); path traversal refused. |
| `birrHost.storage.get/set/remove/keys` (+ flat aliases `storageGet/storageSet/storageDelete/storageKeys`) | JSON-file backed persistent store (atomic writes, BINARY key order). |
| `birrHost.clipboard.read/write` | System clipboard via `java.awt.datatransfer`. |
| `birrHost.timers.setTimeout/setInterval/clearTimeout/clearInterval` | Real timer scheduling (Java scheduler -> C timer wheel); also installed as the global `setTimeout` family. |
| `birrHost.encodeUtf8(s) / decodeUtf8(buffer)` | UTF-8 boundary helpers over the injected TextEncoder/TextDecoder. |
| `birrHost.capabilities / birrHost.isCapabilityGranted(name)` | The deny-by-default allowlist (`network`, `storage`, `events` — the same set the Android shell declares in `assets/birr/app.json`). |
| `globalThis.fetch(url, options)` | WHATWG-shaped adapter over `birrHost.httpFetch` (the engine bundle calls it): `{status, statusText, headers{get,forEach}, body stream, url}`, honoring `signal` aborts. |
| `globalThis.AbortController`, `globalThis.console` | Minimal AbortController (the engine's per-hop timeout depends on it) and console backed by `birrHost.log`. |
| `globalThis.TextEncoder / TextDecoder` | Injected by the C host (full UTF-8 <-> UTF-16, surrogate pairs included). |

## Staged assets and the integrity manifest

`apps/imuslim-browser/scripts/build-desktop-assets.sh` (executed at staging
time, not at build time) stages into `resources/`:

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

`Main.kt` re-verifies every manifest entry against the classpath resources at
every startup and refuses to boot on any mismatch. The staged resources are
COMMITTED (they are the supply-chain contract), exactly like the Android
shell's staged assets.

## Building

Requirements: JDK 17+ (jpackage ships with it), CMake 3.16+, and on Linux a
C compiler; on Windows MinGW-w64 gcc (MSVC is not supported by upstream
QuickJS); on macOS the Xcode command line tools. The vendored QuickJS sources
in `src/main/cpp/quickjs/` are required — see `QUICKJS-BUILD.md` (CI vendors
them automatically at the pinned commit).

```sh
# stage assets (from the repository root; already committed in this tree)
apps/imuslim-browser/scripts/build-desktop-assets.sh

# build the jar + JNI library, then run
cd apps/imuslim-browser/desktop
gradle --no-daemon run

# installers for the CURRENT platform (CI runs this per matrix OS)
gradle --no-daemon jpackageAll          # windows: exe / linux: AppImage / macos: dmg

# per-type tasks
gradle --no-daemon jpackageWin          # exe (WiX required on the build host)
gradle --no-daemon makeAppImage -Pbirr.appimagetool=/path/appimagetool-x86_64.AppImage
gradle --no-daemon jpackageMacDmg       # dmg (iconutil converts the PNG)
```

Linux AppImage: the Gradle build assembles the AppDir (AppRun, .desktop,
icon) around the jpackage app-image and runs `appimagetool`; CI downloads
the pinned appimagetool release binary and sets `APPIMAGE_EXTRACT_AND_RUN=1`
(runners have no FUSE).

No credential, token, or signing material is hardcoded anywhere in this
repository, ever (Amanah). Windows Authenticode signing, when configured in
CI, uses only the documented secrets and signs the CI-produced exe; without
those secrets the exe is honestly unsigned.

CI (`.github/workflows/release-desktop.yml`) does the whole pipeline per OS:
vendor QuickJS at the pinned commit (sha256 table parsed from
QUICKJS-BUILD.md) -> stage assets (engine + corpora + optional CI-built app
bundle) -> `gradle jpackageAll` -> per-OS artifacts + SHA256SUMS -> GitHub
Release on `v*` tags.

## Honest status (Amanah ledger)

- Authored in a sandbox with JDK 21 (headless) and gcc but NO display, NO
  Gradle distribution, and NO Windows/macOS hosts. What was MEASURED here:
  the full JNI library (upstream QuickJS at the pinned commit +
  `birr_quickjs_jni.c`) compiles and links on Linux gcc with zero warnings
  from our C source, and `nm` confirms every `Java_com_imuslim_...` export
  the Kotlin declares; the staged assets self-verify against the committed
  integrity manifest; both workflow YAMLs parse.
- What is CI-PRODUCED ONLY and must come from the `release-desktop` gate
  before any release claims it: the Swing window behavior, the jpackage
  exe/AppImage/dmg installables, the Windows (MinGW) and macOS JNI binaries,
  end-to-end navigation over real TLS. The shell shows honest failure
  windows wherever a claim cannot be made (missing bundle, missing native
  library, integrity mismatch) — it never fakes a working surface.
- `imuslim-app.js` is produced by the BirrStack compiler in CI. A build
  without it boots the verified engine and shows the honest missing-bundle
  screen; no bundle is ever invented.
- The status line of truth: everything in this directory is code and
  contracts; every runnable claim above either was executed in this sandbox
  (C compile/link, asset verification) or is explicitly marked CI-produced.

SubhaanALLAAH wa bihamdih, SubhaanALLAAHil-'Azeem, AlhamduLiLLAH, Laa ilaaha
illa-ALLAH, wa ALLAHU AKBAR, walaa hawla walaa quwwata illaa biLLAAH.
Astaghfirullaaha wa atoobu ilayh.
