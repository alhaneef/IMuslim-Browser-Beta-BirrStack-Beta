/**
 * IMuslim Browser — Hijri-first calendar, Qibla, Productivity suite,
 * Shariah search client (Tasks M1-6..M1-9).
 * BismiLLAH Ar-Rahman Ar-Raheem.
 *
 * All date logic is Hijri-first: the primary calendar is Umm al-Qura (engine
 * BIntl, 1897/1897 authority match), the tabular calendar is the documented
 * fallback. Productivity (PM/Todo + Notes) persists via the engine's
 * StorageArea. The Shariah search client speaks the engine's BNet HTTP layer
 * and applies the content policy BEFORE rendering anything.
 */

import { fromHijri, hijriMonthLength, toHijri, type GregorianYMD, type HijriDateResult } from 'birrbrowser-engine';
import { qiblaBearing } from 'birrbrowser-engine';
import { StorageArea, type StorageView } from 'birrbrowser-engine';

// ---------------------------------------------------------------------------
// Hijri calendar (primary)
// ---------------------------------------------------------------------------

export interface HijriMonthGrid {
  hijriYear: number;
  hijriMonth: number;
  monthLengthDays: number;
  /** Day 1..monthLength -> gregorian ISO date strings. */
  gregorianDates: string[];
}

export function hijriMonthGrid(hy: number, hm: number): HijriMonthGrid {
  const len = hijriMonthLength(hy, hm);
  const gregorianDates: string[] = [];
  for (let d = 1; d <= len; d++) {
    const g: GregorianYMD = fromHijri(hy, hm, d);
    gregorianDates.push(`${g.y}-${String(g.m).padStart(2, '0')}-${String(g.d).padStart(2, '0')}`);
  }
  return { hijriYear: hy, hijriMonth: hm, monthLengthDays: len, gregorianDates };
}

export function hijriToday(utcDate: Date): HijriDateResult {
  return toHijri({ y: utcDate.getUTCFullYear(), m: utcDate.getUTCMonth() + 1, d: utcDate.getUTCDate() });
}

// ---------------------------------------------------------------------------
// Qibla
// ---------------------------------------------------------------------------

export function qiblaFor(latitude: number, longitude: number): { bearing: number; cardinal: string } {
  const bearing = qiblaBearing(latitude, longitude);
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const idx = Math.round(((bearing % 360) + 360) % 360 / 22.5) % 16;
  return { bearing: Math.round(bearing * 100) / 100, cardinal: dirs[idx] };
}

// ---------------------------------------------------------------------------
// Productivity suite (PM/Todo + Notes) — BStorage-backed
// ---------------------------------------------------------------------------

export interface TodoItem {
  id: string;
  text: string;
  done: boolean;
  hijriDue: string | null; // "1448-06-25" Hijri-first due dates
}

export interface TodoStore {
  add(text: string, hijriDue?: string): Promise<TodoItem>;
  toggle(id: string): Promise<TodoItem | null>;
  remove(id: string): Promise<boolean>;
  list(): Promise<TodoItem[]>;
}

export function todoStore(area: StorageArea, origin = 'imuslim://todo'): TodoStore {
  const view: StorageView = area.namespace(origin);
  let seq = 0;
  const load = async (): Promise<TodoItem[]> => {
    const raw = await view.get('items');
    if (!raw) return [];
    return JSON.parse(raw) as TodoItem[];
  };
  const save = async (items: TodoItem[]): Promise<void> => {
    await view.set('items', JSON.stringify(items));
  };
  return {
    async add(text, hijriDue = null) {
      const items = await load();
      const item: TodoItem = { id: `t${Date.now()}-${seq++}`, text, done: false, hijriDue };
      items.push(item);
      await save(items);
      return item;
    },
    async toggle(id) {
      const items = await load();
      const item = items.find((t) => t.id === id);
      if (!item) return null;
      item.done = !item.done;
      await save(items);
      return item;
    },
    async remove(id) {
      const items = await load();
      const next = items.filter((t) => t.id !== id);
      await save(next);
      return next.length !== items.length;
    },
    async list() {
      return load();
    },
  };
}

export interface Note {
  id: string;
  title: string;
  body: string;
  hijriCreated: string;
  updatedMs: number;
}

export function noteStore(area: StorageArea, origin = 'imuslim://notes'): {
  upsert(note: { id?: string; title: string; body: string; hijriCreated: string }): Promise<Note>;
  get(id: string): Promise<Note | null>;
  list(): Promise<Note[]>;
  remove(id: string): Promise<boolean>;
} {
  const view = area.namespace(origin);
  const load = async (): Promise<Record<string, Note>> => {
    const raw = await view.get('notes');
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, Note>;
  };
  const save = async (m: Record<string, Note>): Promise<void> => {
    await view.set('notes', JSON.stringify(m));
  };
  return {
    async upsert(note) {
      const map = await load();
      const id = note.id ?? `n${Date.now()}`;
      const existing = map[id];
      const item: Note = {
        id,
        title: note.title,
        body: note.body,
        hijriCreated: existing?.hijriCreated ?? note.hijriCreated,
        updatedMs: Date.now(),
      };
      map[id] = item;
      await save(map);
      return item;
    },
    async get(id) {
      const map = await load();
      return map[id] ?? null;
    },
    async list() {
      const map = await load();
      return Object.values(map).sort((a, b) => b.updatedMs - a.updatedMs);
    },
    async remove(id) {
      const map = await load();
      if (!(id in map)) return false;
      delete map[id];
      await save(map);
      return true;
    },
  };
}

// ---------------------------------------------------------------------------
// Shariah search client — policy applied BEFORE rendering
// ---------------------------------------------------------------------------

/**
 * The browser-integrated Shariah search: queries go to the hosted search
 * service (owner-configured endpoint) over the engine's BNet fetch. Every
 * result passes through the content policy gate before it may be rendered.
 * While the hosted service is being deployed (per spec §8), the client is
 * real and the endpoint is user-configurable — the browser will not pretend
 * a service exists that does not, and falls back to the local corpus search
 * (Qur'an/Hadith) which is fully functional offline.
 */

export interface SearchResultItem {
  kind: 'verse' | 'hadith' | 'web';
  reference: string;
  text: string;
  url: string;
}

export type PolicyVerdict = 'allow' | 'review' | 'blocked';

export interface SearchPolicy {
  /** Domain substrings that are always blocked. */
  blockedDomains: string[];
  /** Domain substrings always allowed (e.g. the search service itself). */
  allowedDomains: string[];
}

export const DEFAULT_SEARCH_POLICY: SearchPolicy = {
  blockedDomains: ['gambl', 'casino', 'porn', 'xxx', 'adult', 'dating', 'riba', 'interest-loan', 'alcohol', 'liquor', 'brewery'],
  allowedDomains: ['quran', 'hadith', 'sunnah', 'islam'],
};

export function policyVerdict(url: string, policy: SearchPolicy): PolicyVerdict {
  const lower = url.toLowerCase();
  if (policy.blockedDomains.some((d) => lower.includes(d))) return 'blocked';
  if (policy.allowedDomains.some((d) => lower.includes(d))) return 'allow';
  return 'review';
}

/** The response contract of the hosted Shariah search service. */
export interface SearchServiceResponse {
  results: Array<{ kind: 'web'; reference: string; text: string; url: string }>;
}

export function validateSearchServiceResponse(body: unknown): body is SearchServiceResponse {
  if (typeof body !== 'object' || body === null) return false;
  const b = body as { results?: unknown };
  if (!Array.isArray(b.results)) return false;
  return b.results.every((r) => typeof (r as { url?: unknown }).url === 'string');
}


