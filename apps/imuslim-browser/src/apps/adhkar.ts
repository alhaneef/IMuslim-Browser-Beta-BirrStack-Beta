/**
 * IMuslim Browser — Adhkar engine + Azm Mode (Tasks M1-4, M1-5).
 * BismiLLAH Ar-Rahman Ar-Raheem.
 *
 * Adhkar engine: schedules the Quranic adhkar (generated from the bundled
 * Uthmani corpus — see apps/quran.ts) plus the established post-prayer tasbih
 * counter, with completion tracking persisted by the shell.
 *
 * Azm Mode: the signature strict-resolution feature. A commitment is a
 * contract the user enters with themselves; while an Azm is active, the shell
 * consults `azmBlocks()` before opening matching sites. The engine enforces
 * nothing by magic — the shell calls this module, and the module's answers
 * are final while a commitment is unbroken.
 */

import { quranicAdhkar, type QuranicDhikr } from './quran';

// ---------------------------------------------------------------------------
// Adhkar scheduling
// ---------------------------------------------------------------------------

export type AdhkarSessionKind = 'morning' | 'evening' | 'post-prayer';

export interface AdhkarSchedule {
  /** Local minutes after midnight when the morning session window opens. */
  morningOpenMinutes: number;
  /** Local minutes after midnight when the evening session window opens. */
  eveningOpenMinutes: number;
  /** Window length in minutes for both sessions. */
  windowMinutes: number;
}

export const DEFAULT_ADHKAR_SCHEDULE: AdhkarSchedule = {
  morningOpenMinutes: 4 * 60, // after Fajr; configurable in the shell settings
  eveningOpenMinutes: 17 * 60 + 30,
  windowMinutes: 180,
};

export interface AdhkarItem {
  id: string;
  title: string;
  reference: string;
  repetitions: number;
  text: string;
  done: number;
}

export function morningEveningItems(): AdhkarItem[] {
  const base: QuranicDhikr[] = quranicAdhkar();
  return base.map((d) => ({ ...d, done: 0 }));
}

export function isWindowOpen(kind: AdhkarSessionKind, schedule: AdhkarSchedule, nowMinutes: number): boolean {
  if (kind === 'post-prayer') return true; // tied to Salah Guard state, not the clock
  const open = kind === 'morning' ? schedule.morningOpenMinutes : schedule.eveningOpenMinutes;
  return nowMinutes >= open && nowMinutes < open + schedule.windowMinutes;
}

/** Post-prayer tasbih counter: 33/33/34 per the established sunnah count. */
export interface TasbihCounter {
  subhanallah: number;
  alhamdulillah: number;
  allahuakbar: number;
}

export function newTasbih(): TasbihCounter {
  return { subhanallah: 0, alhamdulillah: 0, allahuakbar: 0 };
}

export function tasbihTick(c: TasbihCounter, which: keyof TasbihCounter): TasbihCounter {
  return { ...c, [which]: Math.min(which === 'allahuakbar' ? 34 : 33, c[which] + 1) };
}

export function tasbihComplete(c: TasbihCounter): boolean {
  return c.subhanallah === 33 && c.alhamdulillah === 33 && c.allahuakbar === 34;
}

// ---------------------------------------------------------------------------
// Azm Mode — strict resolution contracts
// ---------------------------------------------------------------------------

export interface AzmCommitment {
  id: string;
  /** User-written resolution, e.g. "No social media before Zuhr". */
  resolution: string;
  /** Domain substrings the Azm blocks while active. */
  blockedDomains: string[];
  /** Inclusive start date (ISO). */
  startOn: string;
  /** Inclusive end date (ISO), or null for open-ended. */
  endOn: string | null;
  /** Whether the user has broken it (records the date; kept as honest history). */
  brokenOn: string | null;
}

export function azmIsActive(a: AzmCommitment, today: string): boolean {
  if (a.brokenOn !== null) return false;
  if (today < a.startOn) return false;
  if (a.endOn !== null && today > a.endOn) return false;
  return true;
}

export function azmBlocks(a: AzmCommitment, host: string): boolean {
  const h = host.toLowerCase();
  return a.blockedDomains.some((d) => h.includes(d.toLowerCase()));
}

/** The shell's single entry point: does an active Azm block this host today? */
export function azmVerdict(commitments: AzmCommitment[], host: string, today: string): AzmCommitment | null {
  for (const a of commitments) {
    if (azmIsActive(a, today) && azmBlocks(a, host)) return a;
  }
  return null;
}
