// Bell notifications and question reports in grate-apex-8 (owner, 2026-12-19: "grateapex-8 for bell
// notifications and question reports").
//
// The app uses grate-apex-8 for these only when the Vercel setting EXPO_PUBLIC_ALERTS_HOME is
// "grate-apex-8" (the app reads it when it is built, this server reads it at run time, so one setting
// switches both). Until then nothing here runs and they stay in the main project as before.
//
// grate-apex-8's rules cannot look at the main project's follows, blocks, usernames or admins list, nor at
// the feed's likes and comments, so the server does what depends on them (service account, not affected
// by rules):
//   alerts-token   a sign-in for grate-apex-8; and whether this learner is an admin (main: admins/{uid}) is
//                  copied to admins/{uid} here, where the report rules can look at it
//   alerts-move    copies the learner's bell notes, and (once, shared) every question report and counter
//   note-send      leaves a bell note for someone: the server checks it matches something that really
//                  happened (a follow, a like, a comment, friends), that the sender is not blocked, and
//                  writes the sender's real username
// Reading and marking bell notes read, sending a question report, the "being checked" counters and an
// admin closing a report are done by the app straight from firestore.grate-apex-8.rules.
import { serviceAccount } from './_admin.mjs';
import { isQuotaError, restAdmin } from './_admin-rest.mjs';
import { feedHomeAccount, feedHomeIsSeven } from './_feed-home.mjs';

export const ALERTS_ACCOUNT_VARIABLES = [
  'GRATEAPEX_8_SERVICE_ACCOUNT',
  'GRATEAPEX_8_FIREBASE_SERVICE_ACCOUNT',
  'GRATE_APEX_8_FIREBASE_SERVICE_ACCOUNT',
  'GRATE_APEX_8_SERVICE_ACCOUNT',
];
export const ALERTS_ACTIONS = new Set(['alerts-token', 'alerts-move', 'note-send']);

/** The service account for grate-apex-8, or null when none of the settings holds a usable key. */
export function alertsHomeAccount() {
  for (const variable of ALERTS_ACCOUNT_VARIABLES) {
    const account = serviceAccount(variable);
    if (account) return account;
  }
  return null;
}

/** True when bell notifications and question reports are switched to grate-apex-8. */
export const alertsHomeIsEight = (env = process.env) => String(env.EXPO_PUBLIC_ALERTS_HOME ?? '').trim() === 'grate-apex-8';

export class AlertsHomeError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const ID = /^[A-Za-z0-9_-]{1,120}$/;
const POST_ID = /^[A-Za-z0-9]{6,64}$/;
const NOTE_TYPES = new Set(['like', 'comment', 'reply', 'follow', 'reshare', 'message', 'battle', 'cheer', 'support']);
const NOTES_PER_LEARNER = 100;
const COPY_BATCH = 20;
const NOTES_CHECK_EVERY_MS = 12 * 60 * 60_000; // how often a learner's starts look in the main project for notes

const millisOf = (value) => {
  const time = value instanceof Date ? value.getTime() : typeof value === 'number' ? value : Date.parse(String(value ?? ''));
  return Number.isFinite(time) ? time : 0;
};

async function copyDocs(homeDb, items) {
  let created = 0;
  for (let i = 0; i < items.length; i += COPY_BATCH) created += await homeDb.createMissing(items.slice(i, i + COPY_BATCH));
  return created;
}

// ─── Sign-in ─────────────────────────────────────────────────────────────────
/** Mirrors "is this learner an admin?" from the main project into admins/{uid} here. Returns the answer. */
export async function syncAdmin({ mainDb, homeDb, uid }) {
  const ref = homeDb.doc(`admins/${uid}`);
  const there = (await ref.get()).exists;
  let isAdmin;
  try {
    isAdmin = (await mainDb.doc(`admins/${uid}`).get()).exists;
  } catch (error) {
    // The main project's free reads are used up (2026-12-19): keep the copy as it is and sign in anyway.
    if (!isQuotaError(error)) throw error;
    console.warn('Admin copy not refreshed (main project quota):', error?.message ?? error);
    return there;
  }
  try {
    if (isAdmin && !there) await ref.set({ at: new Date() });
    else if (!isAdmin && there) await ref.delete();
  } catch (error) {
    if (!isQuotaError(error)) throw error;
    console.warn('Admin copy not updated (grate-apex-8 quota):', error?.message ?? error);
  }
  return isAdmin;
}

// ─── The move ────────────────────────────────────────────────────────────────
/**
 * Copies what the app needs from the main project, create-only, in steps:
 *   shared (once, whoever comes first): every question report and every "being checked" counter;
 *   mine: my newest bell notes (also run at every start, so notes left by older app versions arrive).
 */
