# IMuslim Browser — Feature Ledger (Protocol §2.15 / ROOT §4.6)

Bismillah Ar-Rahman Ar-Raheem. (Full adhkar per protocol §0.)

> Three honest states ONLY: IMPLEMENTED (battle-tested per ROOT §2A), PARTIAL (what works, what does not), PLANNED.
> Rows are updated in the SAME commit as the feature they describe.
> Dated: 22 Jumada al-Akhirah 1448 AH (02-12-2026), live-verified.

| Feature | State | Evidence / Notes |
|---|---|---|
| Core Working Protocol (repo instantiation, v1 bound to BirrStack v10) | IMPLEMENTED | Committed + push hash-verified this session |
| Comprehensive Specifications v1.0 (all domains) | IMPLEMENTED | docs/COMPREHENSIVE_SPECS.md |
| UI/UX Standard v1.0 ("Sakina") | IMPLEMENTED | docs/UIUX_STANDARD.md |
| Qur'an app — bundled Uthmani corpus (Tanzil, 114 suwar / 6,236 ayat, build-time integrity gate) | IMPLEMENTED | apps/imuslim-browser/src/apps/quran.ts; tests 32/32; corpus validator green |
| Khatm system (30-juz state machine, per-day ledger) | IMPLEMENTED | apps/imuslim-browser/src/apps/quran.ts (khatmStart/Record/ExpectedJuz); battle-tested |
| Azm Mode (strict resolution contracts + host blocking) | IMPLEMENTED | apps/imuslim-browser/src/apps/adhkar.ts (azmVerdict); shell gate battle-tested |
| Hadith app — bundled Sahih al-Bukhari (7,589) + Sahih Muslim (7,563), honest empty-entry ledger (212) | IMPLEMENTED | apps/imuslim-browser/src/apps/hadith.ts; search + daily narration battle-tested |
| Adhkar engine — Quranic adhkar generated from the bundled corpus + tasbih counter (33/33/34 enforced) | IMPLEMENTED | apps/imuslim-browser/src/apps/adhkar.ts + quran.ts (quranicAdhkar) |
| Salah times (engine BIntl astronomical core) + per-mosque Iqamah config | IMPLEMENTED | apps/imuslim-browser/src/apps/salah.ts; engine evidence: 31 fixtures / 186 comparisons, 0-min deviation |
| Salah Guard (warning/lock windows derived from Iqamah; shell enforcement seam) | IMPLEMENTED | evaluateGuard + gateNavigation; battle-tested states idle/warning/locked |
| Hijri-first calendar (Umm al-Qura primary, tabular fallback, month grids) | IMPLEMENTED | hijriMonthGrid/hijriToday; session date live-verified vs aladhan (22-06-1448 = Wednesday) |
| Qibla (great-circle bearing + cardinal resolution) | IMPLEMENTED | qiblaFor; engine qiblaBearing (6 cities, max 0.0001°) |
| Productivity suite (Todo + Notes, BStorage-persisted, Hijri due dates) | IMPLEMENTED | todoStore/noteStore over engine StorageArea; persistence-across-reopen tested |
| Browser shell (tabs, engine URL parser, BStorage session persistence) | IMPLEMENTED | apps/imuslim-browser/src/core/shell.ts; session restore tested |
| New tab dashboard markup (Sakina design system) | PARTIAL | Dashboard layout spec'd; visual shell rendering through the engine rasterizer pending M2 |
| Shariah-compliant search — policy gate (blocked/allow/review) + response contract + local corpus search | PARTIAL | Policy + contract battle-tested; hosted service endpoint pending (spec §8); falls back to offline corpus search honestly |
| Sync & backup (E2E) | PLANNED | M4 per specs §7 |
| Performance budgets (1GB-class, thousands of tabs) | PLANNED | Benchmarks due with M1+ releases; numbers only when measured |
| Data import (Chrome/Edge/Firefox) | PLANNED | M2 per specs §16 |
| Extensions host (phased E1→E3) | PLANNED | M5 per specs §17 |
| Release pipeline (CI gates + tagged release + corpus-integrity manifest) | IMPLEMENTED | .github/workflows/ci-release.yml; release notes + manifest with SHA-256 corpus hashes |
| Signed binaries (APK/EXE via BirrStack Kotlin runtime) | PARTIAL | Workflow wired; gradle/keystore toolchain unavailable in build env — honest record in release notes; artifacts attach when secrets provided |
| Android native shell (no WebView) | PLANNED | M3 per specs §3 |
| Windows/Linux shells | PLANNED | M3/M4 per specs §3 |
| iOS shell | PLANNED | Honest constraint documented (specs §10.3) |

---
*SubhaanALLAH wa bihamdih — AlhamduLiLLAH for every honest row.*
