// Where the feed lives (owner, 2026-12-18: "grateapex-7 for the feed").
//
// By default posts, comments, likes, views and stamp answers are in the main project, as always. When
// the Vercel setting EXPO_PUBLIC_FEED_HOME is "grate-apex-7" (and grate-apex-7's web config is set),
// the app reads and writes them in grate-apex-7 instead: the app signs in there with a custom token
// (`feed-token`, which also records the learner's username for the rules), and the server copies the
// newest posts and the learner's own posts across (`feed-move`, once, in steps; again for any newer
// post made by an older version of the app).
//
// `feedDb` is what every feed read or write uses. The setting is read when the app is built, so it is
// one fixed answer for a build (undo it by clearing the setting and redeploying). Friends-only posts
// are made by the server (`feed-friends-post`), because only the server can see who the friends are.
import { signInWithCustomToken } from 'firebase/auth';
import type { Firestore, Unsubscribe } from 'firebase/firestore';

import { auth, db } from '@/lib/firebase';
import { grateApex7Auth, grateApex7Db, grateApex7FirebaseConfigured } from '@/lib/grate-apex-7-firebase';
import { API_BASE } from '@/lib/live-site';

export const FEED_ON_GRATE_APEX_7 = process.env.EXPO_PUBLIC_FEED_HOME === 'grate-apex-7' && grateApex7FirebaseConfigured;

/** The Firestore that holds the feed's posts, comments, likes, views, stamp answers and block copies. */
export const feedDb: Firestore = FEED_ON_GRATE_APEX_7 ? grateApex7Db : db;

type FeedAction = 'feed-token' | 'feed-move' | 'feed-friends-post' | 'feed-private' | 'feed-friendship' | 'feed-author' | 'stamp-results' | 'reel-likes' | 'reel-like';

/** A call to the feed part of /api/battle with the learner's main sign-in. */
export async function serverFeed<T = Record<string, unknown>>(action: FeedAction, body: Record<string, unknown> = {}): Promise<T> {
  await auth.authStateReady();
  const token = await auth.currentUser?.getIdToken().catch(() => undefined);
  if (!token) throw new Error('Please sign in again.');
  let response: Response;
  try {
    response = await fetch(`${API_BASE}/api/battle`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
      body: JSON.stringify({ action, ...body }),
    });
  } catch {
    throw new Error('No connection. Check your internet and try again.');
  }
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(String(data?.error ?? 'The feed could not be reached. Try again in a moment.'));
  return data as T;
}

const MOVE_STEPS = 40; // each step is a few seconds of copying on the server
const SYNC_EVERY_MS = 5 * 60_000;

let ready: { uid: string; done: Promise<void> } | null = null;
let lastSync = 0;

/** Resolves when the feed can be used: at once on the main project; after sign-in and the one-time copy on grate-apex-7. */
export function feedReady(): Promise<void> {
  if (!FEED_ON_GRATE_APEX_7) return Promise.resolve();
  return (async () => {
    await auth.authStateReady();
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Please sign in again.');
    if (ready?.uid === uid) return ready.done;
    const done = (async () => {
      await grateApex7Auth.authStateReady();
      // The token call also writes my username where the rules can read it, so it runs on every start.
      const { customToken } = await serverFeed<{ customToken: string }>('feed-token');
      if (grateApex7Auth.currentUser?.uid !== uid) await signInWithCustomToken(grateApex7Auth, customToken);
      // Signed in: the feed works. If the copy of older posts fails (the free daily writes of the project
      // used up, say) or is not finished, carry on with what is already there and try again soon.
      try {
        for (let step = 0; step < MOVE_STEPS; step += 1) {
          const result = await serverFeed<{ done?: boolean }>('feed-move');
          if (result.done) {
            lastSync = Date.now();
            return;
          }
        }
      } catch (error) {
        console.warn('The feed copy did not finish; carrying on:', error);
      }
      lastSync = 0;
    })();
    ready = { uid, done };
    done.catch(() => { if (ready?.done === done) ready = null; });
    return done;
  })();
}

/** Brings in posts made in the main project by older app versions, at most every 5 minutes. Fire and forget. */
export function feedSyncSoon(): void {
  if (!FEED_ON_GRATE_APEX_7 || Date.now() - lastSync < SYNC_EVERY_MS) return;
  lastSync = Date.now();
  void feedReady().then(() => serverFeed('feed-move')).catch(() => undefined);
}

/** Starts a listener once the feed is ready (at once on the main project). The returned function stops it. */
export function whenFeedReady(start: () => Unsubscribe, onFail?: (error: unknown) => void): Unsubscribe {
  if (!FEED_ON_GRATE_APEX_7) return start();
  let stopped = false;
  let stop: Unsubscribe = () => {};
  void feedReady().then(
    () => { if (!stopped) stop = start(); },
    (error) => { if (!stopped) onFail?.(error); },
  );
  return () => { stopped = true; stop(); };
}
