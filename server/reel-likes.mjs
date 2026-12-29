// Likes on the team's short videos in the full-screen questions (owner, 2026-12-29: "people can like
// and share the reel just like a video").
//
// One document per like in grate-apex-4 (which has daily writes to spare): reelLikes/{video}_{uid},
// { video, uid, at }. Only this server reads or writes them, so the app never sees who liked, and
// that project's rules already refuse everyone else. The database does the counting, and one count
// serves everybody for two minutes. Called through api/battle.mjs with "reel-likes" { video } and
// "reel-like" { video, on }. Deleting an account takes its likes away (server/account-deletion.mjs).
export const REEL_ACTIONS = new Set(['reel-likes', 'reel-like']);
const VIDEO = /^[a-z0-9-]{1,60}$/;
const KEEP_MS = 2 * 60_000;
const kept = new Map(); // video -> { at, count }

/** `{ status, body }` for api/battle.mjs. `db` is grate-apex-4's, or null when it is not set up. */
export async function handleReelAction({ db, uid, body, now = Date.now, cache = kept }) {
  const { action, video, on } = body ?? {};
  if (typeof video !== 'string' || !VIDEO.test(video) || (action === 'reel-like' && typeof on !== 'boolean')) return { status: 400, body: { error: 'Bad request.' } };
  if (!db) return { status: 503, body: { error: 'Likes are not set up yet.' } };
  try {
    const like = db.doc(`reelLikes/${video}_${uid}`);
    let mine = (await like.get()).exists;
    if (action === 'reel-like' && mine !== on) {
      if (on) await like.set({ video, uid, at: new Date(now()) });
      else await like.delete();
      mine = on;
      cache.delete(video);
    }
    let found = cache.get(video);
    if (!found || now() - found.at > KEEP_MS) {
      found = { at: now(), count: await db.collection('reelLikes').where('video', '==', video).count() };
      cache.set(video, found);
      if (cache.size > 200) cache.delete(cache.keys().next().value);
    }
    // Another server may still hold a count from before my like.
    return { status: 200, body: { count: Math.max(found.count, mine ? 1 : 0), mine } };
  } catch (error) {
    console.error('Reel likes failed:', error);
    return { status: 503, body: { error: 'Likes could not be reached. Try again in a moment.' } };
  }
}
