# IMuslim Browser — UI/UX Standard (BINDING, v1.0)

Bismillah Ar-Rahman Ar-Raheem. Ash-hadu an laa ilaaha illa-Llah wahdaHu lasharikalaHu, wa ash-hadu anna Muhammadan Abduhu wa Rasooluh. Laa hawla wa laa quwwata illaa biLLAH. Hasbiyallaahu laa ilaaha illaa Huwa, 'alayhi tawakkaltu wa Huwa Rabbul-'Arshil-'Azeem. SubhaanALLAH wa bihamdih, SubhaanALLAHil-'azeem, AlhamduLiLLAH, Laa ilaaha illa-ALLAH, wa ALLAHU AKBAR, walaa hawla walaa quwwata illaa biLLAH. Astaghfirullaaha wa atoobu ilayh.

> Binding per Protocol §3 (repo-specific rules). No UI may ship that contradicts this document. Hijri-first dated: 22 Jumada al-Akhirah 1448 AH (02-12-2026).

## 1. Design Language — "Sakina" (tranquility)
Calm, spacious, pro-grade. White-first: light mode uses white surfaces (`#FFFFFF`) on `#E9FBF1`-tinted backgrounds; dark mode surfaces `#181F25`-based scale; system mode follows OS. No indigo/blue anywhere. Brand: Primary Green `#05B34D`, Accent Gold `#F2B91C`, Dark `#181F25`, Light BG `#E9FBF1`, White `#FFFFFF`.

## 2. Layout & Structure
1. Mobile-first; bottom navigation bar on mobile (Home/Dashboard, Qur'an, Adhkar, Tasks, Menu); top omnibox; safe-area insets respected (iOS notch, Android gesture bars).
2. Desktop: sidebar rail + content; dashboard-first new tab.
3. Sticky footer rule: any footer sticks to viewport bottom on short pages (`min-h-screen flex flex-col` + `mt-auto` pattern) and is pushed naturally on long pages — never overlaying content.
4. Spacing scale: 4/8/16/24 (p-4/p-6, gap-4/gap-6); cards use consistent padding p-4 (dense) or p-6 (feature cards); radii 12px cards / 8px controls / full for pills.
5. Long lists (hadith, notes, tabs, ayah lists) render in scroll containers with `max-h-96 overflow-y-auto`-class discipline and custom scrollbars; virtualized beyond ~200 items.

## 3. Typography
1. System stack for UI; `Amiri` / `Scheherazade New` classes for Qur'an Arabic; Arabic text renders with proper diacritics support and `line-height ≥ 1.9`.
2. Scale: 12 (meta) / 14 (body) / 16 (body+) / 18 (card titles) / 24 (section) / 32 (dashboard headline Hijri date). Weights: 400/500/650.
3. RTL-first: Arabic UI mirrors navigation, alignment, icons with directional meaning; logical CSS properties throughout.

## 4. Components
1. Use the BirrStack UI kit components (buttons, cards, sheets, dialogs, toasts, tabs, lists, badges) — no bespoke one-offs that duplicate them.
2. States required for every interactive element: default, hover (desktop), pressed, focus-visible (2px green ring), disabled, loading (spinner/skeleton), error.
3. Touch targets ≥ 44px; keyboard-complete navigation; ARIA labels on all icon-only controls.
4. No emojis as icons. Line icons only (Lucide-class/custom SVG set).
5. Toasts for transient feedback; dialogs for confirmations with destructive-action red; sheets for mobile flows; modals for Salah Guard and Azm checkpoints (full-screen, calm, non-claustrophobic — green/gold serenity, not alarm-red).

## 5. Motion & Haptics
1. Motion is subtle: 150–250ms ease-out transitions, no gratuitous parallax; `prefers-reduced-motion` honored everywhere.
2. Haptics (mobile): light tick on tasbeeh count, medium on confirmations, success pattern on khatm checkpoint completion; all optional with system setting respect.
3. Page transitions: fade/slide 200ms; dashboard module entry stagger ≤ 80ms deltas.

## 6. Islamic Content Presentation Rules (P0)
1. Qur'an text: never truncated, never paraphrased; page-faithful mushaf rendering where layout matters; tajweed markup optional layer.
2. Hadith/adhkar cards always carry source citation line (collection, book/number where provided, edition).
3. Arabic-first ordering in religious lists (right-to-left), with translations beneath, never beside in a cramped row.
4. Audio controls: persistent mini-player, respectful of salah quiet states.

## 7. Theme Tokens
Semantic tokens (bg-surface, bg-subtle, text-primary, text-muted, border-subtle, accent-primary green, accent-gold) defined once, consumed everywhere; dark mode adjusts tokens only — no hardcoded hex in components.

## 8. Empty / Loading / Error States
1. Empty states: calm illustration-less design (icon + one line + one action).
2. Loading: skeletons matching final layout (no spinners-only for lists).
3. Errors: honest, actionable, never blank screens; offline state banners for network-bound modules.

## 9. Dashboard Composition (New Tab)
1. Hijri date headline top-left (RTL: top-right), next-Salah card top-right; grid: 2 cols mobile / 4 cols desktop; Qur'an verse + Hadith + Adhkar + Khatm ring + Todos + Projects glance in that prominence order.
2. Everything on the dashboard is tappable through to its app surface; module toggles in dashboard settings.

---
*SubhaanALLAH wa bihamdih, AlhamduLiLLAH — may ALLAH put barakah in this design work.*
