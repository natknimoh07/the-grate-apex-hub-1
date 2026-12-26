// Admin tools (owner, 2026-12-19): what an admin can do that the database rules do not let an app do by
// itself. Both actions check first, in the main project, that the caller is an admin (admins/{uid}).
//
//   admin-moderate  removes a post or a comment, wherever it lives (the feed's project when the feed has
//                   moved there, and the main project, where older copies may still be), and writes a line
//                   to moderationLog in the main project (nothing in the app can read it)
//   admin-health    for every Firebase project: is its service account set, does it answer, how fast, and
//                   if not, why (a used-up daily allowance is called out); and which of the three switches
//                   (chats, feed, notifications) this server has on
//
// Only the server does this, so no rules need changing: the service account is not affected by them.
import { statsReport } from './_question-stats.mjs';
import { adminChallengeAction, adminChallengeReport } from './_ai-corrections.mjs';
import { serviceAccount } from './_admin.mjs';
import { isQuotaError, restAdmin } from './_admin-rest.mjs';
import { alertsHomeAccount, alertsHomeIsEight } from './_alerts-home.mjs';
import { chatHomeAccount, chatHomeIsSix } from './_chat-home.mjs';
import { feedHomeAccount, feedHomeIsSeven } from './_feed-home.mjs';
import { presenceServiceAccount } from './_presence-project.mjs';

export const ADMIN_ACTIONS = new Set(['admin-moderate', 'admin-health', 'stats-hard', 'ai-challenges', 'ai-challenge-decide']);

export class AdminToolsError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const POST_ID = /^[A-Za-z0-9]{6,64}$/;
const COMMENT_ID = /^[A-Za-z0-9_-]{1,128}$/;

/**
 * Is this learner an admin? Asked of the main project; when its free daily reads are used up (2026-12-19:
 * Project health said "could not be done right now") the copy of the admins list in grate-apex-8 (made at
 * every sign-in, see api/_alerts-home.mjs) answers instead, so admins can still open the admin screens.
 */
export async function requireAdmin(mainDb, uid, { copyDb = null } = {}) {
  let isAdmin;
  try {
    isAdmin = (await mainDb.doc(`admins/${uid}`).get()).exists;
  } catch (error) {
    if (!isQuotaError(error)) throw error;
    const db = copyDb ?? (alertsHomeAccount() ? restAdmin(alertsHomeAccount()).db : null);
    if (!db) throw new AdminToolsError(503, 'The main project has used up its free reads for today, so admin rights cannot be checked. They come back at 08:00 GMT.');
    isAdmin = (await db.doc(`admins/${uid}`).get()).exists;
  }
  if (!isAdmin) throw new AdminToolsError(403, 'Admins only.');
}

