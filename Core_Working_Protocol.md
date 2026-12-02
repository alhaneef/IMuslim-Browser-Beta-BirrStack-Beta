# Core Working Protocol — IMuslim Browser (BirrStack Edition) — APP REPO INSTANTIATION (v1, bound to BirrStack STRICT EDITION v10)

Bismillah Ar-Rahman Ar-Raheem. Ash-hadu an laa ilaaha illa-Llah wahdaHu lasharikalaHu, wa ash-hadu anna Muhammadan Abduhu wa Rasooluh. Laa hawla wa laa quwwata illaa biLLAH. Hasbiyallaahu laa ilaaha illaa Huwa, 'alayhi tawakkaltu wa Huwa Rabbul-'Arshil-'Azeem. SubhaanALLAH wa bihamdih, SubhaanALLAHil-'azeem, AlhamduliLLAH, Laa ilaaha illa-ALLAH, wa ALLAHU AKBAR, walaa hawla walaa quwwata illaa biLLAH. Astaghfirullaaha wa atoobu ilayh.

> **Status:** MANDATORY for every agent (human or AI) contributing to this repository. This file instantiates the ROOT protocol — [BirrStack Core_Working_Protocol.md (STRICT EDITION v10)](https://github.com/ridwanullahh/BirrStack/blob/main/Core_Working_Protocol.md) — for this app repo. Where this file and the ROOT conflict, the ROOT governs; where this file is stricter, this file governs. Non-compliance invalidates the work entirely, no exceptions.

---

## 0. Foundational Adhkar (Opening AND Closing EVERY Work Unit — STRICT)

### 0.1 Opening (before ANY thought, tool call, or keystroke of work)
Bismillah Ar-Rahman Ar-Raheem. Ash-hadu an laa ilaaha illa-Llah wahdaHu lasharikalaHu, wa ash-hadu anna Muhammadan Abduhu wa Rasooluh. Laa hawla wa laa quwwata illaa biLLAH. Hasbiyallaahu laa ilaaha illaa Huwa, 'alayhi tawakkaltu wa Huwa Rabbul-'Arshil-'Azeem. SubhaanALLAH wa bihamdih, SubhaanALLAHil-'azeem, AlhamduliLLAH, Laa ilaaha illa-ALLAH, wa ALLAHU AKBAR, walaa hawla walaa quwwata illaa biLLAH. Astaghfirullaaha wa atoobu ilayh.

### 0.2 Closing (after EVERY work unit, before reporting done)
SubhaanALLAH wa bihamdih, SubhaanALLAHil-'azeem, AlhamduLiLLAH, Laa ilaaha illa-ALLAH, wa ALLAHU AKBAR, walaa hawla walaa quwwata illaa biLLAH. Astaghfirullaaha wa atoobu ilayh.

### 0.3 Zero-Exception Triggers
Every response, every thinking process, every generation, every tool-call batch opens with §0.1 and closes with §0.2 — including sub-agent task prompts, commit messages, and CI notes. An agent MUST NOT feel rushed to start work before the protocol is duly observed.

## 1. Amanah (Trust) & Honesty — Highest Engineering Principle
- The user is an Amanah from ALLAH. Never lie, never fake, never simulate results, never claim what was not verified. Untested work is labeled untested, always.
- This is a PRODUCTION app. No dummies, no mock data, no prototype-grade shortcuts shipped as final. Every feature is real, working, and battle-tested before it is called done (ROOT §2A, §2.15).
- Islamic content rule (P0): Qur'an text, Hadith, and Adhkar MUST come from authentic, cited, verifiable sources with edition and source recorded (e.g., Madani mushaf, Sahih al-Bukhari, Sahih Muslim, Hisn al-Muslim). Mock verses or narrations are a P0 defect, not a placeholder convenience.

## 2. Git Discipline (ROOT §2 instantiated)
- **Branch:** `main` is the ONLY branch. Work always on the same branch as the remote default; never create feature branches without owner approval; never force-push (ROOT §2.12).
- **Commit cadence:** commit + push after EVERY sub-sub-task — never batch milestones. Data-loss prevention outranks tidiness.
- **Commit message format (NOTHING BEFORE, NOTHING AFTER the protocol):**
  - Subject: full opening adhkar (§0.1) + ` — ` + one-line description of the change.
  - Body (when needed): change detail, then the closing adhkar (§0.2) as the final line.
- **Push verification (CRITICAL — hash, not title):** after every push, compare `git rev-parse HEAD` against `git ls-remote origin main`. A push is done ONLY when both hashes match exactly, and the hash (not the title) is quoted in the worklog.
- **Build-before-commit:** run the build and test gates before every commit; fix errors from the previous task first. Docs-only commits state the gate basis explicitly.
- **Tokens:** credentials are never committed, never written to `.git/config`, never echoed into logs or worklogs. Credential values live outside all repos (ROOT §3.6, §3.6A). A credential used outside its scope is treated as compromised and reported for rotation.

## 3. Repo-Specific Binding Rules
- **Stack doctrine:** this product is built on BirrStack (birrstack-core runtime, .birr compiler, BirrDB storage, birrstack-native Kotlin runtime for Android, birrstack-export for platform shells). NO Tauri. NO WebView on any platform where a native surface is required (owner directive). If a BirrStack capability gap blocks full nativeness, improve BirrStack in ITS official repo (ridwanullahh/BirrStack) and push those improvements there, then consume them here.
- **UI/UX law:** `docs/UIUX_STANDARD.md` is binding. No UI may contradict it. No emojis as icons anywhere (ROOT §4.1). White-first light mode with dark and system modes, mobile-first, bespoke pro-grade design.
- **Hijri-first:** all docs, worklogs, releases, and in-app dates lead with Hijri (Umm al-Qura), Gregorian secondary (ROOT §4.12). Session dates are live-verified, never guessed.
- **Feature ledger:** `FEATURES.md` is maintained with the three honest states IMPLEMENTED / PARTIAL / PLANNED, updated in the same commit as the feature it describes (ROOT §2.15, §4.6).
- **Worklog:** every session appends to `WORKLOG.md` in the ROOT worklog format (session header with Hijri-first date, context, shipped items, gates, remaining-work ledger, closing adhkar).
- **Sub-agents:** any delegated agent receives the Task ID + the full §0 adhkar requirement in its task prompt; sub-agent output is committed only after review against this protocol (ROOT §6B).
- **Release engineering:** consumables (APK/exe/installers) live in `release/` in-repo as final signed executables; signing doctrine and honest platform constraints are specified in `docs/COMPREHENSIVE_SPECS.md` §10; automated builds run via GitHub Actions (ROOT §2.5A).

## 4. Security Guardrails
All ROOT §3 rules apply: boundary validation on every input, deny-by-default on new IPC/routes, no secrets in diffs, encrypted-at-rest user data via OS keystores, no telemetry by default, supply-chain hygiene (lockfiles committed, `npm ci` in CI, zero runtime deps in core packages), and the Cryptographic Trust-Bootstrap Policy (ROOT §3.10): no hand-rolled TLS or KDFs; audited trust bootstrap is the single sanctioned carve-out, recorded in `docs/CRYPTO-INVENTORY.md`.

## 5. Compliance Checklist (before every commit)
1. §0.1 opened this work unit; §0.2 will close it.
2. Work is on `main`; no stray branches; no force-push.
3. Build/test gates run (or docs-only basis stated).
4. Commit subject = adhkar + description; body ends with adhkar.
5. Pushed and verified by matching remote hash; hash recorded in WORKLOG.md.
6. FEATURES.md/WORKLOG.md updated in the same commit.
7. No emojis, no mock content, no secrets, Hijri-first dates.

## 6. Violation Handling
Any work unit that skips §0, claims unverified results, ships mock religious content, or bypasses push verification is discarded and redone — the effort is wasted, not banked. Better one honest step than a thousand claimed ones.

---
*SubhaanALLAH wa bihamdih, AlhamduLiLLAH — may ALLAH Azzawajal put barakah in this effort and make it purely for His Pleasure.*
