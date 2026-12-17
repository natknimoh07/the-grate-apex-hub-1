// XP battles: the server referee (owner, 2026-10-26: "no score fakes"). The app sends
// every action here with the learner's sign-in token; server/battle-referee.mjs marks
// answers against keys only this server can read and writes the room both players watch.
//
//   POST /api/battle  { action: 'create' | 'accept' | 'decline' | 'ready' | 'answer' | 'leave' | 'get' | 'mine', ... }
//
// Auth is verified against FIREBASE_SERVICE_ACCOUNT. Battle state lives in grate-apex-4
// (GRATE_APEX_4_SERVICE_ACCOUNT) beside scheduled mocks (owner, 2026-12-12), so learning,
// leagues and Live Quiz can't use up its daily allowance. A learner's record and battle
// settings move over from the previous battle project the first time they are needed.
// Without that account, battles stay on GrAte Apex Live / grate-apex-3 as before.
// Account notifications remain best-effort in the main project.
// Questions come from this deployment's public/battle-bank/*.json.
import { BattleError, handleBattle } from '../server/battle-referee.mjs';
import { restAdmin } from './_admin-rest.mjs';
import { serviceAccount } from './_admin.mjs';
import { handleLiveQuiz } from './_live-quiz.mjs';
import { activateAppDataFallback, appDataRoute, appLeagueEntry, moveLearningToLive, saveAppLeagueRow } from './_app-data.mjs';
import { handleScheduledMock } from './_scheduled-mock.mjs';
import { presenceServiceAccount } from './_presence-project.mjs';

const banks = new Map(); // course -> { at, bank }
const BANK_REUSE_MS = 10 * 60_000;
const keys = new Map(); // room -> answers (they never change, so one read per room per server instance)
const MIRROR_AT = '_battleMirrorAt';

function withoutMirrorAt(value) {
  if (!value || typeof value !== 'object') return value;
  const { [MIRROR_AT]: _ignored, ...clean } = value;
  return clean;
}

