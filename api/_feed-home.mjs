// The feed in grate-apex-7 (owner, 2026-12-18: "grateapex-7 for the feed").
//
// The app uses grate-apex-7 for posts (with their likes, comments, views, stamp answers and a
// friends-only post's private words) only when the Vercel setting EXPO_PUBLIC_FEED_HOME is
// "grate-apex-7" (the app reads it when it is built, this server reads it at run time, so one setting
// switches both). Until then nothing here runs and the feed stays in the main project as before.
//
// grate-apex-7's rules cannot look at the main project's follows, usernames or blocks, so the server
// does what depends on them (service account, not affected by rules):
//   feed-token         a sign-in for grate-apex-7, and the learner's current username written to
//                      feedUsers/{uid} (the rules compare a post's or comment's authorName with it)
//   feed-move          copies posts into grate-apex-7: the newest posts of everyone and every old
//                      block (once, shared by everybody), then the learner's own posts, then any
//                      post newer than the last one copied (so posts made by older app versions in
//                      the main project still reach the new feed). Create-only, in steps.
//   feed-friends-post  makes a friends-only post: its empty shell, its private words, and the list of
//                      the author's friends at that moment (posts/{id}/private/viewers) who may open it
//   feed-private       a friend made after the post was made asks to open it: if the author and the
//                      learner are friends now, they are added to the list and get the words
//   feed-friendship    two friends stopped being friends: each is taken off the list of the other's
//                      friends-only posts
//   feed-author        copies one author's posts (when a profile is opened and they are not there yet)
// Everything else (reading the feed, liking, commenting, viewing, deleting, answering a stamp) is done
// by the app straight from firestore.grate-apex-7.rules.
import { serviceAccount } from './_admin.mjs';
import { isQuotaError, restAdmin } from './_admin-rest.mjs';

export const FEED_ACCOUNT_VARIABLES = [
  'GRATEAPEX_7_SERVICE_ACCOUNT',
  'GRATEAPEX_7_FIREBASE_SERVICE_ACCOUNT',
  'GRATE_APEX_7_FIREBASE_SERVICE_ACCOUNT',
  'GRATE_APEX_7_SERVICE_ACCOUNT',
];
export const FEED_ACTIONS = new Set(['feed-token', 'feed-move', 'feed-friends-post', 'feed-private', 'feed-friendship', 'feed-author']);

/** The service account for grate-apex-7, or null when none of the settings holds a usable key. */
export function feedHomeAccount() {
  for (const variable of FEED_ACCOUNT_VARIABLES) {
    const account = serviceAccount(variable);
    if (account) return account;
  }
  return null;
}

/** True when the feed is switched to grate-apex-7. */
export const feedHomeIsSeven = (env = process.env) => String(env.EXPO_PUBLIC_FEED_HOME ?? '').trim() === 'grate-apex-7';

export class FeedHomeError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const ID = /^[A-Za-z0-9_-]{1,128}$/;
const NEWER_CHECK_EVERY_MS = 60 * 60_000; // how often anyone's feed move looks in the main project for newer posts
const NEWEST_POSTS = 300; // the feed shows the newest; older posts of other people are not copied
const SUB_LIMIT = 500; // likes, comments, views and stamp answers kept per post
const COPY_BATCH = 20;
const FRIEND_POSTS_LIMIT = 2000;

async function usernameOf(mainDb, uid) {
  const snap = await mainDb.doc(`users/${uid}`).get();
  return snap.exists ? snap.data().username ?? null : null;
}

/** Everyone who follows me and whom I follow (mutual follows), plus me. Read from the main project. */
export async function friendsOf(mainDb, uid) {
  const [following, followers] = await Promise.all([
    mainDb.collection('follows').where('follower', '==', uid).get(),
    mainDb.collection('follows').where('followee', '==', uid).get(),
  ]);
  const iFollow = new Set(following.docs.map((item) => String(item.data().followee ?? '')).filter(Boolean));
  const mutual = followers.docs.map((item) => String(item.data().follower ?? '')).filter((id) => id && iFollow.has(id));
  return [...new Set([uid, ...mutual])].slice(0, FRIEND_POSTS_LIMIT);
}

