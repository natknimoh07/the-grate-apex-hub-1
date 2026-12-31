// XP battles: the server referee (owner, 2026-10-26: "no score fakes"). The app sends
// every action here with the learner's sign-in token; server/battle-referee.mjs marks
// answers against keys only this server can read and writes the room every player watches.
//
//   POST /api/battle  { action: 'create' | 'accept' | 'decline' | 'ready' | 'answer' | 'sudden' | 'leave' | 'get' | 'mine' | 'board' | 'record', ... }
//
// Auth is verified against FIREBASE_SERVICE_ACCOUNT. Battle state lives in grate-apex-4
// (GRATE_APEX_4_SERVICE_ACCOUNT) beside scheduled mocks (owner, 2026-12-12), so learning,
// leagues and Live Quiz can't use up its daily allowance. A learner's record and battle
// settings move over from the previous battle projects the first time they are needed
// (server/battle-move.mjs); if those have run out for the day, battles carry on and the old
// record is merged in after the reset. Without that account, battles stay on GrAte Apex Live /
// grate-apex-3 as before.
// Account notifications remain best-effort in the main project.
// Questions come from this deployment's public/battle-bank/*.json.
import { BattleError, handleBattle, invitedTo } from '../server/battle-referee.mjs';
import { isQuotaError, restAdmin } from './_admin-rest.mjs';
import { serviceAccount } from './_admin.mjs';
import { handleLiveQuiz } from './_live-quiz.mjs';
import { balanceOf, handleCoinAction, payBack, payBattleStreak, setAside } from '../server/coin-bank.mjs';
import { checkedLeagueBody, handleXpAction, payXpBack, setXpAside, xpBalance } from '../server/xp-bank.mjs';
import { activateAppDataFallback, appDataRoute, appLeagueEntry, moveLearningToLive, saveAppLeagueRow } from './_app-data.mjs';
import { handleScheduledMock } from './_scheduled-mock.mjs';
import { battleMover, moveMemory, MOVE_PENDING, withoutMovePending } from '../server/battle-move.mjs';
import { presenceServiceAccount } from './_presence-project.mjs';
import { CHAT_ACTIONS, handleChatAction } from './_chat-home.mjs';
import { FEED_ACTIONS, feedHomeAccount, handleFeedAction } from './_feed-home.mjs';
import { handleStampAction, STAMP_ACTIONS } from '../server/stamp-results.mjs';
import { handleReelAction, REEL_ACTIONS } from '../server/reel-likes.mjs';
import { FRIEND_QUEST_ACTIONS, handleFriendQuest } from '../server/friend-quest.mjs';
import { realUsername } from './_real-username.mjs';
import { ALERTS_ACTIONS, alertsHomeAccount, alertsHomeIsEight, handleAlertsAction } from './_alerts-home.mjs';
import { ADMIN_ACTIONS, handleAdminAction } from './_admin-tools.mjs';
import { handleStatsAction, STATS_ACTIONS } from './_question-stats.mjs';
import { handleUsageAction, USAGE_ACTIONS } from './_usage-totals.mjs';

const banks = new Map(); // course -> { at, bank }
const BANK_REUSE_MS = 10 * 60_000;
const keys = new Map(); // room -> { answers, spare } (they never change, so one read per room per server instance)
const MIRROR_AT = '_battleMirrorAt';

function withoutMirrorAt(value) {
  if (!value || typeof value !== 'object') return value;
  const { [MIRROR_AT]: _ignored, ...clean } = value;
  return clean;
}

// Where the question bank is fetched from: only this app's own addresses (from Vercel), never
// whatever host a request claims to be for (security audit, 2026-12-24).
const LIVE_HOST = 'grateapex.vercel.app';
const usernameAdmin = () => (feedHomeAccount() ? restAdmin(feedHomeAccount()) : null);
export function origin(req) {
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '');
  if (/^localhost(:\d+)?$/.test(host) && !process.env.VERCEL) return `http://${host}`;
  const ours = [LIVE_HOST, process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL];
  return `https://${host && ours.includes(host) ? host : LIVE_HOST}`;
}

