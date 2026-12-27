// "@ama shared a new post" (owner, 2026-12-27): who is alerted, how it stays calm and cheap, and the bell.
// The second half runs the real api/push.mjs against a small in-memory database.
import assert from 'node:assert/strict';
import { generateKeyPairSync } from 'node:crypto';
import { EventEmitter } from 'node:events';
import { readFileSync } from 'node:fs';
import https from 'node:https';
import { syncBuiltinESMExports } from 'node:module';
import { Readable } from 'node:stream';
import { after, beforeEach, test } from 'node:test';

import { decodeJwt, SignJWT } from 'jose';
import webpush from 'web-push';

import { AUDIENCE, AUDIENCE_KEEPS_MS, audienceDocs, postPush, postRecipients, readAudience } from '../api/_post-alerts.mjs';
import handler from '../api/push.mjs';
import { newPostEntries } from '../src/data/post-notification-rules.ts';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const real = { get: https.get, fetch: globalThis.fetch, now: Date.now, send: webpush.sendNotification, vapid: webpush.setVapidDetails, env: { ...process.env }, log: console.log, warn: console.warn };
after(() => {
  globalThis.fetch = real.fetch;
  https.get = real.get;
  syncBuiltinESMExports();
  Date.now = real.now;
  webpush.sendNotification = real.send;
  webpush.setVapidDetails = real.vapid;
  process.env = real.env;
  console.log = real.log;
  console.warn = real.warn;
});

const NOON = Date.parse('2026-12-27T12:00:00Z');
const device = (id, extra = {}) => ({ endpoint: `https://fcm.googleapis.com/${id}`, keys: { p256dh: 'p', auth: 'a' }, ...extra });
const user = (id, prefs = {}, extra = {}) => [id, { webPush: [device(id, extra)], preferences: { notification_preferences: prefs } }];
const listOf = (users, now = NOON) => JSON.parse(audienceDocs(new Map(users), now).filter((doc) => doc.path !== AUDIENCE).map((doc) => doc.data.json).join(''));

test('the list holds only learners with a real device who have not switched new posts off', () => {
  const list = listOf([user('kofi01'), user('muted1', { newPosts: false }), ['nodev1', { webPush: [] }], ['badhost', { webPush: [{ endpoint: 'https://evil.example/x', keys: { p256dh: 'p', auth: 'a' } }] }]]);
  assert.deepEqual(list.map((person) => person.id), ['kofi01']);
});

test('a big list is split under the 1 MB limit, reads back whole, and an old one is not used', async () => {
  // Real addresses and keys are long.
  const users = Array.from({ length: 6000 }, (_, i) => user(`learner${i}`, {}, { endpoint: `https://fcm.googleapis.com/${'x'.repeat(180)}${i}` }));
  const docs = new Map(audienceDocs(new Map(users), NOON).map((doc) => [doc.path, doc.data]));
  assert.ok(docs.get(AUDIENCE).parts > 1);
  for (const data of docs.values()) assert.ok(JSON.stringify(data.json ?? '').length < 1_048_576);
  const db = { doc: (path) => ({ get: async () => ({ data: () => docs.get(path) }) }) };
  assert.equal((await readAudience(db, NOON)).length, 6000);
  assert.equal(await readAudience(db, NOON + AUDIENCE_KEEPS_MS + 1), null);
  docs.set(`${AUDIENCE}_0`, { at: NOON + 1, json: '[]' });
  assert.equal(await readAudience(db, NOON), null, 'being rewritten');
});

test('never the author, blocked learners, non-friends for a friends-only post, or quiet hours', () => {
  const audience = listOf([user('author'), user('friend'), user('others'), user('blockd')]);
  const who = (extra) => postRecipients({ audience, author: 'author', blocked: new Set(['blockd']), friends: null, now: NOON, ...extra }).map((person) => person.id);
  assert.deepEqual(who(), ['friend', 'others']);
  assert.deepEqual(who({ friends: new Set(['author', 'friend', 'blockd']) }), ['friend']);
  assert.deepEqual(who({ now: Date.parse('2026-12-27T23:30:00Z') }), [], '22:00 to 07:00 unless changed');
  const owl = listOf([user('nightowl', { quietFrom: 3, quietTo: 9 })]);
  assert.equal(postRecipients({ audience: owl, author: 'author', blocked: new Set(), friends: null, now: Date.parse('2026-12-27T23:30:00Z') }).length, 1);
});

test('the alert says what was posted', () => {
  assert.deepEqual(postPush({ username: 'ama', author: 'a1', post: { body: 'Hello all' } }), { title: '@ama shared a new post', body: 'Hello all', tag: 'post:a1', href: '/' });
  assert.equal(postPush({ username: 'ama', author: 'a1', post: { body: 'Best bone?', poll: {} } }).title, '@ama posted a poll');
  assert.equal(postPush({ username: 'ama', author: 'a1', post: { body: 'Reposted', resharedPostId: 'x' } }).body, 'Tap to see it on the feed.');
});