function origin(req) {
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const proto = req.headers['x-forwarded-proto'] || (String(host).startsWith('localhost') ? 'http' : 'https');
  return host ? `${proto}://${host}` : 'https://grateapex.vercel.app';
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

// Documents already looked up in the previous battle project by this server instance.
const movedPaths = new Set();

/**
 * Battles moved to grate-apex-4 (owner, 2026-12-12). When a record, setting, room or key is
 * not there yet, it is copied once from the project battles used before, so nobody loses
 * their wins or blocks. Returns true when something was copied.
 */
async function moveFromPrevious(db, previousDb, path) {
  if (!previousDb || previousDb === db || movedPaths.has(path)) return false;
  let old;
  try {
    old = await previousDb.doc(path).get();
  } catch (error) {
    // The old project couldn't be read (often its daily allowance). Never carry on as if the
    // learner had nothing there: a fresh record in grate-apex-4 would hide the old one for good.
    console.error(`Battle move of ${path} waits: the previous project could not be read:`, error);
    throw new BattleError(503, 'Your battle record is still moving to the new battle database. Try again after 08:00 GMT.');
  }
  if (movedPaths.size > 5000) movedPaths.clear();
  movedPaths.add(path);
  if (!old?.exists) return false;
  // Only creates: if the other player's request copied it a moment ago, that copy stays.
  await db.doc(path).set(withoutMirrorAt(old.data()), { exists: false }).catch(() => {});
  return true;
}

/** Reads a document, first moving it from the previous battle project when it is missing. */
async function getMoved(db, previousDb, path) {
  const snap = await db.doc(path).get();
  if (snap.exists || !(await moveFromPrevious(db, previousDb, path))) return snap;
  return db.doc(path).get();
}

/** The referee's store: battle data uses grate-apex-4; notifications stay in the account project. */
function firestoreStore(db, notificationDb = db, mirrorDb = null, previousDb = null) {
  const mirror = async (path, value) => {
    if (!mirrorDb || mirrorDb === db) return;
    try { await mirrorDb.doc(path).set(withoutMirrorAt(value)); } catch { /* Keep the active battle responsive if a mirror is unavailable. */ }
  };
  return {
    async getRoom(id) {
      const snap = await getMoved(db, previousDb, `battleRooms/${id}`);
      if (!snap.exists) return null;
      const room = withoutMirrorAt(snap.data());
      void mirror(`battleRooms/${id}`, room);
      return { room, version: snap.updateTime };
    },
    async saveRoom(room, version) {
      await db.doc(`battleRooms/${room.id}`).set(withoutMirrorAt(room), { updateTime: version });
      await mirror(`battleRooms/${room.id}`, room);
    },
    async createRoom(room, key) {
      await db.doc(`battleKeys/${room.id}`).set(key, { exists: false });
      keys.set(room.id, key.answers);
      await db.doc(`battleRooms/${room.id}`).set(withoutMirrorAt(room), { exists: false });
      await Promise.all([mirror(`battleKeys/${room.id}`, key), mirror(`battleRooms/${room.id}`, room)]);
    },
    async getKey(id) {
      if (keys.has(id)) return { answers: keys.get(id) };
      const snap = await getMoved(db, previousDb, `battleKeys/${id}`);
      const answers = snap.exists ? snap.data().answers : null;
      if (answers) keys.set(id, answers);
      if (answers) void mirror(`battleKeys/${id}`, snap.data());
      if (keys.size > 500) keys.delete(keys.keys().next().value);
      return answers ? { answers } : null;
    },
    async getStats(uid) {
      const snap = await getMoved(db, previousDb, `battleStats/${uid}`);
      if (!snap.exists) return null;
      const stats = withoutMirrorAt(snap.data());
      void mirror(`battleStats/${uid}`, stats);
      return { stats, version: snap.updateTime };
    },
    async saveStats(uid, stats, version) {
      await db.doc(`battleStats/${uid}`).set(withoutMirrorAt(stats), version ? { updateTime: version } : { exists: false });
      await mirror(`battleStats/${uid}`, stats);
    },
    async openRooms(uid) {
      const { docs } = await db.collection('battleRooms').where('players', 'array-contains', uid).get();
      const rooms = docs.map((item) => withoutMirrorAt(item.data())).filter((room) => room.open).slice(0, 20);
      await Promise.all(rooms.map((room) => mirror(`battleRooms/${room.id}`, room)));
      return rooms;
    },
    async notify(to, { from, fromName, roomId, course, count }) {
      // The bell on the other player's account (the same shape the app writes).
      const id = `race_${roomId}`;
      await notificationDb.doc(`users/${to}/notifications/${id}`).set({
        type: 'battle',
        from,
        fromName: fromName ?? '',
        roomId,
        text: `challenged you to a ${count}-question ${course} battle`,
        read: false,
        createdAt: new Date(),
      }, { exists: false });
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
    return handleLiveQuiz({ req, res, admin, liveQuizAdmin, liveQuizBackupAdmin, body });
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

  if (body.action === 'save-app-league-row') {
    try {
      const result = await saveAppLeagueRow({ liveAdmin: liveQuizAdmin, backupAdmin: appDataBackupAdmin, uid, body });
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

  const appDataState = await appDataRoute({ liveAdmin: liveQuizAdmin, backupAdmin: appDataBackupAdmin })
    .catch(() => ({ learningRoute: 'main', battleRoute: 'live' }));
  const previousBattleAdmin = appDataState.battleRoute === 'grate-apex-3' ? appDataBackupAdmin : liveQuizAdmin ?? admin;
  const battleAdmin = scheduledMockAdmin ?? previousBattleAdmin;
  const battlesOnGrateApex4 = Boolean(scheduledMockAdmin);
  const previousDb = battlesOnGrateApex4 ? previousBattleAdmin?.db ?? null : null;
  const battleProfile = (profileUid) => getMoved(battleAdmin.db, previousDb, `battleProfiles/${profileUid}`);
  if (!battlesOnGrateApex4 && appDataState.battleRoute === 'grate-apex-3' && !battleAdmin) {
    return res.status(503).json({ error: 'The GrAte Apex 3 battle project is not connected on the server yet.', code: 'battle-backup-not-configured' });
  }

  if (body.action === 'seed-block-list') {
    if (!battleAdmin) return res.status(503).json({ error: 'The battle data project is not connected.' });
    const incoming = Array.isArray(body.blockedIds)
      ? [...new Set(body.blockedIds.filter((id) => typeof id === 'string' && /^[A-Za-z0-9]{6,64}$/.test(id)))].slice(0, 200)
      : [];
    const profileRef = battleAdmin.db.doc(`battleProfiles/${uid}`);
    let profile;
    try {
      profile = await battleProfile(uid);
    } catch (error) {
      if (error instanceof BattleError) return res.status(error.status).json({ error: error.message });
      throw error;
    }
    const saved = profile.data?.() ?? {};
    const existing = Array.isArray(saved.blocked) ? saved.blocked.filter((id) => typeof id === 'string') : [];
    const blocked = [...new Set([...existing, ...incoming])].slice(0, 200);
    const profileData = { ...saved, blocked, updatedAt: Date.now() };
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
    let profile;
    try {
      profile = await battleProfile(uid);
    } catch (error) {
      if (error instanceof BattleError) return res.status(error.status).json({ error: error.message });
      throw error;
    }
    const profileData = { ...(profile.data?.() ?? {}), blocked, updatedAt: Date.now() };
    await profileRef.set(profileData);
    if (!battlesOnGrateApex4 && appDataBackupAdmin && battleAdmin !== appDataBackupAdmin) {
      await appDataBackupAdmin.db.doc(`battleProfiles/${uid}`).set(profileData).catch(() => {});
    }
    return res.status(200).json({ saved: true });
  }

  const opponentUid = body.action === 'create' ? String(body.opponent?.uid ?? '') : '';
  try {
    const battleDb = battleAdmin?.db ?? admin.db;
    // Battles are no longer copied into grate-apex-3 on every read and write (owner, 2026-12-12):
    // the copies used up that project's daily writes.
    const mirrorDb = null;
    const store = firestoreStore(battleDb, admin.db, mirrorDb, previousDb);
    const base = origin(req);
    // Both players' names come from their own profiles, never from what the app sends, and a
    // learner can't challenge someone who has blocked them (2026-11-10 audit).
    if (body.action === 'create' && battleAdmin) {
      if (!/^[A-Za-z0-9]{6,64}$/.test(opponentUid)) return res.status(400).json({ error: 'Choose who to battle.' });
      const profile = await battleProfile(uid);
      let other = await battleProfile(opponentUid);
      let otherData = other.data?.() ?? {};
      if (!battlesOnGrateApex4 && !other.exists && battleAdmin === appDataBackupAdmin && liveQuizAdmin) {
        const fromLive = await liveQuizAdmin.db.doc(`battleProfiles/${opponentUid}`).get().catch(() => null);
        if (fromLive?.exists) {
          otherData = fromLive.data?.() ?? {};
          await battleAdmin.db.doc(`battleProfiles/${opponentUid}`).set(otherData);
          other = await battleAdmin.db.doc(`battleProfiles/${opponentUid}`).get();
        }
      }
      if (!other.exists || !Array.isArray(otherData.blocked)) {
        return res.status(503).json({ error: 'This learner needs to open Connect once so their battle settings can sync. Ask them to open Connect, then try again.' });
      }
      const profileData = profile.data?.() ?? {};
      if (Array.isArray(otherData.blocked) && otherData.blocked.includes(uid)) return res.status(403).json({ error: 'You can’t challenge this learner.' });
      body = { ...body, name: typeof profileData.username === 'string' ? profileData.username : null, opponent: { ...(body.opponent ?? {}), name: typeof otherData.username === 'string' ? otherData.username : null } };
    } else if (body.action === 'create') {
      const opponentUid = String(body.opponent?.uid ?? '');
      const known = /^[A-Za-z0-9]{6,64}$/.test(opponentUid);
      const [profile, other, blocked] = await Promise.all([
        admin.db.doc(`users/${uid}`).get().catch(() => null),
        known ? admin.db.doc(`users/${opponentUid}`).get().catch(() => null) : null,
        known ? admin.db.doc(`blocks/${opponentUid}_${uid}`).get().catch(() => null) : null,
      ]);
      if (blocked?.exists) return res.status(403).json({ error: 'You can’t challenge this learner.' });
      const nameOf = (snap) => {
        const name = snap?.data?.()?.username;
        return typeof name === 'string' && name ? name : null;
      };
      body = { ...body, name: nameOf(profile), opponent: { ...(body.opponent ?? {}), name: nameOf(other) } };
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
          const retryStore = firestoreStore(appDataBackupAdmin.db, admin.db);
          const reply = await handleBattle({ uid, body, store: retryStore, loadBank: (course) => loadBank(base, course) });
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
