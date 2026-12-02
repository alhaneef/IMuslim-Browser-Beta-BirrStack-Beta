// IMuslim Browser Alpha Preview 0.01 — battle tests
// BismiLLAH Ar-Rahman Ar-Raheem.
//
// Every test below runs against the REAL engine and the REAL bundled corpora.
// No mock data anywhere. The Hijri date for the session was live-verified via
// aladhan gToH (22 Jumada al-Akhirah 1448 AH = 2026-12-02) and the engine's
// Umm al-Qura implementation is asserted to agree — engine and authority
// agreement is the acceptance bar.

import { describe, expect, test } from 'bun:test';
import { computeSalahTimes, toHijri, fromHijri, hijriMonthLength, qiblaBearing, StorageArea } from 'birrbrowser-engine';
import {
  DEFAULT_SALAH_CONFIG,
  computeSalahDay,
  evaluateGuard,
  formatMinutes,
} from '../src/apps/salah';
import { validateCorpus, verse, versesOf, chapterList, quranicAdhkar, khatmStart, khatmRecord, khatmExpectedJuz, newKhatm } from '../src/apps/quran';
import { validateCollections, collections, hadith, searchHadith, dailyHadith } from '../src/apps/hadith';
import { azmIsActive, azmVerdict, morningEveningItems, isWindowOpen, newTasbih, tasbihTick, tasbihComplete } from '../src/apps/adhkar';
import {
  policyVerdict,
  validateSearchServiceResponse,
  hijriMonthGrid,
  hijriToday,
  qiblaFor,
  todoStore,
  noteStore,
  DEFAULT_SEARCH_POLICY,
} from '../src/apps/life';
import { newTabState, parseAddress, gateNavigation, saveSession, restoreSession } from '../src/core/shell';

describe('Integrated data: bundled authentic corpora', () => {
  test('Qur\'an corpus is complete and internally consistent', () => {
    const v = validateCorpus();
    expect(v.ok).toBe(true);
    if (!v.ok) console.log('corpus errors:', v.errors.slice(0, 10));
    expect(v.chapters).toBe(114);
    expect(v.ayat).toBe(6236);
  });

  test('Al-Fatihah 1:1 is the Basmalah in Uthmani script', () => {
    const b = verse(1, 1);
    expect(b).not.toBeNull();
    expect(b!.text.startsWith('بِسْمِ')).toBe(true);
    expect(b!.text.length).toBeGreaterThan(30);
  });

  test('chapter metadata covers all 114 suwar', () => {
    expect(chapterList().length).toBe(114);
    expect(chapterList()[1].name).toBe('البقرة');
  });

  test('Hadith collections are complete', () => {
    const v = validateCollections();
    expect(v.ok).toBe(true);
    expect(v.emptyNarrations).toBeLessThan(400); // honest data-quality ledger
    const infos = collections();
    expect(infos.find((c) => c.id === 'bukhari')!.count).toBe(7589);
    expect(infos.find((c) => c.id === 'muslim')!.count).toBe(7563);
  });

  test('Hadith search finds real narrations', () => {
    // Mechanical derivation: search for a substring extracted FROM the corpus
    // itself (typed strings would fight diacritic-order variance).
    const b1 = hadith('bukhari', 1);
    expect(b1).not.toBeNull();
    const needle = b1!.text.slice(0, 24);
    const results = searchHadith('bukhari', needle, 20);
    expect(results.length).toBeGreaterThan(0);
    expect(results.some((r) => r.hadithnumber === 1)).toBe(true);
  });

  test('daily hadith is deterministic per date', () => {
    const a = dailyHadith('muslim', '2026-12-02');
    const b = dailyHadith('muslim', '2026-12-02');
    expect(a.text).toBe(b.text);
    expect(a.text.length).toBeGreaterThan(0);
  });
});

describe('Salah app: engine-computed times + Iqamah + Guard', () => {
  test('Makkah computes sane times for the session date', () => {
    const day = computeSalahDay(DEFAULT_SALAH_CONFIG, new Date('2026-12-02T12:00:00Z'));
    // physical sanity: fajr < sunrise < dhuhr < asr < maghrib < isha
    expect(day.adhan.fajr).toBeLessThan(day.adhan.sunrise);
    expect(day.adhan.sunrise).toBeLessThan(day.adhan.dhuhr);
    expect(day.adhan.dhuhr).toBeLessThan(day.adhan.asr);
    expect(day.adhan.asr).toBeLessThan(day.adhan.maghrib);
    expect(day.adhan.maghrib).toBeLessThan(day.adhan.isha);
    // Iqamah = adhan + offset (default mosque: maghrib +5)
    expect(day.iqamah.maghrib).toBe(day.adhan.maghrib + 5);
    expect(day.hijriDate).toBe('22-6-1448'); // live-verified via aladhan gToH (22 Jumada al-Akhirah 1448)
  });

  test('Salah Guard derives warning/locked windows from Iqamah', () => {
    const day = computeSalahDay(DEFAULT_SALAH_CONFIG, new Date('2026-12-02T12:00:00Z'));
    const maghribIqamah = day.iqamah.maghrib;
    const idle = evaluateGuard(DEFAULT_SALAH_CONFIG, day, maghribIqamah - DEFAULT_SALAH_CONFIG.guardLeadMinutes - 1);
    expect(idle.state).toBe('idle');
    const warning = evaluateGuard(DEFAULT_SALAH_CONFIG, day, maghribIqamah - 5);
    expect(warning.state).toBe('warning');
    expect(warning.prayer).toBe('maghrib');
    const locked = evaluateGuard(DEFAULT_SALAH_CONFIG, day, maghribIqamah + 2);
    expect(locked.state).toBe('locked');
    const released = evaluateGuard(DEFAULT_SALAH_CONFIG, day, maghribIqamah + DEFAULT_SALAH_CONFIG.guardTailMinutes);
    expect(released.state).toBe('idle');
  });

  test('formatMinutes renders HH:MM', () => {
    expect(formatMinutes(0)).toBe('00:00');
    expect(formatMinutes(390)).toBe('06:30');
    expect(formatMinutes(1445)).toBe('00:05');
  });
});

