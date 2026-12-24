import AsyncStorage from '@react-native-async-storage/async-storage';
import { signInWithCustomToken } from 'firebase/auth';
import { doc, onSnapshot, type Unsubscribe } from 'firebase/firestore';

import { auth } from '@/lib/firebase';
import { API_BASE } from '@/lib/live-site';
import {
  liveQuizAuth,
  liveQuizDb,
  liveQuizFirebaseConfigured,
} from '@/lib/live-quiz-firebase';
import {
  grateApex3Auth,
  grateApex3Db,
  grateApex3FirebaseConfigured,
} from '@/lib/grate-apex-3-firebase';

export type LearningDataRoute = 'main' | 'live' | 'grate-apex-3';
export type BattleDataRoute = 'live' | 'grate-apex-3';
export type AppDataRoute = { learningRoute: LearningDataRoute; battleRoute: BattleDataRoute };

const DEFAULT_ROUTE: AppDataRoute = { learningRoute: 'main', battleRoute: 'live' };
let currentRoute = DEFAULT_ROUTE;
let signedInUid: string | null = null;
let liveTokenChecked = false;
let tertiaryTokenChecked = false;
let signInPromise: Promise<AppDataRoute> | null = null;
const routeListeners = new Set<(route: AppDataRoute) => void>();
let stopRouteWatches: (() => void) | null = null;

function publish(route: AppDataRoute) {
  currentRoute = route;
  routeListeners.forEach((listener) => listener(route));
}

function asRoute(value: unknown): AppDataRoute {
  if (!value || typeof value !== 'object') return DEFAULT_ROUTE;
  const data = value as Record<string, unknown>;
  const learningRoute: LearningDataRoute = data.learningRoute === 'grate-apex-3'
    ? 'grate-apex-3'
    : data.learningRoute === 'live' || data.failover === true
      ? 'live'
      : 'main';
  const battleRoute: BattleDataRoute = data.battleRoute === 'grate-apex-3' ? 'grate-apex-3' : 'live';
  return { learningRoute, battleRoute };
}

// Every learning read and write waits for this route check, so it must never hang:
// a slow server gives up after REQUEST_TIMEOUT_MS (callers then use the main project),
// and after a failure the check is not repeated for RETRY_AFTER_MS (before, every
// single learning call started a new request while the server was down).
const REQUEST_TIMEOUT_MS = 8000;
const RETRY_AFTER_MS = 60_000;
let failedAt = 0;

async function request(action: string, body: Record<string, unknown> = {}, timeoutMs = REQUEST_TIMEOUT_MS) {
  await auth.authStateReady();
  const token = await auth.currentUser?.getIdToken().catch(() => undefined);
  if (!token) throw new Error('Sign in to sync learning progress.');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`${API_BASE}/api/battle`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
      body: JSON.stringify({ action, ...body }),
      signal: controller.signal,
    });
    const data = await response.json().catch(() => null) as Record<string, unknown> | null;
    if (!response.ok || !data) throw Object.assign(new Error(String(data?.error ?? 'The app-data backup could not be reached.')), { code: data?.code });
    return data;
  } finally {
    clearTimeout(timer);
  }
}

function startRouteWatches() {
  if (stopRouteWatches) return;
  const stops: Unsubscribe[] = [];
  let liveStatus: AppDataRoute | null = null;
  let backupStatus: AppDataRoute | null = null;

  const update = () => {
    const sharedStatus = backupStatus ?? liveStatus ?? currentRoute;
    if (sharedStatus) {
      publish({
        learningRoute: sharedStatus.learningRoute === 'grate-apex-3'
          ? 'grate-apex-3'
          : sharedStatus.learningRoute === 'live' ? 'live' : 'main',
        battleRoute: sharedStatus.battleRoute === 'grate-apex-3' ? 'grate-apex-3' : 'live',
      });
    } else {
      publish(DEFAULT_ROUTE);
    }
  };

  if (liveQuizFirebaseConfigured) {
    stops.push(onSnapshot(doc(liveQuizDb, 'systemStatus', 'database'), (snapshot) => {
      liveStatus = snapshot.exists() ? asRoute(snapshot.data()) : null;
      if (snapshot.exists() && snapshot.data().failover === true && snapshot.data().learningRoute === undefined) {
        liveStatus = { learningRoute: 'live', battleRoute: 'live' };
      }
      update();
    }, () => {}));
  }
  if (grateApex3FirebaseConfigured) {
    stops.push(onSnapshot(doc(grateApex3Db, 'systemStatus', 'database'), (snapshot) => {
      backupStatus = snapshot.exists() ? asRoute(snapshot.data()) : null;
      update();
    }, () => {}));
  }

  stopRouteWatches = () => {
    stops.forEach((stop) => stop());
    stopRouteWatches = null;
  };
}

