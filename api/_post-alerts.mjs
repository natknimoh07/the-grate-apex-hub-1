// "@ama shared a new post" (owner, 2026-12-27): when someone posts for everyone, every active learner
// is alerted; when they post for friends, only their friends are. Asked for by the author's own app
// (api/push.mjs, kind "post").
//
// Reading every learner's devices for each post would use up the main project's free daily reads, so the
// reminder runs (api/reminders.mjs), which have just read them anyway, leave ONE list of the learners
// active in the last two weeks in grate-apex-8 (`systemStatus/postAudience`, in parts under 1 MB; server
// only, no rule opens it). A post then costs two or three reads for the list, however many learners there are.
// A switch changed, or a device added, counts from the next reminder run.
//
// Kept calm on purpose: at most one alert per author every AUTHOR_EVERY_MS, none in a learner's quiet
// hours (the bell still shows the post), and a newer alert from the same author replaces the older one.
// Files starting with "_" are not routes.
import { inQuietHours, localDay, pushAddress } from './_push-logic.mjs';

export const AUDIENCE = 'systemStatus/postAudience';
export const AUDIENCE_KEEPS_MS = 2 * 86_400_000;
export const AUTHOR_EVERY_MS = 10 * 60_000;
/** The app's own defaults (DEFAULT_REMINDER_LIMITS in src/data/settings.ts). */
const QUIET = { from: 22, to: 7 };
const PART_CHARS = 900_000; // under Firestore's 1 MB a document

const usable = (device) => device && pushAddress(device.endpoint) && device.keys?.p256dh && device.keys?.auth;

/** The list saved for posts: Map<uid, user with devices> → the documents to write, in this order (the head last). */
export function audienceDocs(users, now) {
  const list = [...users].flatMap(([id, user]) => {
    const prefs = user?.preferences?.notification_preferences ?? {};
    if (prefs.newPosts === false) return [];
    const devices = (Array.isArray(user?.webPush) ? user.webPush : []).filter(usable).slice(0, 5)
      .map((device) => ({ endpoint: device.endpoint, keys: { p256dh: device.keys.p256dh, auth: device.keys.auth } }));
    if (!devices.length) return [];
    const tz = Number(user.webPush.find(usable).tz) || 0;
    const quiet = Number.isInteger(prefs.quietFrom) && Number.isInteger(prefs.quietTo) ? [prefs.quietFrom, prefs.quietTo] : [QUIET.from, QUIET.to];
    return [{ id, devices, tz, quiet }];
  });
  const json = JSON.stringify(list); // ids, addresses and keys: plain ASCII, one byte a character
  const parts = Math.max(1, Math.ceil(json.length / PART_CHARS));
  return [
    ...Array.from({ length: parts }, (_, index) => ({ path: `${AUDIENCE}_${index}`, data: { at: now, json: json.slice(index * PART_CHARS, (index + 1) * PART_CHARS) } })),
    { path: AUDIENCE, data: { at: now, parts } },
  ];
}

/** The saved list, or null when there is none, it is too old, or it is being rewritten just now. */
export async function readAudience(db, now) {
  const head = (await db.doc(AUDIENCE).get()).data?.();
  const at = Number(head?.at) || 0;
  if (!at || !(head.parts > 0) || now - at > AUDIENCE_KEEPS_MS) return null;
  const parts = await Promise.all(Array.from({ length: head.parts }, async (_, index) => (await db.doc(`${AUDIENCE}_${index}`).get()).data?.()));
  if (parts.some((part) => part?.at !== at)) return null;
  return JSON.parse(parts.map((part) => part.json).join(''));
}

/** Who hears about this post: not its author, nobody blocked either way, nobody in their quiet hours, and only friends for a friends-only post. */
export function postRecipients({ audience, author, blocked, friends, now }) {
  return audience.filter((person) => person.id !== author
    && !blocked.has(person.id)
    && (!friends || friends.has(person.id))
    && !inQuietHours(localDay(now, person.tz).hour, person.quiet?.[0], person.quiet?.[1]));
}

/** Learners who blocked the author, or whom the author blocked. */
export async function blockedWith(mainDb, uid) {
  const [byThem, byMe] = await Promise.all([
    mainDb.collection('blocks').where('blocked', '==', uid).get(),
    mainDb.collection('blocks').where('blocker', '==', uid).get(),
  ]);
  return new Set([...byThem.docs.map((item) => String(item.data().blocker)), ...byMe.docs.map((item) => String(item.data().blocked))]);
}

/** Writes down that this author's post is being announced. False when it already was, or another was moments ago. */
export async function claimPostAlert(db, author, postId, now) {
  const ref = db.doc(`postAlerts/${author}`);
  const last = await ref.get();
  const data = last.exists ? last.data() : null;
  if (data && (data.post === postId || now - Number(data.at) < AUTHOR_EVERY_MS)) return false;
  try {
    await ref.set({ post: postId, at: now }, last.exists ? { updateTime: last.updateTime } : { exists: false });
    return true;
  } catch (error) {
    if (error?.code === 9) return false; // another request got there first
    throw error;
  }
}

/** The alert's words. `post` holds the post's own text (a friends-only post's private words). */
export function postPush({ username, author, post }) {
  const who = username ? `@${username}` : 'Someone';
  const title = post.poll ? `${who} posted a poll` : post.stump ? `${who} shared a question` : post.resharedPostId ? `${who} reposted a post` : `${who} shared a new post`;
  const words = String(post.body || post.title || '').trim();
  const body = post.resharedPostId && words === 'Reposted' ? 'Tap to see it on the feed.' : words.slice(0, 140) || 'Tap to see it on the feed.';
  return { title, body, tag: `post:${author}`, href: '/' };
}
