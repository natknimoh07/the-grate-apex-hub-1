// Settings → Delete account (owner, 2026-10-25). The app sends the learner's
// fresh sign-in token; this checks it (signed in within the last 5 minutes)
// and deletes everything of theirs with the service account
// (server/account-deletion.mjs, through the plain-web-request admin in
// _admin-rest.mjs), the login last. Needs the Vercel setting
// FIREBASE_SERVICE_ACCOUNT (already there for push and reminders). Without it
// the app is told 503 and deletes what the rules allow instead (src/lib/account.ts).
//
// Tidy-up (2026-12-16): the learner's records in the other Firebase projects go too, for each
// project whose service account is set (grate-apex-live, grate-apex-3, grate-apex-4, grate-apex-2, grate-apex-5).
import { handleAccountDeletion } from '../server/account-deletion.mjs';
import { serviceAccount } from './_admin.mjs';
import { restAdmin } from './_admin-rest.mjs';
import { SCHEDULED_MOCK_IDS } from './_scheduled-mock.mjs';
import { presenceServiceAccount } from './_presence-project.mjs';
import { chatHomeAccount } from './_chat-home.mjs';
import { feedHomeAccount } from './_feed-home.mjs';
import { alertsHomeAccount } from './_alerts-home.mjs';

const OTHER_PROJECTS = [
  ['grate-apex-live', 'LIVE_QUIZ_FIREBASE_SERVICE_ACCOUNT'],
  ['grate-apex-3', 'GRATE_APEX_3_FIREBASE_SERVICE_ACCOUNT'],
  ['grate-apex-4', 'GRATE_APEX_4_SERVICE_ACCOUNT'],
  ['grate-apex-2', 'LIVE_QUIZ_BACKUP_FIREBASE_SERVICE_ACCOUNT'],
  ['grate-apex-5', presenceServiceAccount], // online status (a function: the setting has more than one spelling)
  ['grate-apex-6', chatHomeAccount], // chats and groups
  ['grate-apex-7', feedHomeAccount], // the feed
  ['grate-apex-8', alertsHomeAccount], // bell notifications and question reports
];

/** The other projects that are connected on the server, as `{ name, db, FieldValue }`. */
export function otherProjects() {
  return OTHER_PROJECTS.flatMap(([name, variable]) => {
    const account = typeof variable === 'function' ? variable() : serviceAccount(variable);
    const admin = account ? restAdmin(account) : null;
    return admin ? [{ name, db: admin.db, FieldValue: admin.FieldValue }] : [];
  });
}

export default async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only.' });
  const admin = restAdmin();
  if (!admin) return res.status(503).json({ error: 'Account deletion is not set up on the server.', code: 'not-configured' });
  try {
    const { status, body } = await handleAccountDeletion(req.headers.authorization, { ...admin, otherProjects: otherProjects(), scheduledMockIds: SCHEDULED_MOCK_IDS });
    if (status === 200) console.log('Account deleted:', JSON.stringify(body.removed));
    return res.status(status).json(body);
  } catch (error) {
    console.error('Account deletion failed:', error);
    return res.status(500).json({ error: 'Your account could not be deleted. Please try again.' });
  }
}