/** Sign in to the app-data backup projects and learn the shared route selected by the server. */
export async function ensureAppDataSignIn(): Promise<AppDataRoute> {
  if (!liveQuizFirebaseConfigured && !grateApex3FirebaseConfigured) return currentRoute;
  await auth.authStateReady();
  const user = auth.currentUser;
  if (!user) throw new Error('Sign in to sync learning progress.');
  if (signInPromise && signedInUid === user.uid) return signInPromise;
  if (signedInUid === user.uid
    && (!liveQuizFirebaseConfigured || liveTokenChecked)
    && (!grateApex3FirebaseConfigured || tertiaryTokenChecked)) {
    startRouteWatches();
    return currentRoute;
  }

  if (failedAt && Date.now() - failedAt < RETRY_AFTER_MS) {
    throw new Error('The learning-data route check failed a moment ago; using the main project.');
  }

  signedInUid = user.uid;
  liveTokenChecked = false;
  tertiaryTokenChecked = false;
  signInPromise = (async () => {
    const result = await request('app-data-client-token');
    if (liveQuizFirebaseConfigured && typeof result.liveCustomToken === 'string') {
      await liveQuizAuth.authStateReady();
      if (liveQuizAuth.currentUser?.uid !== user.uid) await signInWithCustomToken(liveQuizAuth, result.liveCustomToken);
    }
    liveTokenChecked = true;
    if (grateApex3FirebaseConfigured && typeof result.grateApex3CustomToken === 'string') {
      await grateApex3Auth.authStateReady();
      if (grateApex3Auth.currentUser?.uid !== user.uid) await signInWithCustomToken(grateApex3Auth, result.grateApex3CustomToken);
    }
    tertiaryTokenChecked = true;
    publish(asRoute(result.route));
    startRouteWatches();
    return currentRoute;
  })();
  try {
    const route = await signInPromise;
    failedAt = 0;
    return route;
  } catch (error) {
    failedAt = Date.now();
    signedInUid = null;
    liveTokenChecked = false;
    tertiaryTokenChecked = false;
    throw error;
  } finally {
    signInPromise = null;
  }
}

export async function getLearningDataRoute(): Promise<LearningDataRoute> {
  return (await ensureAppDataSignIn()).learningRoute;
}

export async function getBattleDataRoute(): Promise<BattleDataRoute> {
  return (await ensureAppDataSignIn()).battleRoute;
}

/** Called after a Firestore quota error. The server verifies the exhausted project before switching. */
export async function activateAppDataFailover(from: 'main' | 'live', scope: 'learning' | 'battle' = 'learning') {
  const data = await request('activate-app-data-fallback', { from, scope });
  const route = asRoute(data.route);
  publish(route);
  return route;
}

// ─── Learning's own home: grate-apex-live (owner, 2026-12-13) ───────────────────────────────────
// Learning no longer follows the shared route above (which leagues still use). Each learner's
// records move into grate-apex-live once (api/_app-data.mjs, moveLearningToLive); until the server
// says the move is done, this learner keeps the old place, so nobody starts from an empty record.
// On a quota error grate-apex-live is not switched away from: progress stays on this device and
// saves again after the free allowance resets at 08:00 GMT.

