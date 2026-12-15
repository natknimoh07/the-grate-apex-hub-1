// GET /api/league?week=YYYY-MM-DD&tier=0   (Authorization: Bearer <the learner's sign-in token>)
//
// One league table for everyone in it (owner, 2026-10-26). The table is the same for
// every learner in a tier, but each learner's app used to read all of it (and each
// member's leaderboard entry) from Firebase: hundreds of reads per look, which used up
// the free plan's daily reads. The server builds it once and keeps it for a few
// minutes for everyone (src/data/leagues.ts falls back to reading Firebase itself if
// this is not reachable). Same data any signed-in learner can already read.
import { createRemoteJWKSet, jwtVerify } from 'jose';

import { adminToken, serviceAccount } from './_admin.mjs';
import { restAdmin } from './_admin-rest.mjs';
import { firestore, tierTable } from './_league-store.mjs';
import { leagueWeek } from './_push-logic.mjs';
import { activateAppDataFallback, appDataRoute, LEAGUE_HOME, LEAGUE_QUOTA_MESSAGE } from './_app-data.mjs';

const PROJECT = 'grate-apex';
const liveAccount = serviceAccount('LIVE_QUIZ_FIREBASE_SERVICE_ACCOUNT');
const liveAdmin = liveAccount ? restAdmin(liveAccount) : null;
const appDataBackupAccount = serviceAccount('GRATE_APEX_3_FIREBASE_SERVICE_ACCOUNT');
const appDataBackupAdmin = appDataBackupAccount ? restAdmin(appDataBackupAccount) : null;
const KEYS = createRemoteJWKSet(new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'));
const LIVE_MS = 10 * 60_000; // this week's table: kept 10 minutes
const FINISHED_MS = 60 * 60_000; // a finished week no longer changes much
const cache = new Map(); // `${week}:${tier}` → { at, ttl, rows: Promise }
function adminForLearningRoute(route) {
  if (route === 'grate-apex-3') return appDataBackupAdmin;
  if (route === 'live') return liveAdmin;
  return null;
}

async function secondaryTableRows(week, tier, admin = liveAdmin) {
  if (!admin) throw new Error('The learning-data backup service account is not configured.');
  const table = (await admin.db.doc(`leagueTables/${week}_${tier}`).get()).data?.();
  const rows = table?.rows;
  if (!rows || typeof rows !== 'object') return [];
  return Object.entries(rows).map(([userId, row]) => ({
    userId,
    username: typeof row?.username === 'string' ? row.username : null,
    weeklyXp: Math.max(0, Number(row?.weeklyXp) || 0),
  }));
}

/**
 * A backup's table, kept like the main one (2026-12-12): on a backup route every look used to
 * read the table again, one read per learner per look, on the project already short of reads.
 * The card's live listener (watchLeagueTable) still shows changes as they happen.
 */
function keptSecondaryRows(source, week, tier) {
  const key = `${source}:${week}:${tier}`;
  const now = Date.now();
  let entry = cache.get(key);
  if (!entry || now - entry.at > entry.ttl) {
    const ttl = week < leagueWeek(now) ? FINISHED_MS : LIVE_MS;
    entry = { at: now, ttl, rows: secondaryTableRows(week, tier, adminForLearningRoute(source)) };
    cache.set(key, entry);
    if (cache.size > 200) cache.delete(cache.keys().next().value);
    entry.rows.catch(() => { if (cache.get(key) === entry) cache.delete(key); });
  }
  return entry;
}

function isQuotaError(error) {
  return /429|RESOURCE_EXHAUSTED|quota exceeded/i.test(String(error?.message ?? error));
}

export default async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  if (req.method !== 'GET') return res.status(405).json({ error: 'GET only.' });
  const account = serviceAccount();
  if (!account) return res.status(503).json({ error: 'Not set up.', code: 'not-configured' });
  const token = String(req.headers.authorization ?? '').replace(/^Bearer\s+/i, '');
  let uid;
  try {
    const { payload } = await jwtVerify(token, KEYS, { issuer: `https://securetoken.google.com/${PROJECT}`, audience: PROJECT });
    uid = String(payload.user_id ?? payload.sub ?? '');
  } catch {
    return res.status(401).json({ error: 'Please sign in again.', code: 'auth' });
  }
  const week = String(req.query?.week ?? '');
  const tier = Number(req.query?.tier);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(week) || !Number.isInteger(tier) || tier < 0 || tier > 9) return res.status(400).json({ error: 'Bad league.' });

  // Leagues live in grate-apex-3 (owner, 2026-12-13, plan step 5): the table is read there and
  // nowhere else, and a quota error never moves leagues to another project. The app keeps showing
  // the table it has and its own XP until the free allowance resets at 08:00 GMT.
  if (appDataBackupAdmin) {
    try {
      const kept = keptSecondaryRows(LEAGUE_HOME, week, tier);
      const rows = await kept.rows;
      return res.status(200).json({ week, tier, at: kept.at, rows, source: LEAGUE_HOME });
    } catch (error) {
      if (isQuotaError(error)) return res.status(503).json({ error: LEAGUE_QUOTA_MESSAGE, code: 'league-quota' });
      console.error('League table on grate-apex-3 failed:', error);
      return res.status(502).json({ error: 'The league could not be read.', code: 'backup-unavailable' });
    }
  }

  // Without a grate-apex-3 account (a test or local setup) the older shared route still decides.
  let route = await appDataRoute({ liveAdmin, backupAdmin: appDataBackupAdmin });
  if (route.learningRoute !== 'main') {
    try {
      const source = route.learningRoute;
      const kept = keptSecondaryRows(source, week, tier);
      const rows = await kept.rows;
      return res.status(200).json({ week, tier, at: kept.at, rows, source });
    } catch (error) {
      if (route.learningRoute === 'live' && isQuotaError(error) && appDataBackupAdmin) {
        try {
          route = await activateAppDataFallback({ mainAdmin: restAdmin(account), liveAdmin, backupAdmin: appDataBackupAdmin, uid, from: 'live', scope: 'learning', reason: 'live-league-firestore-quota-exceeded' });
          const kept = keptSecondaryRows(route.learningRoute, week, tier);
          const rows = await kept.rows;
          return res.status(200).json({ week, tier, at: kept.at, rows, source: route.learningRoute });
        } catch (fallbackError) {
          console.error('GrAte Apex 3 league backup failed:', fallbackError);
          return res.status(502).json({ error: 'The league backup could not be read.', code: 'backup-unavailable' });
        }
      }
      console.error('Learning-data league backup failed:', error);
      return res.status(502).json({ error: 'The learning-data league backup could not be read.', code: 'backup-unavailable' });
    }
  }

  const key = `main:${week}:${tier}`;
  const now = Date.now();
  let entry = cache.get(key);
  if (!entry || now - entry.at > entry.ttl) {
    const ttl = week < leagueWeek(now) ? FINISHED_MS : LIVE_MS;
    // The main table is no longer copied into grate-apex-live and grate-apex-3 on every read
    // (owner, 2026-12-12): those copies used up the backups' daily writes.
    entry = { at: now, ttl, rows: adminToken(account).then((admin) => tierTable(firestore(admin), week, tier)) };
    cache.set(key, entry);
    if (cache.size > 200) cache.delete(cache.keys().next().value);
    entry.rows.catch(() => { if (cache.get(key) === entry) cache.delete(key); });
  }
  try {
    const rows = await entry.rows;
    return res.status(200).json({ week, tier, at: entry.at, rows: rows.map(({ league: _league, ...row }) => row) });
  } catch (error) {
    if (isQuotaError(error) && !liveAdmin && !appDataBackupAdmin) {
      console.error('Learning-data league failover is unavailable: no backup service account is configured.');
      return res.status(503).json({ error: 'The learning-data backup needs a server setting. Please ask the administrator to check Vercel.', code: 'app-data-backup-not-configured' });
    }
    if (isQuotaError(error) && (liveAdmin || appDataBackupAdmin)) {
      try {
        route = await activateAppDataFallback({ mainAdmin: restAdmin(account), liveAdmin, backupAdmin: appDataBackupAdmin, uid, from: 'main', scope: 'learning', reason: 'main-league-firestore-quota-exceeded' });
        const kept = keptSecondaryRows(route.learningRoute, week, tier);
        const rows = await kept.rows;
        return res.status(200).json({ week, tier, at: kept.at, rows, source: route.learningRoute });
      } catch (fallbackError) {
        console.error('Learning-data league failover failed:', fallbackError);
        return res.status(502).json({ error: 'The league backup is not responding. Your progress is kept; try again later.', code: 'app-data-backup-unavailable' });
      }
    }
    console.error('League table failed:', error);
    return res.status(502).json({ error: 'The league could not be read.', code: 'upstream' });
  }
}
