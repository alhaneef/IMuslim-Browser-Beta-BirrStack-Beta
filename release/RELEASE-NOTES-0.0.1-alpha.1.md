# IMuslim Browser — Alpha Preview 0.01 Release Notes

Bismillah Ar-Rahman Ar-Raheem. Ash-hadu an laa ilaaha illa-Llah wahdaHu lasharikalaHu, wa ash-hadu anna Muhammadan Abduhu wa Rasooluh. Laa hawla wa laa quwwata illaa biLLAH. Hasbiyallaahu laa ilaaha illaa Huwa, 'alayhi tawakkaltu wa Huwa Rabbul-'Arshil-'Azeem. SubhaanALLAH wa bihamdih, SubhaanALLAHil-'azeem, AlhamduLiLLAH, Laa ilaaha illa-ALLAH, wa ALLAHU AKBAR, walaa hawla walaa quwwata illaa biLLAH. Astaghfirullaaha wa atoobu ilayh.

**Release date (Hijri-first):** 22 Jumada al-Akhirah 1448 AH (Wednesday, 2026-12-02) — live-verified via aladhan gToH.

**Tag:** `v0.0.1-alpha.1`

## What ships in Alpha Preview 0.01

All Islamic applications are FULLY INTEGRATED into the browser (not separate apps), built on BirrBrowserEngine (our own engine — no WebView, no embedded Blink/WebKit/Gecko):

1. **Salah app** — prayer times computed by the engine's astronomical core (engine-verified: 31 fixture cases, 186 comparisons, zero-minute deviation on mandated cases); per-mosque Iqamah configuration; the **Salah Guard** derives warning/lock windows from the configured Iqamah times and the shell enforces them.
2. **Qur'an app** — the complete Qur'an in Uthmani script BUNDLED (Tanzil verified corpus: 114 suwar, 6,236 ayat — integrity-validated at build time). Build-time integrity gate fails the release on any corpus defect.
3. **Hadith app** — Sahih al-Bukhari (7,589 narrations) and Sahih Muslim (7,563 narrations) in Arabic, BUNDLED; 212 empty source entries counted honestly and never displayed.
4. **Khatm system** — 30-juz state machine with per-day ledger and plan tracking.
5. **Azm Mode** — strict-resolution contracts; active commitments block matching hosts through the shell's navigation gate.
6. **Adhkar engine** — Quranic adhkar generated mechanically from the bundled corpus (Ayat al-Kursi, al-Mu'awwidhatayn, Al-Hashr 59:22-24, Al-Baqarah 2:285-286, Al-Imran 3:190-191); post-prayer tasbih counter (33/33/34 enforced).
7. **Hijri-first calendar** — Umm al-Qura as primary (engine verified 1897/1897 against the authority table), tabular fallback; session date live-verified against aladhan (22 Jumada al-Akhirah 1448 AH = Wednesday 02-12-2026).
8. **Qibla** — great-circle bearing to the Ka'bah with cardinal resolution.
9. **Productivity suite** — PM/Todo and Notes, BStorage-persisted, Hijri-first due dates.
10. **Shariah search integration** — content policy gate applied BEFORE rendering (blocked/allow/review verdicts); service response contract validated; local corpus search fully functional offline.
11. **Browser shell** — tab model, address parsing via the engine URL parser, session persistence via the engine's BStorage, and the single navigation gate where Salah Guard and Azm Mode plug in.

## Measured evidence (protocol §2.15 — measurement or silence)

- App battle tests: 32 pass / 0 fail (real corpora, real engine, no mocks).
- Engine: Bun test 441 pass / 1 honest skip / 0 fail; tokenizer 6768/6768 (100.00%); tree construction 1621/1784 (90.86%); test262 2922/5165 (56.57%, honest exclusions recorded); bidi BidiCharacterTest 91,683/91,707 (99.97%); BidiTest 739,724/770,241 (96.04%); render golden corpus 6/6 deterministic.

## Honest limitations (protocol Amanah law)

- Signed APK/EXE binaries: the gradle/keystore toolchain is not available in the build environment; the packaging workflow is defined and wired, and binary artifacts attach to releases once the owner configures signing secrets (KEYSTORE_BASE64, KEYSTORE_PASSWORD, KEY_ALIAS, KEY_PASSWORD). This release ships the verified source bundle with corpus integrity evidence.
- test262 (our own ECMAScript interpreter) and the html5lib tree-conformance tail are climbing; the numbers above are the honest measured state, frozen as regression floors.

*BismiLLAH Ar-Rahman Ar-Raheem — SubhaanALLAH wa bihamdih, SubhaanALLAHil-'azeem, AlhamduLiLLAH, Laa ilaaha illa-ALLAH, wa ALLAHU AKBAR, walaa hawla walaa quwwata illaa biLLAH. Astaghfirullaaha wa atoobu ilayh.*
