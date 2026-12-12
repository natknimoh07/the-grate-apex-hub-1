// Shared learning-data, league, and XP-battle routing. The Live Quiz standby
// (grate-apex-2) is deliberately not referenced here.
import { LiveQuizError } from '../server/live-quiz-referee.mjs';
import { newerLeagueEntry, putLeagueEntry } from './_league-store.mjs';

const MAIN = 'main';
const LIVE = 'live';
const TERTIARY = 'grate-apex-3';

const isQuotaError = (error) => /429|RESOURCE_EXHAUSTED|quota exceeded/i.test(String(error?.message ?? error));

function routeFromBackup(data) {
  if (!data || typeof data !== 'object') return null;
  const learningRoute = data.learningRoute === TERTIARY ? TERTIARY : data.learningRoute === LIVE ? LIVE : MAIN;
  const battleRoute = data.battleRoute === TERTIARY ? TERTIARY : LIVE;
  return { learningRoute, battleRoute, liveExhausted: data.liveExhausted === true };
}

// The route marker was read from Firestore on every API call (/api/league, /api/battle,
// /api/leagues): one read per request on the project that is already short of reads
// (2026-12-12, grate-apex-3 out of its daily reads by morning). It changes only when a quota
// error moves the route on, so a copy is kept for a minute per server instance; a route this
// instance saves itself replaces the copy at once. Only real projects (restAdmin's `project`)
// are kept, so tests with fake projects always read.
export const ROUTE_CACHE_MS = 60_000;
const routeCache = new Map(); // `${backup}|${live}` → { at, route }

function routeCacheKey({ liveAdmin, backupAdmin }) {
  const live = liveAdmin ? liveAdmin.project : '-';
  const backup = backupAdmin ? backupAdmin.project : '-';
  if (typeof live !== 'string' || typeof backup !== 'string' || (live === '-' && backup === '-')) return null;
  return `${backup}|${live}`;
}

export async function appDataRoute(admins) {
  const key = routeCacheKey(admins);
  const kept = key ? routeCache.get(key) : null;
  if (kept && Date.now() - kept.at < ROUTE_CACHE_MS) return { ...kept.route };
  const route = await readAppDataRoute(admins);
  if (key) routeCache.set(key, { at: Date.now(), route });
  return { ...route };
}

async function readAppDataRoute({ liveAdmin, backupAdmin }) {
  if (backupAdmin) {
    try {
      const saved = routeFromBackup((await backupAdmin.db.doc('systemStatus/database').get()).data?.());
      if (saved) return saved;
    } catch {
      // If the new project is not ready yet, keep the existing Live fallback working.
    }
  }
  if (liveAdmin) {
    try {
      const legacy = (await liveAdmin.db.doc('systemStatus/database').get()).data?.();
      if (legacy && (legacy.learningRoute === MAIN || legacy.learningRoute === LIVE || legacy.learningRoute === TERTIARY)) {
        return routeFromBackup(legacy);
      }
      if (legacy?.failover === true) return { learningRoute: LIVE, battleRoute: LIVE, liveExhausted: false };
    } catch {
      // The main project remains the default until a server-side quota check switches it.
    }
  }
  return { learningRoute: MAIN, battleRoute: LIVE, liveExhausted: false };
}

async function saveRoute({ liveAdmin, backupAdmin, route, reason, uid }) {
  if ((route.learningRoute === TERTIARY || route.battleRoute === TERTIARY) && !backupAdmin) {
    throw new LiveQuizError(503, 'The GrateApex 3 server account is not connected yet.');
  }
  const saved = {
    learningRoute: route.learningRoute,
    battleRoute: route.battleRoute,
    liveExhausted: route.liveExhausted === true,
    reason: String(reason || 'firestore-quota-exceeded').slice(0, 80),
    activatedAt: Date.now(),
    activatedBy: uid,
  };
  if (backupAdmin) await backupAdmin.db.doc('systemStatus/database').set(saved);
  if (liveAdmin) {
    await liveAdmin.db.doc('systemStatus/database').set({
      failover: route.learningRoute !== MAIN,
      learningRoute: route.learningRoute,
      battleRoute: route.battleRoute,
      liveExhausted: route.liveExhausted === true,
      reason: saved.reason,
      activatedAt: saved.activatedAt,
      activatedBy: uid,
    }).catch(() => {});
  }
  const result = { learningRoute: saved.learningRoute, battleRoute: saved.battleRoute, liveExhausted: saved.liveExhausted };
  const key = routeCacheKey({ liveAdmin, backupAdmin });
  if (key) routeCache.set(key, { at: Date.now(), route: result });
  return { ...result };
}