// ─── Sign-in ─────────────────────────────────────────────────────────────────
export async function writeFeedUser({ mainDb, homeDb, uid }) {
  const ref = homeDb.doc(`feedUsers/${uid}`);
  const existing = await ref.get();
  let username;
  try {
    username = await usernameOf(mainDb, uid);
  } catch (error) {
    // The main project's free reads are used up (2026-12-19): sign in with the name already saved here.
    if (!isQuotaError(error) || !existing.exists || !existing.data().username) throw error;
    console.warn('Feed username not refreshed (main project quota):', error?.message ?? error);
    return existing.data().username;
  }
  if (!username) throw new FeedHomeError(400, 'Choose a username first.');
  // Written only when it is missing or changed: a write at every start used up the free daily writes
  // (2026-12-19: "Quota exceeded" from feed-token). Reads are far more plentiful. If this project's writes
  // are used up the sign-in still works (reading the feed does not need the name; posting waits).
  if (!existing.exists || existing.data().username !== username) {
    try {
      await ref.set({ username, at: new Date() });
    } catch (error) {
      if (!isQuotaError(error)) throw error;
      console.warn('Feed username not saved (grate-apex-7 quota):', error?.message ?? error);
    }
  }
  return username;
}

// ─── Friends-only posts ──────────────────────────────────────────────────────
const clean = (value, max) => (typeof value === 'string' ? value.slice(0, max) : '');
const cleanMedia = (media) => (Array.isArray(media)
  ? media.slice(0, 3).flatMap((item) => (item && typeof item === 'object' && typeof item.url === 'string' && /^https:\/\//.test(item.url) ? [item] : []))
  : []);

/** A friends-only post: the empty shell everybody can list, the private words, and who may open them. */
export async function createFriendsPost({ mainDb, homeDb, uid, body }) {
  const title = clean(body?.title, 120).trim();
  const text = clean(body?.body, 2000);
  if (title.length < 3 || text.trim().length < 3) throw new FeedHomeError(400, 'Posts need at least 3 characters.');
  const media = cleanMedia(body?.media);
  const authorName = await usernameOf(mainDb, uid);
  if (!authorName) throw new FeedHomeError(400, 'Choose a username first.');
  const id = `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
  const now = new Date();
  const shell = {
    board: 'general',
    title: '',
    body: '',
    authorUid: uid,
    authorName,
    replyCount: 0,
    likeCount: 0,
    createdAt: now,
    lastActivityAt: now,
    visibility: 'friends',
  };
  if (typeof body?.resharedPostId === 'string' && ID.test(body.resharedPostId)) shell.resharedPostId = body.resharedPostId;
  const content = { title, body: text, ...(media.length ? { media } : {}) };
  const viewers = await friendsOf(mainDb, uid);
  await homeDb.doc(`posts/${id}`).set(shell, { exists: false });
  await homeDb.doc(`posts/${id}/private/content`).set(content, { exists: false });
  await homeDb.doc(`posts/${id}/private/viewers`).set({ uids: viewers }, { exists: false });
  return { id, content };
}

// ─── Who may open a friends-only post, kept right as friendships change ──────────
const mutual = (mainDb, a, b) => Promise.all([mainDb.doc(`follows/${a}_${b}`).get(), mainDb.doc(`follows/${b}_${a}`).get()]).then(([x, y]) => x.exists && y.exists);

/** A friend made after a friends-only post was made asks to open it. Returns its words, or 403. */
export async function openPrivate({ mainDb, homeDb, uid, postId }) {
  if (typeof postId !== 'string' || !ID.test(postId)) throw new FeedHomeError(400, 'Bad request.');
  const post = await homeDb.doc(`posts/${postId}`).get();
  if (!post.exists || post.data().visibility !== 'friends') throw new FeedHomeError(404, 'This post could not be found.');
  const author = String(post.data().authorUid ?? '');
  if (author !== uid) {
    if (!(await mutual(mainDb, author, uid))) throw new FeedHomeError(403, 'Only friends can open this post.');
    if ((await mainDb.doc(`blocks/${author}_${uid}`).get()).exists) throw new FeedHomeError(403, 'Only friends can open this post.');
  }
  const viewersRef = homeDb.doc(`posts/${postId}/private/viewers`);
  const viewers = await viewersRef.get();
  const uids = viewers.exists && Array.isArray(viewers.data().uids) ? viewers.data().uids : [];
  if (!uids.includes(uid)) await viewersRef.set({ uids: [...uids, uid].slice(0, FRIEND_POSTS_LIMIT) });
  const words = await homeDb.doc(`posts/${postId}/private/content`).get();
  if (!words.exists) throw new FeedHomeError(404, 'This post could not be found.');
  return { content: words.data() };
}

/** Two people are no longer friends: each is taken off the list of who may open the other's friends-only posts. */
export async function endFriendship({ mainDb, homeDb, uid, otherId }) {
  if (typeof otherId !== 'string' || !ID.test(otherId) || otherId === uid) throw new FeedHomeError(400, 'Bad request.');
  if (await mutual(mainDb, uid, otherId)) return { removed: 0 }; // still friends: nothing to do
  let removed = 0;
  for (const [author, viewer] of [[uid, otherId], [otherId, uid]]) {
    const posts = await homeDb.collection('posts').where('authorUid', '==', author).get();
    for (const post of posts.docs) {
      if (post.data().visibility !== 'friends') continue;
      const ref = homeDb.doc(`posts/${post.id}/private/viewers`);
      const viewers = await ref.get();
      const uids = viewers.exists && Array.isArray(viewers.data().uids) ? viewers.data().uids : [];
      if (!uids.includes(viewer)) continue;
      await ref.set({ uids: uids.filter((item) => item !== viewer) });
      removed += 1;
    }
  }
  return { removed };
}

// ─── The move ────────────────────────────────────────────────────────────────
async function copyDocs(homeDb, items) {
  let created = 0;
  for (let i = 0; i < items.length; i += COPY_BATCH) created += await homeDb.createMissing(items.slice(i, i + COPY_BATCH));
  return created;
}

const millisOf = (value) => {
  const time = Date.parse(String(value ?? ''));
  return Number.isFinite(time) ? time : 0;
};

/** One post, with its likes, comments, views, stamp answers, private words and the list of who may open them. */
export async function copyPost({ mainDb, homeDb, postId, friendsCache }) {
  const snap = await mainDb.doc(`posts/${postId}`).get();
  if (!snap.exists || !snap.fields) return null;
  const data = snap.data();
  await copyDocs(homeDb, [{ path: `posts/${postId}`, fields: snap.fields }]);
  // The view records (posts/{id}/views) are not copied: a popular post has hundreds, they used up the free
  // daily writes (2026-12-19), and the post keeps its viewCount. The only cost is that someone who saw a
  // post before the move can add one more view if they open it again on a device that forgot.
  for (const name of ['likes', 'replies', 'stumpAnswers']) {
    const page = await mainDb.collection(`posts/${postId}/${name}`).list(SUB_LIMIT);
    await copyDocs(homeDb, page.docs.map((item) => ({ path: `posts/${postId}/${name}/${item.id}`, fields: item.fields })));
  }
  const words = await mainDb.doc(`posts/${postId}/private/content`).get();
  if (words.exists && words.fields) await copyDocs(homeDb, [{ path: `posts/${postId}/private/content`, fields: words.fields }]);
  if (data.visibility === 'friends' && typeof data.authorUid === 'string') {
    let friends = friendsCache.get(data.authorUid);
    if (!friends) {
      friends = await friendsOf(mainDb, data.authorUid);
      friendsCache.set(data.authorUid, friends);
    }
    await copyDocs(homeDb, [{ path: `posts/${postId}/private/viewers`, data: { uids: friends } }]);
  }
  return { createdAt: millisOf(data.createdAt) };
}

/** Saves how far a move got, without hiding the error that stopped it. */
const keepProgress = (ref, data) => ref.set(data).catch((error) => console.warn('Could not save the move progress:', error?.message ?? error));

/** Copies one author's posts (create-only). Returns true when all of them are in; false when the time ran out. */
export async function moveAuthorPosts({ mainDb, homeDb, authorId, timeUp, friendsCache }) {
  const markerRef = homeDb.doc(`feedMoves/${authorId}`);
  const marker = (await markerRef.get()).data?.() ?? {};
  if (marker.done === true) return true;
  const own = await mainDb.collection('posts').where('authorUid', '==', authorId).get();
  // The posts already copied are remembered, also when a step is cut short by the time limit or a
  // used-up allowance: starting again from the first post read it (and its likes and comments) every
  // time, and an author with many posts never finished (2026-12-27).
  const copied = new Set(Array.isArray(marker.copied) ? marker.copied : []);
  const before = copied.size;
  const progress = () => (copied.size > before ? keepProgress(markerRef, { done: false, copied: [...copied], at: new Date() }) : null);
  try {
    for (const post of own.docs) {
      if (copied.has(post.id)) continue;
      if (timeUp()) {
        await progress();
        return false;
      }
      await copyPost({ mainDb, homeDb, postId: post.id, friendsCache });
      copied.add(post.id);
    }
  } catch (error) {
    await progress();
    throw error;
  }
  await markerRef.set({ done: true, at: new Date() });
  return true;
}

/**
 * One step of the move. `{ done: true }` once everything for this learner is copied; call again while
 * `done` is false. The shared part (newest posts, every block) is done once by whoever comes first.
 */
export async function moveFeed({ mainDb, homeDb, uid, budgetMs = 7000, now = Date.now }) {
  const started = now();
  const timeUp = () => now() - started > budgetMs;
  const friendsCache = new Map();

  // 1. Shared: every block, and the newest posts of everybody.
  const globalRef = homeDb.doc('feedMoves/global');
  const globalSnap = await globalRef.get();
  const global = globalSnap.exists ? globalSnap.data() : {};
  const finished = new Set(Array.isArray(global.finished) ? global.finished : []);
  let latest = typeof global.latest === 'number' ? global.latest : 0;
  let globalDone = global.done === true;
  const saveGlobal = () => globalRef.set({ done: globalDone, latest, finished: globalDone ? [] : [...finished], at: new Date() });

  if (!globalDone) {
    if (!global.blocks) {
      const blocks = await mainDb.collection('blocks').list(2000);
      await copyDocs(homeDb, blocks.docs.map((item) => ({ path: `blocks/${item.id}`, fields: item.fields })));
      global.blocks = true;
      await globalRef.set({ done: false, latest, finished: [...finished], blocks: true, at: new Date() });
    }
    const newest = await mainDb.collection('posts').orderBy('createdAt', 'desc').limit(NEWEST_POSTS).get();
    const progress = () => ({ done: false, latest, finished: [...finished], blocks: true, at: new Date() });
    try {
      for (const post of newest.docs) {
        if (finished.has(post.id)) continue;
        if (timeUp()) {
          await globalRef.set(progress());
          return { done: false };
        }
        const copied = await copyPost({ mainDb, homeDb, postId: post.id, friendsCache });
        finished.add(post.id);
        if (copied) latest = Math.max(latest, copied.createdAt);
      }
    } catch (error) {
      await keepProgress(globalRef, progress());
      throw error;
    }
    globalDone = true;
    await saveGlobal();
  }

  // 2. Mine: my own posts, whenever they are.
  if (!(await moveAuthorPosts({ mainDb, homeDb, authorId: uid, timeUp, friendsCache }))) return { done: false };

  // 3. Newer: posts made after the last one copied (by an older version of the app, in the main project).
  // Asked of the main project at most every NEWER_CHECK_EVERY_MS for everybody together (2026-12-23: every
  // start and every 5 minutes on the feed, for every learner, helped use up the main project's free reads).
  if (globalSnap.exists && now() - millisOf(global.checkedAt) < NEWER_CHECK_EVERY_MS) return { done: true };
  let moved = latest;
  try {
    const newer = await mainDb.collection('posts').where('createdAt', '>', new Date(latest)).orderBy('createdAt', 'asc').limit(100).get();
    for (const post of newer.docs) {
      if (timeUp()) break;
      const copied = await copyPost({ mainDb, homeDb, postId: post.id, friendsCache });
      if (copied) moved = Math.max(moved, copied.createdAt);
    }
  } catch (error) {
    // The main project is out of reads for the day: looked at again in an hour, not by every learner's start.
    if (!isQuotaError(error)) throw error;
  }
  if (moved > latest) latest = moved;
  try {
    await globalRef.set({ done: globalDone, latest, finished: [], checkedAt: new Date(now()), at: new Date() });
  } catch (error) {
    // grate-apex-7 out of writes: what was copied stays; the next call just looks again.
    if (!isQuotaError(error)) throw error;
  }
  return { done: true };
}

/** The server side of the three actions above: `{ status, body }` for api/battle.mjs. */
export async function handleFeedAction({ action, mainAdmin, uid, body, homeAdmin = null }) {
  const home = homeAdmin ?? (feedHomeAccount() ? restAdmin(feedHomeAccount()) : null);
  if (!home) return { status: 503, body: { error: 'The feed is not connected on the server yet.', code: 'feed-home-not-configured' } };
  const parts = { mainDb: mainAdmin.db, homeDb: home.db, uid };
  try {
    if (action === 'feed-token') {
      await writeFeedUser(parts);
      return { status: 200, body: { customToken: await home.auth.createCustomToken(uid) } };
    }
    if (action === 'feed-move') return { status: 200, body: await moveFeed(parts) };
    if (action === 'feed-friends-post') return { status: 200, body: await createFriendsPost({ ...parts, body }) };
    if (action === 'feed-private') return { status: 200, body: await openPrivate({ ...parts, postId: body?.postId }) };
    if (action === 'feed-friendship') return { status: 200, body: await endFriendship({ ...parts, otherId: body?.otherId }) };
    if (action === 'feed-author') {
      if (typeof body?.authorId !== 'string' || !ID.test(body.authorId)) throw new FeedHomeError(400, 'Bad request.');
      const started = Date.now();
      const done = await moveAuthorPosts({ mainDb: parts.mainDb, homeDb: parts.homeDb, authorId: body.authorId, timeUp: () => Date.now() - started > 7000, friendsCache: new Map() });
      return { status: 200, body: { done } };
    }
    return { status: 400, body: { error: 'Unknown action.' } };
  } catch (error) {
    if (error instanceof FeedHomeError) return { status: error.status, body: { error: error.message } };
    console.error(`Feed action ${action} failed:`, error);
    return { status: 503, body: { error: 'The feed could not be reached. Try again in a moment.' } };
  }
}
