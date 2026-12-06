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

async function request(action: string, body: Record<string, unknown> = {}) {
  await auth.authStateReady();
  const token = await auth.currentUser?.getIdToken().catch(() => undefined);
  if (!token) throw new Error('Sign in to sync learning progress.');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(`${API_BASE}/api/battle`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
      body: JSON.stringify({ action, ...body }),
      signal: controller.signal,
    });
    const data = await response.json().catch(() => null) as Record<string, unknown> | null;
    if (!response.ok || !data) throw new Error(String(data?.error ?? 'The app-data backup could not be reached.'));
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

export async function saveAppLeagueFallbackRow(input: {
  week: string;
  tier: number;
  username: string;
  weeklyXp: number;
  league?: Record<string, unknown>;
}) {
  await request('save-app-league-row', input);
}
