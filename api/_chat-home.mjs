// Chats and groups in grate-apex-6 (owner, 2026-12-17: "grateapex-6 for chats and groups").
//
// The app uses grate-apex-6 for chats and groups only when the Vercel setting
// EXPO_PUBLIC_CHAT_HOME is "grate-apex-6" (the app reads it when it is built, this server reads it
// at run time, so one setting switches both). Until then nothing here runs and chats stay in the
// main project exactly as before.
//
// Why a server is needed: grate-apex-6's rules cannot look at the main project's follows, so
// everything that depends on "are these two friends?" goes through here, with the main project
// read by the service account:
//   chat-token        a sign-in for grate-apex-6 (after the main sign-in was verified)
//   chat-move         copies the learner's chats and groups (with their messages) from the main
//                     project, once, in steps; carries on where it stopped
//   chat-open         makes the chat document between two friends, and keeps its "closed" mark right
//   chat-friendship   after one of two friends unfollows or blocks: closes (or reopens) their chat
//   group-create      makes a group (its member names come from the main project, not the app)
//   group-add-member  the owner adds a friend who follows them back
// Sending, reading, reacting, deleting and leaving then happen straight from the app, under
// firestore.grate-apex-6.rules (members only).
import { serviceAccount } from './_admin.mjs';
import { isQuotaError, restAdmin } from './_admin-rest.mjs';

export const CHAT_ACCOUNT_VARIABLES = [
  'GRATEAPEX_6_SERVICE_ACCOUNT',
  'GRATEAPEX_6_FIREBASE_SERVICE_ACCOUNT',
  'GRATE_APEX_6_FIREBASE_SERVICE_ACCOUNT',
  'GRATE_APEX_6_SERVICE_ACCOUNT',
];
export const CHAT_ACTIONS = new Set(['chat-token', 'chat-move', 'chat-open', 'chat-friendship', 'group-create', 'group-add-member']);
export const GROUP_MAX_MEMBERS = 20;
/** The same words as src/data/chat-problems.ts. */
export const CHAT_QUOTA_MESSAGE = 'Chats have reached today’s limit and will be back around 08:00 GMT. Your messages are safe.';

/** The service account for grate-apex-6, or null when none of the settings holds a usable key. */
export function chatHomeAccount() {
  for (const variable of CHAT_ACCOUNT_VARIABLES) {
    const account = serviceAccount(variable);
    if (account) return account;
  }
  return null;
}

/** True when chats and groups are switched to grate-apex-6. */
export const chatHomeIsSix = (env = process.env) => String(env.EXPO_PUBLIC_CHAT_HOME ?? '').trim() === 'grate-apex-6';

export class ChatHomeError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const ID = /^[A-Za-z0-9_-]{1,128}$/;
const need = (value) => {
  if (typeof value !== 'string' || !ID.test(value)) throw new ChatHomeError(400, 'Bad request.');
  return value;
};

/** Mutual follows: each follows the other (`follows/{follower}_{followee}` in the main project). */
export async function areFriends(mainDb, a, b) {
  const [ab, ba] = await Promise.all([mainDb.doc(`follows/${a}_${b}`).get(), mainDb.doc(`follows/${b}_${a}`).get()]);
  return ab.exists && ba.exists;
}

async function usernameOf(mainDb, uid) {
  const snap = await mainDb.doc(`users/${uid}`).get();
  return snap.exists ? snap.data().username ?? null : null;
}

/**
 * Opens or closes the chat between two people to match whether they still follow each other. A closed
 * chat can still be read, but grate-apex-6's rules refuse new messages in it (the main project's rules
 * used to do that by looking at the follows, which these rules cannot see).
 */
async function matchChatToFriendship({ mainDb, ref, snap, uid, friendId }) {
  const closed = snap.data().closed === true;
  let friends;
  try {
    friends = await areFriends(mainDb, uid, friendId);
  } catch (error) {
    // The main project has no reads left today: the chat stays as it was when it was last checked.
    if (isQuotaError(error)) return closed;
    throw error;
  }
  if (!friends && !closed) await ref.update({ closed: true });
  else if (friends && closed) await ref.update({ closed: false });
  return !friends;
}