export async function moveAlerts({ mainDb, homeDb, uid, budgetMs = 7000, now = Date.now }) {
  const started = now();
  const timeUp = () => now() - started > budgetMs;

  const globalRef = homeDb.doc('alertMoves/global');
  const global = (await globalRef.get()).data?.() ?? {};
  if (global.done !== true) {
    for (const name of ['questionFlags', 'questionReports']) {
      if (global[name]) continue;
      let token;
      do {
        if (timeUp()) return { done: false };
        const page = await mainDb.collection(name).list(300, token);
        await copyDocs(homeDb, page.docs.map((item) => ({ path: `${name}/${item.id}`, fields: item.fields })));
        token = page.nextPageToken ?? undefined;
      } while (token);
      global[name] = true;
      await globalRef.set({ ...global, done: false, at: new Date() });
    }
    await globalRef.set({ questionFlags: true, questionReports: true, done: true, at: new Date() });
  }

  // My notes. This runs at every start, and it used to read my newest 100 notes in the main project each
  // time: with many starts a day (every "Update now" is one) that used up the main project's free daily
  // reads (2026-12-23). Now a marker here (alertMoves/{uid}, nothing in the app reads it) keeps when the
  // main project was last looked at and the time of the newest note copied: the main project is asked at
  // most every NOTES_CHECK_EVERY_MS, and after the first copy only for notes newer than that one (an empty
  // answer costs one read). Notes still arrive there only from older app versions.
  const markerRef = homeDb.doc(`alertMoves/${uid}`);
  const marker = (await markerRef.get()).data?.() ?? {};
  const checkedAt = millisOf(marker.checkedAt);
  if (checkedAt && now() - checkedAt < NOTES_CHECK_EVERY_MS) return { done: true };
  const newest = millisOf(marker.newest);
  const mainNotes = mainDb.collection(`users/${uid}/notifications`);
  let fresh;
  let looked; // every note read there, so the marker moves on even when all of them were here already
  if (newest) {
    try {
      looked = fresh = (await mainNotes.where('createdAt', '>', new Date(newest)).orderBy('createdAt', 'desc').limit(NOTES_PER_LEARNER).get()).docs;
    } catch (error) {
      // The main project is out of reads for the day: everything newer than 2026-12-19 is already here.
      if (!isQuotaError(error)) throw error;
      return { done: true };
    }
  } else {
    // First time: only the notes that are not here yet are written (reads here are plentiful, writes are not).
    const have = new Set((await homeDb.collection(`users/${uid}/notifications`).list(NOTES_PER_LEARNER * 3)).docs.map((item) => item.id));
    looked = (await mainNotes.orderBy('createdAt', 'desc').limit(NOTES_PER_LEARNER).get()).docs;
    fresh = looked.filter((item) => !have.has(item.id));
  }
  await copyDocs(homeDb, fresh.map((item) => ({ path: `users/${uid}/notifications/${item.id}`, fields: item.fields })));
  const latest = looked.reduce((most, item) => Math.max(most, millisOf(item.data().createdAt)), newest);
  try {
    await markerRef.set({ checkedAt: new Date(now()), newest: latest ? new Date(latest) : null });
  } catch (error) {
    // grate-apex-8 out of writes: the notes are copied; the next start just looks again.
    if (!isQuotaError(error)) throw error;
  }
  return { done: true };
}

// ─── Bell notes ──────────────────────────────────────────────────────────────
const usernameOf = async (mainDb, uid) => {
  const snap = await mainDb.doc(`users/${uid}`).get();
  return snap.exists ? snap.data().username ?? null : null;
};
const exists = async (db, path) => (await db.doc(path).get()).exists;
const friends = async (mainDb, a, b) => (await exists(mainDb, `follows/${a}_${b}`)) && (await exists(mainDb, `follows/${b}_${a}`));

/**
 * Does this note match something that happened? (The main project's rules did this by looking the thing
 * up; the like and comment documents are in the feed's project, `feedDb`.)
 */
export async function noteMatchesReality({ mainDb, feedDb, me, to, type, id }) {
  const part = id.split('_');
  if (type === 'follow') return id === `follow_${me}` && (await exists(mainDb, `follows/${me}_${to}`));
  if (type === 'like') {
    if (part.length !== 3 || part[0] !== 'like' || part[2] !== me || !POST_ID.test(part[1])) return false;
    const post = await feedDb.doc(`posts/${part[1]}`).get();
    return post.exists && post.data().authorUid === to && (await exists(feedDb, `posts/${part[1]}/likes/${me}`));
  }
  if (type === 'comment' || type === 'reply') {
    if (part.length !== 3 || part[0] !== type || !POST_ID.test(part[1]) || !ID.test(part[2])) return false;
    const reply = await feedDb.doc(`posts/${part[1]}/replies/${part[2]}`).get();
    if (!reply.exists || reply.data().authorUid !== me) return false;
    if (type === 'comment') {
      const post = await feedDb.doc(`posts/${part[1]}`).get();
      return post.exists && post.data().authorUid === to;
    }
    const parentId = reply.data().parentId;
    if (typeof parentId !== 'string' || !ID.test(parentId)) return false;
    const parent = await feedDb.doc(`posts/${part[1]}/replies/${parentId}`).get();
    return parent.exists && parent.data().authorUid === to;
  }
  if (type === 'reshare' || type === 'message' || type === 'battle') return friends(mainDb, me, to);
  if (type === 'cheer') {
    // cheer_<me>_<milestone key>: friends, and the milestone is on the friend's profile (activity-rules.ts).
    if (part.length !== 3 || part[0] !== 'cheer' || part[1] !== me || !/^[a-z0-9-]{1,60}$/.test(part[2])) return false;
    if (!(await friends(mainDb, me, to))) return false;
    const keys = (await mainDb.doc(`users/${to}`).get()).data()?.milestoneKeys;
    return Array.isArray(keys) && keys.includes(part[2]);
  }
  if (type === 'support') return exists(mainDb, `admins/${me}`);
  return false;
}

