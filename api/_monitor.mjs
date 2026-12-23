// Monitoring for admins (owner, 2026-12-23): database use against the free daily limits, AI requests
// left, reports waiting, learners online and new sign-ups. Shown in Settings → Help → Project health
// (admin action `admin-monitor` of api/battle.mjs). The hourly reminders run also calls warnIfNeeded,
// which emails the team at 70% of a daily limit or when a project does not answer for quota.
import { adminToken, serviceAccount } from './_admin.mjs';
import { restAdmin } from './_admin-rest.mjs';
import { HEALTH_PROJECTS, probeProject } from './_admin-tools.mjs';
import { sendAlert } from './_alert.mjs';
import { alertsHomeAccount, alertsHomeIsEight } from './_alerts-home.mjs';
import { presenceServiceAccount } from './_presence-project.mjs';

export const LIMITS = { reads: 50_000, writes: 20_000 };
export const WARN_AT = 0.7;
const HOUR = 3_600_000;
const DAY = 24 * HOUR;

/** When today's free allowance started: the last 08:00 GMT. */
export const resetStart = (now) => Math.floor((now - 8 * HOUR) / DAY) * DAY + 8 * HOUR;

async function getJson(url, account, scope, fetchImpl, init = {}) {
  const token = await adminToken(account, scope);
  const response = await fetchImpl(url, { ...init, headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' }, signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}

/** Reads or writes since the reset, from Google Cloud Monitoring (a few minutes behind). */
async function countSince(account, kind, now, fetchImpl) {
  const start = resetStart(now);
  const params = new URLSearchParams({
    filter: `metric.type="firestore.googleapis.com/document/${kind}_count"`,
    'interval.startTime': new Date(start).toISOString(),
    'interval.endTime': new Date(now).toISOString(),
    'aggregation.alignmentPeriod': `${Math.max(60, Math.round((now - start) / 1000))}s`,
    'aggregation.perSeriesAligner': 'ALIGN_SUM',
    'aggregation.crossSeriesReducer': 'REDUCE_SUM',
  });
  const data = await getJson(`https://monitoring.googleapis.com/v3/projects/${account.project_id}/timeSeries?${params}`, account, 'https://www.googleapis.com/auth/monitoring.read', fetchImpl);
  return (data.timeSeries ?? []).flatMap((series) => series.points ?? []).reduce((sum, point) => sum + Number(point.value?.int64Value ?? 0), 0);
}

export async function usage({ projects = HEALTH_PROJECTS, now = Date.now(), fetchImpl = fetch } = {}) {
  return Promise.all(projects.map(async ({ id, name, account: find }) => {
    const account = find();
    if (!account) return { id, name, error: 'Not set up.' };
    try {
      const [reads, writes] = await Promise.all([countSince(account, 'read', now, fetchImpl), countSince(account, 'write', now, fetchImpl)]);
      return { id, name, reads, writes, share: Math.max(reads / LIMITS.reads, writes / LIMITS.writes) };
    } catch (error) {
      return { id, name, error: String(error.message) === '403' ? 'Needs the "Monitoring Viewer" role for this project\'s service account.' : 'Could not be read.' };
    }
  }));
}

/** Groq says how many requests are left in its answer headers, so this asks for one tiny answer. */
export async function aiLeft({ env = process.env, fetchImpl = fetch } = {}) {
  if (!env.CHAT_API_KEY) return { error: 'No CHAT_API_KEY is set.' };
  const base = (env.CHAT_API_BASE || 'https://api.groq.com/openai/v1').replace(/\/+$/, '');
  const model = env.CHAT_MODEL || 'openai/gpt-oss-120b';
  try {
    const response = await fetchImpl(`${base}/chat/completions`, {
      method: 'POST',
      headers: { authorization: `Bearer ${env.CHAT_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({ model, max_tokens: 1, messages: [{ role: 'user', content: 'Hi' }] }),
      signal: AbortSignal.timeout(8000),
    });
    const number = (name) => (response.headers.get(name) == null ? null : Number(response.headers.get(name)));
    if (response.status === 429) return { model, left: 0, limit: number('x-ratelimit-limit-requests') };
    if (!response.ok) return { model, error: `The AI service answered ${response.status}.` };
    return { model, left: number('x-ratelimit-remaining-requests'), limit: number('x-ratelimit-limit-requests') };
  } catch {
    return { model, error: 'The AI service could not be reached.' };
  }
}

/** Open question reports, learner reports and Help messages (counts stop at 300). */
export async function waiting({ mainDb, reportsDb }) {
  const count = async (db, name) => {
    try {
      return (await db.collection(name).where('status', '==', 'open').limit(300).get()).docs.length;
    } catch {
      return null;
    }
  };
  const [questions, tickets] = await Promise.all([count(reportsDb, 'questionReports'), count(mainDb, 'supportTickets')]);
  return { questions, tickets };
}

/** Online in the last 5 minutes (grate-apex-5), and accounts made in the last day and week. */
export async function learners({ account = serviceAccount(), presenceDb, now = Date.now(), fetchImpl = fetch } = {}) {
  let online = null;
  try {
    if (presenceDb) online = (await presenceDb.collection('presence').where('lastSeen', '>=', now - 5 * 60_000).limit(1000).get()).docs.filter((doc) => doc.data().isOnline !== false).length;
  } catch {
    online = null;
  }
  try {
    let pageToken = '';
    let total = 0;
    let newToday = 0;
    let newWeek = 0;
    for (let page = 0; page < 20; page += 1) {
      const data = await getJson(`https://identitytoolkit.googleapis.com/v1/projects/${account.project_id}/accounts:batchGet?maxResults=1000${pageToken ? `&nextPageToken=${encodeURIComponent(pageToken)}` : ''}`, account, 'https://www.googleapis.com/auth/identitytoolkit', fetchImpl);
      for (const user of data.users ?? []) {
        total += 1;
        const made = Number(user.createdAt) || 0;
        if (now - made < DAY) newToday += 1;
        if (now - made < 7 * DAY) newWeek += 1;
      }
      pageToken = data.nextPageToken;
      if (!pageToken) break;
    }
    return { online, total, newToday, newWeek };
  } catch {
    return { online, total: null, newToday: null, newWeek: null };
  }
}

export async function monitor({ mainDb }) {
  const reports = alertsHomeIsEight() && alertsHomeAccount() ? restAdmin(alertsHomeAccount()).db : mainDb;
  const presence = presenceServiceAccount();
  const [database, ai, open, people] = await Promise.all([
    usage(),
    aiLeft(),
    waiting({ mainDb, reportsDb: reports }),
    learners({ presenceDb: presence ? restAdmin(presence).db : null }),
  ]);
  return { limits: LIMITS, database, ai, waiting: open, learners: people };
}

/** The lines worth an email: 70% or more of a daily limit, or a project refusing for quota. */
export function warnings(database, health) {
  return [
    ...database.filter((row) => row.share >= WARN_AT).map((row) => `${row.name} (${row.id}): ${Math.round(row.share * 100)}% of today's free allowance (${row.reads} reads, ${row.writes} writes).`),
    ...health.filter((row) => row.quota).map((row) => `${row.name} (${row.id}): the daily allowance is used up. It resets at 08:00 GMT.`),
  ];
}

export async function warnIfNeeded() {
  const [database, health] = await Promise.all([usage(), Promise.all(HEALTH_PROJECTS.map((project) => probeProject(project)))]);
  const lines = warnings(database, health);
  if (!lines.length) return false;
  const kind = health.some((row) => row.quota) ? 'database-full' : 'database-high';
  return sendAlert(kind, 'GrAte Apex: database allowance running out', lines.join('\n'));
}
