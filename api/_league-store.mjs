// Reading leagues from Firestore on the server with the service account (api/leagues.mjs
// settles the week; api/league.mjs serves the league table). Files starting with "_" are not routes.
import { leagueWeek } from './_push-logic.mjs';

export const DB = 'projects/grate-apex/databases/(default)/documents';

export function plain(value) {
  if (!value || typeof value !== 'object') return undefined;
  if ('stringValue' in value) return value.stringValue;
  if ('integerValue' in value) return Number(value.integerValue);
  if ('doubleValue' in value) return value.doubleValue;
  if ('booleanValue' in value) return value.booleanValue;
  if ('nullValue' in value) return null;
  if ('arrayValue' in value) return (value.arrayValue.values ?? []).map(plain);
  if ('mapValue' in value) return Object.fromEntries(Object.entries(value.mapValue.fields ?? {}).map(([key, item]) => [key, plain(item)]));
  return undefined;
}

export function encode(value) {
  if (value === null || value === undefined) return { nullValue: null };
  if (typeof value === 'string') return { stringValue: value };
  if (typeof value === 'boolean') return { booleanValue: value };
  if (typeof value === 'number') return Number.isInteger(value) ? { integerValue: String(value) } : { doubleValue: value };
  return { mapValue: { fields: Object.fromEntries(Object.entries(value).filter(([, item]) => item !== undefined).map(([key, item]) => [key, encode(item)])) } };
}

export const idOf = (doc) => String(doc.name).split('/').pop();

/** Talks to Firestore with the service account (or the local emulator in checks). */
export function firestore(token) {
  const emulator = process.env.FIRESTORE_EMULATOR_HOST;
  const base = emulator ? `http://${emulator}/v1/${DB}` : `https://firestore.googleapis.com/v1/${DB}`;
  return async (path, body) => {
    const response = await fetch(`${base}${path}`, {
      method: 'POST',
      headers: { authorization: `Bearer ${emulator ? 'owner' : token}`, 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!response.ok) throw new Error(`Firestore ${path} failed (${response.status}): ${(await response.text()).slice(0, 200)}`);
    return response.json();
  };
}

/**
 * Saves a learner's league entry in a backup project (`leagueEntries/{uid}`) without ever putting
 * an older league back (owner, 2026-12-06: learners saw a league they had already left). A device
 * whose copy of the league is stale (the main project's profile while the app runs on a backup)
 * used to overwrite the settled entry with last week's.
 *   - stored week newer than `league.week`  → nothing is written (`'older'`);
 *   - same week                              → the stored tier and last result are kept, only the XP
 *                                              figures change (a device never moves a learner's tier);
 *   - newer week, or nothing stored          → written as given.
 * `force` (the server's own settlement) always writes. Returns { written, league } with the entry
 * that is now stored (or null when skipped).
 */
/** The Monday before a week key ('YYYY-MM-DD'). */
export function weekBefore(week) {
  const [y, m, d] = String(week).split('-').map(Number);
  const date = new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1) - 7 * 86_400_000);
  return date.toISOString().slice(0, 10);
}

/**
 * How far a copy of a league can be trusted within one week: 2 when it carries the result of the
 * week before (only the server's settlement writes that, so its tier is the earned one), 1 otherwise
 * (a device joined the week, for example back from time away, at whatever tier it remembered).
 * Owner, 2026-12-06: a learner promoted to Ruby still saw Sapphire because a joined-at-the-old-tier
 * copy beat the settled one.
 */
export function leagueTrust(league) {
  return league?.prev && typeof league.week === 'string' && league.prev.week === weekBefore(league.week) ? 2 : 1;
}

export async function putLeagueEntry(admin, uid, username, league, { force = false, stored: known } = {}) {
  const ref = admin.db.doc(`leagueEntries/${uid}`);
  if (!force) {
    const stored = known !== undefined ? known : (await ref.get()).data?.()?.league;
    if (stored && typeof stored.week === 'string' && typeof league?.week === 'string') {
      if (stored.week > league.week) return { written: false, league: null, stored };
      if (stored.week === league.week && leagueTrust(league) <= leagueTrust(stored)) {
        const merged = { ...league, tier: stored.tier, ...(stored.prev ? { prev: stored.prev } : {}) };
        if (!stored.prev) delete merged.prev;
        await ref.set({ username, league: merged, updatedAt: Date.now() });
        return { written: true, league: merged, stored };
      }
    }
  }
  await ref.set({ username, league, updatedAt: Date.now() });
  return { written: true, league };
}

/** The newer of two league entries: the later week; in the same week the more trusted (see leagueTrust), else `preferred`. */
export function newerLeagueEntry(preferred, other) {
  const a = preferred && typeof preferred.week === 'string' ? preferred : null;
  const b = other && typeof other.week === 'string' ? other : null;
  if (!a) return b;
  if (!b) return a;
  if (b.week !== a.week) return b.week > a.week ? b : a;
  return leagueTrust(b) > leagueTrust(a) ? b : a;
}

/** Learners whose league entry has `field` == week, with the entry and when the document last changed. */
export async function usersWhere(call, field, week) {
  const rows = await call(':runQuery', {
    structuredQuery: {
      from: [{ collectionId: 'users' }],
      where: { fieldFilter: { field: { fieldPath: field }, op: 'EQUAL', value: { stringValue: week } } },
      select: { fields: [{ fieldPath: 'league' }, { fieldPath: 'username' }] },
    },
  });
  return rows.filter((row) => row.document).map((row) => ({ id: idOf(row.document), updateTime: row.document.updateTime, league: plain(row.document.fields?.league) ?? {}, username: plain(row.document.fields?.username) ?? null }));
}

