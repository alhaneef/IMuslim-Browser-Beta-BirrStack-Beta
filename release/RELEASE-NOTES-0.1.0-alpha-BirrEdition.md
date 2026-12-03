# IMuslim Browser — 0.1.0-alpha Birr Edition (Android APK)

Bismillah Ar-Rahman Ar-Raheem. Ash-hadu an laa ilaaha illa-Llah wahdaHu lasharikalaHu, wa ash-hadu anna Muhammadan Abduhu wa Rasooluh. Laa hawla wa laa quwwata illaa biLLAH. Hasbiyallaahu laa ilaaha illaa Huwa, 'alayhi tawakkaltu wa Huwa Rabbul-'Arshil-'Azeem. SubhaanALLAH wa bihamdih, SubhaanALLAHil-'azeem, AlhamduLiLLAH, Laa ilaaha illa-ALLAH, wa ALLAHU AKBAR, walaa hawla walaa quwwata illaa biLLAH. Astaghfirullaaha wa atoobu ilayh.

Built: 23 Jumada al-Akhirah 1448 AH (2026-12-03), on this machine (local build, not CI).

## Artifact

- `IMuslim-Browser-0.1.0-alpha-BirrEdition-android.apk` — 199,413 bytes
- SHA-256: `1e93353407f53c5503bbfe1dfb72d31fdfe699182b6a253f06f34009b00cc872`
- Signed: RSA 2048, 10000-day validity, CN=IMuslim Browser, OU=Birr, O=IMuslim, L=Makkah, C=SA
- Certificate SHA-256: `75af01c92e9be4118c39b7508b94c4369f25a2adf2f92830eedf2b08e5329434`
- Verified with apksigner (build-tools 34.0.0): signature VALID
- Min SDK 24 (Android 7.0), target SDK 35, versionCode 1, versionName 0.1.0
- Bundle: BirrBrowserEngine native bundle (699,798 bytes, 60 exports, zero host builtins, bundle-gate GREEN) at assets/birr/bundle.js
- Renderer: BirrNativeRuntime native Android views — NO WebView renders anything (scaffold contract)

## Honest scope of this build

- This is the FIRST signed native APK of the Birr Edition, produced end-to-end on this machine via birrstack-export's Android generator + gradle 8.9 + AGP 8.5.2 + build-tools 34.0.0.
- The embedded bundle currently carries the BirrBrowserEngine substrate (URL parse, Hijri Umm al-Qura, Salah, Qibla, Arabic shaping, storage, event loop, fetch policy modules) — the full IMuslim UI patch-protocol application is the next milestone on this pipeline (the app suite's 32 battle tests run green against engine e0b8f85+).
- One BirrStack framework defect was found and worked around here (missing signingConfigs block in the generated app/build.gradle); the generator fix goes to the BirrStack repo.

Astaghfirullaaha wa atoobu ilayh. AlhamduliLLAH.
