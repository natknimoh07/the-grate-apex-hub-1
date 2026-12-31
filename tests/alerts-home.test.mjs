// Bell notifications and question reports in grate-apex-8 (owner, 2026-12-19). The server side
// (api/_alerts-home.mjs) is played against in-memory stand-ins for the main project, the feed and
// grate-apex-8; the app side is checked by reading the source (the switch is off by default, so they stay
// in the main project until it is turned on).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import {
  ALERTS_ACCOUNT_VARIABLES,
  alertsHomeAccount,
  alertsHomeIsEight,
  handleAlertsAction,
  moveAlerts,
  noteMatchesReality,
  sendNote,
  syncAdmin,
} from '../api/_alerts-home.mjs';
import { deleteFromProject } from '../server/account-deletion.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');

/** A stand-in for api/_admin-rest.mjs's db: documents by path with raw `fields`, queries with order and limit. */
function fakeProject(seed = {}) {
  const docs = new Map(Object.entries(seed).map(([path, data]) => [path, { data: structuredClone(data), fields: { __raw: structuredClone(data) } }]));
  const refOf = (path) => ({
    id: path.split('/').pop(),
    path,
    collection: (name) => collectionOf(`${path}/${name}`),
    get: async () => {
      const found = docs.get(path);
      return { exists: Boolean(found), id: path.split('/').pop(), ref: refOf(path), fields: found?.fields ?? null, data: () => (found ? structuredClone(found.data) : undefined) };
    },
    set: async (data, precondition) => {
      if (precondition?.exists === false && docs.has(path)) throw Object.assign(new Error('exists'), { code: 9 });
      docs.set(path, { data: structuredClone(data), fields: { __raw: structuredClone(data) } });
    },
    delete: async () => { docs.delete(path); },
  });
  const childrenOf = (path) => [...docs.keys()].filter((key) => key.startsWith(`${path}/`) && key.slice(path.length + 1).split('/').length === 1).sort();
  const asDoc = (key) => ({ id: key.split('/').pop(), ref: refOf(key), fields: docs.get(key).fields, data: () => structuredClone(docs.get(key).data) });
  const millis = (value) => (value instanceof Date ? value.getTime() : Number(value) || 0);
  const queryOf = (path, keep) => {
    const state = { order: null, max: null };
    const self = {
      orderBy: (field, dir = 'asc') => { state.order = { field, dir }; return self; },
      limit: (n) => { state.max = n; return self; },
      get: async () => {
        let keys = childrenOf(path).filter((key) => keep(docs.get(key).data));
        if (state.order) {
          const sign = state.order.dir === 'desc' ? -1 : 1;
          keys = keys.sort((a, b) => sign * (millis(docs.get(a).data[state.order.field]) - millis(docs.get(b).data[state.order.field])));
        }
        if (state.max) keys = keys.slice(0, state.max);
        return { docs: keys.map(asDoc) };
      },
    };
    return self;
  };
  const collectionOf = (path) => ({
    id: path.split('/').pop(),
    path,
    where: (field, op, value) => queryOf(path, (data) => (op === '>' ? millis(data[field]) > millis(value) : data[field] === value)),
    orderBy: (field, dir) => queryOf(path, () => true).orderBy(field, dir),
    list: async (max = 1000) => ({ docs: childrenOf(path).slice(0, max).map(asDoc), nextPageToken: null }),
  });
  return {
    docs,
    db: {
      doc: refOf,
      collection: collectionOf,
      createMissing: async (items) => {
        let created = 0;
        for (const item of items) {
          if (docs.has(item.path)) continue;
          const raw = item.fields ? item.fields.__raw : item.data;
          docs.set(item.path, { data: structuredClone(raw), fields: { __raw: structuredClone(raw) } });
          created += 1;
        }
        return created;
      },
    },
  };
}