/**
 * The words a note may carry (security audit, 2026-12-24: any text could be put in a stranger's bell
 * with a follow or a like). A follow has none; a like shows the post's title and a comment its own
 * words, both read from the feed; the rest are only between friends, or from an admin.
 */
async function noteText({ feedDb, type, id, asked }) {
  const part = id.split('_');
  if (type === 'follow') return '';
  if (type === 'like') return (await feedDb.doc(`posts/${part[1]}`).get()).data()?.title ?? '';
  if (type === 'comment' || type === 'reply') {
    const reply = (await feedDb.doc(`posts/${part[1]}/replies/${part[2]}`).get()).data();
    return reply?.body || (reply?.media ? 'Sent a voice comment' : '');
  }
  return asked;
}

/** The same database, reading each document at most once: a note's post or comment was read twice (2026-12-31). */
function readOnce(db) {
  const seen = new Map();
  return {
    doc: (path) => ({
      get: () => {
        if (!seen.has(path)) seen.set(path, db.doc(path).get());
        return seen.get(path);
      },
    }),
  };
}

/** Leaves a bell note for `to`, after checking it. Returns `{ sent: boolean }`; a repeat of the same note is not sent twice (`already: true`). */
export async function sendNote({ mainDb: main, homeDb, feedDb: feed, uid, body }) {
  const mainDb = readOnce(main);
  const feedDb = readOnce(feed);
  const to = typeof body?.to === 'string' ? body.to : '';
  const type = typeof body?.type === 'string' ? body.type : '';
  if (!ID.test(to) || to === uid || !NOTE_TYPES.has(type)) throw new AlertsHomeError(400, 'Bad request.');
  const id = typeof body?.id === 'string' && ID.test(body.id) ? body.id : `n${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
  if (await exists(mainDb, `blocks/${to}_${uid}`)) return { sent: false };
  if (!(await noteMatchesReality({ mainDb, feedDb, me: uid, to, type, id }))) throw new AlertsHomeError(403, 'That is not something you can notify about.');
  const fromName = await usernameOf(mainDb, uid);
  if (!fromName) throw new AlertsHomeError(400, 'Choose a username first.');
  const note = { type, from: uid, fromName, read: false, createdAt: new Date() };
  const words = String((await noteText({ feedDb, type, id, asked: typeof body?.text === 'string' ? body.text : '' })) ?? '').trim();
  if (words) note.text = words.slice(0, 100);
  if (type === 'battle' && typeof body?.battleId === 'string' && /^b[a-z0-9]+$/.test(body.battleId)) note.battleId = body.battleId;
  try {
    await homeDb.doc(`users/${to}/notifications/${id}`).set(note, { exists: false });
  } catch (error) {
    if (error?.code === 9) return { sent: false, already: true }; // the same note is already there
    throw error;
  }
  return { sent: true };
}

/** The server side of the three actions above: `{ status, body }` for api/battle.mjs. */
export async function handleAlertsAction({ action, mainAdmin, uid, body, homeAdmin = null, feedAdmin = null }) {
  const home = homeAdmin ?? (alertsHomeAccount() ? restAdmin(alertsHomeAccount()) : null);
  if (!home) return { status: 503, body: { error: 'Notifications are not connected on the server yet.', code: 'alerts-home-not-configured' } };
  const feed = feedAdmin ?? (feedHomeIsSeven() && feedHomeAccount() ? restAdmin(feedHomeAccount()) : mainAdmin);
  const parts = { mainDb: mainAdmin.db, homeDb: home.db, uid };
  try {
    if (action === 'alerts-token') {
      const admin = await syncAdmin(parts);
      return { status: 200, body: { customToken: await home.auth.createCustomToken(uid), admin } };
    }
    if (action === 'alerts-move') return { status: 200, body: await moveAlerts(parts) };
    if (action === 'note-send') return { status: 200, body: await sendNote({ ...parts, feedDb: feed.db, body }) };
    return { status: 400, body: { error: 'Unknown action.' } };
  } catch (error) {
    if (error instanceof AlertsHomeError) return { status: error.status, body: { error: error.message } };
    console.error(`Alerts action ${action} failed:`, error);
    return { status: 503, body: { error: 'Notifications could not be reached. Try again in a moment.' } };
  }
}