/** Removes a post or a comment. Returns how many copies were removed and whose it was. */
export async function moderate({ mainAdmin, feedAdmin, uid, body }) {
  const kind = body?.kind;
  const postId = typeof body?.postId === 'string' ? body.postId : '';
  if (!POST_ID.test(postId)) throw new AdminToolsError(400, 'Bad request.');
  const where = [feedAdmin, mainAdmin].filter(Boolean);
  let removed = 0;
  let author = null;
  let commentId;

  if (kind === 'post') {
    for (const place of where) {
      const ref = place.db.doc(`posts/${postId}`);
      const snap = await ref.get();
      if (!snap.exists) continue;
      author ??= snap.data().authorUid ?? null;
      await place.db.recursiveDelete(ref);
      removed += 1;
    }
  } else if (kind === 'comment') {
    commentId = typeof body?.commentId === 'string' ? body.commentId : '';
    if (!COMMENT_ID.test(commentId)) throw new AdminToolsError(400, 'Bad request.');
    for (const place of where) {
      const replyRef = place.db.doc(`posts/${postId}/replies/${commentId}`);
      const reply = await replyRef.get();
      if (!reply.exists) continue;
      author ??= reply.data().authorUid ?? null;
      await replyRef.delete();
      const postRef = place.db.doc(`posts/${postId}`);
      const post = await postRef.get();
      if (post.exists) await postRef.update({ replyCount: Math.max(0, Number(post.data().replyCount ?? 1) - 1) });
      removed += 1;
    }
  } else {
    throw new AdminToolsError(400, 'Bad request.');
  }

  if (!removed) throw new AdminToolsError(404, 'That is already gone.');
  const logId = `m${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
  await mainAdmin.db.doc(`moderationLog/${logId}`).set({ by: uid, kind, postId, ...(commentId ? { commentId } : {}), author, at: new Date() }).catch(() => undefined);
  return { removed, authorUid: author };
}

// ─── Health ──────────────────────────────────────────────────────────────────
export const HEALTH_PROJECTS = [
  { id: 'grate-apex', name: 'Main', job: 'Accounts, follows, scores and anything not moved', account: () => serviceAccount() },
  { id: 'grate-apex-live', name: 'Learning', job: 'XP, attempts and lesson progress', account: () => serviceAccount('LIVE_QUIZ_FIREBASE_SERVICE_ACCOUNT') },
  { id: 'grate-apex-2', name: 'Live Quiz', job: 'Live Quiz sessions only', account: () => serviceAccount('LIVE_QUIZ_BACKUP_FIREBASE_SERVICE_ACCOUNT') },
  { id: 'grate-apex-3', name: 'Leagues', job: 'League entries and weekly tables', account: () => serviceAccount('GRATE_APEX_3_FIREBASE_SERVICE_ACCOUNT') },
  { id: 'grate-apex-4', name: 'Battles', job: 'XP battles and scheduled mocks', account: () => serviceAccount('GRATE_APEX_4_SERVICE_ACCOUNT') },
  { id: 'grate-apex-5', name: 'Online status', job: 'Who is online and last seen', account: () => presenceServiceAccount() },
  { id: 'grate-apex-6', name: 'Chats and groups', job: 'Messages, groups and friend streaks', account: () => chatHomeAccount() },
  { id: 'grate-apex-7', name: 'The feed', job: 'Posts, comments, likes and views', account: () => feedHomeAccount() },
  { id: 'grate-apex-8', name: 'Notifications and reports', job: 'Bell notifications and question reports', account: () => alertsHomeAccount() },
];

const withTimeout = (promise, ms) => Promise.race([promise, new Promise((_, reject) => setTimeout(() => reject(new Error('Did not answer in time.')), ms))]);

/** One project: whether it is set up, whether it answers and how fast. Never includes any secret. */
export async function probeProject(project, { open = (account) => restAdmin(account), timeoutMs = 6000 } = {}) {
  const account = project.account();
  if (!account) return { id: project.id, name: project.name, job: project.job, configured: false, ok: false, error: 'Its service account is not set in Vercel.' };
  const started = Date.now();
  try {
    // A read, and a small write: the free plan's daily limits for writes and reads are separate, and writes
    // are the ones that run out first (2026-12-19).
    const ref = open(account).db.doc('systemStatus/health');
    await withTimeout((async () => {
      await ref.get();
      await ref.set({ checkedAt: new Date() });
    })(), timeoutMs);
    return { id: project.id, name: project.name, job: project.job, configured: true, ok: true, ms: Date.now() - started };
  } catch (error) {
    const message = String(error?.message ?? error).replace(/\s+/g, ' ').slice(0, 200);
    return { id: project.id, name: project.name, job: project.job, configured: true, ok: false, ms: Date.now() - started, quota: /quota|RESOURCE_EXHAUSTED|\b429\b/i.test(message), error: message };
  }
}

export async function health({ projects = HEALTH_PROJECTS, open, env = process.env } = {}) {
  return {
    build: { commit: String(env.VERCEL_GIT_COMMIT_SHA ?? '').slice(0, 8) || null, environment: env.VERCEL_ENV ?? null },
    switches: { chats: chatHomeIsSix(env), feed: feedHomeIsSeven(env), notifications: alertsHomeIsEight(env) },
    projects: await Promise.all(projects.map((project) => probeProject(project, { open }))),
  };
}

/** The server side of the two actions: `{ status, body }` for api/battle.mjs. */
export async function handleAdminAction({ action, mainAdmin, uid, body, feedAdmin, open, copyDb = null, statsAdmin, aiDb }) {
  try {
    await requireAdmin(mainAdmin.db, uid, { copyDb });
    if (action === 'admin-moderate') {
      const feed = feedAdmin === undefined ? (feedHomeIsSeven() && feedHomeAccount() ? restAdmin(feedHomeAccount()) : null) : feedAdmin;
      return { status: 200, body: await moderate({ mainAdmin, feedAdmin: feed, uid, body }) };
    }
    if (action === 'stats-hard') return { status: 200, body: await statsReport({ statsAdmin, courses: Array.isArray(body.courses) ? body.courses.map(String) : [] }) };
    if (action === 'ai-challenges') return { status: 200, body: await adminChallengeReport({ db: aiDb }) };
    if (action === 'ai-challenge-decide') return adminChallengeAction({ op: String(body.op ?? ''), key: body.key, lessonId: body.lessonId, correction: body.correction, db: aiDb });
    if (action === 'admin-health') return { status: 200, body: await health({ open }) };
    return { status: 400, body: { error: 'Unknown action.' } };
  } catch (error) {
    if (error instanceof AdminToolsError) return { status: error.status, body: { error: error.message } };
    console.error(`Admin action ${action} failed:`, error);
    if (isQuotaError(error)) return { status: 503, body: { error: 'A project has used up its free daily allowance, so this could not be done. It comes back at 08:00 GMT.' } };
    return { status: 503, body: { error: 'That could not be done right now. Try again in a moment.' } };
  }
}