test('the bell shows other people\'s recent posts, and friends-only ones only from friends', () => {
  const post = (id, author_id, hoursAgo, extra = {}) => ({ id, author_id, author_name: author_id, body: 'Hi', created_at: new Date(NOON - hoursAgo * 3_600_000).toISOString(), visibility: 'everyone', ...extra });
  const posts = [post('old', 'ben', 60), post('mine', 'me', 1), post('pub', 'ben', 2), post('fr', 'ama', 1, { visibility: 'friends' }), post('no', 'ben', 1, { visibility: 'friends' })];
  assert.deepEqual(newPostEntries(posts, 'me', new Set(['ama']), NOON).map((item) => item.id), ['post:fr', 'post:pub']);
  assert.equal(newPostEntries(posts, null, new Set(), NOON).length, 0);
  assert.equal(newPostEntries(Array.from({ length: 30 }, (_, i) => post(`p${i}`, 'ben', 1)), 'me', new Set(), NOON).length, 10);
});

test('the wiring stays: every post is announced, one switch, no live listener on posts', () => {
  assert.match(read('src/data/community.ts'), /const id = await savePost\(ref, data\);\s+void announcePost\(id\)/);
  assert.match(read('src/components/notifications.tsx'), /startsWith\('post:'\)\) return 'newPosts'/);
  assert.match(read('src/components/notifications.tsx'), /SERVER_PUSHED = \[[^\]]*'post:'/);
  assert.match(read('src/app/settings.tsx'), /key: 'newPosts'/);
  assert.match(read('api/reminders.mjs'), /await savePostAudience\(home, users, now\)/);
  assert.doesNotMatch(read('src/data/post-notifications.ts'), /firebase\/firestore/);
});

// ── The real function ─────────────────────────────────────────────────
const google = generateKeyPairSync('rsa', { modulusLength: 2048 });
const { privateKey: accountKey } = generateKeyPairSync('rsa', { modulusLength: 2048, privateKeyEncoding: { type: 'pkcs8', format: 'pem' }, publicKeyEncoding: { type: 'spki', format: 'pem' } });
Object.assign(process.env, {
  VAPID_PUBLIC_KEY: 'x', VAPID_PRIVATE_KEY: 'x',
  FIREBASE_SERVICE_ACCOUNT: JSON.stringify({ project_id: 'grate-apex', client_email: 'main@example.com', private_key: accountKey }),
  GRATEAPEX_8_SERVICE_ACCOUNT: JSON.stringify({ project_id: 'grate-apex-8', client_email: 'eight@example.com', private_key: accountKey }),
});
webpush.setVapidDetails = () => {};
console.log = () => {};
console.warn = () => {};

// jose fetches Google's sign-in keys with https.get.
https.get = (url) => {
  assert.equal(new URL(url).hostname, 'www.googleapis.com');
  const request = new EventEmitter();
  const keys = { keys: [{ ...google.publicKey.export({ format: 'jwk' }), kid: 'k', alg: 'RS256', use: 'sig' }] };
  queueMicrotask(() => request.emit('response', Object.assign(Readable.from([Buffer.from(JSON.stringify(keys))]), { statusCode: 200 })));
  return request;
};
syncBuiltinESMExports();

const encode = (value) =>
  value === null || value === undefined ? { nullValue: null }
  : typeof value === 'string' ? { stringValue: value }
  : typeof value === 'number' ? { integerValue: String(value) }
  : { mapValue: { fields: Object.fromEntries(Object.entries(value).map(([key, item]) => [key, encode(item)])) } };
const answer = (status, body) => ({ ok: status < 300, status, json: async () => body, text: async () => JSON.stringify(body) });

let docs; // "<project>/<path>" → { data, created, version }
let sent;
let payloads;
let reads;
let blocksDown;
const put = (path, data, created = Date.now()) => docs.set(path, { data, created, version: 1 });

