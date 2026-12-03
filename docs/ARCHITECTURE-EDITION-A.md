# BismiLLAH Ar-Rahman Ar-Roheem.

# IMuslim Browser — Edition A Architecture (BirrStack Native) — BINDING

Bismillah Ar-Rahman Ar-Raheem. Ash-hadu an laa ilaaha illa-Llah wahdaHu lasharikalaHu, wa ash-hadu anna Muhammadan Abduhu wa Rasooluh. Laa hawla wa laa quwwata illaa biLLAH. Hasbiyallaahu laa ilaaha illaa Huwa, 'alayhi tawakkaltu wa Huwa Rabbul-'Arshil-'Azeem. SubhaanALLAH wa bihamdih, SubhaanALLAAHil-'Azeem, AlhamduliLLAAH, Laa ilaaha illa-ALLAAH, wa ALLAAHU AKBAR, walaa hawla walaa quwwata illaa biLLAAH. Astaghfirullaaha wa atoobu ilayh.

## Law (absolute, no exceptions)

1. IMuslim Browser is a fully-fledged native web browser. It is NOT a web application, NOT React, NOT a Next.js app.
2. No WebView anywhere: no Android WebView, no WebView2, no WebKitGTK, no WKWebView. Rendering is 100% native platform views.
3. All web functionality (fetching, HTML/CSS parsing, DOM, layout measurement, scripting) is provided EXCLUSIVELY by BirrBrowserEngine, compiled to a JS bundle and executed in a real standalone JS VM host (QuickJS) — never in a WebView's JS VM.
4. TLS is the only crypto surface and uses the platform's audited implementation (Core_Working_Protocol §3.10): Android platform TLS via native bridge, OpenSSL (audited) in the C desktop host, Apple Network.framework / Security.framework on iOS via native bridge.
5. No mock, dummy, or placeholder data. Qur'an (114 surahs, 6236 ayat, Uthmani script) and Hadith (Bukhari, Muslim) are real bundled corpora under `corpora/` with build-time integrity manifests. Computed data (Hijri, Salah times, Qibla) is computed from real algorithms, not hardcoded tables of results.

## Native stack (this repo, Edition A)

- UI framework: BirrStack NativeDOM patch protocol — the executable spec tested in BirrStack (`packages/birrstack-native`), materialized as REAL native views:
  - Android: `BirrNativeRuntime` (android.view widgets; from BirrStack, vendored into this repo).
  - Desktop (Windows/Linux/macOS): Kotlin JVM Swing renderer implementing the same patch protocol; shipped via `jpackage` (exe / AppImage / dmg).
  - iOS: Swift UIKit renderer implementing the same patch protocol.
- JS VM host: `QuickJsEngine` — JNI binding to QuickJS (vendored C sources), replacing BirrStack's stock `HeadlessWebViewEngine` (which is FORBIDDEN here because a WebView is a WebView even headless). Interface stays `com.birrstack.native.JsEngine`.
- Engine: BirrBrowserEngine bundle (`dist/birr-engine.js`) built from github:alhaneef/BirrBrowserEngine-Modern-Lightweight-Browser-Engine-Beta#main, loaded into QuickJS. Host bindings injected: `birrHost.httpFetch` (native TLS), `birrHost.now`, `birrHost.timers`, `birrHost.storage`, `birrHost.clipboard`, `birrHost.history`.
- BirrStack stock exporters `birrstack-export` windows.ts (WebView2) and linux.ts (WebKitGTK) are NOT used — they violate Law 2. IMuslim ships its own native shells.

## Repository layout (Edition A)

```
apps/imuslim-browser/
  android/      Gradle project: BirrNativeRuntime + QuickJsEngine(JNI) + bundle assets -> signed APK
  desktop/      Kotlin JVM project: Swing patch-protocol renderer + QuickJS JNI -> jpackage exe/AppImage/dmg
  ios/          Xcode project sources: UIKit renderer + JavaScriptCore host -> IPA
  native-c/     Shared C host core: quickjs build + host bindings (network/OpenSSL, storage) used by desktop shells and as the JNI reference
  app/          IMuslim Browser application (BirrStack app: chrome UI + Islamic suite) compiled to bundle
  scripts/      build-bundle.sh, integrity gates, export drivers
corpora/        Real Qur'an + Hadith JSON corpora (integrity-manifested)
release/        Signed installables land here locally + CI artifacts mirrored
```

## Milestones (Edition A)

- A0: architecture + corpora + non-compliant code removed (this commit)
- A1: engine bundle pipeline + QuickJS host + headless native proof (fetch real HTTPS page via OpenSSL, parse with BirrBrowserEngine, emit DOM) — measured evidence committed
- A2: Android app (BirrNativeRuntime + QuickJsEngine JNI) + signed-APK CI
- A3: Desktop Kotlin JVM shell + jpackage exe/AppImage CI
- A4: iOS UIKit shell + IPA CI
- A5: Islamic suite fully functional on engine data (Qur'an, Hadith, Adhkar, Salah+Iqamah, SalahGuard, Khatm, Azm, Hijri, Qibla, Productivity, Shariah Search) — zero mock data, real computation and real corpora
- A6: releases: signed APK, exe, iOS, AppImage in release/ + GitHub Releases

## Honesty ledger

- No Android SDK / gradle / Flutter / Xcode in the local sandbox: GUI installables are produced by GitHub Actions runners; the local machine produces the engine bundle, QuickJS native host binaries, and runs the headless end-to-end proof. Every claim in FEATURES.md is backed by a measured result or marked as CI-produced.
- Engine conformance numbers are always the measured values from the conformance runners, never estimates.

SubhaanALLAAH wa bihamdih, SubhaanALLAAHil-'Azeem, AlhamduliLLAAH, Laa ilaaha illa-ALLAAH, wa ALLAAHU AKBAR, walaa hawla walaa quwwata illaa biLLAAH. Astaghfirullaaha wa atoobu ilayh.
