// POST /api/push  (Authorization: Bearer <the sender's Firebase ID token>)
//   { chat, to }              a new 1:1 message          (kind "dm", the default)
//   { kind: 'group', group }  a new message in a group   (sent to every other member)
//   { kind: 'follow', to }    "started following you"
//   { kind: 'cheer', note, to }  a friend congratulated you (the bell note's id)
//   { kind: 'like', post, to }               someone liked your post
//   { kind: 'comment', post, comment, to }   a comment on your post, or a reply to your comment
//   { kind: 'battle', battle, to }           "challenged you to a battle"
//   { kind: 'post', post }                   a new post: every active learner, or only friends when it is friends-only (api/_post-alerts.mjs)
//   { kind: 'test' }                         a test push to the caller's own devices (returns each device's status)
//   { kind: 'battle-result', battle, to }    the other player played / declined / finished a battle
//   { kind: 'battle-accepted', battle, to }  the challenged player joined the room
//   { kind: 'race' | 'race-accepted' | 'race-result', room, to }  XP battle rooms (api/battle.mjs)
//   { kind: 'gift', type: 'coins'|'boost', gift, to }  "sent you Apex Coins / an XP boost"
//
// Sends a push to the recipient's phones and computers, so it
// arrives even when GrAte Apex Hub is closed. Nothing is trusted from the
// caller except who they are:
//  - the ID token is verified against Google's keys for the grate-apex project;
//  - the chat and the two learners are read from Firestore WITH THE SENDER'S
//    TOKEN, so the deployed security rules decide what can be read;
//  - the sender must be a member of the chat (or group) and its latest message
//    must be theirs, sent in the last two minutes; the text comes from the chat itself.
//    A follow must be a follow document by the sender, created in the last two minutes;
//  - pushes go only to real browser push services (no other addresses);
//  - a battle challenge must be an entry the sender wrote in their own battlesOut, naming
//    `to` as the opponent, made in the last two minutes; a battle result is only sent for a
//    battle the two really share, and only after the sender has played (or declined) it.
// Streak and league reminders are not here: api/reminders.mjs sends those on a schedule.
// The private push key lives in Vercel's settings (VAPID_PRIVATE_KEY).
import { createRemoteJWKSet, jwtVerify } from 'jose';
import webpush from 'web-push';

import { adminToken, adminTokenOrNull } from './_admin.mjs';
import { alertsHomeAccount, alertsHomeIsEight } from './_alerts-home.mjs';
import { chatHomeAccount, chatHomeIsSix } from './_chat-home.mjs';
import { restAdmin } from './_admin-rest.mjs';
import { modeOf, nameIn, resultFor, teamOf, teamScore } from './_battle-rules.mjs';
import { feedHomeAccount, feedHomeIsSeven, friendsOf } from './_feed-home.mjs';
import { blockedWith, claimPostAlert, postPush, postRecipients, readAudience } from './_post-alerts.mjs';
import { battleResultMessage, battleSide, BATTLE_ID, cheerPush, mergeDevices, pushAddress, USER_ID } from './_push-logic.mjs';