/** The chat document between me and a friend (made the first time; the same id as before). */
export async function openChat({ mainDb, homeDb, uid, friendId }) {
  need(friendId);
  if (friendId === uid) throw new ChatHomeError(400, 'Bad request.');
  const members = [uid, friendId].sort();
  const id = members.join('_');
  const ref = homeDb.doc(`chats/${id}`);
  const existing = await ref.get();
  if (existing.exists) return { id, closed: await matchChatToFriendship({ mainDb, ref, snap: existing, uid, friendId }) };
  if (!(await areFriends(mainDb, uid, friendId))) throw new ChatHomeError(403, 'You can message friends who follow you back.');
  const me = await usernameOf(mainDb, uid);
  const now = new Date();
  try {
    await ref.set({ members, names: me ? { [uid]: me } : {}, lastText: '', lastAt: now, lastFrom: uid, seen: { [uid]: now } }, { exists: false });
  } catch (error) {
    if (error?.code !== 9) throw error; // someone made it at the same moment: fine
  }
  return { id };
}

async function addMember({ mainDb, homeDb, ownerUid, groupId, friendId }) {
  const ref = homeDb.doc(`groups/${groupId}`);
  const snap = await ref.get();
  if (!snap.exists) throw new ChatHomeError(404, 'This group could not be found.');
  const group = snap.data();
  if (group.ownerUid !== ownerUid) throw new ChatHomeError(403, 'Only the group’s owner can add members.');
  const members = Array.isArray(group.memberUids) ? group.memberUids : [];
  if (members.includes(friendId)) return false;
  if (members.length >= GROUP_MAX_MEMBERS) throw new ChatHomeError(400, `A group can have up to ${GROUP_MAX_MEMBERS} members.`);
  if (!(await areFriends(mainDb, ownerUid, friendId))) throw new ChatHomeError(403, 'You can add friends who follow you back.');
  const name = await usernameOf(mainDb, friendId);
  await ref.update({ memberUids: [...members, friendId], [`members.${friendId}`]: name });
  return true;
}