export async function activateAppDataFallback({ mainAdmin, liveAdmin, backupAdmin, uid, from, scope, reason }) {
  // Always the saved marker, never the kept copy: another server may have moved the route on.
  const current = await readAppDataRoute({ liveAdmin, backupAdmin });
  const target = from === LIVE ? liveAdmin : mainAdmin;
  if (!target) throw new LiveQuizError(503, from === LIVE ? 'The Live project server account is not connected.' : 'The main project server account is not connected.');

  let exhausted = false;
  try {
    await target.db.doc(`${from === LIVE ? 'xpLedgers' : 'progress'}/${uid}`).get();
  } catch (error) {
    if (!isQuotaError(error)) throw new LiveQuizError(503, 'The Firebase project could not be checked for a read quota limit.');
    exhausted = true;
  }
  if (!exhausted) {
    try {
      const probe = target.db.doc('systemStatus/quotaProbe');
      await probe.set({ checkedAt: Date.now() });
      await probe.delete();
    } catch (error) {
      if (!isQuotaError(error)) throw new LiveQuizError(503, 'The Firebase project could not be checked for a write quota limit.');
      exhausted = true;
    }
  }
  if (!exhausted) throw new LiveQuizError(409, 'That Firebase project has not reported a quota limit.');

  if (from === LIVE) {
    return saveRoute({
      liveAdmin,
      backupAdmin,
      route: { learningRoute: TERTIARY, battleRoute: TERTIARY, liveExhausted: true },
      reason: reason || 'live-firestore-quota-exceeded',
      uid,
    });
  }

  const learningRoute = current.liveExhausted ? TERTIARY : LIVE;
  return saveRoute({
    liveAdmin,
    backupAdmin,
    route: { ...current, learningRoute },
    reason: reason || 'main-firestore-quota-exceeded',
    uid,
  });
}

function cleanLeagueEntry(value) {
  if (!value || typeof value !== 'object') return null;
  const entryWeek = String(value.week ?? '');
  const entryTier = Number(value.tier);
  const startXp = Number(value.startXp);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(entryWeek) || !Number.isInteger(entryTier) || entryTier < 0 || entryTier > 9 || !Number.isFinite(startXp)) return null;
  return {
    week: entryWeek,
    tier: entryTier,
    startXp: Math.max(0, Math.min(1_000_000, Math.round(startXp))),
    ...(Number.isFinite(Number(value.weeklyXp)) ? { weeklyXp: Math.max(0, Math.min(1_000_000, Math.round(Number(value.weeklyXp)))) } : {}),
    ...(typeof value.xpWeek === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value.xpWeek) ? { xpWeek: value.xpWeek } : {}),
    ...(typeof value.nextWeek === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value.nextWeek) ? { nextWeek: value.nextWeek } : {}),
    ...(Number.isFinite(Number(value.nextXp)) ? { nextXp: Math.max(0, Math.min(1_000_000, Math.round(Number(value.nextXp)))) } : {}),
    ...(value.prev && typeof value.prev === 'object' ? { prev: value.prev } : {}),
  };
}

