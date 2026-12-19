// firestore.grate-apex-8.rules (bell notifications and question reports, 2026-12-19), checked on the LOCAL
// Firestore emulator only (port 8085, started with --rules firestore.grate-apex-8.rules; it accepts
// unsigned tokens). Run: node tests/rules/alerts.rules-test.mjs - every line should say PASS.
import { Buffer } from 'node:buffer';

const PROJECT = 'grate-apex-8';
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
/** A batch: writes are { path, data, only?: [fields to change], time?: [server-time fields] }. */
const commit = (headers, writes) => fetch(`${BASE}:commit`, {
  method: 'POST',
  headers,
  body: JSON.stringify({
    writes: writes.map((w) => ({
      update: { name: `${ROOT}/${w.path}`, fields: fields(w.data) },
      ...(w.only ? { updateMask: { fieldPaths: w.only } } : {}),
      ...(w.time ? { updateTransforms: w.time.map((fieldPath) => ({ fieldPath, setToServerValue: 'REQUEST_TIME' })) } : {}),
    })),
  }),
});

let failed = 0;
async function check(name, expectOk, promise) {
  const res = await promise;
  const pass = res.ok === expectOk;
  if (!pass) failed += 1;
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${pass ? '' : `  (got ${res.status} ${(await res.text()).slice(0, 120)})`}`);
}

await seed('admins/boss', { at: 1 });
await seed('users/ann/notifications/n1', { type: 'like', from: 'ben', fromName: 'ben', read: false, createdAt: 1 });
await seed('questionReports/q1_ben', { qid: 'q1', qkey: 'q1', uid: 'ben', reason: 'typo', note: '', text: 'What?', where: 'quiz', status: 'open', createdAt: 1 });
await seed('questionFlags/q1', { qid: 'q1', count: 1, wrong: 1, cleared: 0, updatedAt: 1 });

// ── bell notes
await check('I read my own bell notes', true, send('GET', 'users/ann/notifications/n1', as('ann')));
await check('nobody else reads them', false, send('GET', 'users/ann/notifications/n1', as('ben')));
await check('I mark one read', true, commit(as('ann'), [{ path: 'users/ann/notifications/n1', data: { read: true }, only: ['read'] }]));
await check('I cannot change anything else in it', false, commit(as('ann'), [{ path: 'users/ann/notifications/n1', data: { text: 'hacked' }, only: ['text'] }]));
await check('I delete my own note', true, send('DELETE', 'users/ann/notifications/n1', as('ann')));
await check('nobody leaves a note from the app (the server checks it first)', false, send('PATCH', 'users/cy/notifications/n2', as('ben'), { type: 'like', from: 'ben', fromName: 'ben', read: false, createdAt: 1 }));
await check('not even in my own bell', false, send('PATCH', 'users/ben/notifications/n3', as('ben'), { type: 'like', from: 'ben', fromName: 'ben', read: false, createdAt: 1 }));

// ── question reports
const report = { qid: 'q2', qkey: 'q2', uid: 'ann', reason: 'wrong-answer', note: 'The key is wrong', text: 'Which?', where: 'quiz', status: 'open' };
await check('a first report and its counter go in together', true, commit(as('ann'), [
  { path: 'questionReports/q2_ann', data: report, time: ['createdAt'] },
  { path: 'questionFlags/q2', data: { qid: 'q2', count: 1, wrong: 1, cleared: 0 }, time: ['updatedAt'] },
]));
await check('a second learner adds to the counter with their own report', true, commit(as('cy'), [
  { path: 'questionReports/q2_cy', data: { ...report, uid: 'cy' }, time: ['createdAt'] },
  { path: 'questionFlags/q2', data: { qid: 'q2', count: 2, wrong: 2 }, only: ['count', 'wrong'], time: ['updatedAt'] },
]));
await check('I cannot push the counter up without a report', false, commit(as('dee'), [{ path: 'questionFlags/q2', data: { qid: 'q2', count: 9, wrong: 9 }, only: ['count', 'wrong'], time: ['updatedAt'] }]));
await check('I cannot report as someone else', false, commit(as('dee'), [{ path: 'questionReports/q3_ann', data: { ...report, qid: 'q3', qkey: 'q3' }, time: ['createdAt'] }]));
await check('I read my own report', true, send('GET', 'questionReports/q2_ann', as('ann')));
await check('another learner cannot read it', false, send('GET', 'questionReports/q2_ann', as('dee')));
await check('a missing report may be looked up', true, send('GET', 'questionReports/zz_dee', as('dee')).then((r) => ({ ok: r.status === 404 || r.ok, status: r.status, text: () => r.text() })));
await check('an admin reads any report', true, send('GET', 'questionReports/q2_ann', as('boss')));
await check('an admin closes a report', true, commit(as('boss'), [{ path: 'questionReports/q2_ann', data: { status: 'fixed' }, only: ['status'] }]));
await check('a learner cannot close one', false, commit(as('ann'), [{ path: 'questionReports/q2_cy', data: { status: 'fixed' }, only: ['status'] }]));
await check('an admin clears the counter', true, commit(as('boss'), [{ path: 'questionFlags/q2', data: { cleared: 2 }, only: ['cleared'] }]));
await check('a learner cannot clear it', false, commit(as('ann'), [{ path: 'questionFlags/q2', data: { cleared: 1 }, only: ['cleared'] }]));
await check('anyone signed in reads the public counters', true, send('GET', 'questionFlags/q2', as('dee')));
await check('a signed-out visitor cannot', false, send('GET', 'questionFlags/q2', as(null)));

// ── the rest
await check('nobody writes the admin list from the app', false, send('PATCH', 'admins/ann', as('ann'), { at: 1 }));
await check('another collection is refused', false, send('PATCH', 'users/ann', as('ann'), { username: 'ann' }));
process.exit(failed ? 1 : 0);