async function loadBank(base, course) {
  const hit = banks.get(course);
  if (hit && Date.now() - hit.at < BANK_REUSE_MS) return hit.bank;
  const response = await fetch(`${base}/battle-bank/${encodeURIComponent(course)}.json`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Battle bank ${course}: ${response.status}`);
  const bank = await response.json();
  banks.set(course, { at: Date.now(), bank });
  return bank;
}

// Best-effort brake against a client calling again and again (per server instance).
const recent = new Map();
function tooMany(uid) {
  const now = Date.now();
  const list = (recent.get(uid) ?? []).filter((at) => now - at < 10_000);
  list.push(now);
  recent.set(uid, list);
  if (recent.size > 2000) recent.clear();
  return list.length > 40;
}

// What this server instance remembers about moving battle records from the old projects.
const moveState = moveMemory();

/** Battle data as the app sees it: no copy or move markers. */
const clean = (value) => withoutMovePending(withoutMirrorAt(value));

/**
 * The referee's store: battle data uses grate-apex-4; notifications stay in the account project.
 * `mover` (server/battle-move.mjs) brings a record, setting, room or key over from the projects
 * battles used before. When those can't be read, battles carry on with a provisional record that
 * is merged with the old one later, instead of stopping until the daily reset.
 */
function firestoreStore(db, notificationDb = db, mirrorDb = null, mover = null, mainAdmin = null, xpAdmin = null) {
  const mirror = async (path, value) => {
    if (!mirrorDb || mirrorDb === db) return;
    try { await mirrorDb.doc(path).set(withoutMirrorAt(value)); } catch { /* Keep the active battle responsive if a mirror is unavailable. */ }
  };
  const read = async (path, kind) => (mover ? mover.get(path, kind) : { snap: await db.doc(path).get(), pending: false });
  // Players whose record in grate-apex-4 is (or will be) provisional: saves keep the marker.
  const provisional = new Set();
  return {
    async getRoom(id) {
      const { snap } = await read(`battleRooms/${id}`, 'room');
      if (!snap.exists) return null;
      const room = clean(snap.data());
      void mirror(`battleRooms/${id}`, room);
      return { room, version: snap.updateTime };
    },
    async saveRoom(room, version) {
      await db.doc(`battleRooms/${room.id}`).set(withoutMirrorAt(room), { updateTime: version });
      await mirror(`battleRooms/${room.id}`, room);
    },
    async createRoom(room, key) {
      await db.doc(`battleKeys/${room.id}`).set(key, { exists: false });
      keys.set(room.id, { answers: key.answers, spare: key.spare ?? [] });
      await db.doc(`battleRooms/${room.id}`).set(withoutMirrorAt(room), { exists: false });
      await Promise.all([mirror(`battleKeys/${room.id}`, key), mirror(`battleRooms/${room.id}`, room)]);
    },
    async getKey(id) {
      if (keys.has(id)) return keys.get(id);
      const { snap } = await read(`battleKeys/${id}`, 'key');
      const key = snap.exists && snap.data().answers ? { answers: snap.data().answers, spare: snap.data().spare ?? [] } : null;
      if (key) keys.set(id, key);
      if (key) void mirror(`battleKeys/${id}`, snap.data());
      if (keys.size > 500) keys.delete(keys.keys().next().value);
      return key;
    },
    async getStats(uid) {
      const { snap, pending } = await read(`battleStats/${uid}`, 'stats');
      if (pending) provisional.add(uid);
      if (!snap.exists) return null;
      const stats = clean(snap.data());
      void mirror(`battleStats/${uid}`, stats);
      return { stats, version: snap.updateTime };
    },
    async saveStats(uid, stats, version) {
      const saved = provisional.has(uid) ? { ...clean(stats), [MOVE_PENDING]: Date.now() } : clean(stats);
      await db.doc(`battleStats/${uid}`).set(saved, version ? { updateTime: version } : { exists: false });
      await mirror(`battleStats/${uid}`, stats);
    },
    async openRooms(uid) {
      // Only the open ones, not every battle ever played (code 9: this database needs an index for that; ask as before).
      const mine = () => db.collection('battleRooms').where('players', 'array-contains', uid);
      const { docs } = await mine().where('open', '==', true).get().catch((error) => { if (error?.code !== 9) throw error; return mine().get(); });
      const rooms = docs.map((item) => clean(item.data())).filter((room) => room.open).slice(0, 20);
      await Promise.all(rooms.map((room) => mirror(`battleRooms/${room.id}`, room)));
      return rooms;
    },
    async notify(to, { from, fromName, roomId, course, count, mode }) {
      // The bell on the other player's account (the same shape the app writes).
      const id = `race_${roomId}`;
      await notificationDb.doc(`users/${to}/notifications/${id}`).set({
        type: 'battle',
        from,
        fromName: fromName ?? '',
        roomId,
        text: `challenged you to a ${count}-question ${course} ${mode === 'triple' ? 'triple threat' : mode === 'tag' ? 'tag team battle' : 'battle'}`,
        read: false,
        createdAt: new Date(),
      }, { exists: false });
    },
    /** The week's battle board (server only: no rule opens it). */
    async getBoard(week) {
      const snap = await db.doc(`battleBoards/${week}`).get();
      return snap.exists ? { board: snap.data(), version: snap.updateTime } : null;
    },
    async saveBoard(week, board, version) {
      await db.doc(`battleBoards/${week}`).set(board, version ? { updateTime: version } : { exists: false });
      // A new week: only this board and last week's are kept.
      if (!version) await db.doc(`battleBoards/${new Date(Date.parse(week) - 14 * 86_400_000).toISOString().slice(0, 10)}`).delete().catch(() => {});
    },
    /** The class on a learner's own account, for the board. */
    async classOf(uid) {
      const hall = mainAdmin ? (await mainAdmin.db.doc(`users/${uid}`).get()).data?.()?.hall : null;
      return typeof hall === 'string' && /^(HB|MB)[1-3]$/.test(hall) ? hall : null;
    },
    /** Apex Coins for every 5th win in a row (they live on the account, in the main project). */
    async payCoins(uid, roomId) {
      if (mainAdmin) await payBattleStreak({ mainAdmin, uid, roomId });
    },
    /** Stakes and bounties: the learner's balance, taking coins aside, and paying them out. */
    coins: mainAdmin && {
      balance: (uid) => balanceOf({ mainAdmin, uid }),
      setAside: (move) => setAside({ mainAdmin, ...move }),
      payBack: (move) => payBack({ mainAdmin, ...move }),
    },
    /** The same for stakes in XP, which lives in grate-apex-live. */
    xp: mainAdmin && xpAdmin && {
      balance: (uid) => xpBalance({ liveAdmin: xpAdmin, uid }),
      setAside: (move) => setXpAside({ mainAdmin, liveAdmin: xpAdmin, ...move }),
      payBack: (move) => payXpBack({ mainAdmin, liveAdmin: xpAdmin, ...move }),
    },
  };
}

export default async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only.' });
  const admin = restAdmin();
  if (!admin) return res.status(503).json({ error: 'Battles are not set up on the server yet.', code: 'not-configured' });
  const liveQuizAccount = serviceAccount('LIVE_QUIZ_FIREBASE_SERVICE_ACCOUNT');
  const liveQuizAdmin = liveQuizAccount ? restAdmin(liveQuizAccount) : null;
  const liveQuizBackupAccount = serviceAccount('LIVE_QUIZ_BACKUP_FIREBASE_SERVICE_ACCOUNT');
  const liveQuizBackupAdmin = liveQuizBackupAccount ? restAdmin(liveQuizBackupAccount) : null;
  const appDataBackupAccount = serviceAccount('GRATE_APEX_3_FIREBASE_SERVICE_ACCOUNT');
  const appDataBackupAdmin = appDataBackupAccount ? restAdmin(appDataBackupAccount) : null;
  const scheduledMockAccount = serviceAccount('GRATE_APEX_4_SERVICE_ACCOUNT');
  const scheduledMockAdmin = scheduledMockAccount ? restAdmin(scheduledMockAccount) : null;

  let body = req.body ?? {};
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  // Live Quiz shares this trusted server function so the project remains within
  // Vercel Hobby's serverless-function limit. Its own handler still verifies the
  // signed-in caller, owner access and scoring independently.
  if (body.action === 'live-quiz') {
    return handleLiveQuiz({ req, res, admin, liveQuizAdmin, liveQuizBackupAdmin, body, tooMany });
  }

  let uid;
  try {
    const token = String(req.headers.authorization ?? '').replace(/^Bearer\s+/i, '');
    uid = (await admin.auth.verifyIdToken(token)).uid;
  } catch {
    return res.status(401).json({ error: 'Please sign in again.' });
  }
  if (tooMany(uid)) return res.status(429).json({ error: 'Slow down a little.' });

  if (body.action === 'app-data-client-token') {
    try {
      const route = await appDataRoute({ liveAdmin: liveQuizAdmin, backupAdmin: appDataBackupAdmin });
      return res.status(200).json({
        route,
        ...(liveQuizAdmin ? { liveCustomToken: await liveQuizAdmin.auth.createCustomToken(uid) } : {}),
        ...(appDataBackupAdmin ? { grateApex3CustomToken: await appDataBackupAdmin.auth.createCustomToken(uid) } : {}),
      });
    } catch (error) {
      console.error('App-data sign-in token failed:', error);
      return res.status(503).json({ error: 'The learning-data backup could not be reached yet.' });
    }
  }

  // Scheduled mocks use their own Firebase Auth/Firestore project. The token is
  // minted only after the learner's main Grate Apex sign-in was verified above.
  if (body.action === 'grate-apex-4-client-token') {
    if (!scheduledMockAdmin) {
      return res.status(503).json({ error: 'The scheduled-mock Firebase project is not connected on the server yet.', code: 'mock-project-not-configured' });
    }
    try {
      return res.status(200).json({ customToken: await scheduledMockAdmin.auth.createCustomToken(uid) });
    } catch (error) {
      console.error('Scheduled-mock sign-in token failed:', error);
      return res.status(503).json({ error: 'The scheduled-mock Firebase project could not sign you in.' });
    }
  }

  // Online status lives in grate-apex-5 (owner, 2026-12-17). Same idea: the token is minted only
  // after the learner's main sign-in was verified above, so the app can read and write there.
  if (body.action === 'grate-apex-5-client-token') {
    const presenceAccount = presenceServiceAccount();
    if (!presenceAccount) {
      return res.status(503).json({ error: 'The online-status Firebase project is not connected on the server yet.', code: 'presence-project-not-configured' });
    }
    try {
      return res.status(200).json({ customToken: await restAdmin(presenceAccount).auth.createCustomToken(uid) });
    } catch (error) {
      console.error('Online-status sign-in token failed:', error);
      return res.status(503).json({ error: 'The online-status Firebase project could not sign you in.' });
    }
  }

  // Chats and groups in grate-apex-6 (owner, 2026-12-17): sign-in token, the move, opening a chat,
  // creating a group and adding a member (api/_chat-home.mjs). Used only when EXPO_PUBLIC_CHAT_HOME is set.
  if (CHAT_ACTIONS.has(body.action)) {
    const result = await handleChatAction({ action: body.action, mainAdmin: admin, uid, body });
    return res.status(result.status).json(result.body);
  }

  // The feed in grate-apex-7 (owner, 2026-12-18): sign-in token, the copy, and friends-only posts
  // (api/_feed-home.mjs). Used only when EXPO_PUBLIC_FEED_HOME is set.
  if (FEED_ACTIONS.has(body.action)) {
    const result = await handleFeedAction({ action: body.action, mainAdmin: admin, uid, body });
    return res.status(result.status).json(result.body);
  }

  // How many people chose each option of a stamp, for those who answered it (server/stamp-results.mjs).
  if (STAMP_ACTIONS.has(body.action)) {
    const result = await handleStampAction({ mainAdmin: admin, uid, body });
    return res.status(result.status).json(result.body);
  }

  // Likes on the team's short videos (server/reel-likes.mjs).
  if (REEL_ACTIONS.has(body.action)) {
    const result = await handleReelAction({ db: scheduledMockAdmin?.db ?? null, uid, body });
    return res.status(result.status).json(result.body);
  }

  // Bell notifications and question reports in grate-apex-8 (owner, 2026-12-19): sign-in token, the copy,
  // and leaving a note for someone (api/_alerts-home.mjs). Used only when EXPO_PUBLIC_ALERTS_HOME is set.
  if (ALERTS_ACTIONS.has(body.action)) {
    const result = await handleAlertsAction({ action: body.action, mainAdmin: admin, uid, body });
    return res.status(result.status).json(result.body);
  }

  // Anonymous right/wrong totals per question (api/_question-stats.mjs).
  if (STATS_ACTIONS.has(body.action)) {
    const result = await handleStatsAction({ body });
    return res.status(result.status).json(result.body);
  }

  // Searches that found nothing, as totals only (api/_usage-totals.mjs).
  if (USAGE_ACTIONS.has(body.action)) {
    const result = await handleUsageAction({ body });
    return res.status(result.status).json(result.body);
  }

  // Admin tools (owner, 2026-12-19): remove a post or comment, and the project health page. The caller is
  // checked against the main project's admins list first (api/_admin-tools.mjs).
  if (ADMIN_ACTIONS.has(body.action)) {
    const result = await handleAdminAction({ action: body.action, mainAdmin: admin, uid, body });
    return res.status(result.status).json(result.body);
  }

  if (body.action === 'scheduled-mock') {
    const result = await handleScheduledMock({ admin: scheduledMockAdmin, uid, body });
    return res.status(result.status).json(result.body);
  }

  if (body.action === 'activate-app-data-fallback') {
    try {
      const route = await activateAppDataFallback({
        mainAdmin: admin,
        liveAdmin: liveQuizAdmin,
        backupAdmin: appDataBackupAdmin,
        uid,
        from: body.from === 'live' ? 'live' : 'main',
        scope: body.scope === 'battle' ? 'battle' : 'learning',
        reason: body.reason,
      });
      return res.status(200).json({ route });
    } catch (error) {
      if (error instanceof BattleError) return res.status(error.status).json({ error: error.message });
      const status = Number(error?.status) || 503;
      return res.status(status).json({ error: String(error?.message ?? 'The app-data backup could not be activated.') });
    }
  }

  // Learning's own home (owner, 2026-12-13): the learner's records move into grate-apex-live
  // once, the first time their app opens. The app keeps the old place until this says done.
  if (body.action === 'move-learning-to-live') {
    try {
      const result = await moveLearningToLive({ mainAdmin: admin, liveAdmin: liveQuizAdmin, backupAdmin: appDataBackupAdmin, uid });
      return res.status(200).json(result);
    } catch (error) {
      if (error?.code !== 'learning-move-quota') console.error('Learning move failed:', error);
      return res.status(Number(error?.status) || 503).json({ error: String(error?.message ?? 'Your learning records could not be moved just now.'), code: error?.code ?? 'learning-move-failed' });
    }
  }

  // XP and earned coins are added by the server (owner, 2026-12-24): server/xp-bank.mjs, server/coin-bank.mjs.
  if (body.action === 'xp-upload' || body.action === 'xp-reset' || body.action === 'coin-earn') {
    try {
      const result = body.action === 'coin-earn'
        ? await handleCoinAction({ mainAdmin: admin, liveAdmin: liveQuizAdmin, uid, body })
        : await handleXpAction({ action: body.action, mainAdmin: admin, liveAdmin: liveQuizAdmin, uid, body });
      return res.status(result.status).json(result.body);
    } catch (error) {
      if (!isQuotaError(error)) console.error(`${body.action} failed:`, error);
      return res.status(503).json({ error: 'Your reward could not be saved just now. The app tries again.', code: isQuotaError(error) ? 'quota' : 'failed' });
    }
  }

  // The weekly quest with a friend (owner, 2026-12-30), kept in grate-apex-8 by this server only.
  if (FRIEND_QUEST_ACTIONS.has(body.action)) {
    if (tooMany(uid)) return res.status(429).json({ error: 'Slow down a little.' });
    const home = alertsHomeAccount() ? restAdmin(alertsHomeAccount()) : null;
    try {
      const result = await handleFriendQuest({ mainAdmin: admin, liveAdmin: liveQuizAdmin, home, notesDb: home && alertsHomeIsEight() ? home.db : admin.db, uid, body });
      return res.status(result.status).json(result.body);
    } catch (error) {
      if (!isQuotaError(error)) console.error('Friend quest failed:', error);
      return res.status(503).json({ error: isQuotaError(error) ? 'Quests with a friend have used today’s free allowance. They are back after 08:00 GMT.' : 'Could not reach your quest just now. Try again.', code: isQuotaError(error) ? 'quota' : 'failed' });
    }
  }

  if (body.action === 'save-app-league-row') {
    try {
      body = await checkedLeagueBody({ liveAdmin: liveQuizAdmin, uid, body });
      const result = await saveAppLeagueRow({ liveAdmin: liveQuizAdmin, backupAdmin: appDataBackupAdmin, uid, body: { ...body, username: await realUsername({ mainAdmin: admin, feedAdmin: usernameAdmin(), uid, claimed: body.username }) } });
      return res.status(200).json(result);
    } catch (error) {
      const status = Number(error?.status) || 503;
      return res.status(status).json({ error: String(error?.message ?? 'The league row could not be saved.'), ...(error?.code === 'league-quota' ? { code: 'league-quota' } : {}) });
    }
  }

  if (body.action === 'get-app-league-entry') {
    // The learner's real league, read from every project, for an app running on a backup.
    try {
      const { league, main, complete } = await appLeagueEntry({ mainAdmin: admin, liveAdmin: liveQuizAdmin, backupAdmin: appDataBackupAdmin, uid });
      return res.status(200).json({ league, main, complete });
    } catch (error) {
      console.error('League entry lookup failed:', error);
      return res.status(503).json({ error: 'Your league could not be checked just now.' });
    }
  }

  const battlesOnGrateApex4 = Boolean(scheduledMockAdmin);
  // With grate-apex-4 the shared route marker (kept in grate-apex-3) isn't needed for battles, so
  // it isn't read: when grate-apex-3 had run out, that read used to fall back to GrAte Apex Live
  // and point the move at the wrong old project.
  const appDataState = battlesOnGrateApex4
    ? null
    : await appDataRoute({ liveAdmin: liveQuizAdmin, backupAdmin: appDataBackupAdmin })
      .catch(() => ({ learningRoute: 'main', battleRoute: 'live' }));
  const previousBattleAdmin = appDataState?.battleRoute === 'grate-apex-3' ? appDataBackupAdmin : liveQuizAdmin ?? admin;
  const battleAdmin = scheduledMockAdmin ?? previousBattleAdmin;
  // Old battle records sit in grate-apex-3 (battles' last home, and where every battle was copied
  // before 2026-12-12) and GrAte Apex Live (battles' home before that). Both are checked.
  const mover = battlesOnGrateApex4
    ? battleMover({
      db: scheduledMockAdmin.db,
      previous: [
        appDataBackupAdmin && { name: 'grate-apex-3', db: appDataBackupAdmin.db },
        { name: liveQuizAdmin ? 'grate-apex-live' : 'grate-apex', db: (liveQuizAdmin ?? admin).db },
      ],
      memory: moveState,
    })
    : null;
  const battleProfile = async (profileUid) => {
    const path = `battleProfiles/${profileUid}`;
    return mover ? mover.get(path, 'profile') : { snap: await battleAdmin.db.doc(path).get(), pending: false };
  };
  if (!battlesOnGrateApex4 && appDataState?.battleRoute === 'grate-apex-3' && !battleAdmin) {
    return res.status(503).json({ error: 'The GrAte Apex 3 battle project is not connected on the server yet.', code: 'battle-backup-not-configured' });
  }

  if (body.action === 'seed-block-list') {
    if (!battleAdmin) return res.status(503).json({ error: 'The battle data project is not connected.' });
    const incoming = Array.isArray(body.blockedIds)
      ? [...new Set(body.blockedIds.filter((id) => typeof id === 'string' && /^[A-Za-z0-9]{6,64}$/.test(id)))].slice(0, 200)
      : [];
    const profileRef = battleAdmin.db.doc(`battleProfiles/${uid}`);
    // While the old project can't be read, this starts a provisional profile (marked) that the
    // old one is merged into later, so blocks are never lost and nobody has to wait.
    const { snap: profile, pending } = await battleProfile(uid);
    const marker = pending && !profile.exists ? { [MOVE_PENDING]: Date.now() } : {};
    const saved = profile.data?.() ?? {};
    const existing = Array.isArray(saved.blocked) ? saved.blocked.filter((id) => typeof id === 'string') : [];
    const blocked = [...new Set([...existing, ...incoming])].slice(0, 200);
    const profileData = { ...saved, blocked, updatedAt: Date.now(), ...marker };
    await profileRef.set(profileData);
    if (!battlesOnGrateApex4 && appDataBackupAdmin && battleAdmin !== appDataBackupAdmin) {
      await appDataBackupAdmin.db.doc(`battleProfiles/${uid}`).set(profileData).catch(() => {});
    }
    return res.status(200).json({ saved: true });
  }

  if (body.action === 'sync-block-list') {
    if (!battleAdmin) return res.status(503).json({ error: 'The battle data project is not connected.' });
    const blocked = Array.isArray(body.blockedIds)
      ? [...new Set(body.blockedIds.filter((id) => typeof id === 'string' && /^[A-Za-z0-9]{6,64}$/.test(id)))].slice(0, 200)
      : [];
    const profileRef = battleAdmin.db.doc(`battleProfiles/${uid}`);
    // While the old project can't be read, this starts a provisional profile (marked) that the
    // old one is merged into later, so blocks are never lost and nobody has to wait.
    const { snap: profile, pending } = await battleProfile(uid);
    const marker = pending && !profile.exists ? { [MOVE_PENDING]: Date.now() } : {};
    const profileData = { ...(profile.data?.() ?? {}), blocked, updatedAt: Date.now(), ...marker };
    await profileRef.set(profileData);
    if (!battlesOnGrateApex4 && appDataBackupAdmin && battleAdmin !== appDataBackupAdmin) {
      await appDataBackupAdmin.db.doc(`battleProfiles/${uid}`).set(profileData).catch(() => {});
    }
    return res.status(200).json({ saved: true });
  }

  try {
    const battleDb = battleAdmin?.db ?? admin.db;
    // Battles are no longer copied into grate-apex-3 on every read and write (owner, 2026-12-12):
    // the copies used up that project's daily writes.
    const mirrorDb = null;
    // A challenge's bell note goes where bell notes live (grate-apex-8 once they moved there).
    const notificationsDb = alertsHomeIsEight() && alertsHomeAccount() ? restAdmin(alertsHomeAccount()).db : admin.db;
    const store = firestoreStore(battleDb, notificationsDb, mirrorDb, mover, admin, liveQuizAdmin);
    const base = origin(req);
    // Everyone's names come from their own profiles, never from what the app sends, and a
    // learner can't challenge someone who has blocked them (2026-11-10 audit).
    if (body.action === 'create') {
      const guests = invitedTo(body, uid).invited.map((person) => person.uid);
      const usernameIn = (data) => (typeof data?.username === 'string' && data.username ? data.username : null);
      const account = (id) => admin.db.doc(`users/${id}`).get().then((snap) => snap.data?.() ?? null).catch(() => null);
      // The account's name, or its copy in grate-apex-7 when the main project can't be read.
      const accountName = async (id) => usernameIn(await account(id)) ?? usernameIn((await usernameAdmin()?.db.doc(`feedUsers/${id}`).get().catch(() => null))?.data?.());
      const blockedInAccount = async (id) => (await admin.db.doc(`blocks/${id}_${uid}`).get()).exists;

      /** One invited learner: { name, blocked: [uids] }, or { error } when they can't be challenged. */
      const guest = async (id) => {
        if (!battleAdmin) return { name: await accountName(id), blocked: (await blockedInAccount(id).catch(() => false)) ? [uid] : [] };
        const { snap, pending } = await battleProfile(id);
        let known = snap.exists;
        let settings = snap.data?.() ?? {};
        if (!battlesOnGrateApex4 && !known && battleAdmin === appDataBackupAdmin && liveQuizAdmin) {
          const fromLive = await liveQuizAdmin.db.doc(`battleProfiles/${id}`).get().catch(() => null);
          if (fromLive?.exists) {
            settings = fromLive.data?.() ?? {};
            await battleAdmin.db.doc(`battleProfiles/${id}`).set(settings);
            known = true;
          }
        }
        // Battle settings made since battles moved to grate-apex-4 hold no name: the account has it.
        const name = usernameIn(settings) ?? await accountName(id);
        if (known && Array.isArray(settings.blocked)) return { name, blocked: settings.blocked };
        // Their battle settings are still in the old project, which can't be read until its
        // daily reset. The account project's block list decides instead, so the battle goes on.
        if (pending) return { name, blocked: (await blockedInAccount(id)) ? [uid] : [] };
        return { error: `${name ? `@${name}` : 'This learner'} needs to open Connect once so their battle settings can sync. Ask them to open Connect, then try again.` };
      };
      const [myName, ...found] = await Promise.all([
        battleAdmin ? battleProfile(uid).then(({ snap }) => usernameIn(snap.data?.()) ?? accountName(uid)) : accountName(uid),
        ...guests.map(guest),
      ]);
      if (found.some((person) => person.blocked?.includes(uid))) return res.status(403).json({ error: guests.length > 1 ? 'You can’t challenge one of these learners.' : 'You can’t challenge this learner.' });
      // Three or four players: nobody is put in a room with someone they have blocked.
      if (found.some((person) => person.blocked?.some((id) => guests.includes(id)))) return res.status(403).json({ error: 'These learners can’t battle together. Choose someone else.' });
      const missing = found.find((person) => person.error);
      if (missing) return res.status(503).json({ error: missing.error });
      body = { ...body, name: myName, names: Object.fromEntries(guests.map((id, i) => [id, found[i].name ?? ''])) };
    }
    const reply = await handleBattle({ uid, body, store, loadBank: (course) => loadBank(base, course) });
    return res.status(200).json(reply);
  } catch (error) {
    if (error instanceof BattleError) return res.status(error.status).json({ error: error.message });
    const quotaError = /429|RESOURCE_EXHAUSTED|quota exceeded/i.test(String(error?.message ?? error));
    if (quotaError && battlesOnGrateApex4) {
      // grate-apex-4 has no standby copy, so battles wait for the daily reset instead of switching.
      return res.status(503).json({ error: 'XP battles have used today’s free Firebase allowance. It resets at 08:00 GMT. Try again after that.', code: 'battle-quota' });
    }
    if (quotaError && appDataState.battleRoute !== 'grate-apex-3' && appDataBackupAdmin) {
      try {
        const route = await activateAppDataFallback({
          mainAdmin: admin,
          liveAdmin: liveQuizAdmin,
          backupAdmin: appDataBackupAdmin,
          uid,
          from: 'live',
          scope: 'battle',
          reason: 'live-battle-firestore-quota-exceeded',
        });
        if (route.battleRoute === 'grate-apex-3') {
          const retryStore = firestoreStore(appDataBackupAdmin.db, alertsHomeIsEight() && alertsHomeAccount() ? restAdmin(alertsHomeAccount()).db : admin.db, null, null, admin);
          const reply = await handleBattle({ uid, body, store: retryStore, loadBank: (course) => loadBank(origin(req), course) });
          return res.status(200).json({ ...reply, dataProject: 'grate-apex-3' });
        }
      } catch (fallbackError) {
        console.error('XP battle fallback failed:', fallbackError);
        return res.status(503).json({ error: 'The Live battle database reached its quota, and GrAte Apex 3 could not take over yet.' });
      }
    }
    console.error('Battle failed:', error);
    return res.status(500).json({ error: 'The battle server had a problem. Try again.' });
  }
}