/**
 * The shared live table of one tier for one week, leagueTables/{week}_{tier} (2026-11-14):
 * `rows.{uid} = { username, weeklyXp }`. Each learner's app writes only its own row (the
 * rules allow nothing else); the league card listens to the document. When a week is
 * settled, the server seeds the new week's tables with everyone's row, so nobody is
 * missing until their app next saves. Returns one write per table, merging only the
 * rows given (`rows.<uid>` field paths: uids are plain letters and digits).
 */
export function leagueTableWrites(week, rowsByTier) {
  const writes = [];
  for (const [tier, rows] of rowsByTier) {
    if (!rows.length) continue;
    const fields = { week: encode(week), tier: encode(Number(tier)), rows: encode(Object.fromEntries(rows.map((row) => [row.uid, { username: row.username ?? null, weeklyXp: Math.max(0, Math.round(row.weeklyXp) || 0) }]))) };
    writes.push({
      update: { name: `${DB}/leagueTables/${week}_${tier}`, fields },
      updateMask: { fieldPaths: ['week', 'tier', ...rows.map((row) => `rows.${row.uid}`)] },
    });
  }
  return writes;
}

/** Lifetime XP from the shared leaderboard (scores/{uid}.xp), 100 at a time. */
export async function lifetimeXp(call, ids) {
  const out = new Map();
  for (let i = 0; i < ids.length; i += 100) {
    const rows = await call(':batchGet', { documents: ids.slice(i, i + 100).map((id) => `${DB}/scores/${id}`), mask: { fieldPaths: ['xp'] } });
    for (const row of rows) if (row.found) out.set(idOf(row.found), Number(plain(row.found.fields?.xp)) || 0);
  }
  return out;
}

/**
 * The weekly figure a learner's app saved for `week`, or null. A week runs from Monday 00:00 and
 * every save says which week it counts (`xpWeek`): a figure saved for another week is never used
 * (a Monday-morning save for the week that had just ended once landed on the new week's entry and
 * showed last week's XP as this week's). Saves from before that label existed count only for a
 * finished week.
 */
export function savedWeeklyXp(entry, week, finished) {
  if (typeof entry?.weeklyXp !== 'number') return null;
  if (entry.xpWeek === undefined ? !finished : entry.xpWeek !== week) return null;
  return Math.max(0, entry.weeklyXp);
}

export function weeklyContributionTotal(entry, week, finished) {
  if (entry?.xpWeek !== undefined && entry.xpWeek !== week) return 0;
  const saved = savedWeeklyXp(entry, week, finished) ?? 0;
  const devices = entry?.weeklyByDevice;
  if (!devices || typeof devices !== 'object') return saved;
  const total = Object.values(devices).reduce((sum, value) => sum + Math.max(0, Number(value) || 0), 0);
  return Math.max(saved, total);
}

/**
 * Everyone in one tier of one week, with their weekly XP, the way the app counts it
 * (src/data/leagues.ts tierRows): the weekly figure each learner's app saved, or —
 * when there is none yet — leaderboard XP minus the week's start point. Learners who
 * already moved on from that week count with the figure they finished with.
 * Returns [{ userId, username, weeklyXp, league }]. `league` is internal mirror data;
 * api/league.mjs strips it from the public table response.
 */
export async function tierTable(call, week, tier) {
  const both = (prefix) => call(':runQuery', {
    structuredQuery: {
      from: [{ collectionId: 'users' }],
      where: { compositeFilter: { op: 'AND', filters: [
        { fieldFilter: { field: { fieldPath: `${prefix}.week` }, op: 'EQUAL', value: { stringValue: week } } },
        { fieldFilter: { field: { fieldPath: `${prefix}.tier` }, op: 'EQUAL', value: { integerValue: String(tier) } } },
      ] } },
      select: { fields: [{ fieldPath: 'league' }, { fieldPath: 'username' }] },
      limit: 200,
    },
  });
  const [current, moved] = await Promise.all([both('league'), both('league.prev')]);
  const people = (rows) => rows.filter((row) => row.document).map((row) => ({ id: idOf(row.document), username: plain(row.document.fields?.username) ?? null, league: plain(row.document.fields?.league) ?? {} }));
  const live = people(current);
  const finished = week < leagueWeek(Date.now());
  const xp = await lifetimeXp(call, live.filter((person) => savedWeeklyXp(person.league, week, finished) === null).map((person) => person.id));
  const rows = new Map();
  for (const person of live) {
    const entry = person.league;
    const saved = savedWeeklyXp(entry, week, finished);
    const contributed = weeklyContributionTotal(entry, week, finished);
    const trusted = Number(entry.startXp) > 0 || saved !== null || contributed > 0;
    const fromScores = trusted ? Math.max(0, (xp.get(person.id) ?? 0) - (Number(entry.startXp) || 0)) : 0;
    const weeklyXp = Math.max(contributed, fromScores);
    rows.set(person.id, { userId: person.id, username: person.username, weeklyXp, league: entry });
  }
  for (const person of people(moved)) {
    if (!rows.has(person.id)) rows.set(person.id, { userId: person.id, username: person.username, weeklyXp: weeklyContributionTotal(person.league.prev, week, true), league: person.league });
  }
  return [...rows.values()];
}
