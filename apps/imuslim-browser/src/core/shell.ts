/**
 * IMuslim Browser — browser shell (Task M1-0).
 * BismiLLAH Ar-Rahman Ar-Raheem.
 *
 * The browsing shell: tabs, the address model, session persistence via the
 * engine's BStorage, the New Tab dashboard, and the enforcement seam where
 * the Salah Guard and Azm Mode plug in. The shell owns NO policy of its own —
 * it delegates every verdict to the integrated apps.
 */

import { StorageArea, parseUrl } from 'birrbrowser-engine';
import { DEFAULT_SALAH_CONFIG, evaluateGuard, type SalahAppConfig, type SalahDay, type GuardVerdict } from '../apps/salah';
import { azmVerdict, type AzmCommitment } from '../apps/adhkar';

export type TabKind = 'web' | 'newtab' | 'app';

export interface Tab {
  id: string;
  kind: TabKind;
  /** Which integrated app (when kind === 'app'). */
  app: string | null;
  /** Current URL (when kind === 'web'). */
  url: string | null;
  title: string;
}

export interface NavigationVerdict {
  allowed: boolean;
  reason: string | null;
  /** The integrated app that issued the verdict (honest attribution). */
  verdictBy: string;
}

export interface ShellState {
  tabs: Tab[];
  activeTabId: string | null;
}

let tabSeq = 0;

export function newTabState(): ShellState {
  const tab: Tab = { id: `tab-${++tabSeq}`, kind: 'newtab', app: null, url: null, title: 'New Tab' };
  return { tabs: [tab], activeTabId: tab.id };
}

/** The address parse seam: uses the engine's BNet URL parser. */
export function parseAddress(input: string): { url: string; host: string } | null {
  const trimmed = input.trim();
  if (trimmed === '') return null;
  const parsed = parseUrl(/^https?:\/\//.test(trimmed) ? trimmed : `https://${trimmed}`);
  if (parsed === null) return null;
  return { url: parseUrlToString(parsed), host: parsed.host };
}

function parseUrlToString(parsed: unknown): string {
  // The engine URL parser returns `path` as a segment array; the shell
  // re-serializes it canonically.
  const p = parsed as { scheme: string; host: string; path: string[]; query: string | null };
  return `${p.scheme}://${p.host}/${p.path.join('/')}${p.query ? '?' + p.query : ''}`;
}

/**
 * The single navigation gate. Every tab navigation passes through here:
 * Salah Guard first (time-bound), then Azm Mode (contract-bound). Both apps
 * must allow; otherwise the navigation is refused with the honest reason.
 */
export function gateNavigation(
  url: string,
  deps: {
    guard: GuardVerdict;
    commitments: AzmCommitment[];
    today: string;
  },
): NavigationVerdict {
  const parsed = parseAddress(url);
  if (parsed === null) return { allowed: false, reason: 'unparseable address', verdictBy: 'shell' };

  if (deps.guard.state === 'locked') {
    return {
      allowed: false,
      reason: `Salah Guard: locked for ${deps.guard.prayer} (${deps.guard.minutes} min remaining)`,
      verdictBy: 'salah-guard',
    };
  }

  const azm = azmVerdict(deps.commitments, parsed.host, deps.today);
  if (azm !== null) {
    return {
      allowed: false,
      reason: `Azm Mode: "${azm.resolution}"`,
      verdictBy: 'azm-mode',
    };
  }

  return { allowed: true, reason: null, verdictBy: 'shell' };
}

/** Session persistence: tabs survive restarts via the engine's BStorage. */
export async function saveSession(area: StorageArea, state: ShellState): Promise<void> {
  await area.namespace('imuslim://session').set('tabs', JSON.stringify(state));
}

export async function restoreSession(area: StorageArea): Promise<ShellState> {
  const raw = await area.namespace('imuslim://session').get('tabs');
  if (raw === null) return newTabState();
  try {
    const state = JSON.parse(raw) as ShellState;
    if (!Array.isArray(state.tabs) || state.tabs.length === 0) return newTabState();
    return state;
  } catch {
    return newTabState();
  }
}

export type { SalahAppConfig, SalahDay, GuardVerdict };
export { DEFAULT_SALAH_CONFIG, evaluateGuard };