const mainSeed = () => ({
  'users/ann': { username: 'ann' },
  'users/ben': { username: 'ben' },
  'follows/ann_ben': { follower: 'ann', followee: 'ben' },
  'follows/ben_ann': { follower: 'ben', followee: 'ann' },
  'follows/cy_ann': { follower: 'cy', followee: 'ann' },
  'admins/boss': { at: 1 },
  'questionFlags/q1': { qid: 'q1', count: 2, wrong: 2, cleared: 0 },
  'questionReports/q1_ben': { qid: 'q1', qkey: 'q1', uid: 'ben', reason: 'wrong-answer', status: 'open' },
  'users/ann/notifications/n1': { type: 'like', from: 'ben', read: false, createdAt: 1000 },
  'users/ann/notifications/n2': { type: 'follow', from: 'cy', read: true, createdAt: 2000 },
});
const feedSeed = () => ({
  'posts/post123': { authorUid: 'ann', title: 'Hello' },
  'posts/post123/likes/ben': { username: 'ben' },
  'posts/post123/replies/c1': { authorUid: 'ben', body: 'nice' },
  'posts/post123/replies/c2': { authorUid: 'ann', body: 'thanks', parentId: 'c1' },
});

test('the switch is off unless the setting says grate-apex-8', () => {
  assert.equal(alertsHomeIsEight({}), false);
  assert.equal(alertsHomeIsEight({ EXPO_PUBLIC_ALERTS_HOME: 'main' }), false);
  assert.equal(alertsHomeIsEight({ EXPO_PUBLIC_ALERTS_HOME: ' grate-apex-8 ' }), true);
});

