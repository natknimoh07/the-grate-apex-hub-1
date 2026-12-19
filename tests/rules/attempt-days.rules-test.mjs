// The day documents for answers (2026-12-19), checked on the LOCAL Firestore emulator (port 8085).
// The same shape is in firestore.grate-apex-live.rules, -3.rules and (under progress/) the main rules, and
// under learningOverflow/ in grate-apex-8. Start the emulator with one of those files, then:
//   node tests/rules/attempt-days.rules-test.mjs <project> <collection path before the uid, e.g. xpLedgers>
// Defaults to grate-apex-live and xpLedgers. Every line should say PASS.
import { Buffer } from 'node:buffer';

const PROJECT = process.argv[2] || 'grate-apex-live';
const PARENT = process.argv[3] || 'xpLedgers';
const ROOT = `projects/${PROJECT}/databases/(default)/documents`;
const BASE = `http://127.0.0.1:8085/v1/${ROOT}`;
const b64 = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
function tokenFor(uid) {
  const now = Math.floor(Date.now() / 1000);
  return `${b64({ alg: 'none', typ: 'JWT' })}.${b64({ iss: `https://securetoken.google.com/${PROJECT}`, aud: PROJECT, sub: uid, user_id: uid, auth_time: now, iat: now, exp: now + 3600, firebase: { sign_in_provider: 'custom', identities: {} } })}.`;
}
const as = (uid) => ({ authorization: `Bearer ${uid ? tokenFor(uid) : 'none'}`, 'content-type': 'application/json' });
function encode(value) {
  if (typeof value === 'string') return { stringValue: value };
  if (typeof value === 'boolean') return { booleanValue: value };
  if (typeof value === 'number') return { integerValue: String(value) };
  if (Array.isArray(value)) return { arrayValue: { values: value.map(encode) } };
  return { mapValue: { fields: Object.fromEntries(Object.entries(value).map(([k, v]) => [k, encode(v)])) } };
}
const row = (id, at) => ({ id, questionId: `q${id}`, topicId: 't', lessonId: 'l', concept: 'c', correct: true, attemptedAt: at, mode: 'practice' });
const path = (uid, day) => `${PARENT}/${uid}/questionAttemptDays/${day}`;

/** What the app's batch does: set with merge — the fields, an arrayUnion of the answers, savedAt = request time. */
function commit(headers, uid, day, { rows = [row('a', 1)], extra = {}, dayField = day, time = true, marker = false } = {}) {
  const fields = marker ? { ...extra } : { day: encode(dayField), ...extra };
  const write = { update: { name: `${ROOT}/${path(uid, day)}`, fields }, updateMask: { fieldPaths: Object.keys(fields) }, updateTransforms: [] };
  if (!marker) write.updateTransforms.push({ fieldPath: 'attempts', appendMissingElements: { values: rows.map(encode) } });
  if (time) write.updateTransforms.push({ fieldPath: marker ? 'at' : 'savedAt', setToServerValue: 'REQUEST_TIME' });
  return fetch(`${BASE}:commit`, { method: 'POST', headers, body: JSON.stringify({ writes: [write] }) });
}
const get = (headers, p) => fetch(`${BASE}/${p}`, { headers });
const del = (headers, p) => fetch(`${BASE}/${p}`, { method: 'DELETE', headers });

let failed = 0;
async function check(name, expectOk, promise) {
  const res = await promise;
  const pass = res.ok === expectOk;
  if (!pass) failed += 1;
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${pass ? '' : `  (got ${res.status} ${(await res.text()).slice(0, 160)})`}`);
}

await check('I save a day of answers', true, commit(as('ann'), 'ann', '2026-12-19'));
await check('I add to the same day (the document is updated)', true, commit(as('ann'), 'ann', '2026-12-19', { rows: [row('b', 2)] }));
await check('I read my own day', true, get(as('ann'), path('ann', '2026-12-19')));
await check('nobody else reads it', false, get(as('ben'), path('ann', '2026-12-19')));
await check('a signed-out visitor cannot read it', false, get(as(null), path('ann', '2026-12-19')));
await check('nobody writes into my days', false, commit(as('ben'), 'ann', '2026-12-19'));
await check('the day field must match the document', false, commit(as('ann'), 'ann', '2026-12-18', { dayField: '2026-12-17' }));
await check('the document name must be a date', false, commit(as('ann'), 'ann', 'today', { dayField: 'today' }));
await check('an extra field is refused', false, commit(as('ann'), 'ann', '2026-12-20', { extra: { admin: encode(true) } }));
await check('savedAt must be the server time', false, commit(as('ann'), 'ann', '2026-12-21', { time: false, extra: { savedAt: encode(5) } }));
if (PARENT !== 'learningOverflow') {
  await check('the move marker is written once the old records are copied', true, commit(as('ann'), 'ann', '_migrated', { marker: true }));
  await check('I read the marker', true, get(as('ann'), path('ann', '_migrated')));
  await check('the marker takes nothing else', false, commit(as('ann'), 'ann', '_migrated', { marker: true, extra: { day: encode('x') } }));
}
await check('I delete my own day', true, del(as('ann'), path('ann', '2026-12-19')));
await check('nobody deletes someone else\'s', false, del(as('ben'), path('ann', '2026-12-19')));

console.log(failed === 0 ? '\nAll checks passed.' : `\n${failed} check(s) failed.`);
process.exit(failed === 0 ? 0 : 1);
