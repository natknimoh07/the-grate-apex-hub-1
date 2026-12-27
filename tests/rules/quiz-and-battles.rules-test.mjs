// firestore.grate-apex-2.rules (Live Quiz) and firestore.grate-apex-4.rules (battles and scheduled mocks),
// checked on the LOCAL Firestore emulator only (port 8085, started with --rules <that project's file>; it
// accepts unsigned tokens). Run: node tests/rules/quiz-and-battles.rules-test.mjs <grate-apex-2|grate-apex-4>
// Every line should say PASS.
import { Buffer } from 'node:buffer';

const PROJECT = process.argv[2] || 'grate-apex-2';
const BASE = `http://127.0.0.1:8085/v1/projects/${PROJECT}/databases/(default)/documents`;
const OWNER = { authorization: 'Bearer owner', 'content-type': 'application/json' };
const b64 = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
function tokenFor(uid) {
  const now = Math.floor(Date.now() / 1000);
  return `${b64({ alg: 'none', typ: 'JWT' })}.${b64({ iss: `https://securetoken.google.com/${PROJECT}`, aud: PROJECT, sub: uid, user_id: uid, auth_time: now, iat: now, exp: now + 3600, firebase: { sign_in_provider: 'custom', identities: {} } })}.`;
}
const encode = (value) => (Array.isArray(value) ? { arrayValue: { values: value.map(encode) } } : typeof value === 'string' ? { stringValue: value } : typeof value === 'number' ? { integerValue: String(value) } : { mapValue: { fields: Object.fromEntries(Object.entries(value).map(([k, v]) => [k, encode(v)])) } });
const as = (uid) => ({ authorization: `Bearer ${uid ? tokenFor(uid) : 'none'}`, 'content-type': 'application/json' });
const call = (method, path, headers, data) => fetch(`${BASE}/${path}`, { method, headers, body: data ? JSON.stringify({ fields: encode(data).mapValue.fields }) : undefined });
let failed = 0;
async function check(name, expectOk, promise) {
  const res = await promise;
  const pass = res.ok === expectOk;
  if (!pass) failed += 1;
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${pass ? '' : `  (got ${res.status})`}`);
}
const seed = (path, data) => call('PATCH', path, OWNER, data);
const read = (name, ok, path, uid) => check(name, ok, call('GET', path, as(uid)));
const noWrite = (name, path, uid) => check(name, false, call('PATCH', path, as(uid), { x: 1 }));

if (PROJECT === 'grate-apex-2') {
  await seed('liveQuizSessions/ABC', { hostUid: 'host' });
  await seed('liveQuizParticipants/ABC_player', { sessionCode: 'ABC' });
  await seed('liveQuizAnswers/a', { x: 1 });
  await seed('liveQuizKeys/ABC', { x: 1 });
  await seed('systemStatus/liveQuizRoute', { x: 1 });
  await read('the host reads the quiz', true, 'liveQuizSessions/ABC', 'host');
  await read('a player reads the quiz', true, 'liveQuizSessions/ABC', 'player');
  await read('an outsider cannot', false, 'liveQuizSessions/ABC', 'stranger');
  await read('a player sees the players', true, 'liveQuizParticipants/ABC_player', 'player');
  await read('an outsider does not', false, 'liveQuizParticipants/ABC_player', 'stranger');
  await read('nobody reads answers', false, 'liveQuizAnswers/a', 'host');
  await read('nobody reads the answer key', false, 'liveQuizKeys/ABC', 'host');
  await read('a learner reads the route flag', true, 'systemStatus/liveQuizRoute', 'player');
  await noWrite('the app cannot change a quiz', 'liveQuizSessions/ABC', 'host');
  await noWrite('the app cannot write a score', 'liveQuizParticipants/ABC_player', 'player');
} else {
  await seed('battleRooms/r', { players: ['ama', 'kofi'] });
  await seed('battleKeys/r', { x: 1 });
  await seed('battleStats/ama', { points: 3 });
  await seed('battleProfiles/ama', { x: 1 });
  await seed('scheduledMockAttempts/m/learners/ama', { x: 1 });
  await read('a player reads their battle', true, 'battleRooms/r', 'ama');
  await read('an outsider cannot', false, 'battleRooms/r', 'stranger');
  await read('nobody reads the answers', false, 'battleKeys/r', 'ama');
  await read('a signed-in learner reads a record', true, 'battleStats/ama', 'kofi');
  await read('a signed-out visitor does not', false, 'battleStats/ama', null);
  await read('nobody reads battle profiles', false, 'battleProfiles/ama', 'ama');
  await read('mock attempts stay on the server', false, 'scheduledMockAttempts/m/learners/ama', 'ama');
  await noWrite('the app cannot change a battle', 'battleRooms/r', 'ama');
  await noWrite('the app cannot write its record', 'battleStats/ama', 'ama');
}
process.exit(failed ? 1 : 0);