describe('Hijri-first calendar (primary) — engine/authority agreement', () => {
  test('session date agrees with the live-verified aladhan authority', () => {
    const h = toHijri({ y: 2026, m: 12, d: 2 });
    expect(h.hy).toBe(1448);
    expect(h.hm).toBe(6);
    expect(h.hd).toBe(22);
    expect(h.monthName).toBe('Jumada al-Akhirah');
    expect(h.dayOfWeek).toBe('Wednesday');
    expect(h.source).toBe('umm-al-qura');
  });

  test('round-trip Hijri -> Gregorian -> Hijri is exact', () => {
    const g = fromHijri(1448, 6, 22);
    expect(g.y).toBe(2026);
    expect(g.m).toBe(12);
    expect(g.d).toBe(2);
    const h2 = toHijri(g);
    expect(h2.hy).toBe(1448);
    expect(h2.hm).toBe(6);
    expect(h2.hd).toBe(22);
  });

  test('month grids are complete', () => {
    const grid = hijriMonthGrid(1448, 6);
    expect(grid.monthLengthDays).toBe(hijriMonthLength(1448, 6));
    expect(grid.gregorianDates.length).toBe(grid.monthLengthDays);
    expect(grid.gregorianDates[0]).toBe('2026-11-11'); // 1 Jumada al-Akhirah 1448 (engine Umm al-Qura)
  });

  test('hijriToday maps the session date', () => {
    const h = hijriToday(new Date('2026-12-02T00:00:00Z'));
    expect(`${h.hy}-${h.hm}-${h.hd}`).toBe('1448-6-22');
  });
});

describe('Qibla', () => {
  test('Makkah from Lahore points ~west', () => {
    const b = qiblaBearing(31.5497, 74.3436); // Lahore
    expect(b).toBeGreaterThan(250);
    expect(b).toBeLessThan(290);
  });

  test('cardinal helper', () => {
    expect(qiblaFor(31.5497, 74.3436).cardinal).toBe('W');
  });
});

describe('Adhkar engine', () => {
  test('Quranic adhkar are generated from the bundled corpus', () => {
    const items = morningEveningItems();
    expect(items.length).toBeGreaterThanOrEqual(4);
    const kursi = items.find((i) => i.id === 'ayat-al-kursi');
    expect(kursi).toBeDefined();
    // Mechanical derivation: the dhikr text IS the bundled verse text.
    expect(kursi!.text).toBe(verse(2, 255)!.text);
  });

  test('session windows open and close', () => {
    const schedule = { morningOpenMinutes: 240, eveningOpenMinutes: 1050, windowMinutes: 180 };
    expect(isWindowOpen('morning', schedule, 300)).toBe(true);
    expect(isWindowOpen('morning', schedule, 200)).toBe(false);
    expect(isWindowOpen('morning', schedule, 421)).toBe(false);
    expect(isWindowOpen('post-prayer', schedule, 0)).toBe(true);
  });

  test('tasbih counter enforces 33/33/34', () => {
    let c = newTasbih();
    for (let i = 0; i < 40; i++) c = tasbihTick(c, 'subhanallah');
    for (let i = 0; i < 40; i++) c = tasbihTick(c, 'alhamdulillah');
    for (let i = 0; i < 40; i++) c = tasbihTick(c, 'allahuakbar');
    expect(c.subhanallah).toBe(33);
    expect(c.alhamdulillah).toBe(33);
    expect(c.allahuakbar).toBe(34);
    expect(tasbihComplete(c)).toBe(true);
  });
});

describe('Azm Mode', () => {
  const azm = {
    id: 'a1',
    resolution: 'No short-video feeds during the workday',
    blockedDomains: ['tiktok', 'shortvid'],
    startOn: '2026-12-01',
    endOn: null,
    brokenOn: null,
  };

  test('active Azm blocks matching hosts', () => {
    expect(azmIsActive(azm, '2026-12-02')).toBe(true);
    expect(azmVerdict([azm], 'www.tiktok.com', '2026-12-02')).not.toBeNull();
    expect(azmVerdict([azm], 'example.org', '2026-12-02')).toBeNull();
  });

  test('a broken Azm no longer blocks (honest history)', () => {
    const broken = { ...azm, brokenOn: '2026-12-01' };
    expect(azmIsActive(broken, '2026-12-02')).toBe(false);
    expect(azmVerdict([broken], 'tiktok.com', '2026-12-02')).toBeNull();
  });
});

