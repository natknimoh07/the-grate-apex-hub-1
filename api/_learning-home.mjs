// Where a learner's study records are, for the servers that read them without the app (api/reminders.mjs,
// api/_widget.mjs). Since 2026-12-13 each learner's records (last study day, streak, XP, review schedule,
// quiz attempts) move to grate-apex-live, xpLedgers/{uid}, the first time their app opens; the old copy in
// the main project, progress/{uid}, then stops changing. Only `synced.*` (quest ticks) is still written there.
// Reading the old copy made active learners look away for days, so no reminder went out (2026-12-24).
// Files starting with "_" are not routes.
import { adminToken, serviceAccount } from './_admin.mjs';

const MAIN_DB = 'projects/grate-apex/databases/(default)/documents';

/** The two places, newest first: { name, db, root, token }. Only the main one when the live account is not set. */
export async function learningPlaces(mainToken) {
  const main = { name: 'main', db: MAIN_DB, root: 'progress', token: mainToken };
  const account = serviceAccount('LIVE_QUIZ_FIREBASE_SERVICE_ACCOUNT');
  if (!account) return [main];
  const db = `projects/${account.project_id || 'grate-apex-live'}/databases/(default)/documents`;
  return [{ name: 'live', db, root: 'xpLedgers', token: await adminToken(account) }, main];
}

/**
 * The record to believe: the one with the newest study day. A tie goes to the first, so list grate-apex-live first
 * (a learner who has not moved yet can have an old copy there, so "there is a live record" is not enough).
 */
export function newestRecord(records) {
  const day = (record) => (typeof record?.lastActivityDate === 'string' ? record.lastActivityDate : '');
  return records.filter(Boolean).reduce((best, record) => (!best || day(record) > day(best) ? record : best), null);
}