globalThis.fetch = async (url, init = {}) => {
  const address = new URL(String(url));
  if (address.hostname === 'oauth2.googleapis.com') return answer(200, { access_token: decodeJwt(init.body.get('assertion')).iss });
  assert.equal(address.hostname, 'firestore.googleapis.com');
  const project = address.pathname.split('/')[3];
  const path = address.pathname.split('/documents')[1].replace(/^\//, '');
  const full = (id) => `projects/${project}/databases/(default)/documents/${id}`;
  const shaped = (id, doc) => ({ name: full(id), fields: encode(doc.data).mapValue.fields, createTime: new Date(doc.created).toISOString(), updateTime: `v${doc.version}` });
  if (path.endsWith(':runQuery')) {
    const { from: [{ collectionId }], where: { fieldFilter: { field, value } } } = JSON.parse(init.body).structuredQuery;
    if (collectionId === 'blocks' && blocksDown) return answer(429, { error: { status: 'RESOURCE_EXHAUSTED', message: 'Quota exceeded.' } });
    const rows = [...docs].filter(([key, doc]) => key.startsWith(`${project}/${collectionId}/`) && doc.data[field.fieldPath] === value.stringValue);
    return answer(200, rows.map(([key, doc]) => ({ document: shaped(key.slice(project.length + 1), doc) })));
  }
  if (path.endsWith(':commit')) {
    const [{ update, currentDocument }] = JSON.parse(init.body).writes;
    const id = `${project}/${update.name.split('/documents/')[1]}`;
    const old = docs.get(id);
    if (currentDocument?.exists === false ? old : currentDocument?.updateTime && currentDocument.updateTime !== `v${old?.version}`) return answer(409, { error: { status: 'FAILED_PRECONDITION', message: 'race' } });
    docs.set(id, { data: Object.fromEntries(Object.entries(update.fields).map(([key, value]) => [key, value.stringValue ?? Number(value.integerValue)])), created: Date.now(), version: (old?.version ?? 0) + 1 });
    return answer(200, {});
  }
  reads.push(`${project}/${path}`);
  const doc = docs.get(`${project}/${path}`);
  return doc ? answer(200, shaped(path, doc)) : answer(404, {});
};

let serial = 0;
beforeEach(() => {
  Date.now = real.now;
  docs = new Map();
  sent = [];
  payloads = [];
  reads = [];
  blocksDown = false;
  webpush.sendNotification = async (to, payload) => { sent.push(to.endpoint.split('/').pop()); payloads.push(JSON.parse(payload)); };
});

/** One author, their post, and an audience in the middle of their day whatever the clock says. */
function world({ visibility = 'everyone', created = Date.now() } = {}) {
  serial += 1;
  const author = `author${serial}`;
  const post = `newpost${serial}`;
  put(`grate-apex/users/${author}`, { username: 'ama' });
  put(`grate-apex/posts/${post}`, { authorUid: author, visibility, ...(visibility === 'friends' ? {} : { title: 'Hello', body: 'Hello all' }) }, created);
  if (visibility === 'friends') put(`grate-apex/posts/${post}/private/content`, { title: 'Secret', body: 'Secret words' });
  const never = { quietFrom: 0, quietTo: 0 };
  for (const { path, data } of audienceDocs(new Map([user(author, never), user('friend1', never), user('friend2', never), user('stranger', never)]), Date.now())) put(`grate-apex-8/${path}`, data);
  for (const friend of ['friend1', 'friend2']) {
    put(`grate-apex/follows/${author}_${friend}`, { follower: author, followee: friend });
    put(`grate-apex/follows/${friend}_${author}`, { follower: friend, followee: author });
  }
  put(`grate-apex/follows/stranger_${author}`, { follower: 'stranger', followee: author }); // follows, but not a friend
  return { author, post };
}

async function announce(as, post) {
  const token = await new SignJWT({}).setProtectedHeader({ alg: 'RS256', kid: 'k' }).setSubject(as).setIssuer('https://securetoken.google.com/grate-apex').setAudience('grate-apex').setIssuedAt().setExpirationTime('1h').sign(google.privateKey);
  let status = 0;
  let body;
  const res = { status(code) { status = code; return this; }, json(value) { body = value; return this; } };
  await handler({ method: 'POST', headers: { authorization: `Bearer ${token}` }, body: { kind: 'post', post } }, res);
  return { status, ...body };
}

test('a post for everyone reaches everyone but its author, without reading each learner', async () => {
  const { author, post } = world();
  assert.deepEqual(await announce(author, post), { status: 200, sent: 3 });
  assert.deepEqual(sent.sort(), ['friend1', 'friend2', 'stranger']);
  assert.equal(payloads[0].title, '@ama shared a new post');
  assert.equal(reads.filter((path) => /pushDevices|users\/(friend|stranger)/.test(path)).length, 0);
});

test('a friends-only post reaches friends alone, words included', async () => {
  const { author, post } = world({ visibility: 'friends' });
  await announce(author, post);
  assert.deepEqual(sent.sort(), ['friend1', 'friend2']);
  assert.equal(payloads[0].body, 'Secret words');
});

test('blocked learners hear nothing, and when blocks cannot be read nobody does', async () => {
  const first = world();
  put(`grate-apex/blocks/friend1_${first.author}`, { blocker: 'friend1', blocked: first.author });
  put(`grate-apex/blocks/${first.author}_stranger`, { blocker: first.author, blocked: 'stranger' });
  await announce(first.author, first.post);
  assert.deepEqual(sent, ['friend2']);
  sent = [];
  const second = world();
  blocksDown = true;
  assert.equal((await announce(second.author, second.post)).status, 503);
  assert.deepEqual(sent, []);
});

test('only the author can announce a post, only while it is new, and not one after another', async () => {
  const { author, post } = world();
  assert.equal((await announce('stranger', post)).status, 409);
  const old = world({ created: Date.now() - 5 * 60_000 });
  assert.equal((await announce(old.author, old.post)).status, 409);
  assert.deepEqual(sent, []);
  assert.equal((await announce(author, post)).status, 200);
  const before = sent.length;
  assert.ok(before > 0);
  put('grate-apex/posts/secondpost', { authorUid: author, visibility: 'everyone', body: 'Again' });
  assert.equal((await announce(author, 'secondpost')).status, 429, 'within ten minutes');
  assert.equal(sent.length, before);
});
