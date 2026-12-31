// The day's reminders (api/reminders.mjs?job=slots) against a small in-memory database: a late run sends the
// slot that was missed, nothing goes out twice, and when the database cannot be read or written nothing is sent.
import assert from 'node:assert/strict';
import { generateKeyPairSync } from 'node:crypto';
import { after, beforeEach, test } from 'node:test';

import { decodeJwt } from 'jose';
import webpush from 'web-push';

import { dueSlot, openSlotKeys, recentSlotKeys, slotClock } from '../api/_push-logic.mjs';
import handler from '../api/reminders.mjs';

const real = { fetch: globalThis.fetch, now: Date.now, send: webpush.sendNotification, vapid: webpush.setVapidDetails, env: { ...process.env } };
after(() => {
  globalThis.fetch = real.fetch;
  Date.now = real.now;
  webpush.sendNotification = real.send;
  webpush.setVapidDetails = real.vapid;
  process.env = real.env;
});

const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048, privateKeyEncoding: { type: 'pkcs8', format: 'pem' }, publicKeyEncoding: { type: 'spki', format: 'pem' } });
Object.assign(process.env, {
  CRON_SECRET: 'test', VAPID_PUBLIC_KEY: 'x', VAPID_PRIVATE_KEY: 'x',
  FIREBASE_SERVICE_ACCOUNT: JSON.stringify({ client_email: 'test@example.com', private_key: privateKey }),
  GRATEAPEX_8_SERVICE_ACCOUNT: JSON.stringify({ project_id: 'grate-apex-8', client_email: 'eight@example.com', private_key: privateKey }),
  LIVE_QUIZ_FIREBASE_SERVICE_ACCOUNT: JSON.stringify({ project_id: 'grate-apex-live', client_email: 'live@example.com', private_key: privateKey }),
});

const encode = (value) =>
  value === null ? { nullValue: null }
  : typeof value === 'string' ? { stringValue: value }
  : typeof value === 'boolean' ? { booleanValue: value }
  : typeof value === 'number' ? { integerValue: String(value) }
  : Array.isArray(value) ? { arrayValue: { values: value.map(encode) } }
  : { mapValue: { fields: Object.fromEntries(Object.entries(value).map(([key, item]) => [key, encode(item)])) } };
const fieldsFor = (data) => encode(data).mapValue.fields;

let docs; // path → plain data in the main project; 'live:' in front for grate-apex-live, 'eight:' for grate-apex-8
let state; // { fields, version } of systemStatus/pushSlots in grate-apex-8 (the main project when that is not set up)
let mainState; // what the main project wrote down before the slots moved to grate-apex-8
let commits; // how many copies of devices were written, each time
let sent; // titles, in order
let calls;
let reads = []; // documents of the main project read by id
let hooks; // { read, query, live, write, main, ticks }: a status to answer with instead, or a function run first (`main` refuses every read there)

const device = (id, extra = {}) => ({ endpoint: `https://fcm.googleapis.com/${id}`, keys: { p256dh: 'p', auth: 'a' }, ...extra });
/**
 * A learner as they are since 2026-12-13: study records in grate-apex-live, and in the main project an old copy that
 * stopped changing the day they moved. `moved: false` is a learner whose records are still in the main project.
 */
function learner(id, { tz = 0, hour, lastActivityDate = '2026-12-23', prefs = {}, streak = 0, moved = true, ...rest } = {}) {
  if (moved) docs.set(`live:xpLedgers/${id}`, { streak, lastActivityDate, ...rest });
  docs.set(`progress/${id}`, moved ? { streak: 1, lastActivityDate: '2026-12-13', synced: {} } : { streak, lastActivityDate, synced: {}, ...rest });
  docs.set(`users/${id}`, { preferences: { notification_preferences: prefs } });
  docs.set(`pushDevices/${id}`, { webPush: [device(id, { tz, ...(hour === undefined ? {} : { hour }) })] });
}

beforeEach(() => {
  docs = new Map();
  state = null;
  mainState = null;
  commits = [];
  sent = [];
  calls = 0;
  hooks = {};
});

