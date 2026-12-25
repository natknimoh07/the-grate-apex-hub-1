// How many people chose each option of a stamp, for its sender and everyone who has answered it
// (owner, 2026-12-25).
//
// Who chose what stays private: the database lets only the answerer and the sender read an answer, so
// the server hands out the counts alone. To save the free daily reads the database does the counting
// (one count per option, however many people answered) instead of the server opening every answer, and
// the app keeps the result (src/data/stumps.ts, stampCounts).
// Called through api/battle.mjs with action "stamp-results", { options, sent } and either { postId }
// (the feed) or { groupId, stumpId } (a stamp in a group). A direct chat needs no server.
import { isQuotaError, restAdmin } from '../api/_admin-rest.mjs';
import { chatHomeAccount, chatHomeIsSix } from '../api/_chat-home.mjs';
import { feedHomeAccount, feedHomeIsSeven } from '../api/_feed-home.mjs';

export const STAMP_ACTIONS = new Set(['stamp-results']);
const ID = /^[A-Za-z0-9_-]{1,128}$/;
const MOST_ANSWERS = 500; // only when the answers have to be read one by one
const KEEP_MS = 2 * 60_000; // one count serves everybody for this long
const kept = new Map(); // place and number of options -> { at, counts }

const refuse = (status, error) => ({ status, body: { error } });

async function countAnswers(db, path, stumpId, options) {
  const answers = db.collection(path);
  try {
    return await Promise.all(Array.from({ length: options }, (_, pick) => (stumpId
      ? answers.where('stump', '==', stumpId).where('pick', '==', pick)
      : answers.where('pick', '==', pick)).count()));
  } catch (error) {
    if (isQuotaError(error)) throw error;
    console.warn('Stamp answers could not be counted by the database, reading them instead:', error?.message ?? error);
    const { docs } = await (stumpId ? answers.where('stump', '==', stumpId).limit(MOST_ANSWERS).get() : answers.list(MOST_ANSWERS));
    const counts = Array(options).fill(0);
    for (const item of docs) if (item.data().pick in counts) counts[item.data().pick] += 1;
    return counts;
  }
}

/** `{ status, body }` for api/battle.mjs. `feedDb` and `chatDb` are given only by the tests. */
export async function handleStampAction({ mainAdmin, uid, body, feedDb, chatDb, now = Date.now, cache = kept }) {
  const { postId, groupId, stumpId, options, sent } = body ?? {};
  const inGroup = groupId !== undefined;
  if (![uid, ...(inGroup ? [groupId, stumpId] : [postId])].every((id) => typeof id === 'string' && ID.test(id))) return refuse(400, 'Bad request.');
  if (!Number.isInteger(options) || options < 2 || options > 8) return refuse(400, 'Bad request.');
  try {
    const db = inGroup
      ? chatDb ?? (chatHomeIsSix() && chatHomeAccount() ? restAdmin(chatHomeAccount()).db : mainAdmin.db)
      : feedDb ?? (feedHomeIsSeven() && feedHomeAccount() ? restAdmin(feedHomeAccount()).db : mainAdmin.db);
    const path = inGroup ? `groups/${groupId}/stumpAnswers` : `posts/${postId}/stumpAnswers`;

    // Only the sender, or someone who has answered.
    let answeredAt = 0;
    if (sent === true) {
      const stamp = await db.doc(inGroup ? `groups/${groupId}/messages/${stumpId}` : `posts/${postId}`).get();
      if (!stamp.exists || stamp.data().authorUid !== uid) return refuse(403, 'This is not your stamp.');
    } else {
      const mine = await db.doc(`${path}/${inGroup ? `${stumpId}_${uid}` : uid}`).get();
      if (!mine.exists) return refuse(403, 'Answer the question first.');
      answeredAt = Date.parse(String(mine.data().at ?? '')) || 0;
    }

    const key = `${path}/${inGroup ? stumpId : ''}/${options}`;
    let found = cache.get(key);
    // A count made before (or just as) I answered would leave my answer out.
    if (!found || now() - found.at > KEEP_MS || answeredAt > found.at - 5000) {
      const at = now();
      found = { at, counts: await countAnswers(db, path, inGroup ? stumpId : null, options) };
      cache.delete(key);
      cache.set(key, found);
      if (cache.size > 500) cache.delete(cache.keys().next().value);
    }
    return { status: 200, body: { counts: found.counts } };
  } catch (error) {
    console.error('Stamp results failed:', error);
    return refuse(503, 'The results could not be loaded. Try again in a moment.');
  }
}