async function writeLeagueRow(admin, uid, input) {
  const { week, username, weeklyXp, league } = input;
  let { tier } = input;
  // The league this project already holds for the learner wins over what a device says: a device
  // whose copy is old (the main project's profile while the app runs on a backup) used to put an
  // old week or an old tier back (owner, 2026-12-06).
  const stored = (await admin.db.doc(`leagueEntries/${uid}`).get()).data?.()?.league;
  if (stored && typeof stored.week === 'string') {
    if (stored.week > week) return { skipped: 'older-week' };
    if (stored.week === week && Number.isFinite(Number(stored.tier))) tier = Math.max(0, Math.min(9, Math.round(Number(stored.tier))));
  }
  const savedLeague = cleanLeagueEntry(league);
  if (savedLeague) {
    // A copy carrying last week's settled result outranks one that merely joined the week.
    const result = await putLeagueEntry(admin, uid, username, savedLeague, { stored: stored ?? null });
    if (result.league && result.league.week === week && Number.isFinite(Number(result.league.tier))) tier = Math.max(0, Math.min(9, Math.round(Number(result.league.tier))));
  }
  const ref = admin.db.doc(`leagueTables/${week}_${tier}`);
  const found = await ref.get();
  if (!found.exists) await ref.set({ week, tier, rows: {} });
  await ref.update({ [`rows.${uid}`]: { username, weeklyXp: Math.round(weeklyXp), at: Date.now() } });
  return { tier };
}

/**
 * The learner's league as the projects hold it, newest week first: the active backup, the other
 * backup and the main project's profile. `complete` is false when a project could not be read
 * (e.g. the main one is out of reads), so the app never invents a Bronze entry for someone whose
 * real league it simply could not see.
 */
export async function appLeagueEntry({ mainAdmin, liveAdmin, backupAdmin, uid }) {
  const route = await appDataRoute({ liveAdmin, backupAdmin });
  const backups = route.learningRoute === TERTIARY ? [backupAdmin, liveAdmin] : [liveAdmin, backupAdmin];
  let best = null;
  let main = null;
  let complete = true;
  for (const admin of backups) {
    if (!admin) continue;
    try {
      best = newerLeagueEntry(best, (await admin.db.doc(`leagueEntries/${uid}`).get()).data?.()?.league);
    } catch {
      complete = false;
    }
  }
  if (mainAdmin) {
    try {
      main = (await mainAdmin.db.doc(`users/${uid}`).get()).data?.()?.league ?? null;
      best = newerLeagueEntry(best, main);
    } catch {
      complete = false;
    }
  }
  return { league: best, main, complete, route };
}

export async function saveAppLeagueRow({ liveAdmin, backupAdmin, uid, body }) {
  const week = String(body.week ?? '').slice(0, 10);
  const tier = Number(body.tier);
  const username = String(body.username ?? '').trim().toLowerCase().slice(0, 20);
  const weeklyXp = Number(body.weeklyXp);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(week) || !Number.isInteger(tier) || tier < 0 || tier > 9
    || !/^[a-z0-9_]{3,20}$/.test(username) || !Number.isFinite(weeklyXp) || weeklyXp < 0 || weeklyXp > 1_000_000) {
    throw new LiveQuizError(400, 'The league row is not valid.');
  }
  const route = await appDataRoute({ liveAdmin, backupAdmin });
  if (route.learningRoute === TERTIARY) {
    await writeLeagueRow(backupAdmin, uid, { week, tier, username, weeklyXp, league: body.league });
    return { saved: true, route: TERTIARY };
  }

  // The row goes only to the project the app is using now; it is no longer copied into
  // grate-apex-3 as well (owner, 2026-12-12).
  if (!liveAdmin) {
    if (!backupAdmin) throw new LiveQuizError(503, 'The league backup is not connected.');
    await writeLeagueRow(backupAdmin, uid, { week, tier, username, weeklyXp, league: body.league });
    return { saved: true, route: TERTIARY };
  }
  try {
    await writeLeagueRow(liveAdmin, uid, { week, tier, username, weeklyXp, league: body.league });
  } catch (error) {
    if (!isQuotaError(error) || !backupAdmin) throw error;
    const next = await saveRoute({
      liveAdmin,
      backupAdmin,
      route: { learningRoute: TERTIARY, battleRoute: TERTIARY, liveExhausted: true },
      reason: 'live-firestore-quota-exceeded',
      uid,
    }).catch(() => null);
    if (next?.learningRoute !== TERTIARY) throw error;
    await writeLeagueRow(backupAdmin, uid, { week, tier, username, weeklyXp, league: body.league });
    return { saved: true, route: TERTIARY };
  }
  return { saved: true, route: route.learningRoute };
}

export function isAppDataQuotaError(error) {
  return isQuotaError(error);
}
