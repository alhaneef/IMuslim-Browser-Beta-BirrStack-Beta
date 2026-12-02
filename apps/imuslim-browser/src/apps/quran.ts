/**
 * IMuslim Browser — Qur'an app (Task M1-2).
 * BismiLLAH Ar-Rahman Ar-Raheem.
 *
 * The complete Qur'an in Uthmani script is BUNDLED — the Tanzil Uthmani text
 * (verified corpus, 114 suwar / 6236 ayat; counts validated at build time).
 * No network is required for reading, and nothing here is a stub: every verse
 * the app shows comes from the bundled corpus file.
 */

import quranData from '../data/quran/uthmani.json';
import chaptersData from '../data/quran/chapters.json';

export interface Verse {
  chapter: number;
  verse: number;
  text: string;
}

export interface ChapterMeta {
  id: number;
  name: string;
  transliteration: string;
  translation: string;
  type: string;
  total_verses: number;
}

interface ChapterData {
  [chapter: string]: Verse[];
}

interface ChaptersWrapper {
  chapters: ChapterMeta[];
}

const DATA = quranData as unknown as ChapterData;
const CHAPTERS = (chaptersData as unknown as ChaptersWrapper).chapters;

export const TOTAL_AYAT = 6236;

/** Build-time integrity gate: the bundled corpus MUST be complete. */
export function validateCorpus(): { ok: boolean; chapters: number; ayat: number; errors: string[] } {
  const errors: string[] = [];
  if (Object.keys(DATA).length !== 114) errors.push(`expected 114 chapters, got ${Object.keys(DATA).length}`);
  let ayat = 0;
  for (const [k, verses] of Object.entries(DATA)) {
    const meta = CHAPTERS.find((c) => c.id === Number(k));
    ayat += verses.length;
    if (!meta) {
      errors.push(`chapter ${k} missing metadata`);
      continue;
    }
    if (verses.length !== meta.total_verses) {
      errors.push(`chapter ${k} has ${verses.length} verses, metadata says ${meta.total_verses}`);
    }
    for (let i = 0; i < verses.length; i++) {
      if (verses[i].verse !== i + 1) errors.push(`chapter ${k} verse numbering gap at index ${i}`);
      if (!verses[i].text || verses[i].text.length === 0) errors.push(`chapter ${k} verse ${i + 1} empty text`);
    }
  }
  if (ayat !== TOTAL_AYAT) errors.push(`expected 6236 ayat, got ${ayat}`);
  return { ok: errors.length === 0, chapters: Object.keys(DATA).length, ayat, errors };
}

export function chapterList(): ChapterMeta[] {
  return CHAPTERS;
}

export function chapterMeta(chapter: number): ChapterMeta | null {
  return CHAPTERS.find((c) => c.id === chapter) ?? null;
}

export function versesOf(chapter: number): Verse[] {
  return DATA[String(chapter)] ?? [];
}

export function verse(chapter: number, verseNum: number): Verse | null {
  const arr = versesOf(chapter);
  return arr[verseNum - 1] ?? null;
}

/** Verse-range fetch (e.g. a Khatm day's portion). End is inclusive. */
export function verseRange(chapter: number, from: number, to: number): Verse[] {
  return versesOf(chapter).slice(from - 1, to);
}

// ---------------------------------------------------------------------------
// Quranic adhkar — generated FROM the bundled corpus (fully authentic source)
// ---------------------------------------------------------------------------

export interface QuranicDhikr {
  id: string;
  title: string;
  reference: string;
  /** Suggested repetition count for adhkar scheduling. */
  repetitions: number;
  text: string;
}

/** The established Quranic adhkar, extracted from the bundled Uthmani text. */
export function quranicAdhkar(): QuranicDhikr[] {
  const out: QuranicDhikr[] = [];
  const kursi = verse(2, 255);
  if (kursi) {
    out.push({
      id: 'ayat-al-kursi',
      title: 'Ayat al-Kursi',
      reference: 'Al-Baqarah 2:255',
      repetitions: 1,
      text: kursi.text,
    });
  }
  const ikhlas = versesOf(112);
  const falaq = versesOf(113);
  const nas = versesOf(114);
  if (ikhlas.length === 4 && falaq.length === 5 && nas.length === 6) {
    out.push({
      id: 'al-muawwidhatayn',
      title: 'Al-Ikhlas, Al-Falaq, An-Nas',
      reference: '112:1-4, 113:1-5, 114:1-6',
      repetitions: 3,
      text: [...ikhlas, ...falaq, ...nas].map((v) => v.text).join('\n'),
    });
  }
  const hashr = versesOf(59);
  if (hashr.length >= 24) {
    out.push({
      id: 'awalakhir-hashr',
      title: "Last verses of Al-Hashr (59:22-24) — the Beautiful Names",
      reference: 'Al-Hashr 59:22-24',
      repetitions: 1,
      text: hashr.slice(21).map((v) => v.text).join('\n'),
    });
  }
  const baqarahEnd = versesOf(2);
  if (baqarahEnd.length >= 286) {
    out.push({
      id: 'kaffarat-layla',
      title: 'The last two verses of Al-Baqarah',
      reference: 'Al-Baqarah 2:285-286',
      repetitions: 1,
      text: baqarahEnd.slice(284).map((v) => v.text).join('\n'),
    });
  }
  const imran = versesOf(3);
  if (imran.length >= 191) {
    out.push({
      id: 'awalakhir-imran',
      title: 'Last verses of Al-Imran (3:190-191)',
      reference: 'Al-Imran 3:190-191',
      repetitions: 1,
      text: imran.slice(189).map((v) => v.text).join('\n'),
    });
  }
  return out;
}

// ---------------------------------------------------------------------------
// Khatm state machine — 30 juz, per-day reading plan + progress tracking
// ---------------------------------------------------------------------------

export interface KhatmState {
  /** Plan start (Hijri day count key, e.g. ISO gregorian date string). */
  startedOn: string | null;
  /** Planned total days (e.g. 30 for a one-month khatm). */
  totalDays: number;
  /** Number of completed juz (0..30), derived from the per-day ledger. */
  completedJuz: number;
  /** Ledger: date -> juz read that day (count). */
  ledger: Record<string, number>;
}

export function newKhatm(totalDays = 30): KhatmState {
  return { startedOn: null, totalDays, completedJuz: 0, ledger: {} };
}

export function khatmStart(state: KhatmState, onDate: string): KhatmState {
  if (state.startedOn !== null) return state; // already started; caller decides restart
  return { ...state, startedOn: onDate, totalDays: state.totalDays, ledger: {} };
}

/** Record that `juzCount` juz were read on a date; recompute progress. */
export function khatmRecord(state: KhatmState, onDate: string, juzCount: number): KhatmState {
  const prev = state.ledger[onDate] ?? 0;
  const ledger = { ...state.ledger, [onDate]: Math.min(30, prev + juzCount) };
  const completedJuz = Math.min(30, Object.values(ledger).reduce((a, b) => a + b, 0));
  return { ...state, ledger, completedJuz };
}

/** Expected juz index (1-based) for a given plan day, or null before start. */
export function khatmExpectedJuz(state: KhatmState, today: string): number | null {
  if (state.startedOn === null) return null;
  const start = new Date(state.startedOn + 'T00:00:00Z');
  const now = new Date(today + 'T00:00:00Z');
  const dayNum = Math.floor((now.getTime() - start.getTime()) / 86_400_000) + 1;
  if (dayNum < 1) return null;
  return Math.min(30, Math.ceil((dayNum * 30) / state.totalDays));
}
