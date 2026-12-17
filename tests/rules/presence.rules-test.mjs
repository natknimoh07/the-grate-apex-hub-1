// firestore.grate-apex-5.rules (online status, 2026-12-17), checked on the LOCAL Firestore emulator
// only (port 8085, started with --rules firestore.grate-apex-5.rules; it accepts unsigned tokens).
// Run: node tests/rules/presence.rules-test.mjs - every line should say PASS.
import { Buffer } from 'node:buffer';

const PROJECT = 'grate-apex-5';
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
  return { mapValue: { fields: Object.fromEntries(Object.entries(value).map(([k, v]) => [k, encode(v)])) } };
}
const fields = (data) => encode(data).mapValue.fields;
const as = (uid) => ({ authorization: `Bearer ${uid ? tokenFor(uid) : 'none'}`, 'content-type': 'application/json' });
const call = (method, path, headers, data) => fetch(`${BASE}/${path}`, { method, headers, body: data ? JSON.stringify({ fields: fields(data) }) : undefined });

let failed = 0;
async function check(name, expectOk, promise) {
  const res = await promise;
  const ok = res.ok;
  const pass = ok === expectOk;
  if (!pass) failed += 1;
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${pass ? '' : `  (got ${res.status})`}`);
}

await call('PATCH', 'presence/me', OWNER, { isOnline: true, lastSeen: 1, appActiveAt: 1 }); // seed (bypasses rules)
await check('a signed-in learner can read a friend\'s presence', true, call('GET', 'presence/me', as('other')));
await check('a signed-out visitor cannot read it', false, call('GET', 'presence/me', as(null)));
await check('nobody can list the collection', false, fetch(`${BASE}/presence`, { headers: as('other') }));
await check('I can write my own presence', true, call('PATCH', 'presence/me', as('me'), { isOnline: true, lastSeen: 5, appActiveAt: 5 }));
await check('I can hide my status (lastSeen null)', true, call('PATCH', 'presence/me', as('me'), { isOnline: false, lastSeen: null, appActiveAt: 6 }));
await check('I cannot write someone else\'s presence', false, call('PATCH', 'presence/me', as('other'), { isOnline: true, lastSeen: 7, appActiveAt: 7 }));
await check('I cannot add other fields', false, call('PATCH', 'presence/me', as('me'), { isOnline: true, lastSeen: 8, appActiveAt: 8, admin: true }));
await check('I cannot write the wrong kind of value', false, call('PATCH', 'presence/me', as('me'), { isOnline: 'yes', lastSeen: 9, appActiveAt: 9 }));
await check('another collection is refused', false, call('PATCH', 'users/me', as('me'), { isOnline: true }));
await check('I can delete my own presence', true, call('DELETE', 'presence/me', as('me')));
await check('I cannot delete someone else\'s', false, call('DELETE', 'presence/me2', as('other')));
process.exit(failed ? 1 : 0);
