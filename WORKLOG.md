# IMuslim Browser — Worklog (Hijri-first dated)

Bismillah Ar-Rahman Ar-Raheem. Ash-hadu an laa ilaaha illa-Llah wahdaHu lasharikalaHu, wa ash-hadu anna Muhammadan Abduhu wa Rasooluh. Laa hawla wa laa quwwata illaa biLLAH. Hasbiyallaahu laa ilaaha illaa Huwa, 'alayhi tawakkaltu wa Huwa Rabbul-'Arshil-'Azeem. SubhaanALLAH wa bihamdih, SubhaanALLAHil-'azeem, AlhamduLiLLAH, Laa ilaaha illa-ALLAH, wa ALLAHU AKBAR, walaa hawla walaa quwwata illaa biLLAH. Astaghfirullaaha wa atoobu ilayh.

## Session 1448-06-22 AH (2026-12-02) — M0 Foundation: Task IDs 1–5 (protocol + specs + ledger)

BismiLLAH Ar-Rahman Ar-Raheem.

**Context:** Working area cleaned of all scaffolding (only the sandbox's own `upload/` system mount remained — not ours, untouched). Repo cloned and verified EMPTY on default branch `main`; everything here is laid fresh on that branch, per owner directive (no new branches).

**Shipped (Task IDs 1–5):**
- `Core_Working_Protocol.md` — repo instantiation of the BirrStack ROOT protocol (STRICT EDITION v10), with full adhkar discipline, git/push-hash laws, authentic-corpora P0 rule, no-WebView/no-Tauri stack doctrine, Hijri-first law.
- `docs/COMPREHENSIVE_SPECS.md` v1.0 — extensive spec: browsing shell, Qur'an + khatm + Azm, Hadith, Adhkar engine (toast/native/modal/audio + random reminders), Salah times + per-masjid Iqamah + Salah Guard lock, Hijri calendar primary, productivity suite, dashboard, sync, Shariah-compliant search (phased S1–S3), performance budgets, signing/release doctrine with honest iOS constraint, security, a11y/i18n, test matrix, milestones M0–M6, decision points, data import, extensions plan.
- `docs/UIUX_STANDARD.md` v1.0 — binding "Sakina" design language (white-first, dark/system modes, brand green/gold, no emojis as icons, RTL-first, motion/haptics law).
- `FEATURES.md` — honest three-state ledger seeded (nothing is IMPLEMENTED beyond foundation; all product domains PLANNED with milestone mapping).
- `docs/CRYPTO-INVENTORY.md` — opened per ROOT §3.10.
- `.gitignore`, `README.md`, `WORKLOG.md` (this file).

**GATES:** docs-only foundation commit — no build surface exists yet in this repo; build gate applies from M1 onward (stated per protocol §2 build-before-commit rule's honest basis).

**Hijri verification:** 22 Jumada al-Akhirah 1448 AH (Al-Arba'a / Wednesday, 02-12-2026), live-verified via aladhan gToH.

**Remaining work ledger:**
- M1 implementation (Qur'an/Adhkar/Salah/dashboard on BirrStack web runtime) — pending owner's green light on the 3 decision points in specs §15 (defaults stated).
- BirrStack capability gaps discovered during M1 → fixed in ridwanullahh/BirrStack and pushed upstream, then consumed here.

*BismiLLAH Ar-Rahman Ar-Raheem — SubhaanALLAH wa bihamdih, SubhaanALLAHil-'azeem, AlhamduLiLLAH, Laa ilaaha illa-ALLAH, wa ALLAHU AKBAR, walaa hawla walaa quwwata illaa biLLAH. Astaghfirullaaha wa atoobu ilayh.*
## Session 1448-06-22 AH (2026-12-02) — Alpha Preview 0.01 build (Tasks M1-0..M1-9, R-1)

BismiLLAH Ar-Rahman Ar-Raheem.

**Shipped:**
- `apps/imuslim-browser/` — the Alpha Preview application: shell (tabs + engine URL parser + BStorage session persistence + the single navigation gate), Salah app (engine-computed times + per-mosque Iqamah + Salah Guard), Qur'an app (bundled Tanzil Uthmani corpus 114/6,236 + Khatm 30-juz state machine), Hadith app (bundled Sahih al-Bukhari 7,589 + Sahih Muslim 7,563; 212 empty source entries counted honestly and never displayed), Adhkar engine (Quranic adhkar generated mechanically from the bundled corpus + tasbih 33/33/34), Azm Mode (strict resolution contracts), Hijri-first calendar (Umm al-Qura + month grids), Qibla, Productivity suite (Todo/Notes with Hijri due dates), Shariah search policy gate.
- Authentic data: bundled corpora fetched from verified sources (Tanzil via risan/quran-json; hadith via fawazahmed0/hadith-api) — zero mock data; integrity validated at build time.
- `.github/workflows/ci-release.yml` — battle tests on every push (with engine sibling checkout), tagged releases stage the bundle with a SHA-256 corpus manifest, honest signing record.
- `release/RELEASE-NOTES-0.0.1-alpha.1.md` — Hijri-first dated, measured evidence, honest limitations.
- FEATURES.md updated row-by-row in the same commit.

**Engine API reconciliation (no guessing):** the app was reconciled against the engine's TRUE signatures by live probing (SalahInput {lat, lon, date:{y,m,d}, method, timezoneMinutes}; computeWithIqamah -> {base, iqamah}; toHijri {y,m,d} -> {hy, hm, hd, monthName, dayOfWeek, source}; parseUrl path segments) — recorded for future consumers.

**GATES (all run live):**
- App battle tests: 32 pass / 0 fail.
- Hijri agreement: engine toHijri(2026-12-02) = 22 Jumada al-Akhirah 1448 AH, Wednesday — matches the live-verified aladhan authority exactly.
- Corpus integrity: Qur'an ok=true (114/6,236); hadith ok=true with the honest empty-entry ledger.

**Remaining work ledger:** visual dashboard rendering through the engine rasterizer (M2), hosted Shariah search service deployment (M4), signed binary artifacts once signing secrets are configured, sync/backup (M4), data import (M2), extensions host (M5).

*BismiLLAH Ar-Rahman Ar-Raheem — SubhaanALLAH wa bihamdih, SubhaanALLAHil-'azeem, AlhamduLiLLAH, Laa ilaaha illa-ALLAH, wa ALLAHU AKBAR, walaa hawla walaa quwwata illaa biLLAH. Astaghfirullaaha wa atoobu ilayh.*