const PROJECT = 'grate-apex';
const FIRESTORE = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;
const KEYS = createRemoteJWKSet(new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'));

function plain(value) {
  if (!value || typeof value !== 'object') return undefined;
  if ('stringValue' in value) return value.stringValue;
  if ('integerValue' in value) return Number(value.integerValue);
  if ('doubleValue' in value) return value.doubleValue;
  if ('booleanValue' in value) return value.booleanValue;
  if ('timestampValue' in value) return Date.parse(value.timestampValue);
  if ('nullValue' in value) return null;
  if ('arrayValue' in value) return (value.arrayValue.values ?? []).map(plain);
  if ('mapValue' in value) return Object.fromEntries(Object.entries(value.mapValue.fields ?? {}).map(([key, item]) => [key, plain(item)]));
  return undefined;
}

const fieldsOf = (doc) => Object.fromEntries(Object.entries(doc?.fields ?? {}).map(([key, value]) => [key, plain(value)]));

// Chats and groups in grate-apex-6 (owner, 2026-12-17): the sender's main sign-in token cannot open
// them, so they are read with that project's service account. The sender is still checked against the
// chat's or group's own member list below, exactly as before.
const CHAT_HOME = chatHomeIsSix() ? chatHomeAccount() : null;
const CHAT_FIRESTORE = CHAT_HOME ? `https://firestore.googleapis.com/v1/projects/${CHAT_HOME.project_id}/databases/(default)/documents` : null;
async function chatBearer(token) {
  return CHAT_HOME ? adminToken(CHAT_HOME) : token;
}

async function chatRead(path, token) {
  if (!CHAT_HOME) return read(path, token);
  const response = await fetch(`${CHAT_FIRESTORE}/${path}`, { headers: { authorization: `Bearer ${await chatBearer(token)}` } });
  if (!response.ok) return null;
  return fieldsOf(await response.json());
}

// The feed in grate-apex-7 (owner, 2026-12-18): a like or comment is read with that project's service
// account. The like or comment document is itself the proof that the sender was allowed to write it
// (its rules need a post they can see), and it is checked below as before.
const FEED_HOME = feedHomeIsSeven() ? feedHomeAccount() : null;
const FEED_FIRESTORE = FEED_HOME ? `https://firestore.googleapis.com/v1/projects/${FEED_HOME.project_id}/databases/(default)/documents` : null;

async function feedRead(path, token, withTime = false) {
  if (!FEED_HOME) return withTime ? readWithTime(path, token) : read(path, token);
  const response = await fetch(`${FEED_FIRESTORE}/${path}`, { headers: { authorization: `Bearer ${await adminToken(FEED_HOME)}` } });
  if (!response.ok) return null;
  const doc = await response.json();
  return withTime ? { ...fieldsOf(doc), __created: Date.parse(doc.createTime) } : fieldsOf(doc);
}

// Bell notes in grate-apex-8 (when switched on). Only the owner may read their notes, so a
// congratulation is checked with the service account of whichever project holds them.
const ALERTS_HOME = alertsHomeIsEight() ? alertsHomeAccount() : null;

async function noteRead(path, admin) {
  const bearer = ALERTS_HOME ? await adminToken(ALERTS_HOME) : admin;
  if (!bearer) return null;
  const project = ALERTS_HOME ? ALERTS_HOME.project_id : PROJECT;
  const response = await fetch(`https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/${path}`, { headers: { authorization: `Bearer ${bearer}` } });
  if (!response.ok) return null;
  const doc = await response.json();
  return { ...fieldsOf(doc), __created: Date.parse(doc.createTime) };
}

async function read(path, token) {
  const response = await fetch(`${FIRESTORE}/${path}`, { headers: { authorization: `Bearer ${token}` } });
  if (!response.ok) return null;
  return fieldsOf(await response.json());
}

/** Like read(), but also says when the document was created (set by Firestore, so it can't be faked). */
async function readWithTime(path, token) {
  const response = await fetch(`${FIRESTORE}/${path}`, { headers: { authorization: `Bearer ${token}` } });
  if (!response.ok) return null;
  const doc = await response.json();
  return { ...fieldsOf(doc), __created: Date.parse(doc.createTime) };
}

/** The newest message of a group (read with the sender's token, so only a member gets one). */
async function latestGroupMessage(groupId, token) {
  const response = await fetch(`${CHAT_FIRESTORE ?? FIRESTORE}/groups/${groupId}:runQuery`, {
    method: 'POST',
    headers: { authorization: `Bearer ${await chatBearer(token)}`, 'content-type': 'application/json' },
    body: JSON.stringify({ structuredQuery: { from: [{ collectionId: 'messages' }], orderBy: [{ field: { fieldPath: 'createdAt' }, direction: 'DESCENDING' }], limit: 1 } }),
  });
  if (!response.ok) return null;
  const rows = await response.json();
  const doc = rows?.[0]?.document;
  return doc ? fieldsOf(doc) : null;
}

// Best-effort brake against a client calling again and again (one server instance remembers it for a short while).
const recent = new Map();
function tooSoon(key, ms) {
  const now = Date.now();
  if (recent.size > 500) for (const [k, at] of recent) if (now - at > 60_000) recent.delete(k);
  if (now - (recent.get(key) ?? 0) < ms) return true;
  recent.set(key, now);
  return false;
}

// Messages come in runs, and each one read the profile, devices and blocks of everyone it goes to again: up to
// 57 reads of the main project for one message in a full group (2026-12-31). While this server instance is awake
// it remembers them for five minutes, so a switch, a new device or a block can take that long to count for
// message alerts. Only messages use this; every other kind reads as before.
const PEOPLE_KEEP_MS = 5 * 60_000;
const messagePeople = new Map();
export async function rememberedFor(key, readIt, now = Date.now(), memory = messagePeople) {
  const kept = memory.get(key);
  if (kept && now >= kept.at && now - kept.at < PEOPLE_KEEP_MS) return kept.value;
  const value = await readIt();
  if (memory.size > 2000) memory.clear();
  if (value) memory.set(key, { at: now, value }); // no answer, or a block, is never remembered
  return value;
}

export default async function handler(req, res) {
  // GET: whether this server can read private push addresses (pushDevices/{uid}).
  // The app moves a device's address off the public profile only when it can.
  if (req.method === 'GET') return res.status(200).json({ privateDevices: Boolean(await adminTokenOrNull()) });
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only.' });
  const publicKey = process.env.VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  if (!publicKey || !privateKey) return res.status(503).json({ error: 'Push notifications are not set up.' });

  const token = String(req.headers.authorization ?? '').replace(/^Bearer\s+/i, '');
  let sender;
  try {
    const { payload } = await jwtVerify(token, KEYS, { issuer: `https://securetoken.google.com/${PROJECT}`, audience: PROJECT });
    sender = payload.sub;
  } catch {
    return res.status(401).json({ error: 'Please sign in again.' });
  }

  let body = req.body ?? {};
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const kind = String(body.kind ?? 'dm');
  const FRESH = 2 * 60_000;
  webpush.setVapidDetails('https://grateapex.vercel.app', publicKey, privateKey);
  // Private push addresses (pushDevices/{uid}) are readable only with the service account.
  const admin = await adminTokenOrNull();

  /**
   * A learner's profile (read with the sender's token) plus their devices from both places.
   * Null when they have blocked the sender (blocks/{them}_{sender}, 2026-11-10): no push then.
   */
  async function person(uid) {
    const [profile, own, blocked] = await Promise.all([
      read(`users/${uid}`, token),
      admin ? read(`pushDevices/${uid}`, admin) : null,
      admin && uid !== sender ? read(`blocks/${uid}_${sender}`, admin) : null,
    ]);
    if (blocked || (!profile && !own)) return null;
    return { ...(profile ?? {}), webPush: mergeDevices(own?.webPush, profile?.webPush) };
  }

  /** The same for a message alert, remembered for a few minutes; only what an alert needs. */
  const personForMessage = (uid) => rememberedFor(`${uid}<${sender}`, async () => {
    const found = await person(uid);
    return found && { preferences: found.preferences, webPush: found.webPush };
  });

  /** Sends one payload to everything a person has registered; returns how many pushes went out. */
  async function deliver(recipient, preference, payload, report) {
    if (recipient?.preferences?.notification_preferences?.[preference] === false) return 0;
    const devices = (Array.isArray(recipient?.webPush) ? recipient.webPush : [])
      .filter((device) => device && pushAddress(device.endpoint) && device.keys?.p256dh && device.keys?.auth)
      .slice(0, 5);
    const results = await Promise.allSettled(
      devices.map((device) => webpush.sendNotification({ endpoint: device.endpoint, keys: { p256dh: device.keys.p256dh, auth: device.keys.auth } }, JSON.stringify(payload), { TTL: 6 * 3600, urgency: 'high' }))
    );
    // Say why a push failed (Apple answers 403 for a wrong/missing push key, 410 for a dead address).
    results.forEach((result, index) => {
      const host = new URL(devices[index].endpoint).hostname;
      if (result.status === 'rejected') console.error('push failed', host, result.reason?.statusCode, String(result.reason?.body ?? result.reason?.message ?? '').slice(0, 200));
      if (report) report.push({ host, status: result.status === 'fulfilled' ? result.value?.statusCode ?? 201 : result.reason?.statusCode ?? 0, detail: result.status === 'rejected' ? String(result.reason?.body ?? result.reason?.message ?? '').slice(0, 120) : undefined });
    });
    return results.filter((result) => result.status === 'fulfilled').length;
  }

  if (kind === 'test') {
    // A test push to the caller's own devices, with the push service's answer for each.
    if (tooSoon(`${sender}:test`, 5_000)) return res.status(429).json({ error: 'Slow down.' });
    const me = await person(sender);
    const report = [];
    const sent = await deliver(me, '__none__', { title: 'Test notification', body: 'Push is working on this device.', tag: 'test', href: '/settings' }, report);
    return res.status(200).json({ sent, devices: report, registered: Array.isArray(me?.webPush) ? me.webPush.length : 0 });
  }

  if (kind === 'group') {
    const groupId = String(body.group ?? '');
    if (!/^[A-Za-z0-9]{6,64}$/.test(groupId)) return res.status(400).json({ error: 'Bad request.' });
    if (tooSoon(`${sender}:group:${groupId}`, 3_000)) return res.status(429).json({ error: 'Slow down.' });
    // Both reads use the sender's token: the rules only let a member see the group and its messages.
    const group = await chatRead(`groups/${groupId}`, token);
    const members = Array.isArray(group?.memberUids) ? group.memberUids.map(String).slice(0, 20) : [];
    if (!members.includes(sender)) return res.status(403).json({ error: 'Not your group.' });
    const message = await latestGroupMessage(groupId, token);
    if (!message || message.system === true || message.authorUid !== sender || !(Date.now() - Number(message.createdAt) < FRESH)) return res.status(409).json({ error: 'No new message to announce.' });

    const name = typeof message.authorName === 'string' ? message.authorName : 'Someone';
    const text = String(message.text ?? '').slice(0, 140)
      || (message.audio ? 'Sent a recording' : message.doc ? 'Sent a document' : message.media ? 'Sent a photo' : 'Sent a message');
    const payload = {
      title: `@${name} in ${String(group.name ?? 'your group').slice(0, 40)}`,
      body: text,
      tag: `group:${groupId}`,
      href: `/social/message?group=${encodeURIComponent(groupId)}`,
    };
    const others = members.filter((uid) => uid !== sender && /^[A-Za-z0-9]{6,64}$/.test(uid));
    const counts = await Promise.all(others.map(async (uid) => deliver(await personForMessage(uid), 'messages', payload)));
    return res.status(200).json({ sent: counts.reduce((total, count) => total + count, 0) });
  }

  if (kind === 'battle' || kind === 'battle-result' || kind === 'battle-accepted') {
    const battleId = String(body.battle ?? '');
    const to = String(body.to ?? '');
    if (!BATTLE_ID.test(battleId) || !USER_ID.test(to) || to === sender) return res.status(400).json({ error: 'Bad request.' });
    // A challenge is sent once; a result is announced once per player.
    if (tooSoon(`${sender}:${kind}:${battleId}`, kind === 'battle' || kind === 'battle-accepted' ? 30_000 : 10 * 60_000)) return res.status(429).json({ error: 'Slow down.' });
    // Both learners' documents are readable by any signed-in learner (the same reads the app does).
    const [mine, other] = await Promise.all([read(`users/${sender}`, token), person(to)]);
    const username = typeof mine?.username === 'string' ? mine.username : null;
    const href = `/social/battle?id=${encodeURIComponent(battleId)}`;

    if (kind === 'battle') {
      const entry = mine?.battlesOut?.[battleId];
      if (!entry || entry.opponent !== to || !(Date.now() - Number(entry.createdAt) < FRESH)) return res.status(409).json({ error: 'No new challenge to announce.' });
      const course = String(entry.course?.name ?? 'a battle').slice(0, 40);
      const sent = await deliver(other, 'battles', {
        title: username ? `@${username} challenged you to a battle` : 'You have been challenged to a battle',
        body: `${course} · ${Number(entry.count) || 10} questions, same for both of you. Tap to play.`,
        tag: `battle:${battleId}`,
        href,
      });
      return res.status(200).json({ sent });
    }

    if (kind === 'battle-accepted') {
      const entry = other?.battlesOut?.[battleId];
      if (!entry || entry.opponent !== sender || mine?.battleResults?.[battleId]?.accepted !== true) {
        return res.status(403).json({ error: 'This challenge has not been accepted by its invited player.' });
      }
      const sent = await deliver(other, 'battles', {
        title: username ? `@${username} joined your battle room` : 'Your opponent joined the battle room',
        body: `${String(entry.course?.name ?? 'Your battle').slice(0, 40)} is ready. Tap to join.`,
        tag: `battle:${battleId}`,
        href,
      });
      return res.status(200).json({ sent });
    }

    // A result: find out who is the challenger from the documents themselves.
    let senderIsChallenger;
    let entry;
    let reply;
    if (mine?.battlesOut?.[battleId]?.opponent === to) {
      senderIsChallenger = true;
      entry = mine.battlesOut[battleId];
      reply = other?.battleResults?.[battleId];
    } else if (other?.battlesOut?.[battleId]?.opponent === sender) {
      senderIsChallenger = false;
      entry = other.battlesOut[battleId];
      reply = mine?.battleResults?.[battleId];
    } else {
      return res.status(403).json({ error: 'Not your battle.' });
    }
    const challenger = battleSide(entry.result);
    const declined = reply?.declined === true;
    const opponent = declined ? null : battleSide(reply);
    // The sender must really have played (or declined) before the other player hears about it.
    if (!(senderIsChallenger ? challenger : opponent || declined)) return res.status(409).json({ error: 'No result to announce.' });
    const message = battleResultMessage({ recipientIsChallenger: !senderIsChallenger, senderName: username, course: entry.course?.name, challenger, opponent, declined });
    if (!message) return res.status(200).json({ sent: 0 });
    const sent = await deliver(other, 'battles', { ...message, tag: `battle:${battleId}`, href });
    return res.status(200).json({ sent });
  }

  if (kind === 'race' || kind === 'race-accepted' || kind === 'race-result') {
    // XP battle rooms (api/battle.mjs writes them; nothing here comes from the caller but who they are).
    const roomId = String(body.room ?? '');
    const to = String(body.to ?? '');
    if (!/^r[a-z0-9]{8,24}$/.test(roomId) || !USER_ID.test(to) || to === sender) return res.status(400).json({ error: 'Bad request.' });
    if (tooSoon(`${sender}:${kind}:${roomId}`, kind === 'race-result' ? 10 * 60_000 : 30_000)) return res.status(429).json({ error: 'Slow down.' });
    // The room is readable by its players; until those rules are published, read it with the service account.
    const room = (await read(`battleRooms/${roomId}`, token)) ?? (admin ? await read(`battleRooms/${roomId}`, admin) : null);
    const players = Array.isArray(room?.players) ? room.players.map(String) : [];
    if (!room || !players.includes(sender) || !players.includes(to)) return res.status(403).json({ error: 'Not your battle.' });
    const other = await person(to);
    const senderName = nameIn(room, sender);
    const who = typeof senderName === 'string' && senderName ? `@${senderName}` : 'Your friend';
    const course = String(room.course?.name ?? 'a course').slice(0, 40);
    const href = `/social/battle?room=${encodeURIComponent(roomId)}`;
    let payload = null;
    if (kind === 'race' && room.status === 'invited' && room.challenger?.uid === sender && Date.now() - Number(room.createdAt) < FRESH) {
      const mode = modeOf(room);
      const title = mode === 'triple' ? `${who} challenged you to a triple threat`
        : mode !== 'tag' ? `${who} challenged you to an XP battle`
          : teamOf(room, to) === teamOf(room, sender) ? `${who} wants you on their team` : `${who} challenged you to a tag team battle`;
      payload = { title, body: `${course} · ${Number(room.count) || 10} questions. Accept within 5 minutes.` };
    } else if (kind === 'race-accepted' && room.challenger?.uid !== sender && (room.status === 'lobby' || room.status === 'live')) {
      payload = { title: `${who} joined your battle room`, body: `${course} is ready. Tap to join and press Ready.` };
    } else if (kind === 'race-accepted' && room.status === 'invited' && room.accepted?.[sender]) {
      payload = { title: `${who} accepted your challenge`, body: `${course} · waiting for everyone to accept.` };
    } else if (kind === 'race-result' && room.status === 'done') {
      const mine = teamScore(room, teamOf(room, to));
      const theirs = teamScore(room, teamOf(room, sender));
      const outcome = { draw: 'It was a draw', win: 'You won', loss: 'You lost' }[resultFor(room, to)];
      payload = { title: `${outcome} against ${who}`, body: `${course} · ${mine} – ${theirs} XP. Tap for the result.` };
    }
    if (!payload) return res.status(409).json({ error: 'Nothing to announce.' });
    const sent = await deliver(other, 'battles', { ...payload, tag: `race:${roomId}`, href });
    return res.status(200).json({ sent });
  }

  if (kind === 'gift') {
    // A gift the sender just made: their own coinTransfers / boostTransfers document, naming `to`, still waiting.
    const type = body.type === 'boost' ? 'boost' : 'coins';
    const giftId = String(body.gift ?? '');
    const to = String(body.to ?? '');
    if (!/^[A-Za-z0-9_]{6,200}$/.test(giftId) || !USER_ID.test(to) || to === sender) return res.status(400).json({ error: 'Bad request.' });
    if (tooSoon(`${sender}:gift:${giftId}`, 60_000)) return res.status(429).json({ error: 'Slow down.' });
    const gift = await readWithTime(`${type === 'boost' ? 'boostTransfers' : 'coinTransfers'}/${giftId}`, token);
    if (!gift || gift.from !== sender || gift.to !== to || gift.status !== 'pending' || !(Date.now() - gift.__created < FRESH)) return res.status(409).json({ error: 'No new gift to announce.' });
    const [recipient, profile] = await Promise.all([person(to), read(`users/${sender}`, token)]);
    const username = typeof profile?.username === 'string' ? `@${profile.username}` : 'A friend';
    const what = type === 'boost'
      ? `a ×${Number(gift.multiplier) || 1.5} XP boost`
      : `${Math.max(1, Math.round(Number(gift.amount) || 0)).toLocaleString('en')} Apex Coins`;
    const sent = await deliver(recipient, 'socialEngagement', {
      title: `${username} sent you ${what}`,
      body: type === 'boost' ? 'Open GrAte Apex Hub to add it to your boosts.' : 'Open GrAte Apex Hub to collect them.',
      tag: `gift:${giftId}`,
      href: type === 'boost' ? '/achievements' : '/profile',
    });
    return res.status(200).json({ sent });
  }

  if (kind === 'follow') {
    const to = String(body.to ?? '');
    if (!/^[A-Za-z0-9]{6,64}$/.test(to) || to === sender) return res.status(400).json({ error: 'Bad request.' });
    if (tooSoon(`${sender}:follow:${to}`, 60_000)) return res.status(429).json({ error: 'Slow down.' });
    // The follow document's id is "<follower>_<followee>"; its creation time is Firestore's own.
    const follow = await readWithTime(`follows/${sender}_${to}`, token);
    if (!follow || follow.follower !== sender || follow.followee !== to || !(Date.now() - follow.__created < FRESH)) return res.status(409).json({ error: 'No new follow to announce.' });
    const [recipient, profile] = await Promise.all([person(to), read(`users/${sender}`, token)]);
    const username = typeof profile?.username === 'string' ? profile.username : null;
    const sent = await deliver(recipient, 'friendRequests', {
      title: username ? `@${username} started following you` : 'New follower',
      body: 'Follow back to become friends, then you can message and battle.',
      tag: `follow:${sender}`,
      href: `/social/person?user=${encodeURIComponent(sender)}`,
    });
    return res.status(200).json({ sent });
  }

  if (kind === 'cheer') {
    const to = String(body.to ?? '');
    const id = String(body.note ?? '');
    if (!USER_ID.test(to) || to === sender || !/^cheer_[A-Za-z0-9]{6,64}_[a-z0-9-]{1,60}$/.test(id)) return res.status(400).json({ error: 'Bad request.' });
    if (tooSoon(`${sender}:cheer:${to}:${id}`, 60_000)) return res.status(429).json({ error: 'Slow down.' });
    const note = await noteRead(`users/${to}/notifications/${id}`, admin);
    const payload = cheerPush({ note, id, sender, created: note?.__created });
    if (!payload) return res.status(409).json({ error: 'No new congratulation to announce.' });
    const sent = await deliver(await person(to), 'socialEngagement', payload);
    return res.status(200).json({ sent });
  }

  if (kind === 'post') {
    const postId = String(body.post ?? '');
    if (!/^[A-Za-z0-9]{6,64}$/.test(postId)) return res.status(400).json({ error: 'Bad request.' });
    if (tooSoon(`${sender}:post:${postId}`, 60_000)) return res.status(429).json({ error: 'Slow down.' });
    // The post must be the sender's own and new; everything said about it comes from the post itself.
    const post = await feedRead(`posts/${postId}`, token, true);
    if (!post || post.authorUid !== sender || !(Date.now() - post.__created < FRESH)) return res.status(409).json({ error: 'No new post to announce.' });
    const home = alertsHomeAccount(); // the list of learners is kept in grate-apex-8
    if (!home || !admin) return res.status(200).json({ sent: 0 });
    try {
      const now = Date.now();
      const homeDb = restAdmin(home).db;
      const mainDb = restAdmin().db;
      const friendsOnly = post.visibility === 'friends';
      const audience = await readAudience(homeDb, now);
      if (!audience?.length) return res.status(200).json({ sent: 0 });
      const [blocked, friends, profile, words] = await Promise.all([
        blockedWith(mainDb, sender),
        friendsOnly ? friendsOf(mainDb, sender).then((list) => new Set(list)) : null,
        read(`users/${sender}`, token),
        friendsOnly && !post.title && !post.body ? feedRead(`posts/${postId}/private/content`, token) : null,
      ]);
      if (!(await claimPostAlert(homeDb, sender, postId, now))) return res.status(429).json({ error: 'Already announced.' });
      const people = postRecipients({ audience, author: sender, blocked, friends, now });
      const payload = JSON.stringify(postPush({ username: typeof profile?.username === 'string' ? profile.username : null, author: sender, post: { ...post, ...(words ?? {}) } }));
      const devices = people.flatMap((person) => person.devices);
      let sent = 0;
      for (let i = 0; i < devices.length; i += 100) { // in groups, so a slow push service cannot stall everything
        const results = await Promise.allSettled(devices.slice(i, i + 100).map((device) => webpush.sendNotification(device, payload, { TTL: 6 * 3600, urgency: 'normal', timeout: 8_000 })));
        sent += results.filter((result) => result.status === 'fulfilled').length;
      }
      console.log(`POST ALERT: ${friendsOnly ? 'friends' : 'everyone'}, ${people.length} learners, ${sent} of ${devices.length} devices`); // counts only, never who
      return res.status(200).json({ sent });
    } catch (error) {
      // Out of free reads, say: nobody is alerted rather than someone who blocked the author. The bell still shows the post.
      console.warn('Post alert not sent:', error?.message ?? error);
      return res.status(503).json({ error: 'Could not send the alerts just now.' });
    }
  }

  if (kind === 'like' || kind === 'comment') {
    const postId = String(body.post ?? '');
    const to = String(body.to ?? '');
    const ID = /^[A-Za-z0-9]{6,64}$/;
    if (!ID.test(postId) || !ID.test(to) || to === sender) return res.status(400).json({ error: 'Bad request.' });
    if (tooSoon(`${sender}:${kind}:${postId}:${to}`, 30_000)) return res.status(429).json({ error: 'Slow down.' });
    const post = await feedRead(`posts/${postId}`, token);
    if (!post) return res.status(404).json({ error: 'Post not found.' });
    const [recipient, profile] = await Promise.all([person(to), read(`users/${sender}`, token)]);
    const username = typeof profile?.username === 'string' ? `@${profile.username}` : 'Someone';
    // A friends-only post keeps its words in posts/{id}/private/content (2026-11-10); the sender may open it.
    const words = post.visibility === 'friends' && !post.title && !post.body ? await feedRead(`posts/${postId}/private/content`, token) : null;
    const subject = String(words?.title || words?.body || post.title || post.body || '').slice(0, 100);

    if (kind === 'like') {
      // The like is a document the sender wrote, on a post that belongs to the recipient.
      const like = await feedRead(`posts/${postId}/likes/${sender}`, token, true);
      if (post.authorUid !== to || !like || !(Date.now() - like.__created < FRESH)) return res.status(409).json({ error: 'No new like to announce.' });
      const sent = await deliver(recipient, 'socialEngagement', { title: `${username} liked your post`, body: subject, tag: `like:${postId}`, href: '/' });
      return res.status(200).json({ sent });
    }

    // A comment: the sender's own, new, and the recipient is the post's author or the person replied to.
    const commentId = String(body.comment ?? '');
    if (!ID.test(commentId)) return res.status(400).json({ error: 'Bad request.' });
    const comment = await feedRead(`posts/${postId}/replies/${commentId}`, token, true);
    if (!comment || comment.authorUid !== sender || !(Date.now() - comment.__created < FRESH)) return res.status(409).json({ error: 'No new comment to announce.' });
    const parent = typeof comment.parentId === 'string' && ID.test(comment.parentId) ? await feedRead(`posts/${postId}/replies/${comment.parentId}`, token) : null;
    const isReply = Boolean(parent) && parent.authorUid === to;
    if (!isReply && post.authorUid !== to) return res.status(403).json({ error: 'Not for them.' });
    const text = String(comment.body ?? '').slice(0, 140) || 'Sent a voice comment';
    const sent = await deliver(recipient, 'socialEngagement', { title: isReply ? `${username} replied to you` : `${username} commented on your post`, body: text, tag: `comment:${postId}`, href: '/' });
    return res.status(200).json({ sent });
  }

  if (kind !== 'dm') return res.status(400).json({ error: 'Bad request.' });
  const chatId = String(body.chat ?? '');
  const to = String(body.to ?? '');
  if (!/^[A-Za-z0-9]{6,64}_[A-Za-z0-9]{6,64}$/.test(chatId) || !/^[A-Za-z0-9]{6,64}$/.test(to) || to === sender) return res.status(400).json({ error: 'Bad request.' });

  const chat = await chatRead(`chats/${chatId}`, token);
  const members = Array.isArray(chat?.members) ? chat.members : [];
  if (!members.includes(sender) || !members.includes(to)) return res.status(403).json({ error: 'Not your chat.' });
  if (chat.lastFrom !== sender || !(Date.now() - Number(chat.lastAt) < FRESH)) return res.status(409).json({ error: 'No new message to announce.' });

  const [recipient, username] = await Promise.all([
    personForMessage(to),
    rememberedFor(`name:${sender}`, async () => { const name = (await read(`users/${sender}`, token))?.username; return typeof name === 'string' ? name : null; }),
  ]);
  const text = chat.lastText === 'Voice note' ? 'Sent you a recording' : String(chat.lastText ?? '').slice(0, 140);
  const sent = await deliver(recipient, 'messages', {
    title: username ? `New message from @${username}` : 'New message',
    body: text,
    tag: `chat:${chatId}`,
    href: `/social/message?friend=${encodeURIComponent(sender)}`,
  });
  return res.status(200).json({ sent });
}
