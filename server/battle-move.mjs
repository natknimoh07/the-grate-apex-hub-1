// Battles moved to grate-apex-4 (owner, 2026-12-12). A learner's record (battleStats), battle
// settings (battleProfiles), or a room or key from before the move is copied once from the
// projects battles used before: grate-apex-3 first, then GrAte Apex Live. Nothing is deleted.
//
// When one of those projects can't be read (usually its free daily allowance ran out, which
// stopped battles for about ten learners on 2026-12-16), battles carry on: the learner's record
// and settings in grate-apex-4 start as provisional ones marked `_movePending`, and the old
// record is merged into them the first time it can be read again (after 08:00 GMT). So nobody
// waits for the reset, and nobody's earlier wins are hidden by a fresh record.
//
// api/battle.mjs uses this; tests/battle-move.test.mjs runs it against in-memory projects.
import { runOfWins, streakOf, tierFor } from '../api/_battle-rules.mjs';

export const MOVE_PENDING = '_movePending';
/** After a quota error the old project is left alone this long, so failing reads don't pile up. */
export const OLD_PROJECT_REST_MS = 10 * 60_000;

const BLOCKED_MAX = 200;
const RECENT_MAX = 15;

const COUNTERS = ['wins', 'losses', 'draws', 'points', 'played'];

export function withoutMovePending(value) {
  if (!value || typeof value !== 'object' || !(MOVE_PENDING in value)) return value;
  const { [MOVE_PENDING]: _ignored, ...clean } = value;
  return clean;
}

const number = (value) => (Number.isFinite(value) ? value : 0);

/**
 * The old record and the provisional one written in grate-apex-4 while the old project was out:
 * the counts add up (the provisional record started from nothing), the recent list keeps the
 * newest 15 without repeats, and the tier follows the summed points.
 */
export function mergeMovedStats(old, provisional) {
  const fresh = withoutMovePending(provisional) ?? null;
  if (!old) return fresh;
  if (!fresh) return old;
  const merged = { ...old };
  for (const key of COUNTERS) merged[key] = number(old[key]) + number(fresh[key]);
  const seen = new Set();
  merged.recent = [...(fresh.recent ?? []), ...(old.recent ?? [])]
    .filter((item) => item && !seen.has(item.id) && seen.add(item.id))
    .sort((a, b) => number(b.at) - number(a.at))
    .slice(0, RECENT_MAX);
  merged.tier = tierFor(merged.points).id;
  // Unbroken since the move started: the older run carries on. Otherwise the new record knows best.
  merged.streak = number(fresh.losses) ? streakOf(fresh) : Math.max(streakOf(old) + streakOf(fresh), runOfWins(merged.recent));
  merged.bestStreak = Math.max(number(old.bestStreak), number(fresh.bestStreak), merged.streak);
  if (fresh.week) merged.week = fresh.week;
  if (fresh.coinDay) merged.coinDay = fresh.coinDay;
  if (fresh.noStakes !== undefined) merged.noStakes = fresh.noStakes;
  if (old.bounty || fresh.bounty) merged.bounty = [...(old.bounty ?? []), ...(fresh.bounty ?? [])];
  if (old.placed || fresh.placed) merged.placed = { ...(old.placed ?? {}), ...(fresh.placed ?? {}) };
  if (old.revenge || fresh.revenge) merged.revenge = { ...(old.revenge ?? {}), ...(fresh.revenge ?? {}) };
  return merged;
}

/** Battle settings: newer fields win, and a block made in either place is kept. */
export function mergeMovedProfiles(old, provisional) {
  const fresh = withoutMovePending(provisional) ?? null;
  if (!old) return fresh;
  if (!fresh) return old;
  const blocked = [...new Set([...(Array.isArray(old.blocked) ? old.blocked : []), ...(Array.isArray(fresh.blocked) ? fresh.blocked : [])])]
    .filter((id) => typeof id === 'string')
    .slice(0, BLOCKED_MAX);
  return { ...old, ...fresh, blocked, updatedAt: Math.max(number(old.updatedAt), number(fresh.updatedAt)) };
}

/** One record from the old projects: the fullest battle record, every block, or the first room found. */
export function combineOld(kind, found) {
  const list = found.filter(Boolean).map(withoutMovePending);
  if (!list.length) return null;
  if (kind === 'stats') return list.reduce((best, item) => (number(item.played) > number(best.played) ? item : best));
  if (kind === 'profile') return list.reduce((a, b) => mergeMovedProfiles(b, a));
  return list[0];
}

const isQuota = (error) => /429|RESOURCE_EXHAUSTED|quota exceeded/i.test(`${error?.code ?? ''} ${error?.message ?? error}`);

/** What one server instance remembers between requests: paths already settled and projects resting. */
export function moveMemory() {
  return { settled: new Set(), restingUntil: new Map() };
}

/**
 * Reads battle documents in grate-apex-4 (`db`), moving them from the old projects (`previous`,
 * a list of { name, db }) when needed. `get(path, kind)` returns { snap, pending }: pending is
 * true when the document isn't settled because an old project couldn't be read.
 */
export function battleMover({ db, previous = [], memory = moveMemory(), now = () => Date.now(), log = console }) {
  const sources = previous.filter((item) => item?.db && item.db !== db);

  async function readOld(path) {
    const found = [];
    for (const source of sources) {
      if ((memory.restingUntil.get(source.name) ?? 0) > now()) return null;
      try {
        const snap = await source.db.doc(path).get();
        found.push(snap.exists ? snap.data() : null);
      } catch (error) {
        if (isQuota(error)) {
          memory.restingUntil.set(source.name, now() + OLD_PROJECT_REST_MS);
          log.warn?.(`Battle moves from ${source.name} wait for its daily reset; battles carry on with provisional records.`);
        } else {
          log.warn?.(`Battle move of ${path} waits: ${source.name} could not be read:`, error);
        }
        return null;
      }
    }
    return found;
  }

  const remember = (path) => {
    if (memory.settled.size > 5000) memory.settled.clear();
    memory.settled.add(path);
  };

  async function get(path, kind) {
    const snap = await db.doc(path).get();
    const current = snap.exists ? snap.data() : null;
    const provisional = Boolean(current?.[MOVE_PENDING]);
    if ((snap.exists && !provisional) || !sources.length) return { snap, pending: false };
    if (!provisional && memory.settled.has(path)) return { snap, pending: false };
    const found = await readOld(path);
    if (!found) return { snap, pending: true };
    const old = combineOld(kind, found);
    if (!snap.exists) {
      remember(path);
      if (!old) return { snap, pending: false };
      // Only creates: if another request copied it a moment ago, that copy stays.
      await db.doc(path).set(old, { exists: false }).catch(() => {});
      return { snap: await db.doc(path).get(), pending: false };
    }
    // A provisional record from while the old project was out: fold the old one into it.
    const merged = kind === 'stats' ? mergeMovedStats(old, current)
      : kind === 'profile' ? mergeMovedProfiles(old, current)
        : withoutMovePending(current);
    try {
      await db.doc(path).set(merged, { updateTime: snap.updateTime });
      remember(path);
    } catch {
      // Someone saved it in between; the next read tries again.
    }
    const again = await db.doc(path).get();
    return { snap: again, pending: Boolean(again.exists && again.data()?.[MOVE_PENDING]) };
  }

  return { get };
}