webpush.setVapidDetails = () => {};
// Reminders are in pidgin on half of the days (tests/two-voices.test.mjs). These tests are about which one is
// sent and when, so both wordings are noted under the English title.
const SAME_REMINDER = [
  [/^Chale, how far\? 👋$/, 'Have you done your Daily 10?'],
  [/^(\d+) topics dey wait for review 🧠$/, '$1 topics are due for review'],
  [/^Your weakest 20 dey wait 🎯$/, 'Have you practised your weakest 20?'],
  [/^Your (\d+)-day streak 🔥$/, 'Your $1-day streak is at risk'],
  [/^You stamp your friend today anaa\? 👀$/, 'Have you stamped a friend today?'],
];
webpush.sendNotification = async (to, payload) => {
  const title = SAME_REMINDER.reduce((text, [pidgin, english]) => text.replace(pidgin, english), JSON.parse(payload).title);
  sent.push(`${to.endpoint.split('/').pop()}: ${title}`);
};

const answer = (status, body) => ({ ok: status < 300, status, json: async () => body, text: async () => JSON.stringify(body) });
const hooked = (kind) => (typeof hooks[kind] === 'function' ? hooks[kind]() : hooks[kind]);
globalThis.fetch = async (url, init = {}) => {
  const address = new URL(String(url));
  if (address.hostname === 'oauth2.googleapis.com') return answer(200, { access_token: { live: 'live-token', eight: 'eight-token' }[decodeJwt(init.body.get('assertion')).iss.split('@')[0]] ?? 'token' });
  assert.equal(address.hostname, 'firestore.googleapis.com');
  calls += 1;
  const project = address.pathname.split('/')[3];
  const live = { 'grate-apex-live': 'live:', 'grate-apex-8': 'eight:', 'grate-apex': '' }[project];
  assert.equal(init.headers.authorization, `Bearer ${live ? live.replace(':', '-token') : 'token'}`, 'each project is read with its own account');
  const name = (path) => `projects/${project}/databases/(default)/documents/${path}`;
  if (!live && init.method !== 'PATCH' && hooked('main')) return answer(hooked('main'), {});
  if (address.pathname.endsWith('/systemStatus/pushSlots')) {
    if (!live && process.env.GRATEAPEX_8_SERVICE_ACCOUNT) {
      assert.notEqual(init.method, 'PATCH', 'the main project is no longer written to');
      return mainState ? answer(200, { name: name('systemStatus/pushSlots'), fields: fieldsFor(mainState), updateTime: 'main' }) : answer(404, {});
    }
    if (init.method !== 'PATCH') {
      const status = hooked('read');
      if (status) return answer(status, {});
      return state ? answer(200, { name: name('systemStatus/pushSlots'), fields: { ...state.fields }, updateTime: `v${state.version}` }) : answer(404, {});
    }
    const status = hooked('write');
    if (status) return answer(status, {});
    const wanted = address.searchParams.get('currentDocument.updateTime');
    if (wanted && wanted !== `v${state?.version}`) return answer(400, {});
    if (address.searchParams.get('currentDocument.exists') === 'false' && state) return answer(409, {});
    state = { fields: { ...state?.fields, ...JSON.parse(init.body).fields }, version: (state?.version ?? 0) + 1 };
    return answer(200, {});
  }
  if (address.pathname.endsWith(':runQuery')) {
    const status = hooked(live ? 'live' : 'query');
    if (status) return answer(status, {});
    const { from: [{ collectionId }], where: { fieldFilter: { field, value } }, select } = JSON.parse(init.body).structuredQuery;
    const parent = address.pathname.split('/documents')[1].replace(':runQuery', '').replace(/^\//, '');
    const prefix = `${live}${parent ? `${parent}/` : ''}${collectionId}/`;
    const since = value.stringValue ?? Number(value.integerValue);
    const wanted = select.fields.map((item) => item.fieldPath);
    return answer(200, [...docs]
      .filter(([path, data]) => path.startsWith(prefix) && !path.slice(prefix.length).includes('/') && data[field.fieldPath] >= since)
      .map(([path, data]) => ({ document: { name: name(path.replace('live:', '')), fields: fieldsFor(Object.fromEntries(Object.entries(data).filter(([key]) => wanted.includes(key)))) } })));
  }
  if (address.pathname.endsWith(':commit')) {
    assert.equal(live, 'eight:');
    const { writes } = JSON.parse(init.body);
    commits.push(writes.length);
    for (const { update } of writes) docs.set(`eight:${update.name.split('/documents/')[1]}`, { data: update.fields.data.stringValue });
    return answer(200, {});
  }
  if (address.pathname.endsWith(':batchGet')) {
    if (hooks.ticks && JSON.parse(init.body).documents[0].includes('/progress/')) return answer(hooks.ticks, {});
    return answer(200, JSON.parse(init.body).documents.map((full) => {
      const path = full.split('/documents/')[1];
      if (!live) reads.push(path);
      return docs.has(live + path) ? { found: { name: full, fields: fieldsFor(docs.get(live + path)) } } : { missing: full };
    }));
  }
  if (init.method === 'PATCH') return answer(200, {}); // markPush
  throw new Error(`Unexpected request ${address.pathname}`);
};

async function run(at, query = {}) {
  Date.now = () => Date.parse(at);
  let status = 0;
  let body;
  const res = { status(code) { status = code; return this; }, json(value) { body = value; return this; } };
  await handler({ headers: { authorization: 'Bearer test' }, query: { job: 'slots', ...query } }, res);
  Date.now = real.now;
  return { status, ...body };
}

test('a late run sends the slot that was missed, for up to three hours and never at night', () => {
  assert.equal(dueSlot(7), null);
  assert.deepEqual([8, 9, 11].map((hour) => dueSlot(hour)?.slot), ['morning', 'morning', 'morning']);
  assert.equal(dueSlot(12), null, 'too late for the morning one');
  assert.equal(dueSlot(14).slot, 'midday');
  assert.equal(dueSlot(19).slot, 'afternoon');
  assert.equal(dueSlot(20).slot, 'evening', 'the newest slot wins');
  assert.equal(dueSlot(21).slot, 'evening');
  assert.equal(dueSlot(22), null);
  assert.deepEqual(dueSlot(22, 22), { slot: 'evening', start: 22 }, 'a chosen later hour still works');
  assert.equal(dueSlot(23, 22), null);
  assert.equal(dueSlot(0), null);
});

test('the slots open now are named by day, zone and hour, and old ones are forgotten', () => {
  const now = Date.parse('2026-12-24T20:10:00Z');
  assert.deepEqual(openSlotKeys(now, [0, 360]), ['2026-12-24|0|17', '2026-12-24|0|20', '2026-12-24|360|13']);
  assert.deepEqual(openSlotKeys(Date.parse('2026-12-24T03:00:00Z'), [0]), []);
  assert.deepEqual(recentSlotKeys(['2026-12-20|0|8', '2026-12-23|0|8', 7], now), ['2026-12-23|0|8']);
});

test('each slot is sent once: on time, or by the next run when the first was missed', async () => {
  learner('ama');
  const first = await run('2026-12-24T08:35:00Z', { via: 'vercel-8' });
  assert.equal(first.slots.pushes, 1);
  await run('2026-12-24T08:37:00Z');
  await run('2026-12-24T10:20:00Z');
  assert.deepEqual(sent, ['ama: Have you done your Daily 10?']);
  await run('2026-12-24T19:08:00Z'); // GitHub's late run: the 17:00 one was missed
  await run('2026-12-24T20:01:00Z');
  await run('2026-12-24T21:40:00Z');
  assert.deepEqual(sent.slice(1), ['ama: Have you practised your weakest 20?', 'ama: Have you stamped a friend today?']);
  await run('2026-12-25T08:35:00Z');
  assert.equal(sent.length, 4, 'and again the next day');
});

test('a run with nothing to send reads one document', async () => {
  learner('ama');
  await run('2026-12-24T08:35:00Z');
  for (const at of ['2026-12-24T08:37:00Z', '2026-12-24T12:07:00Z']) {
    calls = 0;
    await run(at);
    assert.equal(calls, 1);
  }
});

test('learners in other time zones and with their own evening hour get theirs', async () => {
  learner('ama');
  learner('kofi', { tz: 360 });
  learner('esi', { hour: 21 });
  await run('2026-12-24T08:35:00Z'); // Ghana's morning; the run also learns the zones and hours
  assert.deepEqual(sent.map((line) => line.split(':')[0]), ['ama', 'esi']);
  await run('2026-12-24T14:37:00Z'); // 08:37 for Kofi
  assert.equal(sent.at(-1), 'kofi: Have you done your Daily 10?');
  await run('2026-12-24T17:00:00Z');
  sent.length = 0;
  await run('2026-12-24T20:05:00Z');
  assert.deepEqual(sent, ['ama: Have you stamped a friend today?'], 'Esi chose 21:00');
  await run('2026-12-24T21:05:00Z');
  assert.equal(sent.at(-1), 'esi: Have you stamped a friend today?');
  assert.equal(sent.length, 2);
});

test('two runs at the same moment send one reminder', async () => {
  learner('ama');
  await run('2026-12-24T03:00:00Z', { job: undefined }); // a daily run, so the state exists
  let other = null;
  hooks.write = () => {
    if (other) return 0;
    other = 'busy';
    // Another run writes the same slot down after this one read the state.
    state = { fields: { ...state.fields, ...fieldsFor({ sentSlots: ['2026-12-24|0|8'] }) }, version: state.version + 1 };
    return 0;
  };
  const report = await run('2026-12-24T08:35:00Z');
  assert.equal(report.slots.skipped, 'another run sent these');
  assert.deepEqual(sent, []);
});

test('no free reads or writes left: nothing is sent, and a later run catches up', async () => {
  learner('ama');
  hooks.query = 429;
  assert.equal((await run('2026-12-24T08:35:00Z')).status, 500);
  hooks = { live: 429 };
  assert.equal((await run('2026-12-24T08:36:00Z')).status, 500, 'nor while grate-apex-live cannot be read');
  hooks = { read: 429 };
  assert.equal((await run('2026-12-24T08:37:00Z')).status, 500);
  hooks = { write: 429 };
  assert.equal((await run('2026-12-24T09:07:00Z')).status, 500);
  assert.deepEqual(sent, []);
  hooks = {};
  await run('2026-12-24T10:07:00Z');
  assert.equal(sent.length, 1);
});

test('a dry run counts and changes nothing', async () => {
  learner('ama');
  const report = await run('2026-12-24T08:35:00Z', { dry: '1' });
  assert.equal(report.slots.learners, 1);
  assert.equal(report.slots.pushes, 0);
  assert.equal(state, null);
});

test('every run writes one log line: counts or the reason it failed, never who', async () => {
  learner('ama');
  const lines = [];
  const kept = { log: console.log, error: console.error };
  console.log = (line) => lines.push(String(line));
  console.error = (line) => lines.push(String(line));
  try {
    await run('2026-12-24T17:05:00Z', { via: 'vercel-17' });
    hooks = { read: 429 };
    await run('2026-12-24T20:05:00Z');
  } finally {
    Object.assign(console, kept);
  }
  assert.equal(lines.length, 2);
  assert.match(lines[0], /^REMINDERS \(slots, vercel\): .*"learners":1,"pushes":1/);
  assert.match(lines[1], /^REMINDERS failed \(slots, github\): .*429/);
  assert.ok(!lines.join().includes('ama'));
});

test('the morning reminder waits for 08:30, however early in the hour a run starts', async () => {
  assert.equal(slotClock(Date.parse('2026-12-24T08:29:59Z')).hour, 7);
  assert.equal(slotClock(Date.parse('2026-12-24T08:30:00Z')).hour, 8);
  assert.equal(slotClock(Date.parse('2026-12-24T13:05:00Z')).hour, 13, 'the other slots open on the hour');
  assert.deepEqual(openSlotKeys(Date.parse('2026-12-24T08:29:00Z'), [0]), []);
  learner('ama');
  learner('ravi', { tz: -330 }); // UTC+5:30
  await run('2026-12-24T02:45:00Z'); // 08:15 for Ravi
  await run('2026-12-24T08:01:00Z', { via: 'vercel-8' });
  assert.deepEqual(sent.filter((line) => line.startsWith('ama')), []);
  await run('2026-12-24T08:31:00Z');
  await run('2026-12-24T09:20:00Z', { via: 'vercel-8-again' });
  assert.deepEqual(sent.filter((line) => line.startsWith('ama')), ['ama: Have you done your Daily 10?'], 'sent once');
});

// 2026-12-24: the 13:00 run checked 51 learners and reached none, because it read the main project's old copies.
test('reminders use the records in grate-apex-live, not the old copies in the main project', async () => {
  const due = (n) => Array.from({ length: n }, () => ({ dueAt: Date.parse('2026-12-23T00:00:00Z') }));
  learner('ama', { streak: 5, reviewSchedule: due(4) });
  docs.get('progress/ama').reviewSchedule = due(40); // the old copy's count must not be used
  learner('kofi', { streak: 3, reviewSchedule: due(6), moved: false }); // not moved yet
  docs.set('live:xpLedgers/kofi', { streak: 9, lastActivityDate: '2026-12-11', reviewSchedule: due(30) }); // an early copy
  learner('esi', { lastActivityDate: '2026-12-01' }); // away for weeks
  await run('2026-12-24T13:42:00Z');
  assert.deepEqual(sent.sort(), ['ama: 4 topics are due for review', 'kofi: 6 topics are due for review']);
  sent.length = 0;
  await run('2026-12-24T20:05:00Z');
  assert.deepEqual(sent.sort(), ['ama: Your 5-day streak is at risk', 'kofi: Your 3-day streak is at risk']);
});

test('quest ticks are still read from the main project', async () => {
  learner('ama');
  docs.get('progress/ama').synced = { quests: { day: '2026-12-24', done: ['daily'] } };
  await run('2026-12-24T08:35:00Z');
  assert.deepEqual(sent, []);
});

// 2026-12-24: the 17:00 run failed because the main project had no free reads left.
test('with the main project out of reads, reminders still go out from the copy in grate-apex-8', async () => {
  learner('ama', { streak: 5, lastActivityDate: '2026-12-24' });
  learner('kofi', { streak: 3 });
  learner('esi', { prefs: { learningReminders: false } });
  learner('yaw', { moved: false });
  await run('2026-12-24T08:35:00Z');
  assert.equal(sent.length, 3, 'Esi switched these off');
  assert.deepEqual(commits, [4]);
  sent.length = 0;
  hooks = { main: 429 };
  const report = await run('2026-12-24T17:55:00Z', { via: 'vercel-17' });
  assert.equal(report.status, 200);
  assert.equal(report.slots.mainOut, true);
  assert.deepEqual(sent.sort(), ['ama: Have you practised your weakest 20?', 'kofi: Have you practised your weakest 20?']);
  await run('2026-12-24T18:10:00Z');
  hooks = {};
  await run('2026-12-24T18:40:00Z');
  assert.equal(sent.length, 2, 'sent once, also when the main project is back');
  sent.length = 0;
  hooks = { main: 429 };
  await run('2026-12-24T20:05:00Z');
  assert.deepEqual(sent.sort(), ['ama: Have you stamped a friend today?', 'kofi: Your 3-day streak is at risk']);
});

test('the copy is written only when something changed, and an old one is not used', async () => {
  learner('ama');
  learner('kofi');
  await run('2026-12-24T08:35:00Z');
  await run('2026-12-24T13:05:00Z');
  assert.deepEqual(commits, [2]);
  docs.get('users/ama').preferences.notification_preferences.learningReminders = false;
  await run('2026-12-24T17:05:00Z');
  assert.deepEqual(commits, [2, 1]);
  sent.length = 0;
  hooks = { main: 429 };
  await run('2026-12-25T08:35:00Z');
  assert.deepEqual(sent, ['kofi: Have you done your Daily 10?'], 'the switch Ama turned off is respected');
  assert.equal((await run('2026-12-26T20:05:00Z')).status, 500, 'more than two days old');
  assert.equal(sent.length, 1);
});

// 2026-12-31: every run read every active learner's profile and devices in the main project again.
test('after the morning run, only learners with a device are read in the main project', async () => {
  for (let i = 0; i < 30; i++) {
    learner(`quiet${i}`);
    docs.delete(`pushDevices/quiet${i}`);
  }
  learner('ama');
  await run('2026-12-24T08:35:00Z');
  reads = [];
  learner('new');
  await run('2026-12-24T17:05:00Z');
  assert.deepEqual(reads.filter((path) => /^(users|pushDevices)\//.test(path)).sort(), ['pushDevices/new', 'users/ama', 'users/new']);
  assert.deepEqual(sent.slice(1).sort(), ['ama: Have you practised your weakest 20?', 'new: Have you practised your weakest 20?']);
  reads = [];
  await run('2026-12-25T08:35:00Z');
  assert.ok(reads.includes('pushDevices/quiet0'), 'everyone is looked at again the next morning');
});

test('without a copy, or when grate-apex-live is also out, nothing is sent and nothing is ticked off', async () => {
  learner('ama');
  mainState = { sentSlots: [] };
  hooks = { main: 429 };
  assert.equal((await run('2026-12-24T08:35:00Z')).status, 500, 'nothing known yet');
  assert.equal(state, null);
  hooks = {};
  await run('2026-12-24T08:40:00Z');
  hooks = { main: 429, live: 429 };
  assert.equal((await run('2026-12-24T13:05:00Z')).status, 500);
  hooks = { main: 403 };
  assert.equal((await run('2026-12-24T17:05:00Z')).status, 500, 'a refused key is a fault to fix, not a day without reads');
  assert.equal(sent.length, 1);
});

test('the reads running out half-way, at the quest ticks, does not stop the run', async () => {
  learner('ama');
  hooks = { ticks: 429 };
  assert.equal((await run('2026-12-24T08:35:00Z')).status, 200);
  assert.equal(sent.length, 1);
});

test('what the main project had sent is taken over, by a slot run or by the daily run', async () => {
  for (const job of ['slots', undefined]) {
    state = null;
    learner('ama');
    mainState = { sentSlots: ['2026-12-24|0|17'], zones: [0] };
    await run('2026-12-24T18:05:00Z', { job });
    await run('2026-12-24T18:10:00Z');
    assert.deepEqual(sent, []);
    await run('2026-12-24T20:05:00Z');
    assert.equal(sent.length, 1);
    sent.length = 0;
  }
});

test('without grate-apex-8 set up everything stays in the main project', async () => {
  const kept = process.env.GRATEAPEX_8_SERVICE_ACCOUNT;
  delete process.env.GRATEAPEX_8_SERVICE_ACCOUNT;
  try {
    learner('ama');
    await run('2026-12-24T08:35:00Z');
    await run('2026-12-24T09:05:00Z');
    assert.equal(sent.length, 1);
    assert.deepEqual(commits, []);
    hooks = { main: 429 };
    assert.equal((await run('2026-12-24T13:05:00Z')).status, 500);
  } finally {
    process.env.GRATEAPEX_8_SERVICE_ACCOUNT = kept;
  }
});

test('Sunday\'s summary counts the week in grate-apex-live', async () => {
  learner('ama', { lastActivityDate: '2026-12-27', streak: 6, xp: 900 });
  docs.get('users/ama').league = { week: '2026-12-21', startXp: 500 };
  docs.set('live:xpLedgers/ama/attempts/one', { completedAt: Date.parse('2026-12-23T10:00:00Z'), total: 20 });
  docs.set('live:xpLedgers/ama/attempts/old', { completedAt: Date.parse('2026-12-18T10:00:00Z'), total: 50 });
  const bodies = [];
  const keep = webpush.sendNotification;
  webpush.sendNotification = async (to, payload) => bodies.push(JSON.parse(payload).body);
  try {
    assert.equal((await run('2026-12-27T18:00:00Z', { job: 'weekly' })).status, 200);
  } finally {
    webpush.sendNotification = keep;
  }
  assert.equal(bodies.length, 1);
  assert.match(bodies[0], /400 XP/);
  assert.match(bodies[0], /20 questions/);
  assert.match(bodies[0], /6-day streak/);
});
