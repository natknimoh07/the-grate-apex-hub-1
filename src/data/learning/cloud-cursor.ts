// What a start has to read from the account (quota work, 2026-12-27). The app used to download the
// whole history at every start (up to 200 quiz results, 1,500 learning events and 150 days of
// answers), which used up the free daily reads. The device already holds that history, so after one
// full read it asks only for records the database saved since last time (`savedAt`, written by the
// server). A full read is still made every week (every 3 days until 2026-12-28: it was the largest
// read of grate-apex-live), and whenever this device holds fewer records
// than it did (storage cleared or full), so nothing can stay missing. Pure: tests/cloud-cursor.test.mjs.

/** A full read at least this often: it also re-sends anything an earlier upload missed. */
export const FULL_EVERY_MS = 7 * 24 * 60 * 60_000;
/** Asked again from a little before the newest record seen, so none saved at the same moment is skipped. */
export const OVERLAP_MS = 10 * 60_000;
/** Records made this close before the last sync may still have been waiting to be sent. */
export const UPLOAD_MARGIN_MS = 5 * 60_000;

export type SyncMark = {
  /** Whose records, in which project (a moved learner reads everything once again). */
  key: string;
  /** The database's time of the newest record read. */
  cursor: number;
  /** This device's time of that read. */
  syncedAt: number;
  fullAt: number;
  /** How many records this device held after that read. */
  count: number;
};

export type ReadPlan = {
  /** Read only what was saved after this; null reads everything. */
  since: number | null;
  /** Local records made before this are already in the account: don't try to send them again. */
  uploadAfter: number;
};

export function planRead(mark: SyncMark | null, key: string, localCount: number, now: number): ReadPlan {
  const usable = mark !== null && mark.key === key && mark.cursor > 0 && localCount >= mark.count
    && now >= mark.fullAt && now - mark.fullAt < FULL_EVERY_MS;
  if (!usable) return { since: null, uploadAfter: 0 };
  return { since: Math.max(0, mark.cursor - OVERLAP_MS), uploadAfter: mark.syncedAt - UPLOAD_MARGIN_MS };
}

/** The mark to keep after a read the database itself answered. */
export function nextMark(previous: SyncMark | null, key: string, plan: ReadPlan, newestSavedAt: number, localCount: number, startedAt: number): SyncMark {
  const full = plan.since === null;
  const kept = !full && previous?.key === key ? previous : null;
  return {
    key,
    cursor: Math.max(kept?.cursor ?? 0, newestSavedAt),
    syncedAt: startedAt,
    fullAt: kept?.fullAt ?? startedAt,
    count: localCount,
  };
}

export function parseMark(saved: string | null): SyncMark | null {
  if (!saved) return null;
  try {
    const value = JSON.parse(saved) as Partial<SyncMark>;
    const numbers = [value.cursor, value.syncedAt, value.fullAt, value.count];
    return typeof value.key === 'string' && numbers.every((item) => typeof item === 'number' && Number.isFinite(item))
      ? (value as SyncMark)
      : null;
  } catch {
    return null;
  }
}