export const LEARNING_QUOTA_MESSAGE = "Learning progress has used today's free Firebase allowance. It stays on this device and saves again after 08:00 GMT.";

export class LearningQuotaError extends Error {
  code = 'learning-quota';
  constructor() {
    super(LEARNING_QUOTA_MESSAGE);
    this.name = 'LearningQuotaError';
  }
}

const LEARNING_HOME_KEY = 'learningHome:grate-apex-live:';
const LEARNING_MOVE_RETRY_MS = 10 * 60_000;
const LEARNING_MOVE_TIMEOUT_MS = 20_000;
const LEARNING_MOVE_ROUNDS = 6;
let learningHome: { uid: string; moved: boolean; checkedAt: number } | null = null;
let learningHomePromise: Promise<boolean> | null = null;
const learnerListeners = new Set<() => void>();

async function moveLearnerRecords(): Promise<boolean> {
  for (let round = 0; round < LEARNING_MOVE_ROUNDS; round += 1) {
    const result = await request('move-learning-to-live', {}, LEARNING_MOVE_TIMEOUT_MS);
    if (result.moved === true) return true;
    if (result.more !== true) return false;
  }
  return false;
}

/** True once this learner's records live in grate-apex-live. Moves them the first time. */
export async function learnerOnLearningHome(): Promise<boolean> {
  if (!liveQuizFirebaseConfigured) return false;
  await auth.authStateReady();
  const uid = auth.currentUser?.uid;
  if (!uid) return false;
  if (learningHome?.uid === uid && (learningHome.moved || Date.now() - learningHome.checkedAt < LEARNING_MOVE_RETRY_MS)) {
    return learningHome.moved;
  }
  if (learningHomePromise) return learningHomePromise;
  learningHomePromise = (async () => {
    let moved = (await AsyncStorage.getItem(`${LEARNING_HOME_KEY}${uid}`).catch(() => null)) === '1';
    if (!moved) {
      moved = await moveLearnerRecords().catch((error) => {
        console.warn('Learning records stay where they are for now:', error);
        return false;
      });
      if (moved) await AsyncStorage.setItem(`${LEARNING_HOME_KEY}${uid}`, '1').catch(() => {});
    }
    if (auth.currentUser?.uid !== uid) return false;
    const changed = moved && !(learningHome?.uid === uid && learningHome.moved);
    learningHome = { uid, moved, checkedAt: Date.now() };
    if (changed) learnerListeners.forEach((listener) => listener());
    return moved;
  })();
  try {
    return await learningHomePromise;
  } finally {
    learningHomePromise = null;
  }
}

const learnerMoved = () => Boolean(learningHome?.moved && learningHome.uid === auth.currentUser?.uid);
const learnerRoute = (route: AppDataRoute): AppDataRoute => (learnerMoved() ? { ...route, learningRoute: 'live' } : route);

/** Where this learner's learning records are: grate-apex-live once moved, else the shared route. */
export async function getLearnerDataRoute(): Promise<LearningDataRoute> {
  if (await learnerOnLearningHome().catch(() => false)) {
    // Never back to an old project once moved: if this sign-in fails, the reads fail too and the
    // device's own copy is kept, which is safer than an out-of-date record elsewhere.
    await ensureAppDataSignIn().catch(() => {});
    return 'live';
  }
  return getLearningDataRoute();
}

/** Learning screens follow this learner's own place (see getLearnerDataRoute). */
export function watchLearnerDataRoute(onChange: (route: AppDataRoute) => void): Unsubscribe {
  const forward = (route: AppDataRoute) => onChange(learnerRoute(route));
  const moved = () => forward(currentRoute);
  learnerListeners.add(moved);
  const stop = watchAppDataRoute(forward);
  void learnerOnLearningHome().catch(() => false);
  return () => {
    learnerListeners.delete(moved);
    stop();
  };
}

/**
 * A learning quota error. A learner on grate-apex-live stays there (LearningQuotaError);
 * one not moved yet still switches the shared route as before.
 */
