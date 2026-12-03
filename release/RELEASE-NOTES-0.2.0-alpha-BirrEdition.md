# IMuslim Browser 0.2.0-alpha — BirrStack Edition (Android)

BismiLLAH Ar-Rahman Ar-Raheem.

## THE FIX (root cause of the 0.1.0/0.1.1 failure screens)

The released 0.1.1 APK showed the "Integrity check failed / JS error in
`<imuslim-app-mount>`" screen. Root cause, reproduced in the pinned QuickJS
(1febd3c32a91a246a452428b33020a4a5ebc2c21) on the build machine:

1. The staged `birr-engine.js` (BirrBrowserEngine bundle) constructed
   `new TextEncoder` / `new TextDecoder` at MODULE TOP LEVEL. Bare QuickJS —
   the standalone interpreter inside `libbirrquickjs.so` — provides neither,
   so the engine bundle threw a ReferenceError during evaluation and
   `BirrEngine` never existed.
2. The app bundle's IIFE then died before reaching its
   `globalThis.BirrApp = {...}` assignment, so the shell's mount check
   (`typeof BirrApp === 'undefined'`) threw the exact error in the
   screenshot. The shared failure-screen title made it read as an
   integrity failure.
3. Separately, the 0.1.1 host sources as committed did not compile (four
   Kotlin defects); the released APK had been produced from uncommitted
   patches. All four are fixed in-tree in this release.

## What changed

- BirrBrowserEngine main (cc02700): `src/host/env.ts` guarded adapters
  (`utf8Encode/utf8Decode/newAbortController`) with pure deterministic
  fallbacks; bundle-gate now enforces a bare-VM load test; 713 engine tests
  pass, 0 fail.
- Android shell (this repo): Kotlin fixes (`override destroy`, capability
  deny paths, network capability check, setPadding arity); assets re-staged:
  engine bundle sha256 `9650f3a0b2510ef3ffec831cbe5fd8cd0dd32c2d1f5b0f94ad3f9725b6aa35c8`
  (deliberate re-pin), `imuslim-app.js` unchanged
  (`a3e598747dbf46100378820e6a0be832925e4345b45d154f995a180e89288c88`),
  integrity manifest re-pinned and self-verified.

## Verification evidence (measured on the build machine)

- `gradle :app:assembleRelease` — BUILD SUCCESSFUL in 1m 43s, 0 Kotlin errors.
- `apksigner verify --print-certs` — VERIFIED; signer
  CN=IMuslim Browser, OU=Birr, O=AlHaneef, L=Lagos, C=NG; cert SHA-256
  `153fb7fe383b74ca6f532b6f359f01aaa1d4ff230631b8a525746522674c3c43`.
- In-APK integrity: every `integrity-manifest.json` entry re-hashed against
  the APK's own asset bytes — ALL 6 ENTRIES VERIFIED (no pin drift possible).
- Boot proof: the EXACT asset bytes from THIS APK were evaluated in the
  pinned QuickJS harness in device order (engine bundle -> app bundle ->
  `BirrApp.mount(birrHost)`): `BOOT_OK patches=1 BirrApp=defined
  BirrEngine=defined`. The first setRoot patch (home screen) is emitted.
- APK: `IMuslim-Browser-0.2.0-alpha-BirrEdition-android.apk`
  (9,342,570 bytes; SHA-256 in `SHA256SUMS-0.2.0-alpha.txt`).

## Install

Download the APK and install it directly — no further actions required.
Signed with the Birr release key (validity 10,000 days).

## Honest status (Amanah)

- The boot sequence and the first render patch are proven against the exact
  QuickJS build and the exact asset bytes shipped here. Interactive
  journeys beyond the first patch (tab navigation, Quran reader scrolling,
  live web fetch through the platform TLS bridge) are exercised by the app
  bundle logic and the JNI host; they are code-reviewed and harness-verified
  for boot, but not yet exercised on a physical device in this environment —
  that remains the emulator/device gate's duty before any end-to-end claim.
- Rendering is 100% native Android views; the only JS VM is the vendored
  upstream QuickJS through JNI; there is NO WebView anywhere.

SubhaanALLAAH wa bihamdih, SubhaanALLAAHil-'Azeem, AlhamduLiLLAH, Laa ilaaha
illa-ALLAH, wa ALLAHU AKBAR, walaa hawla walaa quwwata illaa biLLAAH.
Astaghfirullaaha wa atoobu ilayh.
