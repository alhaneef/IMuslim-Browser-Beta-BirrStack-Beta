# IMuslim Browser — Comprehensive Specifications (v1.0)

Bismillah Ar-Rahman Ar-Raheem. Ash-hadu an laa ilaaha illa-Llah wahdaHu lasharikalaHu, wa ash-hadu anna Muhammadan Abduhu wa Rasooluh. Laa hawla wa laa quwwata illaa biLLAH. Hasbiyallaahu laa ilaaha illaa Huwa, 'alayhi tawakkaltu wa Huwa Rabbul-'Arshil-'Azeem. SubhaanALLAH wa bihamdih, SubhaanALLAHil-'azeem, AlhamduLiLLAH, Laa ilaaha illa-ALLAH, wa ALLAHU AKBAR, walaa hawla walaa quwwata illaa biLLAH. Astaghfirullaaha wa atoobu ilayh.

> **Document status:** BINDING product specification. Hijri-first dated: 22 Jumada al-Akhirah 1448 AH (02-12-2026), live-verified.
> **Truth rule:** every capability claim in this document is tied to the feature ledger (`FEATURES.md`). Spec text describes intent; only the ledger states reality. No marketing language outruns the ledger (Protocol §2.15).

---

## 1. Vision & Mission

Build the browser of the Muslim: Akhirah-focused, yet maximally productive in Dunya. Every design decision is weighed first by: Does it help the user seek the Pleasure of ALLAH Exalted Be He? Second: Does it make the user's life easier and more productive as a Muslim? The browser is not a neutral window to the internet — it is a companion that guards the user's time, feeds the heart with Qur'an and Dhikr, disciplines the day around Salah, and still delivers best-in-class modern browsing and productivity.

- Name: **IMuslim Browser** (BirrStack Edition)
- Identity: part of the BirrStack family; brand palette per BirrStack (Primary Green `#05B34D`, Accent Gold `#F2B91C`, Dark `#181F25`, Light Background `#E9FBF1`, Utility White `#FFFFFF`).
- Positioning honestly stated: Islamic-first browsing + productivity suite on the BirrStack native stack; rendering engine program is tracked separately in `BirrBrowserEngine` with measured conformance milestones — no unverified engine claims here.

## 2. Non-Negotiable Product Principles

1. **Islamic-first:** Hijri calendar primary everywhere; Salah is the axis of the day; Qur'an and authentic Sunnah are first-class citizens of every surface.
2. **Authenticity-only:** religious content from verified, cited sources (Protocol §2.15 anti-simulation). Every corpus records source, edition, and verification method.
3. **Privacy by default:** no telemetry, no ad-tech, no profiling, no third-party trackers; all user data stays on device unless the user enables E2E-encrypted sync.
4. **Lightweight by measurement:** performance budgets are numbers with benchmarks (§9), not adjectives.
5. **Offline-first:** Qur'an, Hadith, Adhkar, Salah times, notes, and tasks work with zero connectivity.
6. **No hijack of worship:** when Salah time comes, the browser yields (§5.6).
7. **White-first light UI** with dark and system modes; bespoke pro-grade design per `docs/UIUX_STANDARD.md`; no emojis as icons.

## 3. Platforms & Stack Doctrine

| Platform | Shell | Renderer | Status target |
|---|---|---|---|
| Android 7.0+ (incl. Android Go / 1GB RAM) | birrstack-native Kotlin runtime + NDK surfaces | BirrNative NativeDOM renderer over native views/canvas — NO WebView | M2/M3 |
| Windows 10/11 (Win7 best-effort documented) | birrstack-export native shell | BirrStack UI runtime (software raster path where GPU absent) | M3/M4 |
| Linux (X11/Wayland) | birrstack-export native shell | same as Windows | M3/M4 |
| iOS/iPadOS | birrstack-export iOS shell (honest constraints: §10.3) | BirrStack UI runtime | M4+ |
| Web (PWA) | BirrStack Class A Zero-Compute deployment | birrstack-core DOM renderer | M1 |

- **NO Tauri, NO Electron, NO WebView** for native targets (owner directive). Native UI surfaces only.
- BirrStack capability gaps: fixed in the BirrStack repo itself and pushed upstream; this repo consumes released versions.

