// firestore.grate-apex-7.rules (the feed, 2026-12-18), checked on the LOCAL Firestore emulator only
// (port 8085, started with --rules firestore.grate-apex-7.rules; it accepts unsigned tokens).
// Run: node tests/rules/feed.rules-test.mjs - every line should say PASS.
import { Buffer } from 'node:buffer';

const PROJECT = 'grate-apex-7';
const ROOT = `projects/${PROJECT}/databases/(default)/documents`;
const BASE = `http://127.0.0.1:8085/v1/${ROOT}`;
const OWNER = { authorization: 'Bearer owner', 'content-type': 'application/json' };
const b64 = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
function tokenFor(uid) {
  const now = Math.floor(Date.now() / 1000);
  return `${b64({ alg: 'none', typ: 'JWT' })}.${b64({ iss: `https://securetoken.google.com/${PROJECT}`, aud: PROJECT, sub: uid, user_id: uid, auth_time: now, iat: now, exp: now + 3600, firebase: { sign_in_provider: 'custom', identities: {} } })}.`;
}
function encode(value) {
  if (value === null) return { nullValue: null };
  if (typeof value === 'string') return { stringValue: value };
  if (typeof value === 'boolean') return { booleanValue: value };
  if (typeof value === 'number') return { integerValue: String(value) };
  if (Array.isArray(value)) return { arrayValue: { values: value.map(encode) } };
  return { mapValue: { fields: Object.fromEntries(Object.entries(value).map(([k, v]) => [k, encode(v)])) } };
}
const fields = (data) => encode(data).mapValue.fields;
const as = (uid) => ({ authorization: `Bearer ${uid ? tokenFor(uid) : 'none'}`, 'content-type': 'application/json' });
const send = (method, path, headers, data) => fetch(`${BASE}/${path}`, { method, headers, body: data ? JSON.stringify({ fields: fields(data) }) : undefined });
const seed = (path, data) => send('PATCH', path, OWNER, data);
const TIME = { fieldPath: 'at', setToServerValue: 'REQUEST_TIME' };
/** A batch: writes are { path, data, only?: [fields to change], time?: [server-time fields] }. */
const commit = (headers, writes) => fetch(`${BASE}:commit`, {
  method: 'POST',
  headers,
  body: JSON.stringify({
    writes: writes.map((w) => (w.delete ? { delete: `${ROOT}/${w.delete}` } : {
      update: { name: `${ROOT}/${w.path}`, fields: fields(w.data) },
      ...(w.only ? { updateMask: { fieldPaths: w.only } } : {}),
      ...(w.time ? { updateTransforms: w.time.map((fieldPath) => ({ fieldPath, setToServerValue: 'REQUEST_TIME' })) } : {}),
    })),
  }),
});
void TIME;

