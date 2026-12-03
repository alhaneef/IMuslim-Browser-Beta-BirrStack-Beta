# Task 5-a — Android native shell of IMuslim Browser (Edition A) — work record

BismiLLAH Ar-Rahman Ar-Raheem.

Agent: android-shell (Edition A task 5-a). Scope owned and touched: `apps/imuslim-browser/android/` (all files), `apps/imuslim-browser/scripts/build-android-assets.sh`, `.github/workflows/release-android.yml`. No file outside that scope was created or modified (desktop/ left untracked for its own agent; docs/, corpora/, WORKLOG.md, FEATURES.md, app/, ios/, native-c/, release/, README.md untouched).

## Starting state found

Two prior commits of this same task line were already on `main` (skeleton Gradle project; engine host: vendored BirrNativeRuntime verbatim, JsEngine interface-only, QuickJsEngine.kt JNI host, birr_jni.c + CMakeLists + QUICKJS-VENDOR.md — compile+link-verified on Linux gcc per its commit message). Untracked-but-authored leftovers from the earlier session: `MainActivity.kt`, `assets/birr/app.json`, `assets/integrity-manifest.json`. Missing deliverables: android/README.md (BirrApp contract), AssetManifestTest.java (empty test dir), build-android-assets.sh (empty scripts dir), release-android.yml (only orchestrator's ci-release.yml existed).

## Work completed in this session

1. Verified vendored `BirrNativeRuntime.kt` is byte-identical to BirrStack upstream (diff clean) and that the JsEngine interface variant has HeadlessWebViewEngine removed. Verified committed integrity manifest pins against real files (engine bundle + 4 corpora) — all matched.
2. `android/README.md` — full BirrApp contract (mount/navigate/onEvent/openApp; suite names Quran, Hadith, Adhkar, Salah, Khatm, Azm, Hijri, Qibla, Notes, Todo, Search), complete birrHost surface table, boot/integrity model, build instructions, honesty ledger.
3. `MainActivity.kt` — added ACTION_VIEW http/https intent handling -> `BirrApp.navigate(url)` (onCreate + onNewIntent for singleTask), removed a convoluted string-resource lookup; `AndroidManifest.xml` — VIEW/BROWSABLE intent-filter for http/https.
4. `AssetManifestTest.java` — JVM JUnit 4 gate: manifest format, per-entry existence/bytes/sha256 for pinned entries, required pinned set (engine + 4 corpora), engine-bundle sanity (size + BirrEngine marker in head), app.json capability allowlist validation (network/storage/events only). Runs in `gradle test` with no device; honestly documented as a build-tree gate.
5. `android/.gitignore` — corrected per owner directive: staged assets (birr-engine.js, quran/, hadith/) ARE committed; only imuslim-app.js (CI-built) and cpp/quickjs/ (CI-vendored) stay uncommitted.
6. `scripts/build-android-assets.sh` — bash -n clean, executed for real. Stages 5 files, writes deterministic integrity-manifest.json, refuses pin drift (BIRR_ALLOW_DRIFT=1 for deliberate re-pins), supports BIRR_APP_BUNDLE for the CI-built app bundle, prints measured sizes, then independently re-hashes every entry (self-verification).
7. `.github/workflows/release-android.yml` — YAML-parsed OK. Pinned QuickJS vendoring (table parsed from QUICKJS-VENDOR.md, nothing transcribed), staging, optional app-bundle attach, `gradle wrapper` 8.9 generated in-runner, `./gradlew :app:testDebugUnitTest :app:assembleRelease :app:bundleRelease`, secrets-only signing (BIRR_KEYSTORE_BASE64 -> RUNNER_TEMP), always-upload of APK/AAB/SHA256SUMS, gh release on v* tags.

## Measured evidence (this sandbox)

- Engine bundle staged: 674565 bytes, sha256 bf04ed26457d3146205d6c1f555a0601973faf2f844e932e8a1043438b6b9f19.
- Corpora staged: quran/chapters.json 89238 B (5b18adae...), quran/uthmani.json 1764243 B (adaebb37...), hadith/bukhari.json 9770083 B (e34a3402...), hadith/muslim.json 8685140 B (194073b2...). TOTAL staged 20983269 bytes. All pins equal repo-root corpora byte-for-byte.
- QuickJS pin: fresh clone of bellard/quickjs at 1febd3c32a91a246a452428b33020a4a5ebc2c21, sha256sum -c of the 15-file table -> 15/15 OK (same awk extraction the workflow uses).
- No `android.webkit` API usage anywhere in the Android shell (rg scan: only comments stating its absence). No token in any file (rg scan clean). Workflows parse with PyYAML.

## Commits pushed (each verified: ls-remote refs/heads/main == git rev-parse HEAD)

1. 6c39c3b0922bc7ca24090d8019e89233baad1975 — android shell completion (README contract, navigate wiring, test, gitignore, MainActivity+descriptor+manifest committed)
2. 7b7fff0e43b24695728b8f57cacb90eaf72a3cbd — asset pipeline executed for real + staged assets committed
3. 373144184ec0bc7abba16499c33a822cc4ccb9aa — release-android CI workflow

Git ops used only the ephemeral extraheader; token never persisted in any file, remote URL, or config.

## Honesty ledger (CI-only)

No Android SDK/NDK/emulator in this sandbox: nothing here claims device behavior. CI-produced items only: libbirrquickjs.so device builds, APK/AAB, emulator boot, AssetManifestTest execution under Gradle (JVM-only, no device needed). The APK built before the BirrStack compiler lands will show MainActivity's honest missing-bundle failure screen; no bundle is ever invented.

## Handoff notes

- `apps/imuslim-browser/scripts/build-bundle.sh` + `app/` output: when the orchestrator/app agent lands them, release-android.yml auto-detects the bundle (dist/imuslim-app.js | app/dist/imuslim-app.js | dist/bundle.js) and stages it as an unpinned manifest entry — no workflow change needed.
- Secrets expected by the workflow: ENGINE_CHECKOUT_TOKEN (engine repo checkout, same as ci-release.yml), BIRR_KEYSTORE_BASE64, BIRR_KEYSTORE_PASSWORD, BIRR_KEY_ALIAS, BIRR_KEY_PASSWORD. Without the keystore secret, unsigned artifacts still build and upload honestly.

SubhaanALLAAH wa bihamdih, SubhaanALLAAHil-'Azeem, AlhamduLiLLAH, Laa ilaaha illa-ALLAH, wa ALLAHU AKBAR, walaa hawla walaa quwwata illaa biLLAAH. Astaghfirullaaha wa atoobu ilayh.
