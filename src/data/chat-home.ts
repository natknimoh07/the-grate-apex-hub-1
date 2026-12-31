// Where chats and groups live (owner, 2026-12-17: "grateapex-6 for chats and groups").
//
// By default they are in the main project, as always. When the Vercel setting EXPO_PUBLIC_CHAT_HOME is
// "grate-apex-6" (and grate-apex-6's web config is set), the app reads and writes them in grate-apex-6
// instead: the first time, the learner's chats and groups are copied over by the server (`chat-move`),
// then the app signs in to grate-apex-6 with a custom token (`chat-token`).
//
// `chatDb` is what every chat and group read or write uses. The setting is read when the app is built,
// so it is one fixed answer for a build (undo it by clearing the setting and redeploying). Everything
// that cannot be decided inside grate-apex-6's rules (is this person my friend?) goes through the server:
// `serverChat('chat-open' | 'group-create' | 'group-add-member', …)`.
import { signInWithCustomToken } from 'firebase/auth';
import type { Firestore, Unsubscribe } from 'firebase/firestore';

import { ChatServerError } from '@/data/chat-problems';
import { auth, db } from '@/lib/firebase';
import { grateApex6Auth, grateApex6Db, grateApex6FirebaseConfigured } from '@/lib/grate-apex-6-firebase';
import { noteVisit, visitDue } from '@/data/visit-marks';
import { API_BASE } from '@/lib/live-site';

export const CHAT_ON_GRATE_APEX_6 = process.env.EXPO_PUBLIC_CHAT_HOME === 'grate-apex-6' && grateApex6FirebaseConfigured;

/** The Firestore that holds chats, groups and friend streaks. */
export const chatDb: Firestore = CHAT_ON_GRATE_APEX_6 ? grateApex6Db : db;

type ChatAction = 'chat-token' | 'chat-move' | 'chat-open' | 'chat-friendship' | 'group-create' | 'group-add-member';

/** A call to the chat part of /api/battle with the learner's main sign-in. */
export async function serverChat<T = Record<string, unknown>>(action: ChatAction, body: Record<string, unknown> = {}): Promise<T> {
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
    throw new ChatServerError('No connection. Check your internet and try again.', 0);
  }
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new ChatServerError(String(data?.error ?? 'Chats could not be reached. Try again in a moment.'), response.status, data?.code === 'chat-quota');
  return data as T;
}

const MOVE_STEPS = 40; // each step is a few seconds of copying on the server
const COPIED_CHECK_MS = 30 * 24 * 60 * 60_000;

let copiedFor: string | null = null;

/** True once every older chat of the signed-in learner is here, so nothing older can still arrive. */
export const chatCopyFinished = () => !CHAT_ON_GRATE_APEX_6 || (copiedFor !== null && copiedFor === auth.currentUser?.uid);

let ready: { uid: string; done: Promise<void> } | null = null;

/** Resolves when chats can be used: at once on the main project; after sign-in and the one-time copy on grate-apex-6. */
export function chatReady(): Promise<void> {
  if (!CHAT_ON_GRATE_APEX_6) return Promise.resolve();
  return (async () => {
    await auth.authStateReady();
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Please sign in again.');
    if (ready?.uid === uid) return ready.done;
    const done = (async () => {
      await grateApex6Auth.authStateReady();
      if (grateApex6Auth.currentUser?.uid !== uid) {
        const { customToken } = await serverChat<{ customToken: string }>('chat-token');
        await signInWithCustomToken(grateApex6Auth, customToken);
      }
      // Copied whole before: never needed again on this device (one check a month, in case).
      if (!(await visitDue('chat-move', uid, COPIED_CHECK_MS))) { copiedFor = uid; return; }
      // Signed in: chats work. If copying older chats fails (the project's free daily writes used up, say)
      // or is not finished, carry on with what is already there; the next start continues the copy.
      try {
        for (let step = 0; step < MOVE_STEPS; step += 1) {
          const result = await serverChat<{ done?: boolean }>('chat-move');
          if (result.done) { copiedFor = uid; await noteVisit('chat-move', uid); return; }
        }
      } catch (error) {
        console.warn('The chat copy did not finish; carrying on:', error);
      }
    })();
    ready = { uid, done };
    done.catch(() => { if (ready?.done === done) ready = null; });
    return done;
  })();
}

/** Starts a listener once chats are ready (at once on the main project). The returned function stops it. */
export function whenChatReady(start: () => Unsubscribe, onFail?: (error: unknown) => void): Unsubscribe {
  if (!CHAT_ON_GRATE_APEX_6) return start();
  let stopped = false;
  let stop: Unsubscribe = () => {};
  void chatReady().then(
    () => { if (!stopped) stop = start(); },
    (error) => { if (!stopped) onFail?.(error); },
  );
  return () => { stopped = true; stop(); };
}