/** A new group owned by me, with the friends I picked (the ones who are not friends are listed in `failed`). */
export async function createGroup({ mainDb, homeDb, uid, name, description, memberUids }) {
  const title = typeof name === 'string' ? name.trim() : '';
  const about = typeof description === 'string' ? description.trim() : '';
  if (title.length < 2 || title.length > 40) throw new ChatHomeError(400, 'Group names are 2–40 characters.');
  if (about.length > 200) throw new ChatHomeError(400, 'Descriptions can be up to 200 characters.');
  const me = await usernameOf(mainDb, uid);
  if (!me) throw new ChatHomeError(400, 'Choose a username first.');
  const id = `g${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
  await homeDb.doc(`groups/${id}`).set(
    { ownerUid: uid, memberUids: [uid], members: { [uid]: me }, name: title, description: about, createdAt: new Date() },
    { exists: false },
  );
  const failed = [];
  const wanted = Array.isArray(memberUids) ? [...new Set(memberUids.filter((item) => typeof item === 'string' && ID.test(item) && item !== uid))] : [];
  for (const friendId of wanted.slice(0, GROUP_MAX_MEMBERS - 1)) {
    try {
      await addMember({ mainDb, homeDb, ownerUid: uid, groupId: id, friendId });
    } catch {
      failed.push(friendId);
    }
  }
  return { id, failed };
}

/** One of two friends unfollowed or blocked the other (or followed again): their chat is closed or reopened to match. */
export async function chatFriendship({ mainDb, homeDb, uid, otherId }) {
  need(otherId);
  if (otherId === uid) throw new ChatHomeError(400, 'Bad request.');
  const id = [uid, otherId].sort().join('_');
  const ref = homeDb.doc(`chats/${id}`);
  const snap = await ref.get();
  if (!snap.exists) return { closed: false, exists: false };
  return { closed: await matchChatToFriendship({ mainDb, ref, snap, uid, friendId: otherId }), exists: true };
}

export async function addGroupMember({ mainDb, homeDb, uid, groupId, friendId }) {
  need(groupId);
  need(friendId);
  await addMember({ mainDb, homeDb, ownerUid: uid, groupId, friendId });
  return { ok: true };
}

// ─── The move: a learner's chats and groups, main → grate-apex-6 ──────────────────────────────────
// Create-only: a document already in grate-apex-6 (made there, or copied for the other person in a
// chat) is never overwritten, so running it again, or for both people in a chat, is safe. Messages
// are copied as they are (same ids, times and fields). Progress is kept in chatMoves/{uid} (nothing
// in the app can read it) so a move cut short by the time limit carries on.
const COPY_BATCH = 20;
const MESSAGE_LIMIT = 50000; // per conversation (the move carries on in steps, so long chats are copied whole)
const NEWER_LIMIT = 500; // messages left in the main project after the first copy, per later move

async function copyDocs(homeDb, items) {
  let created = 0;
  for (let i = 0; i < items.length; i += COPY_BATCH) created += await homeDb.createMissing(items.slice(i, i + COPY_BATCH));
  return created;
}

async function copyOne(mainDb, homeDb, path) {
  const snap = await mainDb.doc(path).get();
  if (snap.exists && snap.fields) await copyDocs(homeDb, [{ path, fields: snap.fields }]);
  return snap.exists;
}

const millisOf = (value) => {
  const time = value instanceof Date ? value.getTime() : typeof value === 'number' ? value : Date.parse(String(value ?? ''));
  return Number.isFinite(time) ? time : 0;
};
const newestOf = (docs, start = 0) => docs.reduce((most, item) => Math.max(most, millisOf(item.data().createdAt)), start);

/**
 * A chat or group already copied whole for one member is not read again in full for the next (2026-12-23:
 * each member of a group used to read all its messages from the main project, which used up its free daily
 * reads). The marker chatCopies/{kind}_{id} here (nothing in the app reads it) keeps the time of the newest
 * message copied; later moves copy only messages newer than that (left in the main project by older app
 * versions), an empty answer costing one read.
 */
async function copyNewerMessages({ mainDb, homeDb, base, markerRef, marker }) {
  const since = millisOf(marker.newest);
  const newer = await mainDb.collection(`${base}/messages`).where('createdAt', '>', new Date(since)).orderBy('createdAt', 'asc').limit(NEWER_LIMIT).get();
  await copyOne(mainDb, homeDb, base);
  if (newer.docs.length) {
    await copyDocs(homeDb, newer.docs.map((item) => ({ path: `${base}/messages/${item.id}`, fields: item.fields })));
    await markerRef.set({ done: true, newest: new Date(newestOf(newer.docs, since)), at: new Date() });
  }
  return { done: true };
}

/** Copies one chat or group (and what hangs off it). Returns { done, token } when the time ran out. */
async function copyConversation({ mainDb, homeDb, kind, id, resume, timeUp }) {
  const base = `${kind}/${id}`;
  const markerRef = homeDb.doc(`chatCopies/${kind}_${id}`);
  if (!resume) {
    const marker = (await markerRef.get()).data?.() ?? {};
    if (marker.done === true) return copyNewerMessages({ mainDb, homeDb, base, markerRef, marker });
  }
  let newest = millisOf(resume?.newest);
  if (!resume) {
    await copyOne(mainDb, homeDb, base);
    if (kind === 'chats') await copyOne(mainDb, homeDb, `friendStreaks/${id}`);
    if (kind === 'groups') {
      const answers = await mainDb.collection(`${base}/stumpAnswers`).list(500);
      await copyDocs(homeDb, answers.docs.map((item) => ({ path: `${base}/stumpAnswers/${item.id}`, fields: item.fields })));
    }
  }
  let token = resume?.token ?? undefined;
  let copied = resume?.copied ?? 0;
  do {
    let page;
    try {
      page = await mainDb.collection(`${base}/messages`).list(300, token);
      await copyDocs(homeDb, page.docs.map((item) => ({ path: `${base}/messages/${item.id}`, fields: item.fields })));
    } catch (error) {
      // Where it stopped goes with the error, so the next step does not read these pages again.
      if (token) error.progress = { token, copied, newest };
      throw error;
    }
    newest = newestOf(page.docs, newest);
    copied += page.docs.length;
    token = page.nextPageToken ?? undefined;
    if (token && (copied >= MESSAGE_LIMIT)) token = undefined;
    if (token && timeUp()) return { done: false, token, copied, newest };
  } while (token);
  await markerRef.set({ done: true, newest: new Date(newest), at: new Date() });
  return { done: true };
}

/** One step of the move. `{ done: true }` once everything is copied; call again while `done` is false. */
export async function moveChats({ mainDb, homeDb, uid, budgetMs = 7000, now = Date.now }) {
  const started = now();
  const timeUp = () => now() - started > budgetMs;
  const markerRef = homeDb.doc(`chatMoves/${uid}`);
  const marker = await markerRef.get();
  const saved = marker.exists ? marker.data() : {};
  if (saved.done) return { done: true };
  const finished = new Set(Array.isArray(saved.finished) ? saved.finished : []);
  let current = saved.current && typeof saved.current === 'object' ? saved.current : null;

  const [chats, groups] = await Promise.all([
    mainDb.collection('chats').where('members', 'array-contains', uid).get(),
    mainDb.collection('groups').where('memberUids', 'array-contains', uid).get(),
  ]);
  const jobs = [
    ...chats.docs.map((item) => ({ kind: 'chats', id: item.id })),
    ...groups.docs.map((item) => ({ kind: 'groups', id: item.id })),
  ];
  const save = (extra) => markerRef.set({ finished: [...finished], current, at: new Date(), done: false, ...extra });

  for (const job of jobs) {
    const key = `${job.kind}/${job.id}`;
    if (finished.has(key)) continue;
    if (timeUp()) {
      await save({});
      return { done: false };
    }
    const resume = current?.key === key ? current : null;
    let result;
    try {
      result = await copyConversation({ ...job, mainDb, homeDb, resume, timeUp });
    } catch (error) {
      // A used-up allowance (or any failure) must not lose the conversations already copied: they
      // were read again in full at every retry, which used the next day's reads too (2026-12-27).
      const { progress } = error;
      if (progress) current = { key, token: progress.token, copied: progress.copied, newest: progress.newest ? new Date(progress.newest) : null };
      await save({}).catch((problem) => console.warn('Could not save the move progress:', problem?.message ?? problem));
      throw error;
    }
    if (result.done) {
      finished.add(key);
      current = null;
    } else {
      current = { key, token: result.token, copied: result.copied, newest: result.newest ? new Date(result.newest) : null };
      await save({});
      return { done: false };
    }
  }
  await markerRef.set({ finished: [...finished], current: null, at: new Date(), done: true });
  return { done: true };
}

/** The server side of the five actions above: `{ status, body }` for api/battle.mjs. */
export async function handleChatAction({ action, mainAdmin, uid, body, homeAdmin = null }) {
  const home = homeAdmin ?? (chatHomeAccount() ? restAdmin(chatHomeAccount()) : null);
  if (!home) return { status: 503, body: { error: 'Chats are not connected on the server yet.', code: 'chat-home-not-configured' } };
  const parts = { mainDb: mainAdmin.db, homeDb: home.db, uid };
  try {
    if (action === 'chat-token') return { status: 200, body: { customToken: await home.auth.createCustomToken(uid) } };
    if (action === 'chat-move') return { status: 200, body: await moveChats(parts) };
    if (action === 'chat-open') return { status: 200, body: await openChat({ ...parts, friendId: body?.friendId }) };
    if (action === 'chat-friendship') return { status: 200, body: await chatFriendship({ ...parts, otherId: body?.otherId }) };
    if (action === 'group-create') return { status: 200, body: await createGroup({ ...parts, name: body?.name, description: body?.description, memberUids: body?.memberUids }) };
    if (action === 'group-add-member') return { status: 200, body: await addGroupMember({ ...parts, groupId: body?.groupId, friendId: body?.friendId }) };
    return { status: 400, body: { error: 'Unknown action.' } };
  } catch (error) {
    if (error instanceof ChatHomeError) return { status: error.status, body: { error: error.message } };
    console.error(`Chat action ${action} failed:`, error);
    if (isQuotaError(error)) return { status: 503, body: { error: CHAT_QUOTA_MESSAGE, code: 'chat-quota' } };
    return { status: 503, body: { error: 'Chats could not be reached. Try again in a moment.' } };
  }
}