let failed = 0;
async function check(name, expectOk, promise) {
  const res = await promise;
  const pass = res.ok === expectOk;
  if (!pass) failed += 1;
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${pass ? '' : `  (got ${res.status} ${(await res.text()).slice(0, 120)})`}`);
}

const post = { board: 'general', title: 'Hello world', body: 'A post about anatomy', authorUid: 'ann', authorName: 'ann', replyCount: 0, likeCount: 0, createdAt: 1, visibility: 'everyone' };
await seed('feedUsers/ann', { username: 'ann' });
await seed('feedUsers/ben', { username: 'ben' });
await seed('feedUsers/cy', { username: 'cy' });
await seed('posts/p1', post);
await seed('posts/f1', { ...post, title: '', body: '', visibility: 'friends' });
await seed('posts/f1/private/content', { title: 'Friends only', body: 'Only friends can read this' });
await seed('posts/f1/private/viewers', { uids: ['ann', 'ben'] });
await seed('blocks/ann_cy', { blocker: 'ann', blocked: 'cy', at: 1 });

// ── reading
await check('a signed-in learner lists posts', true, fetch(`${BASE}/posts`, { headers: as('cy') }));
await check('a signed-out visitor cannot', false, fetch(`${BASE}/posts`, { headers: as(null) }));
await check('anyone opens a public post', true, send('GET', 'posts/p1', as('ben')));
await check('a blocked learner cannot open the blocker\'s post', false, send('GET', 'posts/p1', as('cy')));
await check('a friend opens a friends-only post\'s words', true, send('GET', 'posts/f1/private/content', as('ben')));
await check('the author opens their own friends-only words', true, send('GET', 'posts/f1/private/content', as('ann')));
await check('someone who is not a friend cannot', false, send('GET', 'posts/f1/private/content', as('dee')));
await check('nobody reads the list of friends who may open it', false, send('GET', 'posts/f1/private/viewers', as('ben')));
await check('nobody reads the server\'s username record', false, send('GET', 'feedUsers/ann', as('ann')));

// ── posting
const { createdAt: _seeded, ...fresh } = { ...post, authorUid: 'ben', authorName: 'ben' };
const newPost = (id, extra = {}, time = ['createdAt', 'lastActivityAt']) => commit(as('ben'), [{ path: `posts/${id}`, data: { ...fresh, ...extra }, time }]);
const photo = (url) => ({ media: [{ t: 'image', url }] });
await check('I can post under my own name', true, newPost('n1'));
await check('a post with a photo from the app', true, newPost('n6', photo('https://res.cloudinary.com/x/a.jpg')));
await check('a photo from another site is refused', false, newPost('n7', photo('https://evil.example/a.jpg')));
await check('a new poll', true, newPost('n8', { poll: { q: 'Which?', opts: ['a', 'b'], multi: false, anon: true } }));
await check('a poll that brings its own results', false, newPost('n9', { poll: { q: 'Which?', opts: ['a', 'b'], multi: false, anon: true, v: 1, counts: [900, 0], total: 900 } }));
await check('a post born with likes', false, newPost('n10', { likeCount: 500 }));
await check('a post born with views', false, newPost('n11', { viewCount: 500 }));
await check('a post dated in the future', false, newPost('n12', { createdAt: 99999999999999 }, ['lastActivityAt']));
await check('the author can not raise their own likes', false, commit(as('ben'), [{ path: 'posts/n1', data: { likeCount: 900 }, only: ['likeCount'] }]));
await check('the author can not raise their own views', false, commit(as('ben'), [{ path: 'posts/n1', data: { viewCount: 900 }, only: ['viewCount'] }]));
await check('the author can still edit their words', true, commit(as('ben'), [{ path: 'posts/n1', data: { body: 'Edited words' }, only: ['body'] }]));
await check('the author can like their own post once', true, commit(as('ben'), [{ path: 'posts/n1/likes/ben', data: { username: 'ben', createdAt: 1 } }, { path: 'posts/n1', data: { likeCount: 1 }, only: ['likeCount'] }]));
await check('I cannot post under someone else\'s name', false, newPost('n2', { authorName: 'ann' }));
await check('I cannot post as someone else', false, newPost('n3', { authorUid: 'ann', authorName: 'ann' }));
await check('a friends-only post cannot be made from the app (the server makes it)', false, newPost('n4', { visibility: 'friends', title: '', body: '' }));
await check('a post with a too-short title is refused', false, newPost('n5', { title: 'ab' }));
await check('the author deletes their post', true, send('DELETE', 'posts/n1', as('ben')));
await check('someone else cannot delete it', false, send('DELETE', 'posts/p1', as('ben')));

// ── likes (the like and the counter are one batch)
const likedPost = { ...post, likeCount: 1 };
await check('I can like a public post', true, commit(as('ben'), [{ path: 'posts/p1/likes/ben', data: { username: 'ben', createdAt: 1 } }, { path: 'posts/p1', data: likedPost, only: ['likeCount'] }]));
await check('a blocked learner cannot like it', false, commit(as('cy'), [{ path: 'posts/p1/likes/cy', data: { username: 'cy', createdAt: 1 } }, { path: 'posts/p1', data: { ...post, likeCount: 2 }, only: ['likeCount'] }]));
await check('I cannot raise the counter by two', false, commit(as('dee'), [{ path: 'posts/p1/likes/dee', data: { username: 'dee', createdAt: 1 } }, { path: 'posts/p1', data: { ...post, likeCount: 9 }, only: ['likeCount'] }]));
await check('a friend can like a friends-only post', true, commit(as('ben'), [{ path: 'posts/f1/likes/ben', data: { username: 'ben', createdAt: 1 } }, { path: 'posts/f1', data: { ...post, title: '', body: '', visibility: 'friends', likeCount: 1 }, only: ['likeCount'] }]));
await check('someone who is not a friend cannot', false, commit(as('dee'), [{ path: 'posts/f1/likes/dee', data: { username: 'dee', createdAt: 1 } }, { path: 'posts/f1', data: { ...post, title: '', body: '', visibility: 'friends', likeCount: 2 }, only: ['likeCount'] }]));

// ── comments
const reply = { body: 'Nice post', authorUid: 'ben', authorName: 'ben', createdAt: 1 };
await check('I can comment under my own name', true, commit(as('ben'), [{ path: 'posts/p1/replies/r1', data: reply }, { path: 'posts/p1', data: { ...post, replyCount: 1, lastReply: 'r1' }, only: ['replyCount', 'lastReply'] }]));
await check('the comment count cannot move without a comment', false, commit(as('ben'), [{ path: 'posts/p1', data: { ...post, replyCount: 2 }, only: ['replyCount'] }]));
await check('nor by naming a comment that was already there', false, commit(as('ben'), [{ path: 'posts/p1', data: { ...post, replyCount: 2, lastReply: 'r1' }, only: ['replyCount', 'lastReply'] }]));
await check('nor go down while the comment stays', false, commit(as('ben'), [{ path: 'posts/p1', data: { ...post, replyCount: 0, lastReply: 'r1' }, only: ['replyCount', 'lastReply'] }]));
await check('I cannot comment under another name', false, send('PATCH', 'posts/p1/replies/r2', as('ben'), { ...reply, authorName: 'ann' }));
await check('a blocked learner cannot comment', false, send('PATCH', 'posts/p1/replies/r3', as('cy'), { ...reply, authorUid: 'cy', authorName: 'cy' }));
await check('a non-friend cannot comment on a friends-only post', false, send('PATCH', 'posts/f1/replies/r4', as('dee'), { ...reply, authorUid: 'dee', authorName: 'dee' }));
await seed('feedUsers/dee', { username: 'dee' });
await check('the author deletes a comment on their post, with the count', true, commit(as('ann'), [{ delete: 'posts/p1/replies/r1' }, { path: 'posts/p1', data: { ...post, replyCount: 0, lastReply: 'r1' }, only: ['replyCount', 'lastReply'] }]));

// ── views
await check('I count my view once, with the counter', true, commit(as('cy2'), [{ path: 'posts/p1/views/cy2', data: { at: 0 }, time: ['at'] }, { path: 'posts/p1', data: { ...post, viewCount: 1 }, only: ['viewCount'] }]));
await check('I cannot raise the view counter alone', false, commit(as('ben'), [{ path: 'posts/p1', data: { ...post, viewCount: 5 }, only: ['viewCount'] }]));

// ── the rest
await check('the server\'s copy marker is not readable', false, send('GET', 'feedMoves/global', as('ann')));
await check('another collection is refused', false, send('PATCH', 'users/ann', as('ann'), { username: 'ann' }));
process.exit(failed ? 1 : 0);
