// Where bell notifications and question reports live (owner, 2026-12-19: "grateapex-8 for bell
// notifications and question reports").
//
// By default they are in the main project, as always. When the Vercel setting EXPO_PUBLIC_ALERTS_HOME is
// "grate-apex-8" (and grate-apex-8's web config is set), the app reads and writes them in grate-apex-8
// instead: the app signs in there with a custom token (`alerts-token`, which also copies "is this learner
// an admin?" across), and the server copies the learner's newest bell notes, and once for everybody every
// question report and counter (`alerts-move`).
//
// `alertsDb` is what every bell-note and question-report read or write uses. The setting is read when
// the app is built, so it is one fixed answer for a build (undo it by clearing the setting and
// redeploying). Leaving a note for someone else goes through the server (`note-send`), which checks it
// matches something that really happened: grate-apex-8's rules cannot see the follows, likes or comments.
import { signInWithCustomToken } from 'firebase/auth';
import type { Firestore, Unsubscribe } from 'firebase/firestore';

import { noteOutcome, type NoteOutcome } from '@/data/cheer-queue-rules';
import { auth, db } from '@/lib/firebase';
import { grateApex8Auth, grateApex8Db, grateApex8FirebaseConfigured } from '@/lib/grate-apex-8-firebase';
import { noteVisit, visitDue } from '@/data/visit-marks';
import { API_BASE } from '@/lib/live-site';

export const ALERTS_ON_GRATE_APEX_8 = process.env.EXPO_PUBLIC_ALERTS_HOME === 'grate-apex-8' && grateApex8FirebaseConfigured;

/** The Firestore that holds bell notifications, question reports and their counters. */
export const alertsDb: Firestore = ALERTS_ON_GRATE_APEX_8 ? grateApex8Db : db;

type AlertsAction = 'alerts-token' | 'alerts-move' | 'note-send' | 'friend-quest';

/** A call to what the server keeps in grate-apex-8 (through /api/battle), with the learner's main sign-in. */
export async function serverAlerts<T = Record<string, unknown>>(action: AlertsAction, body: Record<string, unknown> = {}): Promise<T> {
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
  if (!response.ok) throw Object.assign(new Error(String(data?.error ?? 'Notifications could not be reached. Try again in a moment.')), { status: response.status });
  return data as T;
}

const MOVE_STEPS = 30;
// Both calls read the main project on the server, and used to run at every start (2026-12-31). The sign-in is
// kept by the browser, so the token call is only for a new device or account, and once a day for the admin
// mark; the copy only brings notes left in the main project by copies of the app older than 2026-12-19.
const TOKEN_EVERY_MS = 24 * 60 * 60_000;
const MOVE_EVERY_MS = 24 * 60 * 60_000;

let ready: { uid: string; done: Promise<void> } | null = null;

/** Resolves when they can be used: at once on the main project; after sign-in and the copy on grate-apex-8. */
export function alertsReady(): Promise<void> {
  if (!ALERTS_ON_GRATE_APEX_8) return Promise.resolve();
  return (async () => {
    await auth.authStateReady();
    const uid = auth.currentUser?.uid;
    if (!uid) throw new Error('Please sign in again.');
    if (ready?.uid === uid) return ready.done;
    const done = (async () => {
      await grateApex8Auth.authStateReady();
      const signedIn = grateApex8Auth.currentUser?.uid === uid;
      if (!signedIn || (await visitDue('alerts-token', uid, TOKEN_EVERY_MS))) {
        try {
          const { customToken } = await serverAlerts<{ customToken: string }>('alerts-token');
          if (!signedIn) await signInWithCustomToken(grateApex8Auth, customToken);
          await noteVisit('alerts-token', uid);
        } catch (error) {
          if (!signedIn) throw error; // already signed in: the bell works, asked again at the next start
        }
      }
      if (!(await visitDue('alerts-move', uid, MOVE_EVERY_MS))) return;
      // Signed in: they work. If the copy fails (the project's free daily writes used up, say) or is not
      // finished, carry on with what is already there; the next start continues it.
      try {
        for (let step = 0; step < MOVE_STEPS; step += 1) {
          const result = await serverAlerts<{ done?: boolean }>('alerts-move');
          if (result.done) return void (await noteVisit('alerts-move', uid));
        }
      } catch (error) {
        console.warn('The notification copy did not finish; carrying on:', error);
      }
    })();
    ready = { uid, done };
    done.catch(() => { if (ready?.done === done) ready = null; });
    return done;
  })();
}

/** Starts a listener once ready (at once on the main project). The returned function stops it. */
export function whenAlertsReady(start: () => Unsubscribe, onFail?: (error: unknown) => void): Unsubscribe {
  if (!ALERTS_ON_GRATE_APEX_8) return start();
  let stopped = false;
  let stop: Unsubscribe = () => {};
  void alertsReady().then(
    () => { if (!stopped) stop = start(); },
    (error) => { if (!stopped) onFail?.(error); },
  );
  return () => { stopped = true; stop(); };
}

/**
 * Leaves a bell note for someone on grate-apex-8, through the server (it checks the note is real and
 * writes my real username). Returns whether a new note was left. Only used while ALERTS_ON_GRATE_APEX_8.
 */
export async function sendBellNote(note: BellNote): Promise<boolean> {
  return (await leaveBellNote(note)) === 'sent';
}

type BellNote = { to: string; type: 'like' | 'comment' | 'reply' | 'follow' | 'reshare' | 'message' | 'battle' | 'cheer' | 'support'; id?: string; text?: string; battleId?: string };

/** The same, saying what became of it, so a note that only has to wait can be sent again later. */
export async function leaveBellNote(note: BellNote): Promise<NoteOutcome> {
  try {
    return noteOutcome(200, await serverAlerts<{ sent?: boolean; already?: boolean }>('note-send', note));
  } catch (error) {
    return noteOutcome((error as { status?: number }).status);
  }
}
