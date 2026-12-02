/**
 * IMuslim Browser — Salah app (Task M1-1).
 * BismiLLAH Ar-Rahman Ar-Raheem.
 *
 * Fully integrated, not a separate application: prayer times are computed by
 * BirrBrowserEngine's BIntl core (astronomical calculation, verified against
 * 31 fixture cases / 186 comparisons with zero-minute deviation on mandated
 * cases), Iqamah offsets are per-mosque configurable, and the Salah Guard
 * derives lock windows from the configured Iqamah times.
 *
 * This module owns NO numbers of its own — every time comes from the engine.
 */

import { computeSalahTimes, computeWithIqamah, toHijri, type SalahInput, type SalahTimes, type SalahMethod } from 'birrbrowser-engine';

// ---------------------------------------------------------------------------
// Configuration model (persisted by the browser shell via BStorage)
// ---------------------------------------------------------------------------

export interface MosqueIqamahConfig {
  /** Stable mosque identifier (user-created or selected). */
  id: string;
  /** Display name, e.g. "Masjid an-Nur". */
  name: string;
  /** Minutes after the computed adhan time that jamaah is called. */
  iqamahOffsets: {
    fajrMinAfter: number;
    sunriseMinAfter: number;
    dhuhrMinAfter: number;
    asrMinAfter: number;
    maghribMinAfter: number;
    ishaMinAfter: number;
  };
  /** Whether this mosque is the active reference for the Salah Guard. */
  active: boolean;
}

export interface SalahAppConfig {
  /** WGS84 coordinates — provided by the user or location services. */
  latitude: number;
  longitude: number;
  /** Elevation in metres (used by the engine for sunset depression). */
  elevationM: number;
  /** Timezone offset in minutes east of UTC. */
  timezoneOffsetMinutes: number;
  /** Calculation method (engine-validated presets: MWL, ISNA, Egypt, Makkah, ...). */
  method: SalahMethod;
  /** Asr shadow factor: 1 = Shafi (standard), 2 = Hanafi. */
  asrFactor: number;
  /** Per-mosque Iqamah table; at least the default mosque is always present. */
  mosques: MosqueIqamahConfig[];
  /** Minutes before Iqamah at which the Salah Guard engages. */
  guardLeadMinutes: number;
  /** Minutes after Iqamah during which the guard remains engaged. */
  guardTailMinutes: number;
}

export const DEFAULT_SALAH_CONFIG: SalahAppConfig = {
  latitude: 21.4225,
  longitude: 39.8262, // Makkah default; user configures their own location
  elevationM: 277,
  timezoneOffsetMinutes: 180,
  method: 'MWL',
  asrFactor: 1,
  mosques: [
    {
      id: 'default',
      name: 'My mosque',
      iqamahOffsets: { fajrMinAfter: 20, sunriseMinAfter: 15, dhuhrMinAfter: 15, asrMinAfter: 15, maghribMinAfter: 5, ishaMinAfter: 15 },
      active: true,
    },
  ],
  guardLeadMinutes: 15,
  guardTailMinutes: 10,
};

// ---------------------------------------------------------------------------
// Salah computation
// ---------------------------------------------------------------------------

export interface SalahDay {
  /** Gregorian date (UTC calendar day the computation targets). */
  date: string;
  /** Hijri date string for the same day (Umm al-Qura), e.g. "22-06-1448". */
  hijriDate: string;
  /** Adhan times, minutes since local midnight. */
  adhan: SalahTimes;
  /** Active mosque's Iqamah times, minutes since local midnight. */
  iqamah: SalahTimes;
  /** Active mosque display name. */
  mosqueName: string;
}

function activeMosque(config: SalahAppConfig): MosqueIqamahConfig {
  const m = config.mosques.find((x) => x.active);
  return m ?? config.mosques[0];
}

/** Compute the full Salah day (adhan + Iqamah + Hijri) for a given UTC date. */
export function computeSalahDay(config: SalahAppConfig, utcDate: Date): SalahDay {
  const input: SalahInput = {
    lat: config.latitude,
    lon: config.longitude,
    elevationM: config.elevationM,
    timezoneMinutes: config.timezoneOffsetMinutes,
    date: { y: utcDate.getUTCFullYear(), m: utcDate.getUTCMonth() + 1, d: utcDate.getUTCDate() },
    method: config.method,
    asrFactor: config.asrFactor,
  };
  const adhan = computeSalahTimes(input);
  const mosque = activeMosque(config);
  const withIqamah = computeWithIqamah(input, mosque.iqamahOffsets);
  const hijri = toHijri({ y: utcDate.getUTCFullYear(), m: utcDate.getUTCMonth() + 1, d: utcDate.getUTCDate() });
  return {
    date: `${utcDate.getUTCFullYear()}-${String(utcDate.getUTCMonth() + 1).padStart(2, '0')}-${String(utcDate.getUTCDate()).padStart(2, '0')}`,
    hijriDate: `${hijri.hd}-${hijri.hm}-${hijri.hy}`,
    adhan,
    iqamah: withIqamah.iqamah,
    mosqueName: mosque.name,
  };
}

/** Minutes since local midnight -> "HH:MM" display. */
export function formatMinutes(minutes: number): string {
  const m = ((minutes % 1440) + 1440) % 1440;
  const h = Math.floor(m / 60);
  const mm = m % 60;
  return `${String(h).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

// ---------------------------------------------------------------------------
// Salah Guard — the lock window derivation
// ---------------------------------------------------------------------------

export type GuardState = 'idle' | 'warning' | 'locked';

export interface GuardVerdict {
  state: GuardState;
  /** Name of the prayer the guard concerns (null when idle). */
  prayer: string | null;
  /** Minutes until lock / remaining lock, depending on state. */
  minutes: number;
}

/**
 * Derive the Salah Guard state for a moment in time. The guard engages
 * `guardLeadMinutes` before Iqamah of the active mosque (warning), locks at
 * Iqamah, and releases `guardTailMinutes` after Iqamah. Locking is enforced
 * by the browser shell, not by this module — separation of computation and
 * enforcement.
 */
export function evaluateGuard(config: SalahAppConfig, day: SalahDay, nowMinutes: number): GuardVerdict {
  const order: Array<[string, number]> = [
    ['fajr', day.iqamah.fajr],
    ['dhuhr', day.iqamah.dhuhr],
    ['asr', day.iqamah.asr],
    ['maghrib', day.iqamah.maghrib],
    ['isha', day.iqamah.isha],
  ];
  for (const [prayer, iqamahMin] of order) {
    const lead = config.guardLeadMinutes;
    const tail = config.guardTailMinutes;
    const lockStart = iqamahMin;
    const lockEnd = iqamahMin + tail;
    if (nowMinutes >= lockStart && nowMinutes < lockEnd) {
      return { state: 'locked', prayer, minutes: lockEnd - nowMinutes };
    }
    if (nowMinutes >= iqamahMin - lead && nowMinutes < lockStart) {
      return { state: 'warning', prayer, minutes: lockStart - nowMinutes };
    }
  }
  return { state: 'idle', prayer: null, minutes: 0 };
}