export async function activateLearningFailover(from: 'main' | 'live') {
  if (await learnerOnLearningHome().catch(() => false)) throw new LearningQuotaError();
  return activateAppDataFailover(from, 'learning');
}

// ─── Leagues' own home: grate-apex-3 (owner, 2026-12-13, plan step 5) ─────────────────────────
// League entries and tables live in grate-apex-3 and no longer follow the shared route. A quota
// error there does not move leagues to another project: the app keeps the table it has and the
// learner's own XP (which lives with learning) and saves the league figure again after 08:00 GMT.

export const LEAGUE_QUOTA_MESSAGE = "Leagues have used today's free Firebase allowance. Your XP still counts, and the table updates again after 08:00 GMT.";

export class LeagueQuotaError extends Error {
  code = 'league-quota';
  constructor() {
    super(LEAGUE_QUOTA_MESSAGE);
    this.name = 'LeagueQuotaError';
  }
}

/** Where leagues are read and saved: grate-apex-3 when it is set up, else the shared route. */
export async function getLeagueDataRoute(): Promise<LearningDataRoute> {
  if (!grateApex3FirebaseConfigured) return getLearningDataRoute();
  // Never back to another project: if this sign-in fails, the league read fails too and the card
  // shows its calm "slow to load" text, which is safer than an out-of-date copy elsewhere.
  await ensureAppDataSignIn().catch(() => {});
  return 'grate-apex-3';
}

/** League screens stay on grate-apex-3 (see getLeagueDataRoute). */
export function watchLeagueDataRoute(onChange: (route: AppDataRoute) => void): Unsubscribe {
  if (!grateApex3FirebaseConfigured) return watchAppDataRoute(onChange);
  let stopped = false;
  void ensureAppDataSignIn().catch(() => currentRoute).then(() => {
    if (!stopped) onChange({ ...currentRoute, learningRoute: 'grate-apex-3' });
  });
  return () => { stopped = true; };
}

/** A league quota error: leagues stay on grate-apex-3 (LeagueQuotaError) instead of switching. */
export async function activateLeagueFailover(from: 'main' | 'live') {
  if (grateApex3FirebaseConfigured) throw new LeagueQuotaError();
  return activateAppDataFailover(from, 'learning');
}

/** Keeps open progress, league, and battle screens on the same shared project route. */
export function watchAppDataRoute(onChange: (route: AppDataRoute) => void): Unsubscribe {
  routeListeners.add(onChange);
  void ensureAppDataSignIn().then(() => onChange(currentRoute)).catch(() => onChange(currentRoute));
  return () => {
    routeListeners.delete(onChange);
    if (routeListeners.size === 0) stopRouteWatches?.();
  };
}

/**
 * The learner's real league, read by the server from every project (an app running on a backup
 * project may only see a stale copy). `complete` is false when a project could not be read, so a
 * missing league then means "not known yet", never "Bronze".
 */
export async function fetchAppLeagueEntry(): Promise<{ league: Record<string, unknown> | null; /** The main project's own copy. */ main: Record<string, unknown> | null; complete: boolean }> {
  const data = await request('get-app-league-entry');
  const league = data.league && typeof data.league === 'object' ? data.league as Record<string, unknown> : null;
  const main = data.main && typeof data.main === 'object' ? data.main as Record<string, unknown> : null;
  return { league, main, complete: data.complete === true };
}

/**
 * XP and earned coins, added by the server (server/xp-bank.mjs, server/coin-bank.mjs; 2026-12-24).
 * A refusal throws an error whose `code` says why ('not-moved', 'unknown', 'not-yet', 'daily-limit').
 */
export const serverReward = (action: 'xp-upload' | 'xp-reset' | 'coin-earn', body: Record<string, unknown> = {}) => request(action, body);

export async function saveAppLeagueFallbackRow(input: {
  week: string;
  tier: number;
  username: string;
  weeklyXp: number;
  league?: Record<string, unknown>;
}) {
  await request('save-app-league-row', input);
}