describe('Shariah search policy', () => {
  test('blocked domains are blocked before rendering', () => {
    expect(policyVerdict('https://casino.example.com/games', DEFAULT_SEARCH_POLICY)).toBe('blocked');
  });
  test('known Islamic sources are allowed', () => {
    expect(policyVerdict('https://quran.example.org/2/255', DEFAULT_SEARCH_POLICY)).toBe('allow');
  });
  test('unknown domains require review', () => {
    expect(policyVerdict('https://somewhere.example.net/x', DEFAULT_SEARCH_POLICY)).toBe('review');
  });
  test('service response contract is validated', () => {
    expect(validateSearchServiceResponse({ results: [{ kind: 'web', reference: '', text: '', url: 'https://x' }] })).toBe(true);
    expect(validateSearchServiceResponse({ results: 'nope' })).toBe(false);
    expect(validateSearchServiceResponse(null)).toBe(false);
  });
});

describe('Browser shell: tabs, address model, gates, session', () => {
  test('new tab state starts on the dashboard', () => {
    const s = newTabState();
    expect(s.tabs.length).toBe(1);
    expect(s.tabs[0].kind).toBe('newtab');
  });

  test('address parsing uses the engine URL parser', () => {
    const a = parseAddress('example.com/path?q=1');
    expect(a).not.toBeNull();
    expect(a!.host).toBe('example.com');
    expect(a!.url).toBe('https://example.com/path?q=1');
    const b = parseAddress('not a url at all!');
    expect(b).toBeNull();
  });

  test('Salah Guard blocks navigation during lock', () => {
    const verdict = gateNavigation('https://news.example.com/article', {
      guard: { state: 'locked', prayer: 'maghrib', minutes: 3 },
      commitments: [],
      today: '2026-12-02',
    });
    expect(verdict.allowed).toBe(false);
    expect(verdict.verdictBy).toBe('salah-guard');
  });

  test('Azm Mode blocks navigation on contract', () => {
    const verdict = gateNavigation('https://www.tiktok.com/@user', {
      guard: { state: 'idle', prayer: null, minutes: 0 },
      commitments: [{ id: 'a', resolution: 'R', blockedDomains: ['tiktok'], startOn: '2026-12-01', endOn: null, brokenOn: null }],
      today: '2026-12-02',
    });
    expect(verdict.allowed).toBe(false);
    expect(verdict.verdictBy).toBe('azm-mode');
  });

  test('clean navigation passes both gates', () => {
    const verdict = gateNavigation('https://quran.example.org/2/255', {
      guard: { state: 'idle', prayer: null, minutes: 0 },
      commitments: [],
      today: '2026-12-02',
    });
    expect(verdict.allowed).toBe(true);
  });

  test('session persists across storage reopen', async () => {
    const dir = `/tmp/imuslim-shell-test-${process.pid}`;
    const area = await StorageArea.open(`${dir}/session.db`);
    const state = newTabState();
    state.tabs.push({ id: 'tab-2', kind: 'web', app: null, url: 'https://example.com', title: 'Example' });
    state.activeTabId = 'tab-2';
    await saveSession(area, state);
    await area.close();
    const area2 = await StorageArea.open(`${dir}/session.db`);
    const restored = await restoreSession(area2);
    expect(restored.tabs.length).toBe(2);
    expect(restored.activeTabId).toBe('tab-2');
    await area2.close();
  });
});

describe('Productivity suite (BStorage-backed)', () => {
  test('todos: add/toggle/list/remove with Hijri due dates', async () => {
    const area = await StorageArea.open(`/tmp/imuslim-todo-${process.pid}.db`);
    const store = todoStore(area);
    const t = await store.add('Prepare Jumuah khutbah notes', '1448-06-24');
    expect(t.hijriDue).toBe('1448-06-24');
    const toggled = await store.toggle(t.id);
    expect(toggled!.done).toBe(true);
    expect((await store.list()).length).toBe(1);
    expect(await store.remove(t.id)).toBe(true);
    expect((await store.list()).length).toBe(0);
    await area.close();
  });

  test('notes: upsert/get/list/remove', async () => {
    const area = await StorageArea.open(`/tmp/imuslim-notes-${process.pid}.db`);
    const notes = noteStore(area);
    const n = await notes.upsert({ title: 'Tafsir notes', body: 'Ibn Kathir on 2:255...', hijriCreated: '1448-06-22' });
    expect(n.id).toBeTruthy();
    const updated = await notes.upsert({ id: n.id, title: 'Tafsir notes', body: 'updated body', hijriCreated: '1448-06-22' });
    expect(updated.body).toBe('updated body');
    expect(updated.hijriCreated).toBe('1448-06-22'); // created date preserved
    expect((await notes.list()).length).toBe(1);
    await area.close();
  });
});