## 4. Core Browsing Shell

1. **Tabs:** unlimited logical tabs; hibernation engine freezes inactive tabs to disk-backed records (~KB scale each) so thousands of tabs stay open at negligible RAM (budget §9.2); tab groups, pinning, duplicate-tab detection, tab search.
2. **Address bar (Omnibox):** unified search/URL; inline suggestions from local history + bookmarks + Qur'an/Hadith quick-actions (typing `q:` opens verse jump, `d:` opens Adhkar, `h:` opens Hadith search); page actions inline (reader, translate, find).
3. **Navigation:** back/forward with per-tab session history persisted across restarts; crash recovery restores full session.
4. **Bookmarks:** folders + Islamic collections (Masjids, Qur'an resources, Study); dedupe; bookmark-all-tabs.
5. **History:** local-only, encrypted at rest, hijri-first date grouping, retention controls, per-site forget.
6. **Downloads:** resumable, location control, malware-scan hook (OS AV where available), download-shield warnings.
7. **Reader mode:** extracted clean typography, adjustable fonts, Amiri/Scheherazade options for religious text pages, audio TTS hand-off.
8. **Modes:** Private mode (no persistence), Night mode (theme + dimming), Data-Saver mode (images deferred), **Azm mode** (§5.3).
9. **Find-in-page, zoom (per-site memory), full-screen, print/PDF export, screenshot tool, PiP for supported media (M3+).**
10. **Permissions:** camera/mic/location/notifications with per-site grants, deny-by-default, hijri-dated grant log.

## 5. Islamic Feature Domains

### 5.1 Built-in Qur'an App
1. Complete mushaf: 604-page Madani mushaf layout (Uthmanic script), page-faithful rendering; surah/juz/hizb/page navigation; continuous scroll or page-flip modes.
2. Text layer: ayah-by-ayah text with selectable copy, per-ayah tafsir shortcuts (ibn Kathir, as-Sa'di — sourced editions), translations selectable (multi-language, cited).
3. Recitation: verse- and page-level audio with repeat (tajweed teachers' loop), playback speed, continuous khatm listening; background playback on mobile.
4. Bookmarks, colored highlight tags, per-ayah notes (encrypted), last-read memory per device and synced.
5. Search: ayah text search (Arabic normalized + translation search); word-frequency concordance.

### 5.2 Khatm (Complete Qur'an Reading) System
1. **Goal engine:** user sets a khatm goal (e.g., one juz/day, 5 pages/day, full khatm in N days) with pages distributed across configurable checkpoints: **every morning, every evening, every new tab, every new window** — each checkpoint individually toggleable and sized.
2. **Progress:** page-level progress ring on dashboard; projected completion hijri date; juz-by-juz ledger; streak counter.
3. **Checkpoints on surfaces:** opening a new tab/window presents the checkpoint's assigned pages first (skippable per user setting — but see Azm), with a one-tap "mark read".
4. Recitation verification (self-reported confirmation; optional audio-check on M4+).

### 5.3 Azm Mode (Strict Resolution) — signature feature
1. When Azm is active, the day's committed pages/goals are **enforced at the surface level**: new tab/new window/morning/evening checkpoints present the Qur'an pages before or alongside free browsing per the user's chosen strictness tier.
2. Strictness tiers: (a) Gentle — reminder card; (b) Firm — dashboard-first with the pages pinned open; (c) Strict — new tabs open into the checkpoint until done; disabling or deferring requires the explicit **Broken-Azm flow**: a confirmation dialog with du'a for breaking a resolution, logged honestly in the streak ledger (no shame mechanics, no fabricated streaks).
3. Azm is truthful: if a day is missed, the ledger records it. Recovery plans (make-up schedule) are generated honestly.

### 5.4 Built-in Hadith App
1. Collections at launch: Sahih al-Bukhari, Sahih Muslim, Riyadh as-Saliheen, Al-Adhkar (Imam an-Nawawi), Hisn al-Muslim — each with recorded source/edition/verification.
2. Arabic + selected translations; narrator info where the edition provides it; gradings only as provided by the source edition (no invented gradings).
3. Daily hadith (dashboard + notification channel), hadith-of-moment on new tab (configurable), full-text search across collections, bookmarks and notes.
4. Hadith cards are copy-safe (with citation) and shareable.

### 5.5 Adhkar Engine
1. **Corpus:** Hisn al-Muslim (Fortress of the Muslim) + morning/evening adhkar sets + post-salah adhkar + sleep/wake adhkar + a tasbeeh/tahmeed/tahlil/takbir pool for random reminders. All cited, verbatim from the source edition.
2. **Delivery channels (user-configurable per set):** toast (non-intrusive), native OS notification, full-screen modal (for morning/evening sets), and **continuous audio recitation mode** (playlist of the set recited aloud with gap control, background-capable).
3. **Periodic random reminder system:** user sets frequency windows (e.g., every 2h while active); the engine picks authentic adhkar from the pool randomly; quiet-hours respected (configurable, default respects sleep).
4. **Tasbeeh counter:** haptic-tick counting (mobile), ring progress, saved sessions, dhikr goals.
5. Adhkar streaks + a gentle "your adhkar today" summary — honest ledgers, no gamified fabrication.

### 5.6 Salah Times & the Salah Guard
1. **Times:** calculation methods (Umm al-Qura, MWL, ISNA, Egyptian, Karachi, custom angle), location via GPS/manual/city search; times computed offline on device; Asr method option; high-latitude rule options.
2. **Iqamah customization:** per-masjid profiles, per-prayer Iqamah offsets or fixed times, multiple masjid profiles with active masjid switcher — because Iqamah differs from masjid to masjid (owner requirement).
3. **Reminders:** pre-adhan notice (configurable), adhan audio at time (selected mu'adhdhin recordings), post-adhan reminder until Iqamah.
4. **Salah Guard (lock):** at Salah time (or Iqamah time, per setting), a full-screen modal presents the adhkar for before/after salah and makes the browser unusable until the user confirms "Salah performed". Configurable strictness: strict (full lock until confirmed), moderate (lock with snooze, limited uses), gentle (persistent banner). Jumu'ah handling with khutbah-window awareness. Missed Salah Guard events are logged honestly.
5. Qibla direction (compass + map calibration) on mobile.

### 5.7 Hijri Calendar (Primary)
1. Umm al-Qura as primary calendar everywhere: dashboard headline date, history grouping, notes dating, khatm projections, file timestamps display.
2. Islamic events engine: Ramadan, the two Eids, Day of Arafah, Ashura, the White Days (13/14/15), Laylat al-Qadr range — with fasting/dhikr reminders tied to authentic guidance (cited).
3. Conversion tools (Hijri↔Gregorian) and honest month-name localization.

### 5.8 Productivity Suite
1. **Projects (PM):** kanban boards (Backlog/Doing/Blocked/Done), project goals, deadlines with hijri dates, per-project notes link, progress rings on dashboard.
2. **Tasks:** priorities, recurring tasks (daily after Fajr patterns), subtasks, quick capture from omnibox (`t:`), task-to-today triage, reminders aligned to prayer windows.
3. **Rich Notes:** notebooks, tags, markdown with live preview, checklists, per-note encryption, note linking (wiki-style), global search across notes/tasks/projects, export (Markdown/PDF), attachments.
4. All data local-first (BirrDB), E2E-encrypted sync optional (§7).

## 6. New Tab Dashboard
Every new tab is a rich Islamic + productivity dashboard. Modules (order configurable, each toggleable):
1. Hijri date headline + Gregorian secondary; next Salah countdown with Iqamah time for the active masjid.
2. Qur'an random verse (tap for tafsir/audio).
3. Hadith of the moment (cited).
4. Adhkar card: current-window adhkar (morning/evening context-aware) + random dhikr + tasbeeh quick-counter.
5. Khatm checkpoint card: today's assigned pages, progress ring, one-tap mark-read; Azm enforcement surface per §5.3.
6. Todos today + Projects glance (boards progress).
7. Search box (Shariah-compliant search default, engine switchable §8).
8. Quick sites/bookmarks grid + recent tabs; weather (optional, source-cited, low-precision to preserve privacy).

## 7. Sync & Backup
- E2E-encrypted device sync built on birrstack-sync (zero-knowledge server; keys derived from user passphrase, never stored server-side): bookmarks, notes, tasks, khatm progress, adhkar/salah settings, last-read state.
- Local encrypted backups (scheduled + manual) with restore; export/import in open formats.

## 8. Shariah-Compliant Search Engine (built from groundup, hosted separately, browser-integrated)
1. **Mission:** a privacy-first, halal-by-default search experience that competes on quality — built groundup, not a skin over third-party APIs.
2. **Architecture (phased, honestly labeled):**
   - Phase S1 — **Fleet meta-ranking:** own crawler-built index for Islamic/content categories + privacy-safe aggregation layer for breadth, with zero user profiling; all queries over our own entry points; no third-party tracking pixels.
   - Phase S2 — **Own full-web index:** polite crawler (robots-respecting, rate-limiting), inverted index with positional postings, snippet store, freshness scheduler, authority model.
   - Phase S3 — **Quality systems:** query understanding (RTL/Arabic normalization, transliteration variants, intent typing), spelling correction, synonyms, entity cards (masjid/Surah/Hadith references), freshness recalc.
3. **Halal ranking policy:** index-level category policy (haram/adult content classes excluded or quarantined per user strictness — safe-by-default), Islamic-authority boosts for verified religious sources, transparent "why this result" affordances.
4. **Privacy:** no user identifiers, no query-to-identity joins, aggregate-only telemetry opt-in, no ad-tech; TLS via audited trust bootstrap (Protocol §3.10 — engine-side decision recorded in the engine repo's crypto inventory).
5. **Browser integration:** default search option, `bang`-style shortcuts, `site:`, filters, and an honest results-quality ledger with measured latency/relevance benchmarks before any comparative claim (Protocol §2.15).

## 9. Performance Budgets (measured, not aspirational — Protocol §2.15/§4.7)
1. **Cold start** on 1GB Android Go-class device: < 2.5s to interactive dashboard (measured per release on the emulator's low-RAM profile).
2. **Hibernated tab cost:** < 200KB RAM each; 1,000 hibernated tabs < 300MB total process footprint; open-tab switching < 120ms warm.
3. **Installer:** Android APK < 25MB; Windows installer < 60MB; cold data (Qur'an pages/images) streamed/optional-download with offline packs.
4. **Frame budget:** dashboard at 60fps on low-tier; list virtualization everywhere (notes, hadith, tabs).
5. Every release publishes benchmark numbers vs the previous release in the worklog; regressions beyond budget block release (ROOT §2.9).

## 10. Release Engineering & Signing (honest constraints)
1. **Android:** APK signed with the standard v2/v3 scheme using a self-managed keystore (free, industry-standard, installable); release APKs + SHA-256 checksums + signature cert fingerprint published in `release/` and GitHub Releases; CI builds via GitHub Actions.
2. **Windows:** installer + portable build; signing via the best free path available per release (self-signed cert with documented trust instructions, or free attestation such as sigstore/cosign signatures); SmartScreen behavior documented honestly — binaries without CA signatures warn on first run; CA-based code signing is listed as a cost decision for the owner (no genuinely free CA code-signing exists today — stated plainly).
3. **iOS:** HONEST CONSTRAINT — Apple provides NO free path to distributable signed IPAs outside App Store/TestFlight, which require the paid Apple Developer Program. Until an account is provided, iOS targets build for personal-device sideloading (7-day profiles) or wait; this is recorded as an honest impossibility, not hidden (Protocol §2.15).
4. **Linux:** AppImage/deb/rpm with checksums; sigstore attestation.
5. `release/` folder in-repo holds final consumable executables per owner directive; GitHub Actions workflow automates build/sign/publish; every artifact ships checksums + build provenance.

## 11. Security Guardrails
1. Boundary validation on all inputs (omnibox, imports, sync payloads, extensions) — schema-validated, deny-by-default.
2. Encrypted-at-rest user data (OS keystore-backed keys); imported passwords stored only with explicit consent + master-password option.
3. Site isolation policy, strict CSP for our surfaces, no eval on untrusted input, per-origin storage compartmentalization.
4. Update safety: signed update manifests, checksum verification, staged rollout.
5. Anti-abuse: download-shield, phishing/harmful-site warnings via our own policy lists (no third-party tracking), clipboard-permission prompts.
6. Crypto inventory ledger `docs/CRYPTO-INVENTORY.md` per Protocol §3.10.

## 12. Accessibility & Internationalization
1. WCAG 2.2 AA target: contrast ≥ 4.5:1, focus visibility, keyboard-complete navigation, screen-reader labels, reduced-motion support.
2. Font scaling incl. independent Qur'an script scaling; dyslexia-friendly options; high-contrast theme.
3. RTL-first: Arabic is a first-class layout (mirrored navigation, RTL typography); languages at launch: English, Arabic, Hausa, French, Indonesian, Urdu, Turkish, Swahili; community-extensible.

## 13. Testing & Battle-Test Matrix
1. Unit + integration suites per BirrStack gates (ROOT §2A).
2. Emulator journeys (scripted, CI-run): khatm checkpoint flow, Azm strict tier, Salah Guard lock/unlock, Iqamah customization, adhkar scheduling + audio mode, data import, tab hibernation at 1,000 tabs, dashboard module toggles.
3. Low-resource battle tests: emulator profiles for 1GB RAM / Android Go; benchmark evidence bundles per release (ROOT §2.14A).
4. Import journeys against real Chrome/Edge/Firefox export fixtures (encrypted password import verified end-to-end).
5. Content verification gate: corpus checks assert verse/narration counts and sample-diff against the cited source editions.

## 14. Milestones
- **M0 (this session):** protocol instantiation + this spec + UI/UX standard + worklog. DONE.
- **M1:** Qur'an app + Adhkar engine + Salah times/Iqamah + dashboard on the BirrStack web runtime (Class A), with authentic corpora wired and tested.
- **M2:** Khatm system + Azm mode + Hadith app + productivity suite core + data import.
- **M3:** Android native shell via birrstack-native (no WebView) + Salah Guard lock + haptics + audio recitations; low-RAM battle tests.
- **M4:** Windows/Linux shells + sync + backup + search Phase S1 integration.
- **M5:** Extensions host phase 1 (own add-on API) + search S2.
- **M6:** Signed release pipeline + consumables in `release/` + GitHub Releases automation.
Each milestone ends with: build gate, test gate, emulator journeys, worklog evidence bundle, push verified by hash.

## 15. Open Decision Points (owner input requested; defaults stated)
1. **Trust-bootstrap carve-out** for network TLS: audited library (Protocol §3.10) — DEFAULT: yes, BoringSSL/OS-TLS class. Alternatives reject modern HTTPS and are documented as such.
2. **Script engine path for BirrBrowserEngine** (affects web page JS): from-scratch interpreter (years-scale) vs phased static-first rendering without JS initially — DEFAULT: phased static-first, honest UNIMPLEMENTED ledger for JS until decided (tracked in the engine repo).
3. **Platform order confirmation:** DEFAULT Android-first (M3) as the largest Muslim user base + owner's mobile-first requirement.

## 16. Data Import & Migration
1. Sources: Chrome, Edge, Firefox (bookmarks, history, passwords, settings) via their documented export formats (HTML bookmarks, CSV/encrypted password exports, SQLite history where the OS permits).
2. Password import: user consented only; decrypted in memory; re-encrypted into our keystore-backed store immediately; no plaintext persistence; master-password option.
3. Android intent handlers: become a browser option; default-browser flow.

## 17. Extensions Support (honest phased plan)
1. Phase E1: BirrStack-native add-on API (declarative permissions, content injections vetted, storage, alarms).
2. Phase E2: WebExtensions-compatible subset host on BirrBrowserEngine as its conformance grows (manifest subset documented per release; unsupported APIs listed in the engine ledger).
3. Phase E3: cross-store package importers (Firefox/Chrome store formats) as engine capability allows — each store's API surface documented honestly; unsupported surface is UNIMPLEMENTED in the ledger, never faked.

---
*SubhaanALLAH wa bihamdih, AlhamduLiLLAH, Laa ilaaha illa-ALLAH, wa ALLAHU AKBAR, walaa hawla walaa quwwata illaa biLLAH. Astaghfirullaaha wa atoobu ilayh.*
