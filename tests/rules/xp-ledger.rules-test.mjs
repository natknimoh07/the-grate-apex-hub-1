// Only the server adds XP (2026-12-24), checked on the LOCAL Firestore emulator (port 8085) started with
// firestore.grate-apex-live.rules or firestore.grate-apex-3.rules:
//   node tests/rules/xp-ledger.rules-test.mjs <project>
// It also runs the server's own XP and coin code (api/_admin-rest.mjs) against the emulator. Every line should say PASS.
import { Buffer } from 'node:buffer';

const PROJECT = process.argv[2] || 'grate-apex-live';
const ROOT = `projects/${PROJECT}/databases/(default)/documents`;
const BASE = `http://127.0.0.1:8085/v1/${ROOT}`;
const b64 = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
function tokenFor(uid) {
  const now = Math.floor(Date.now() / 1000);
  return `${b64({ alg: 'none', typ: 'JWT' })}.${b64({ iss: `https://securetoken.google.com/${PROJECT}`, aud: PROJECT, sub: uid, user_id: uid, auth_time: now, iat: now, exp: now + 3600, firebase: { sign_in_provider: 'custom', identities: {} } })}.`;
}
const encode = (value) => (typeof value === 'number' ? { integerValue: String(value) } : typeof value === 'string' ? { stringValue: value } : { mapValue: { fields: Object.fromEntries(Object.entries(value).map(([k, v]) => [k, encode(v)])) } });
const headers = (uid) => ({ authorization: `Bearer ${uid ? tokenFor(uid) : 'owner'}`, 'content-type': 'application/json' });
const save = (uid, path, data) => fetch(`${BASE}/${path}?${Object.keys(data).map((key) => `updateMask.fieldPaths=${key}`).join('&')}`, { method: 'PATCH', headers: headers(uid), body: JSON.stringify({ fields: encode(data).mapValue.fields }) });
let failed = 0;
const report = (name, pass, note = '') => { if (!pass) failed += 1; console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${pass ? '' : ` ${note}`}`); };
const check = async (name, expected, promise) => { const res = await promise; report(name, res.ok === expected, String(res.status)); };
const id = `ama${Date.now().toString(36)}`;

await check('a new record without XP', true, save(id, `xpLedgers/${id}`, { streak: 1, lastActivityDate: '2026-12-24' }));
await check('a new record that brings XP', false, save(`${id}b`, `xpLedgers/${id}b`, { xp: 900000 }));
await check('raise my own XP', false, save(id, `xpLedgers/${id}`, { xp: 900000 }));
await check('add my own rewards', false, save(id, `xpLedgers/${id}`, { xpEvents: { 'quiz:x': { amount: 9, at: 1 } }, xpSeq: 4 }));
await save(null, `xpLedgers/${id}`, { xp: 50, xpSeq: 2 });
await check('save the streak and lessons next to XP the server wrote', true, save(id, `xpLedgers/${id}`, { streak: 2, lessonProgress: { 'a-1': 5 } }));
await check('put the XP back to 0 to earn it again', false, save(id, `xpLedgers/${id}`, { xp: 0 }));

// The server's own code, through its real web requests.
process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:8085';
const { restAdmin } = await import('../../api/_admin-rest.mjs');
const { handleXpAction } = await import('../../server/xp-bank.mjs');
const { handleCoinAction } = await import('../../server/coin-bank.mjs');
const { COIN_LESSONS } = await import('../../server/coin-catalog.mjs');
const admin = restAdmin({ project_id: PROJECT });
await admin.db.doc(`learningMoves/${id}`).set({ movedAt: 1 });
await admin.db.doc(`users/${id}`).set({ username: 'ama_k', coins: 5 });
const at = Date.now();
const up = (key) => ({ key, amount: 20, at, label: '', type: 'quiz', countXp: true });
const upload = (key) => handleXpAction({ action: 'xp-upload', mainAdmin: admin, liveAdmin: admin, uid: id, body: { uploads: [up(key)], stats: { current_streak: 3, last_activity_date: '2026-12-25' } } });
const both = await Promise.all([upload('quiz:hb:one.two'), upload('quiz:2')]);
const ledger = (await admin.db.doc(`xpLedgers/${id}`).get()).data();
report('the server adds XP from two devices at once', ledger.xp === 90 && ledger.streak === 3 && ledger.lessonProgress['a-1'] === 5 && Boolean(ledger.xpEvents['quiz:hb:one.two']), JSON.stringify(ledger));
report('and the leaderboard entry is made', both.every((r) => r.body.scored) && (await admin.db.doc(`scores/${id}`).get()).data()?.username === 'ama_k');
await Promise.all([0, 0, 1].map((n) => handleCoinAction({ mainAdmin: admin, liveAdmin: admin, uid: id, body: { kind: 'lesson', ref: COIN_LESSONS[n] } })));
report('coins for two lessons, one of them asked for twice', (await admin.db.doc(`users/${id}`).get()).data().coins === 25);
process.exit(failed ? 1 : 0);
