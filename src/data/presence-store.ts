// Online status in grate-apex-5 (owner, 2026-12-17: "use grateapex-5 for online status ... to relieve
// some pressure from the main grateapex"). Each learner has one document, `presence/{uid}`
// (isOnline, lastSeen, appActiveAt), written by their own app every few minutes (PRESENCE_EVERY_MS)
// and read by the friends and chat partners who want the dot. The app signs in to grate-apex-5 with
// a custom token from the server (action `grate-apex-5-client-token` of /api/battle), once per
// account.
//
// Nothing breaks if grate-apex-5 is not reachable: without its web config, without the server
// account, before its rules are published, or over its quota, writes go to the learner's profile in
// the main project as before, and readers fall back to the profile's fields (`mergePresence`).
import { signInWithCustomToken } from 'firebase/auth';
import { doc, getDoc, onSnapshot, setDoc, type Unsubscribe } from 'firebase/firestore';

import { auth, db } from '@/lib/firebase';
import { grateApex5Auth, grateApex5Db, grateApex5FirebaseConfigured } from '@/lib/grate-apex-5-firebase';
import { API_BASE } from '@/lib/live-site';
import { PRESENCE_COLLECTION, type PresenceFields } from '@/lib/presence';

/** After a failure, grate-apex-5 is left alone for this long (the older copy in the main project is used). */
const RETRY_AFTER_MS = 5 * 60_000;

let signIn: { uid: string; done: Promise<void> } | null = null;
let signInBlockedUntil = 0;
let writeBlockedUntil = 0;

async function ensureSignIn(): Promise<void> {
  await auth.authStateReady();
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Not signed in.');
  if (signIn?.uid === uid) return signIn.done;
  const done = (async () => {
    await grateApex5Auth.authStateReady();
    if (grateApex5Auth.currentUser?.uid === uid) return;
    const token = await auth.currentUser?.getIdToken();
    const response = await fetch(`${API_BASE}/api/battle`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
      body: JSON.stringify({ action: 'grate-apex-5-client-token' }),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || !data?.customToken) throw new Error('grate-apex-5 sign-in is not available.');
    await signInWithCustomToken(grateApex5Auth, data.customToken);
  })();
  signIn = { uid, done };
  done.catch(() => { if (signIn?.done === done) signIn = null; });
  return done;
}

/** True when this device can use grate-apex-5 right now (configured, signed in, not recently failing). */
async function presenceHomeReady(): Promise<boolean> {
  if (!grateApex5FirebaseConfigured || Date.now() < signInBlockedUntil) return false;
  try {
    await ensureSignIn();
    return true;
  } catch {
    signInBlockedUntil = Date.now() + RETRY_AFTER_MS;
    return false;
  }
}

/** Saves my presence: in grate-apex-5 when it works, otherwise on my profile in the main project. */
export async function writePresence(uid: string, fields: PresenceFields): Promise<void> {
  if (Date.now() >= writeBlockedUntil && (await presenceHomeReady())) {
    try {
      await setDoc(doc(grateApex5Db, PRESENCE_COLLECTION, uid), fields, { merge: true });
      return;
    } catch {
      writeBlockedUntil = Date.now() + RETRY_AFTER_MS; // rules not published yet, or over its quota
    }
  }
  await setDoc(doc(db, 'users', uid), fields, { merge: true });
}

/** Someone's presence document, or null when there is none (or grate-apex-5 cannot be used). */
export async function readPresence(uid: string): Promise<PresenceFields | null> {
  if (!(await presenceHomeReady())) return null;
  try {
    const snap = await getDoc(doc(grateApex5Db, PRESENCE_COLLECTION, uid));
    return snap.exists() ? (snap.data() as PresenceFields) : null;
  } catch {
    return null;
  }
}

// The friends list, the stories strip and Connect ask about the same people within seconds of each other:
// an answer (also "no document") is used again for this long instead of being read twice (2026-12-31).
const PRESENCE_KEEP_MS = 2 * 60_000;
const lately = new Map<string, { at: number; answer: Promise<PresenceFields | null> }>();

function presenceOf(uid: string): Promise<PresenceFields | null> {
  const known = lately.get(uid);
  if (known && Date.now() - known.at < PRESENCE_KEEP_MS) return known.answer;
  const answer = getDoc(doc(grateApex5Db, PRESENCE_COLLECTION, uid)).then((snap) => (snap.exists() ? (snap.data() as PresenceFields) : null));
  const entry = { at: Date.now(), answer };
  lately.set(uid, entry);
  answer.catch(() => { if (lately.get(uid) === entry) lately.delete(uid); });
  return answer;
}

/** Several people's presence documents. `available` is false when grate-apex-5 cannot be used at all. */
export async function readPresenceMany(uids: string[]): Promise<{ available: boolean; found: Map<string, PresenceFields> }> {
  const found = new Map<string, PresenceFields>();
  if (!uids.length || !(await presenceHomeReady())) return { available: false, found };
  const answers = await Promise.all(uids.map((uid) => presenceOf(uid).catch(() => null)));
  uids.forEach((uid, i) => { if (answers[i]) found.set(uid, answers[i]!); });
  return { available: true, found };
}

/** Someone's presence, live (an open chat). Calls back with null when there is none. */
export function watchPresence(uid: string, onPresence: (presence: PresenceFields | null) => void): Unsubscribe {
  let stopped = false;
  let stop: Unsubscribe = () => {};
  void presenceHomeReady().then((ready) => {
    if (stopped || !ready) return;
    stop = onSnapshot(
      doc(grateApex5Db, PRESENCE_COLLECTION, uid),
      (snap) => onPresence(snap.exists() ? (snap.data() as PresenceFields) : null),
      () => onPresence(null),
    );
  });
  return () => { stopped = true; stop(); };
}
