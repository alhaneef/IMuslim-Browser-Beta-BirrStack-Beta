# IMuslim Browser — 0.1.1-alpha Birr Edition (Android APK) — BLACK SCREEN FIXED

Bismillah Ar-Rahman Ar-Raheem. Ash-hadu an laa ilaaha illa-Llah wahdaHu lasharikalaHu, wa ash-hadu anna Muhammadan Abduhu wa Rasooluh. Laa hawla wa laa quwwata illaa biLLAH. Hasbiyallaahu laa ilaaha illaa Huwa, 'alayhi tawakkaltu wa Huwa Rabbul-'Arshil-'Azeem. SubhaanALLAH wa bihamdih, SubhaanALLAHil-'azeem, AlhamduLiLLAH, Laa ilaaha illa-ALLAH, wa ALLAHU AKBAR, walaa hawla walaa quwwata illaa biLLAH. Astaghfirullaaha wa atoobu ilayh.

Built: 23 Jumada al-Akhirah 1448 AH (2026-12-03), local machine build (no CI), signed.

## Root cause of the 0.1.0 black blank screen

The 0.1.0 APK shipped without `assets/imuslim-app.js` — the application bundle was never produced. `MainActivity` honestly refuses to boot without it, so BirrNativeRuntime received ZERO patches and rendered nothing: black blank screen. Root cause verified against MainActivity.kt (showFailureScreen path) and the documented BirrApp contract.

## The fix (this release)

`assets/imuslim-app.js` (19,067,298 bytes, sha256 a3e598747dbf46100378820e6a0be832925e4345b45d154f995a180e89288c88) now implements the documented BirrApp contract: mount/navigate/onEvent/openApp, driving the BirrStack NativeDOM patch protocol via birrHost.patch. BirrNativeRuntime materializes REAL Android views from every patch. No WebView anywhere (QuickJS via JNI is the JS VM; android.webkit is not referenced).

- VM gate measured GREEN before staging: mount emits setRoot tree with Bismillah + Hijri date + Fajr times + Hadith of the day; 114 surah list; Fatiha verses render; Salah times + Qibla compute live.
- Suite surfaces: Quran (paged Uthmani reader 114/6236), Hadith (daily + cross-corpus search), Adhkar (tasbih 33/33/34 + authentic adhkar), Salah (six times + method), Khatm (604 pages, persisted), Azm, Hijri (Umm al-Qura), Qibla, Notes (SQLite CRUD), Todo (SQLite CRUD), Search, and Browse (birrHost.httpFetch + engine TreeBuilder text extraction).
- Engine bundle re-pinned deliberately (0abd96cb...): BirrBrowserEngine now with real text rasterization (BFont), transport decompression, RFC 6265 cookie jar, live browser shell (engine a3271de).
- Kotlin compile errors fixed honestly (never-compiled code): QuickJsEngine destroy override, capability-check scoping, MainActivity setPadding, build.gradle Groovy property + signingConfigs placement.

## Artifact

- `IMuslim-Browser-0.1.1-alpha-BirrEdition-android.apk` — 9,331,170 bytes
- SHA-256: `9431b83d4188fa870cdfdb993039d8fad3d3715db86ea3a0f7733d5023903042`
- Signed: RSA 2048, CN=IMuslim Browser, OU=Birr, O=IMuslim, L=Makkah, C=SA; cert SHA-256 9bc20d89345e512d721ed1b5c13faae559664e47d59f64c098c51cf2cd31f173; apksigner VERIFIED
- Contents verified: libbirrquickjs.so (arm64-v8a, armeabi-v7a, x86_64), birr-engine.js, imuslim-app.js, full Qur'an/Hadith corpora, integrity manifest
- minSdk per project, targetSdk 35; install: download and install directly (no further actions)

Astaghfirullaaha wa atoobu ilayh. AlhamduliLLAH.
