// Shared learning-data, league, and XP-battle routing. The Live Quiz standby
// (grate-apex-2) is deliberately not referenced here.
import { LiveQuizError } from '../server/live-quiz-referee.mjs';
import { newerLeagueEntry, putLeagueEntry } from './_league-store.mjs';

const MAIN = 'main';
const LIVE = 'live';
const TERTIARY = 'grate-apex-3';

const isQuotaError = (error) => error?.code === 'RESOURCE_EXHAUSTED' || /429|RESOURCE_EXHAUSTED|quota exceeded/i.test(String(error?.message ?? error));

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
  // grate-apex-3 is the league home (2026-12-13), so its copy is read first without the route marker.
  const route = backupAdmin ? { learningRoute: TERTIARY } : await appDataRoute({ liveAdmin, backupAdmin });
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
  // Leagues live in grate-apex-3 (owner, 2026-12-13, plan step 5): every row goes there and the
  // route is never switched. When its free allowance is used up the app keeps the figure and saves
  // it again after 08:00 GMT.
  if (backupAdmin) {
    try {
      await writeLeagueRow(backupAdmin, uid, { week, tier, username, weeklyXp, league: body.league });
    } catch (error) {
      if (isQuotaError(error)) throw leagueQuotaError();
      throw error;
    }
    return { saved: true, route: TERTIARY };
  }

  // Without a grate-apex-3 account (a test or local setup) the older shared route still decides.
  const route = await appDataRoute({ liveAdmin, backupAdmin });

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

export const LEAGUE_HOME = TERTIARY;
export const LEAGUE_QUOTA_MESSAGE = "Leagues have used today's free Firebase allowance. Your XP still counts, and the table updates again after 08:00 GMT.";

export function leagueQuotaError() {
  const problem = new LiveQuizError(503, LEAGUE_QUOTA_MESSAGE);
  problem.code = 'league-quota';
  return problem;
}

export function isAppDataQuotaError(error) {
  return isQuotaError(error);
}

// ─── Learning's own home: grate-apex-live (owner, 2026-12-13: "Start") ──────────────────────────
// Learning stops following the shared route. Each learner's records move once, the first time
// their app opens after this change, from where they are now (grate-apex-3's xpLedgers, then the
// main project's progress) into grate-apex-live's xpLedgers. Nothing is deleted from the old
// projects. Copies are create-only, so a move that stops half way (a quota error, the time limit)
// picks up where it stopped. The learner's app keeps using the old place until the move reports
// done, so nobody ever starts from an empty record because an old project could not be read.

export const LEARNING_HOME_ROOT_FIELDS = ['xp', 'xpEvents', 'xpSeq', 'streak', 'lastActivityDate', 'streakFreezes', 'freezeWeeks', 'lostStreak', 'lessonProgress', 'reviewSchedule'];
const LEARNING_MOVE_STREAK_FIELDS = ['streak', 'lastActivityDate', 'streakFreezes', 'freezeWeeks', 'lostStreak'];
// The same limits the app reads with (src/data/learning-sync.ts), so nothing it shows is left out.
export const LEARNING_MOVE_COLLECTIONS = [
  ['notes', 2000],
  ['starred', 2000],
  ['quizDrafts', 300],
  ['attempts', 2000],
  ['questionAttempts', 5000],
  ['learningEvents', 1500],
];
const MAX_MOVED_LESSONS = 2000;
const LEARNING_MOVE_BUDGET_MS = 6000;
export const LEARNING_MOVE_QUOTA_MESSAGE = "Your learning records are moving to their new home. Firebase's free allowance for today is used up, so the move finishes after 08:00 GMT. Your progress is safe meanwhile.";

const finite = (value) => (typeof value === 'number' && Number.isFinite(value) ? value : Number(value) || 0);

function movedLedger(data) {
  if (!data || typeof data !== 'object') return null;
  const xp = Math.max(0, Math.round(finite(data.xp)));
  const xpSeq = Math.max(0, Math.round(finite(data.xpSeq)));
  if (xp === 0 && xpSeq === 0) return null;
  const xpEvents = data.xpEvents && typeof data.xpEvents === 'object' && !Array.isArray(data.xpEvents) ? data.xpEvents : {};
  return { xp, xpSeq, xpEvents };
}

/** The furthest-along XP ledger wins, as the app's own upload does (higher sequence, then higher XP). */
export function pickMovedLedger(ledgers) {
  let best = null;
  for (const ledger of ledgers.map(movedLedger)) {
    if (!ledger) continue;
    if (!best || ledger.xpSeq > best.xpSeq || (ledger.xpSeq === best.xpSeq && ledger.xp > best.xp)) best = ledger;
  }
  return best;
}

/** Every lesson finished anywhere, with the earliest time it was finished. */
export function mergeMovedLessons(...maps) {
  const merged = {};
  for (const map of maps) {
    if (!map || typeof map !== 'object' || Array.isArray(map)) continue;
    for (const [lessonId, value] of Object.entries(map)) {
      if (!lessonId || lessonId.length > 160) continue;
      const at = typeof value === 'number' && Number.isFinite(value) && value > 0 ? Math.round(value) : null;
      if (!(lessonId in merged)) merged[lessonId] = at;
      else if (at !== null && (merged[lessonId] === null || at < merged[lessonId])) merged[lessonId] = at;
    }
  }
  return Object.fromEntries(Object.entries(merged).slice(-MAX_MOVED_LESSONS));
}