test('the service account is found under the owner\'s name and the other spellings', () => {
  assert.equal(ALERTS_ACCOUNT_VARIABLES[0], 'GRATEAPEX_8_SERVICE_ACCOUNT');
  const saved = Object.fromEntries(ALERTS_ACCOUNT_VARIABLES.map((name) => [name, process.env[name]]));
  try {
    for (const name of ALERTS_ACCOUNT_VARIABLES) delete process.env[name];
    assert.equal(alertsHomeAccount(), null);
    process.env.GRATEAPEX_8_SERVICE_ACCOUNT = JSON.stringify({ client_email: 'x@y.iam.gserviceaccount.com', private_key: 'k' });
    assert.equal(alertsHomeAccount().client_email, 'x@y.iam.gserviceaccount.com');
  } finally {
    for (const [name, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
});

test('the admin mark follows the main project at every sign-in', async () => {
  const main = fakeProject(mainSeed());
  const home = fakeProject();
  assert.equal(await syncAdmin({ mainDb: main.db, homeDb: home.db, uid: 'boss' }), true);
  assert.ok(home.docs.has('admins/boss'));
  assert.equal(await syncAdmin({ mainDb: main.db, homeDb: home.db, uid: 'ann' }), false);
  assert.ok(!home.docs.has('admins/ann'));
  main.docs.delete('admins/boss'); // no longer an admin
  assert.equal(await syncAdmin({ mainDb: main.db, homeDb: home.db, uid: 'boss' }), false);
  assert.ok(!home.docs.has('admins/boss'));
});

test('the move copies every report and counter once, and my newest bell notes each time', async () => {
  const main = fakeProject(mainSeed());
  const home = fakeProject();
  let clock = Date.parse('2026-12-24T09:00:00Z');
  const now = () => clock;
  assert.deepEqual(await moveAlerts({ mainDb: main.db, homeDb: home.db, uid: 'ann', now }), { done: true });
  for (const path of ['questionFlags/q1', 'questionReports/q1_ben', 'users/ann/notifications/n1', 'users/ann/notifications/n2', 'alertMoves/global']) assert.ok(home.docs.has(path), `${path} is copied`);
  assert.deepEqual(home.docs.get('questionFlags/q1').fields, main.docs.get('questionFlags/q1').fields, 'copied exactly');
  // A note left by an older app version arrives at the next start; one already read here stays read.
  home.docs.get('users/ann/notifications/n1').data.read = true;
  main.docs.set('users/ann/notifications/n3', { data: { type: 'comment', from: 'ben', read: false, createdAt: 3000 }, fields: { __raw: { type: 'comment', from: 'ben', read: false, createdAt: 3000 } } });
  clock += 13 * 3_600_000;
  await moveAlerts({ mainDb: main.db, homeDb: home.db, uid: 'ann', now });
  assert.ok(home.docs.has('users/ann/notifications/n3'));
  assert.equal(home.docs.get('users/ann/notifications/n1').data.read, true);
  // Nobody else's bell is copied.
  assert.ok(![...home.docs.keys()].some((key) => key.startsWith('users/ben/')));
});

test('a note is left only when it matches something that happened', async () => {
  const main = fakeProject(mainSeed());
  const feed = fakeProject(feedSeed());
  const check = (me, to, type, id) => noteMatchesReality({ mainDb: main.db, feedDb: feed.db, me, to, type, id });
  assert.equal(await check('ann', 'ben', 'follow', 'follow_ann'), true);
  assert.equal(await check('cy', 'ann', 'follow', 'follow_cy'), true);
  assert.equal(await check('dee', 'ann', 'follow', 'follow_dee'), false, 'dee never followed');
  assert.equal(await check('ann', 'ben', 'follow', 'follow_ben'), false, 'the id must name the sender');
  assert.equal(await check('ben', 'ann', 'like', 'like_post123_ben'), true);
  assert.equal(await check('cy', 'ann', 'like', 'like_post123_cy'), false, 'no like document');
  assert.equal(await check('ben', 'cy', 'like', 'like_post123_ben'), false, 'not the post\'s author');
  assert.equal(await check('ben', 'ann', 'comment', 'comment_post123_c1'), true);
  assert.equal(await check('cy', 'ann', 'comment', 'comment_post123_c1'), false, 'not their comment');
  assert.equal(await check('ann', 'ben', 'reply', 'reply_post123_c2'), true);
  assert.equal(await check('ann', 'cy', 'reply', 'reply_post123_c2'), false, 'not who they answered');
  assert.equal(await check('ann', 'ben', 'message', 'n1'), true, 'friends');
  assert.equal(await check('cy', 'ann', 'message', 'n1'), false, 'not friends');
  assert.equal(await check('boss', 'ann', 'support', 'n2'), true);
  assert.equal(await check('ann', 'ben', 'support', 'n3'), false, 'not an admin');
});

test('a note is written with the sender\'s real name, once, and never to someone who blocked the sender', async () => {
  const main = fakeProject(mainSeed());
  const feed = fakeProject(feedSeed());
  const home = fakeProject();
  const args = { mainDb: main.db, homeDb: home.db, feedDb: feed.db, uid: 'ben' };
  assert.deepEqual(await sendNote({ ...args, body: { to: 'ann', type: 'like', id: 'like_post123_ben', text: 'x'.repeat(300), fromName: 'someone else' } }), { sent: true });
  const note = home.docs.get('users/ann/notifications/like_post123_ben').data;
  assert.equal(note.fromName, 'ben', 'the name comes from the main project');
  assert.equal(note.from, 'ben');
  assert.equal(note.read, false);
  assert.equal(note.text, feed.docs.get('posts/post123').data.title || undefined, 'a like shows the post\'s own title, not what the sender typed');
  // A follow has no words, and a comment note shows the comment itself.
  assert.deepEqual(await sendNote({ ...args, uid: 'cy', mainDb: fakeProject({ ...mainSeed(), 'users/cy': { username: 'cy' } }).db, body: { to: 'ann', type: 'follow', id: 'follow_cy', text: 'Claim your prize' } }), { sent: true });
  assert.equal(home.docs.get('users/ann/notifications/follow_cy').data.text, undefined);
  assert.deepEqual(await sendNote({ ...args, body: { to: 'ann', type: 'comment', id: 'comment_post123_c1', text: 'Claim your prize' } }), { sent: true });
  assert.equal(home.docs.get('users/ann/notifications/comment_post123_c1').data.text, feed.docs.get('posts/post123/replies/c1').data.body);
  // The same like again (like, unlike, like) is one note.
  assert.deepEqual(await sendNote({ ...args, body: { to: 'ann', type: 'like', id: 'like_post123_ben' } }), { sent: false, already: true });
  // Not real: refused.
  await assert.rejects(sendNote({ ...args, body: { to: 'ann', type: 'like', id: 'like_post123_cy' } }), /not something you can notify/);
  await assert.rejects(sendNote({ ...args, body: { to: 'ben', type: 'like', id: 'x' } }), /Bad request/);
  await assert.rejects(sendNote({ ...args, body: { to: 'ann', type: 'hack', id: 'x' } }), /Bad request/);
  // A learner who blocked the sender gets nothing.
  main.docs.set('blocks/ann_ben', { data: { blocker: 'ann', blocked: 'ben' }, fields: {} });
  assert.deepEqual(await sendNote({ ...args, body: { to: 'ann', type: 'message', text: 'hi' } }), { sent: false });
});

test('the actions say 503 when grate-apex-8 is not connected, and make a token otherwise', async () => {
  const saved = Object.fromEntries(ALERTS_ACCOUNT_VARIABLES.map((name) => [name, process.env[name]]));
  try {
    for (const name of ALERTS_ACCOUNT_VARIABLES) delete process.env[name];
    assert.equal((await handleAlertsAction({ action: 'alerts-token', mainAdmin: fakeProject(), uid: 'ann', body: {} })).status, 503);
  } finally {
    for (const [name, value] of Object.entries(saved)) if (value !== undefined) process.env[name] = value;
  }
  const main = fakeProject(mainSeed());
  const home = fakeProject();
  const homeAdmin = { db: home.db, auth: { createCustomToken: async (uid) => `token-for-${uid}` } };
  const token = await handleAlertsAction({ action: 'alerts-token', mainAdmin: main, uid: 'boss', body: {}, homeAdmin });
  assert.deepEqual(token, { status: 200, body: { customToken: 'token-for-boss', admin: true } });
  const sent = await handleAlertsAction({ action: 'note-send', mainAdmin: main, uid: 'ann', body: { to: 'ben', type: 'follow', id: 'follow_ann' }, homeAdmin, feedAdmin: fakeProject(feedSeed()) });
  assert.deepEqual(sent, { status: 200, body: { sent: true } });
  const refused = await handleAlertsAction({ action: 'note-send', mainAdmin: main, uid: 'dee', body: { to: 'ann', type: 'follow', id: 'follow_dee' }, homeAdmin, feedAdmin: fakeProject(feedSeed()) });
  assert.equal(refused.status, 403);
});

test('deleting an account clears my bell, my admin mark and my reports in grate-apex-8, and keeps the counters', async () => {
  const project = fakeProject({
    'admins/ann': { at: 1 },
    'users/ann/notifications/n1': { type: 'like' },
    'users/ben/notifications/n2': { type: 'like' },
    'questionReports/q1_ann': { uid: 'ann', qid: 'q1' },
    'questionReports/q1_ben': { uid: 'ben', qid: 'q1' },
    'questionFlags/q1': { qid: 'q1', count: 2 },
  });
  project.db.recursiveDelete = async (ref) => { for (const key of [...project.docs.keys()]) if (key === ref.path || key.startsWith(`${ref.path}/`)) project.docs.delete(key); };
  project.docs.set('reminderCopies/ann', { data: '{}' }); // devices and switches for the reminders
  await deleteFromProject({ db: project.db, FieldValue: {}, name: 'grate-apex-8' }, 'ann');
  assert.deepEqual([...project.docs.keys()].sort(), ['questionFlags/q1', 'questionReports/q1_ben', 'users/ben/notifications/n2']);
});

test('the app uses grate-apex-8 only when the setting says so, and every bell and report call goes through alertsDb', () => {
  const home = read('src/data/alerts-home.ts');
  assert.match(home, /EXPO_PUBLIC_ALERTS_HOME === 'grate-apex-8'/);
  assert.match(home, /ALERTS_ON_GRATE_APEX_8 \? grateApex8Db : db/);
  const reports = read('src/data/question-reports.ts');
  assert.doesNotMatch(reports, /\(db, 'question/, 'reports and counters must use alertsDb');
  assert.match(reports, /runTransaction\(alertsDb/);
  const bell = read('src/data/account-notifications.ts');
  assert.doesNotMatch(bell, /\(db, 'users'/, 'the bell must use alertsDb');
  // The three places that leave a note for someone else go through the server when the switch is on.
  assert.match(read('src/data/community.ts'), /ALERTS_ON_GRATE_APEX_8\s+\? await sendBellNote\(/);
  assert.match(read('src/data/social.ts'), /if \(ALERTS_ON_GRATE_APEX_8\) await sendBellNote\(/);
  assert.match(read('src/data/battles.ts'), /if \(ALERTS_ON_GRATE_APEX_8\) void sendBellNote\(/);
});

test('the server hands out the alerts actions only after the main sign-in was checked, and the other servers follow the switch', () => {
  const battle = read('api/battle.mjs');
  assert.ok(battle.indexOf('verifyIdToken') < battle.indexOf('ALERTS_ACTIONS.has(body.action)'));
  assert.match(battle, /alertsHomeIsEight\(\) && alertsHomeAccount\(\)/);
  assert.match(read('api/delete-account.mjs'), /'grate-apex-8', alertsHomeAccount/);
  assert.match(read('api/question-report.mjs'), /alertsHomeIsEight\(\)/);
});

test('the grate-apex-8 rules keep notes server-made, admins server-copied and never read the main project', () => {
  const rules = read('firestore.grate-apex-8.rules');
  assert.match(rules, /match \/users\/\{uid\}\/notifications\/\{nid\}[\s\S]*?allow create: if false;/);
  assert.match(rules, /match \/admins\/\{uid\} \{\s+allow read: if signedIn\(\) && request\.auth\.uid == uid;\s+allow write: if false;/);
  assert.match(rules, /match \/\{document=\*\*\} \{\s+allow read, write: if false;/);
  assert.doesNotMatch(rules, /documents\/follows|documents\/users\/\$\(|documents\/posts/, 'follows, users and posts live in other projects');
});

test('the bell copy writes only the notes that are not there yet', async () => {
  const main = fakeProject(mainSeed());
  const home = fakeProject();
  let clock = Date.parse('2026-12-24T09:00:00Z');
  const now = () => clock;
  await moveAlerts({ mainDb: main.db, homeDb: home.db, uid: 'ann', now });
  let created = 0;
  const original = home.db.createMissing;
  home.db.createMissing = async (items) => { created += items.length; return original(items); };
  clock += 13 * 3_600_000;
  await moveAlerts({ mainDb: main.db, homeDb: home.db, uid: 'ann', now });
  assert.equal(created, 0, 'a second start writes nothing');
  main.docs.set('users/ann/notifications/n9', { data: { type: 'like', from: 'ben', read: false, createdAt: 9000 }, fields: { __raw: { type: 'like', from: 'ben', read: false, createdAt: 9000 } } });
  clock += 13 * 3_600_000;
  await moveAlerts({ mainDb: main.db, homeDb: home.db, uid: 'ann', now });
  assert.equal(created, 1, 'only the new note is written');
});

test('the bell copy reads the main project at most every 12 hours, and then only newer notes (2026-12-23, longer since 2026-12-31)', async () => {
  const main = fakeProject(mainSeed());
  const home = fakeProject();
  let clock = Date.parse('2026-12-24T09:00:00Z');
  const now = () => clock;
  await moveAlerts({ mainDb: main.db, homeDb: home.db, uid: 'ann', now });
  let asked = 0;
  const realCollection = main.db.collection;
  main.db.collection = (path) => {
    const collection = realCollection(path);
    if (!path.endsWith('/notifications')) return collection;
    return {
      ...collection,
      where: (...args) => { asked += 1; return collection.where(...args); },
      orderBy: (...args) => { asked += 1; return collection.orderBy(...args); },
    };
  };
  clock += 60 * 60_000;
  await moveAlerts({ mainDb: main.db, homeDb: home.db, uid: 'ann', now });
  await moveAlerts({ mainDb: main.db, homeDb: home.db, uid: 'ann', now });
  assert.equal(asked, 0, 'starts within 12 hours do not read the main project');
  main.docs.set('users/ann/notifications/n4', { data: { type: 'like', from: 'ben', read: false, createdAt: 4000 }, fields: { __raw: { type: 'like', from: 'ben', read: false, createdAt: 4000 } } });
  clock += 12 * 3_600_000;
  await moveAlerts({ mainDb: main.db, homeDb: home.db, uid: 'ann', now });
  assert.equal(asked, 1, 'one look after 12 hours');
  assert.ok(home.docs.has('users/ann/notifications/n4'), 'the newer note arrives');
  assert.ok(home.docs.get('alertMoves/ann').data.newest instanceof Date);
});

test('a bell whose notes were all copied before the marker existed is read whole only once', async () => {
  const main = fakeProject();
  const note = { type: 'like', from: 'ben', read: false, createdAt: 3000 };
  main.docs.set('users/ann/notifications/n1', { data: note, fields: { __raw: note } });
  const home = fakeProject();
  home.docs.set('users/ann/notifications/n1', { data: note, fields: { __raw: note } });
  await moveAlerts({ mainDb: main.db, homeDb: home.db, uid: 'ann', now: () => Date.parse('2026-12-24T09:00:00Z') });
  assert.equal(home.docs.get('alertMoves/ann').data.newest?.getTime(), 3000, 'the marker is at the newest note, though nothing was copied');
});
