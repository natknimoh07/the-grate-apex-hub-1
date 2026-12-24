// firestore.grate-apex-6.rules (chats and groups, 2026-12-17), checked on the LOCAL Firestore emulator
// only (port 8085, started with --rules firestore.grate-apex-6.rules; it accepts unsigned tokens).
// Run: node tests/rules/chats.rules-test.mjs - every line should say PASS.
import { Buffer } from 'node:buffer';

const PROJECT = 'grate-apex-6';
const BASE = `http://127.0.0.1:8085/v1/projects/${PROJECT}/databases/(default)/documents`;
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

let failed = 0;
async function check(name, expectOk, promise) {
  const res = await promise;
  const pass = res.ok === expectOk;
  if (!pass) failed += 1;
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${pass ? '' : `  (got ${res.status})`}`);
}

const chat = { members: ['ann', 'ben'], names: { ann: 'ann' }, lastText: 'hi', lastAt: 1, lastFrom: 'ann', seen: { ann: 1 } };
await seed('chats/ann_ben', chat);
await seed('chats/ann_ben/messages/m1', { from: 'ann', text: 'hello', createdAt: 1 });
const group = { ownerUid: 'ann', memberUids: ['ann', 'ben'], members: { ann: 'ann', ben: 'ben' }, name: 'Study', description: '' };
await seed('groups/g1', group);
await seed('groups/g1/messages/gm1', { authorUid: 'ann', authorName: 'ann', text: 'hi', createdAt: 1 });
await seed('chatMoves/ann', { done: true });

// ── direct messages
await check('a member reads their chat', true, send('GET', 'chats/ann_ben', as('ben')));
await check('someone else cannot read it', false, send('GET', 'chats/ann_ben', as('cy')));
{ const r = await send('GET', 'chats/ann_zed', as('ann')); const pass = r.status === 404; if (!pass) failed += 1; console.log(`${pass ? 'PASS' : 'FAIL'}  a missing chat may be looked up (not found, not denied)`); }
await check('a signed-out visitor cannot read it', false, send('GET', 'chats/ann_ben', as(null)));
await check('the app cannot create a chat (the server does, after checking friends)', false, send('PATCH', 'chats/ann_cy', as('ann'), { members: ['ann', 'cy'], names: {}, lastText: '', lastAt: 1, lastFrom: 'ann', seen: { ann: 1 } }));
await check('a member reads messages', true, send('GET', 'chats/ann_ben/messages/m1', as('ben')));
const poll = { q: 'Tea?', opts: ['a', 'b'], multi: false, anon: false };
await check('a member sends a poll', true, send('PATCH', 'chats/ann_ben/messages/po1', as('ben'), { from: 'ben', text: '', createdAt: 2, share: { kind: 'poll', text: 'Tea?', poll } }));
await check('a poll cannot bring its own results', false, send('PATCH', 'chats/ann_ben/messages/po2', as('ben'), { from: 'ben', text: '', createdAt: 2, share: { kind: 'poll', text: 'Tea?', poll: { ...poll, counts: [9, 0], total: 9, v: 1 } } }));
await check('a group poll cannot either', false, send('PATCH', 'groups/g1/messages/po3', as('ann'), { authorUid: 'ann', authorName: 'ann', text: '', createdAt: 2, share: { kind: 'poll', text: 'Tea?', poll: { ...poll, counts: [9, 0], total: 9, v: 1 } } }));
await check('a non-member cannot read messages', false, send('GET', 'chats/ann_ben/messages/m1', as('cy')));
await check('a member sends a message', true, send('PATCH', 'chats/ann_ben/messages/m2', as('ben'), { from: 'ben', text: 'yo', createdAt: 2 }));
await check('a message must name its real sender', false, send('PATCH', 'chats/ann_ben/messages/m3', as('ben'), { from: 'ann', text: 'fake', createdAt: 3 }));
await check('a non-member cannot send', false, send('PATCH', 'chats/ann_ben/messages/m4', as('cy'), { from: 'cy', text: 'hi', createdAt: 4 }));
await check('a message cannot carry extra fields', false, send('PATCH', 'chats/ann_ben/messages/m5', as('ben'), { from: 'ben', text: 'x', createdAt: 5, admin: true }));
await check('a member updates their own read mark', true, send('PATCH', 'chats/ann_ben', as('ben'), { ...chat, seen: { ann: 1, ben: 9 } }));
await check('nobody changes the other person\'s read mark', false, send('PATCH', 'chats/ann_ben', as('ben'), { ...chat, seen: { ann: 99 } }));
await check('the members of a chat cannot change', false, send('PATCH', 'chats/ann_ben', as('ben'), { ...chat, members: ['ben', 'cy'] }));
await check('a member deletes their own message', true, send('DELETE', 'chats/ann_ben/messages/m2', as('ben')));
await check('nobody deletes someone else\'s message', false, send('DELETE', 'chats/ann_ben/messages/m1', as('ben')));
await check('a chat cannot be deleted', false, send('DELETE', 'chats/ann_ben', as('ann')));

await seed('chats/ann_cy', { members: ['ann', 'cy'], names: {}, lastText: 'hi', lastAt: 1, lastFrom: 'ann', seen: { ann: 1 }, closed: true });
await seed('chats/ann_cy/messages/c1', { from: 'ann', text: 'before', createdAt: 1 });
await check('a closed chat can still be read', true, send('GET', 'chats/ann_cy/messages/c1', as('cy')));
await check('nobody can send in a closed chat', false, send('PATCH', 'chats/ann_cy/messages/c2', as('cy'), { from: 'cy', text: 'after', createdAt: 2 }));
await check('nobody can reopen a closed chat from the app', false, send('PATCH', 'chats/ann_cy', as('ann'), { members: ['ann', 'cy'], names: {}, lastText: 'hi', lastAt: 1, lastFrom: 'ann', seen: { ann: 1 } }));

// ── groups
await check('a member reads the group', true, send('GET', 'groups/g1', as('ben')));
await check('a non-member cannot', false, send('GET', 'groups/g1', as('cy')));
await check('the app cannot create a group (the server does)', false, send('PATCH', 'groups/g9', as('ann'), { ownerUid: 'ann', memberUids: ['ann'], members: { ann: 'ann' }, name: 'New', description: '' }));
await check('a member posts under the name the server wrote for them', true, send('PATCH', 'groups/g1/messages/gm2', as('ben'), { authorUid: 'ben', authorName: 'ben', text: 'hello', createdAt: 2 }));
await check('a member cannot post under another name', false, send('PATCH', 'groups/g1/messages/gm3', as('ben'), { authorUid: 'ben', authorName: 'ann', text: 'fake', createdAt: 3 }));
await check('a non-member cannot post', false, send('PATCH', 'groups/g1/messages/gm4', as('cy'), { authorUid: 'cy', authorName: 'cy', text: 'hi', createdAt: 4 }));
await check('a member cannot fake a "left the group" notice for someone else', false, send('PATCH', 'groups/g1/messages/gm5', as('ben'), { authorUid: 'ann', authorName: 'ann', text: '@ann left the group', system: true, createdAt: 5 }));
await check('the owner cannot add a member from the app (the server does)', false, send('PATCH', 'groups/g1', as('ann'), { ...group, memberUids: ['ann', 'ben', 'cy'], members: { ann: 'ann', ben: 'ben', cy: 'cy' } }));
await check('a member who is not the owner can leave', true, send('PATCH', 'groups/g1', as('ben'), { ...group, memberUids: ['ann'], members: { ann: 'ann' } }));
await check('the owner deletes the group', true, send('DELETE', 'groups/g1', as('ann')));
await seed('groups/g1', group);
await seed('groups/g1/messages/gm1', { authorUid: 'ann', authorName: 'ann', text: 'hi', createdAt: 1 });
await check('a member who is not the owner cannot delete the group', false, send('DELETE', 'groups/g1', as('ben')));


// ── the server's own documents
await check('the move marker is the server\'s alone', false, send('GET', 'chatMoves/ann', as('ann')));
await check('another collection is refused', false, send('PATCH', 'users/ann', as('ann'), { username: 'ann' }));
process.exit(failed ? 1 : 0);