/** The root record for grate-apex-live, from every place the learner's records are. */
export function mergeLearningRoots({ live, sources, mainCompletions }) {
  const roots = [live, ...sources].filter((item) => item && typeof item === 'object');
  const merged = {};
  const ledger = pickMovedLedger(roots);
  if (ledger) Object.assign(merged, ledger);
  // Streak and review plan: from the record that was studied most recently.
  const dated = roots
    .filter((item) => typeof item.lastActivityDate === 'string')
    .sort((a, b) => b.lastActivityDate.localeCompare(a.lastActivityDate));
  const streakFrom = dated[0] ?? roots[0];
  if (streakFrom) {
    for (const field of LEARNING_MOVE_STREAK_FIELDS) if (streakFrom[field] !== undefined) merged[field] = streakFrom[field];
  }
  const review = [streakFrom, ...roots].find((item) => Array.isArray(item?.reviewSchedule));
  if (review) merged.reviewSchedule = review.reviewSchedule.slice(0, 2000);
  const lessons = mergeMovedLessons(...roots.map((item) => item.lessonProgress), mainCompletions);
  if (Object.keys(lessons).length) merged.lessonProgress = lessons;
  return merged;
}

function learningMoveError(error) {
  const quota = isQuotaError(error);
  const problem = new LiveQuizError(503, quota ? LEARNING_MOVE_QUOTA_MESSAGE : 'Your learning records could not be moved just now. Your progress is safe; the app tries again later.');
  problem.code = quota ? 'learning-move-quota' : 'learning-move-failed';
  return problem;
}

const pendingMoves = new Map(); // uid → promise, so two calls from one learner don't copy twice

/**
 * Moves one learner's learning records into grate-apex-live. Returns { moved: true } once done,
 * { moved: false, more: true } when the time ran out part way (call again), or throws a 503
 * when an old project can't be read or a quota is used up (the app keeps the old place).
 */
export function moveLearningToLive(options) {
  const key = options.uid;
  if (pendingMoves.has(key)) return pendingMoves.get(key);
  const run = runLearningMove(options).finally(() => pendingMoves.delete(key));
  pendingMoves.set(key, run);
  return run;
}

async function runLearningMove({ mainAdmin, liveAdmin, backupAdmin, uid, now = Date.now, budgetMs = LEARNING_MOVE_BUDGET_MS }) {
  if (!liveAdmin) return { moved: false, reason: 'not-configured' };
  const started = now();
  const markerRef = liveAdmin.db.doc(`learningMoves/${uid}`);
  let marker;
  try {
    const snap = await markerRef.get();
    marker = snap.exists ? snap.data() ?? {} : {};
  } catch (error) {
    throw learningMoveError(error);
  }
  if (typeof marker.movedAt === 'number') return { moved: true };
  const done = new Set(Array.isArray(marker.done) ? marker.done.filter((item) => typeof item === 'string') : []);

  // Newest place first: create-only copies keep the first one written.
  const sources = [
    ...(backupAdmin ? [{ name: TERTIARY, admin: backupAdmin, root: `xpLedgers/${uid}` }] : []),
    ...(mainAdmin ? [{ name: MAIN, admin: mainAdmin, root: `progress/${uid}` }] : []),
  ];

  try {
    for (const source of sources) {
      for (const [name, max] of LEARNING_MOVE_COLLECTIONS) {
        const step = `${source.name}:${name}`;
        if (done.has(step)) continue;
        if (now() - started > budgetMs) {
          await markerRef.set({ done: [...done], startedAt: marker.startedAt ?? started, updatedAt: now() });
          return { moved: false, more: true };
        }
        const { docs } = await source.admin.db.collection(`${source.root}/${name}`).list(max);
        if (docs.length) {
          await liveAdmin.db.createMissing(docs.map((item) => ({ path: `xpLedgers/${uid}/${name}/${item.id}`, ...(item.fields ? { fields: item.fields } : { data: item.data() }) })));
        }
        done.add(step);
      }
    }

    // The root record last, read now so it holds what the learner did while the copies ran.
    const liveRootRef = liveAdmin.db.doc(`xpLedgers/${uid}`);
    const [liveRoot, ...sourceRoots] = await Promise.all([liveRootRef.get(), ...sources.map((source) => source.admin.db.doc(source.root).get())]);
    let mainCompletions = null;
    const main = sources.find((source) => source.name === MAIN);
    if (main) {
      const { docs } = await main.admin.db.collection(`${main.root}/completions`).list(MAX_MOVED_LESSONS);
      mainCompletions = Object.fromEntries(docs.map((item) => [item.id, finite(item.data()?.completedAt) || null]));
    }
    const merged = mergeLearningRoots({
      live: liveRoot.exists ? liveRoot.data() : null,
      sources: sourceRoots.map((snap) => (snap.exists ? snap.data() : null)),
      mainCompletions,
    });
    if (Object.keys(merged).length) {
      const kept = liveRoot.exists ? Object.fromEntries(Object.entries(liveRoot.data() ?? {}).filter(([field]) => LEARNING_HOME_ROOT_FIELDS.includes(field))) : {};
      await liveRootRef.set({ ...kept, ...merged, updatedAt: now() }, liveRoot.exists && liveRoot.updateTime ? { updateTime: liveRoot.updateTime } : { exists: false });
    }
    await markerRef.set({ done: [...done], startedAt: marker.startedAt ?? started, movedAt: now(), from: sources.map((source) => source.name) });
    return { moved: true };
  } catch (error) {
    // Keep what was finished, so the next try doesn't copy it again.
    await markerRef.set({ done: [...done], startedAt: marker.startedAt ?? started, updatedAt: now() }).catch(() => {});
    if (error?.code === 9) {
      const retry = new LiveQuizError(503, 'Your learning records changed while they were moving. The app tries again in a moment.');
      retry.code = 'learning-move-failed';
      throw retry;
    }
    throw learningMoveError(error);
  }
}
