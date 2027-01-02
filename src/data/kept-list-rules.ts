// A list from the database that this device keeps, so a start doesn't read every document in it again
// (free daily reads, 2026-12-31: who follows whom, starred questions and notes were read whole each time).
//
//   looked at in the last few minutes  → the device's copy, no read at all
//   read in full in the last day       → the database is asked only HOW MANY there are (one read per 1,000);
//                                        the same number means the copy is still right
//   otherwise, or another number       → read in full
//
// What this device changes itself is put in the copy at once (`changeKept`). Pure: tests/quota-savings.test.mjs.

/** After a look, the copy is used without asking anything for this long. */
export const QUIET_MS = 10 * 60_000;
/** Read in full at least this often: one added and one removed elsewhere leaves the number the same. */
export const FULL_MS = 24 * 60 * 60_000;

export type Kept<T> = { items: T[]; readAt: number; lookedAt: number };
export type KeptStep = 'use' | 'count' | 'read';

export function keptStep(kept: Kept<unknown> | null, now: number): KeptStep {
  if (!kept || now < kept.lookedAt || now - kept.readAt >= FULL_MS) return 'read';
  return now - kept.lookedAt < QUIET_MS ? 'use' : 'count';
}

export function parseKept<T>(text: string | null): Kept<T> | null {
  try {
    const value = JSON.parse(text ?? 'null') as Partial<Kept<T>> | null;
    return value && Array.isArray(value.items) && Number.isFinite(value.readAt) && Number.isFinite(value.lookedAt) ? (value as Kept<T>) : null;
  } catch {
    return null;
  }
}

export type KeptSource<T> = {
  /** The whole list. `fromCache`: the browser's own copy, which may hold only part of it. */
  read: () => Promise<{ items: T[]; fromCache: boolean }>;
  /** How many the database holds. */
  count: () => Promise<number>;
  /** The most `read` can return, when it is limited. */
  max?: number;
};
type Store = { get: (key: string) => Promise<string | null>; set: (key: string, value: string) => Promise<void> };

export async function loadKept<T>(store: Store, key: string, source: KeptSource<T>, now = Date.now(), fresh = false): Promise<T[]> {
  const kept = parseKept<T>(await store.get(key).catch(() => null));
  const save = (items: T[], readAt: number) => store.set(key, JSON.stringify({ items, readAt, lookedAt: now })).catch(() => undefined);
  const step = fresh ? 'read' : keptStep(kept, now);
  if (kept && step === 'use') return kept.items;
  if (kept && step === 'count') {
    const total = await source.count().catch(() => null);
    // No answer (offline, or the free reads used up): the copy is the best there is.
    if (total === null) return kept.items;
    if (Math.min(total, source.max ?? Infinity) === kept.items.length) {
      await save(kept.items, kept.readAt);
      return kept.items;
    }
  }
  try {
    const { items, fromCache } = await source.read();
    if (fromCache) return kept ? kept.items : items; // not the database's answer: never kept as if it were
    await save(items, now);
    return items;
  } catch (error) {
    if (kept) return kept.items;
    throw error;
  }
}

/** Puts a change this device made into its copy (nothing to do when there is none yet). */
export async function changeKept<T>(store: Store, key: string, change: (items: T[]) => T[]): Promise<void> {
  const kept = parseKept<T>(await store.get(key).catch(() => null));
  if (kept) await store.set(key, JSON.stringify({ ...kept, items: change(kept.items) })).catch(() => undefined);
}
