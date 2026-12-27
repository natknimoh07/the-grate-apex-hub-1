import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';

import {
  challengeKey, clearCorrectionsCache, correctionsBlock, correctionsFor, decide, evidenceBlock,
  gatherEvidence, handleChallenge, parseVerdict, searchTerms,
} from '../api/_ai-corrections.mjs';

const LONG = 'Phosphofructokinase-1 is the main control point of glycolysis and is inhibited by ATP and citrate and activated by AMP and fructose 2,6-bisphosphate.';
const book = { ref: 'T:NBK:NBK1', group: 'textbook', title: 'Biochemistry, Glycolysis', text: LONG, url: 'https://www.ncbi.nlm.nih.gov/books/NBK1/' };
const paper = { ref: 'O:MED:99', group: 'online', title: 'Regulation of glycolysis', text: LONG, url: 'https://europepmc.org/article/MED/99' };
const evidence = { textbook: [book], online: [paper] };

// A tiny in-memory stand-in for the database the server writes to.
function fakeDb() {
  const store = new Map();
  const doc = (path) => ({
    async get() { const data = store.get(path); return { exists: data !== undefined, data: () => data, updateTime: data ? '1' : null }; },
    async set(data) { store.set(path, data); },
    async update(changes) { const data = store.get(path); if (!data) throw new Error('missing'); store.set(path, { ...data, count: (data.count ?? 0) + 1 }); },
  });
  return { doc, collection: () => ({ list: async () => ({ docs: [] }) }), store };
}

function europePmcFetch({ books = true, papers = true } = {}) {
  return async (url) => {
    const q = decodeURIComponent(String(url));
    const nbk = q.includes('SRC:NBK');
    const result = nbk
      ? (books ? [{ id: 'NBK1', source: 'NBK', title: 'Biochemistry, Glycolysis', abstractText: LONG }] : [])
      : (papers ? [{ id: '99', source: 'MED', title: 'Regulation of glycolysis', abstractText: LONG }] : []);
    return { ok: true, json: async () => ({ resultList: { result } }) };
  };
}

beforeEach(() => clearCorrectionsCache());

test('a claim is the same challenge however it is spaced or cased', () => {
  assert.equal(challengeKey('l1', 'PFK-1 is  inhibited by ATP!'), challengeKey('l1', 'pfk 1 is inhibited by atp'));
  assert.notEqual(challengeKey('l1', 'a claim here'), challengeKey('l2', 'a claim here'));
});

test('search terms keep the useful words of the lesson title and the claim', () => {
  const terms = searchTerms('Glycolysis', 'The enzyme phosphofructokinase is inhibited by ATP');
  assert.ok(terms.includes('glycolysis') && terms.includes('phosphofructokinase'));
  assert.ok(!terms.includes('the') && !terms.includes('by'));
});

test('only the judge saying the learner is right AND citing a textbook AND an online source verifies', () => {
  const right = { verdict: 'learner_right', correction: 'PFK-1 is inhibited by ATP.', textbook: ['T:NBK:NBK1'], online: ['O:MED:99'] };
  assert.equal(decide(right, evidence).status, 'verified');
  assert.equal(decide({ ...right, online: [] }, evidence).status, 'unclear', 'no online source cited');
  assert.equal(decide({ ...right, textbook: [] }, evidence).status, 'unclear', 'no textbook cited');
  assert.equal(decide({ ...right, textbook: ['T:NBK:INVENTED'] }, evidence).status, 'unclear', 'a ref that was not in the evidence');
  assert.equal(decide({ ...right, correction: '' }, evidence).status, 'unclear');
  assert.equal(decide({ ...right, verdict: 'unclear' }, evidence).status, 'unclear');
  assert.equal(decide({ ...right, verdict: 'ai_right' }, evidence).status, 'rejected');
  assert.equal(decide(null, evidence).status, 'unclear');
});

test('judge output is parsed strictly', () => {
  assert.equal(parseVerdict('nonsense'), null);
  assert.equal(parseVerdict('{"verdict":"maybe"}'), null);
  const parsed = parseVerdict('```json\n{"verdict":"learner_right","correction":"<b>X</b> is Y.","textbook":["T:NBK:NBK1"],"online":[]}\n```');
  assert.equal(parsed.correction, 'X is Y.');
});

test('evidence comes from Europe PMC and a failing service gives none, never an error', async () => {
  const found = await gatherEvidence({ title: 'Glycolysis', claim: 'phosphofructokinase is inhibited by ATP', fetchImpl: europePmcFetch() });
  assert.equal(found.textbook[0].ref, 'T:NBK:NBK1');
  assert.equal(found.online[0].url, 'https://europepmc.org/article/MED/99');
  const down = await gatherEvidence({ title: 'Glycolysis', claim: 'phosphofructokinase is inhibited by ATP', fetchImpl: async () => { throw new Error('offline'); } });
  assert.deepEqual(down, { textbook: [], online: [], failed: true });
  assert.match(evidenceBlock(down), /none found/);
  // A record with no real text is not evidence.
  const thin = await gatherEvidence({ title: 'Glycolysis', claim: 'phosphofructokinase is inhibited by ATP', fetchImpl: async () => ({ ok: true, json: async () => ({ resultList: { result: [{ id: 'NBK2', source: 'NBK', title: 'x', abstractText: 'short' }] } }) }) });
  assert.equal(thin.textbook.length, 0);
});

const judgeSays = (verdict) => async () => JSON.stringify(verdict);
let learner = 0;
const base = { get uid() { learner += 1; return `u${learner}`; }, lessonId: 'biochemistry-03', title: 'Glycolysis', claim: 'Phosphofructokinase is inhibited by ATP, the answer said activated', answer: 'ATP activates PFK-1.', question: 'What does ATP do to PFK-1?' };

test('a verified challenge is saved and then used in later answers', async () => {
  const db = fakeDb();
  const generate = judgeSays({ verdict: 'learner_right', correction: 'ATP inhibits PFK-1.', textbook: ['T:NBK:NBK1'], online: ['O:MED:99'] });
  const outcome = await handleChallenge({ ...base, generate, fetchImpl: europePmcFetch(), db });
  assert.equal(outcome.status, 'verified');
  const items = await correctionsFor('biochemistry-03', { db });
  assert.equal(items.length, 1);
  assert.equal(items[0].textbook[0].url, 'https://www.ncbi.nlm.nih.gov/books/NBK1/');
  assert.match(correctionsBlock(items), /ATP inhibits PFK-1/);
  assert.equal(correctionsBlock([]), '');
});

test('no textbook or no online source found means nothing goes live and the AI is not even asked', async () => {
  for (const options of [{ books: false }, { papers: false }]) {
    const db = fakeDb();
    let asked = false;
    const outcome = await handleChallenge({ ...base, generate: async () => { asked = true; return '{}'; }, fetchImpl: europePmcFetch(options), db });
    assert.equal(outcome.status, 'unclear');
    assert.equal(asked, false);
    assert.equal((await correctionsFor('biochemistry-03', { db })).length, 0);
  }
});

test('a learner who is wrong, or an AI that cannot be parsed, changes nothing', async () => {
  const wrong = fakeDb();
  const rejected = await handleChallenge({ ...base, generate: judgeSays({ verdict: 'ai_right', correction: '', textbook: [], online: [] }), fetchImpl: europePmcFetch(), db: wrong });
  assert.equal(rejected.status, 'rejected');
  const garbled = fakeDb();
  const unclear = await handleChallenge({ ...base, generate: async () => 'not json', fetchImpl: europePmcFetch(), db: garbled });
  assert.equal(unclear.status, 'unclear');
  assert.equal((await correctionsFor('biochemistry-03', { db: wrong })).length, 0);
});

test('a claim that could not be checked is checked again later', async () => {
  const judge = judgeSays({ verdict: 'ai_right', correction: '', textbook: [], online: [] });
  const offline = async () => { throw new Error('offline'); };
  for (const broken of [{ generate: judge, fetchImpl: offline }, { generate: async () => 'not json', fetchImpl: europePmcFetch() }]) {
    const db = fakeDb();
    const first = await handleChallenge({ ...base, ...broken, db });
    assert.equal(first.status, 'unclear');
    assert.match(first.message, /try again later/);
    const second = await handleChallenge({ ...base, generate: judge, fetchImpl: europePmcFetch(), db });
    assert.equal(second.status, 'rejected');
    assert.equal(db.store.get(`aiChallenges/${challengeKey(base.lessonId, base.claim)}`).count, 2);
  }
});

test('a correction that could not be saved is not marked verified, so it can be sent again', async () => {
  const db = fakeDb();
  const doc = db.doc;
  let fail = true;
  db.doc = (path) => ({ ...doc(path), async set(data) { if (fail && path.startsWith('lessonCorrections/')) throw new Error('out of writes'); db.store.set(path, data); } });
  const generate = judgeSays({ verdict: 'learner_right', correction: 'ATP inhibits PFK-1.', textbook: ['T:NBK:NBK1'], online: ['O:MED:99'] });
  await assert.rejects(handleChallenge({ ...base, generate, fetchImpl: europePmcFetch(), db }));
  fail = false;
  assert.equal((await handleChallenge({ ...base, generate, fetchImpl: europePmcFetch(), db })).status, 'verified');
  assert.equal((await correctionsFor(base.lessonId, { db })).length, 1);
});

test('a repeated challenge returns the earlier result without asking the AI again', async () => {
  const db = fakeDb();
  const generate = judgeSays({ verdict: 'ai_right', correction: '', textbook: [], online: [] });
  await handleChallenge({ ...base, generate, fetchImpl: europePmcFetch(), db });
  let again = false;
  const second = await handleChallenge({ ...base, uid: 'u2', generate: async () => { again = true; return '{}'; }, fetchImpl: europePmcFetch(), db });
  assert.equal(second.status, 'rejected');
  assert.equal(again, false);
});

test('bad input, no database and too many challenges are turned away', async () => {
  const db = fakeDb();
  assert.equal((await handleChallenge({ ...base, claim: 'no', db })).status, 'invalid');
  assert.equal((await handleChallenge({ ...base, lessonId: '../bad id', db })).status, 'invalid');
  assert.equal((await handleChallenge({ ...base, db: null })).status, 'unavailable');
  let last;
  for (let i = 0; i < 7; i += 1) last = await handleChallenge({ ...base, uid: 'busy', claim: `Claim number ${i} about glycolysis`, generate: judgeSays({ verdict: 'unclear', correction: '', textbook: [], online: [] }), fetchImpl: europePmcFetch(), db });
  assert.equal(last.status, 'rate');
});

test('corrections are capped and a database that fails does not stop answers', async () => {
  assert.deepEqual(await correctionsFor('x', { db: { doc: () => ({ get: async () => { throw new Error('quota'); } }) } }), []);
  assert.deepEqual(await correctionsFor('', { db: fakeDb() }), []);
  const many = Array.from({ length: 40 }, (_, i) => ({ correction: `Fact ${i}` }));
  assert.equal(correctionsBlock(many).split('\n').filter((line) => /^\d+\. /.test(line)).length, 25);
});

// ── Admin page ──
import { adminChallengeAction, adminChallengeReport } from '../api/_ai-corrections.mjs';

function listingDb() {
  const db = fakeDb();
  const baseDoc = db.doc;
  db.doc = (path) => ({ ...baseDoc(path), async update(changes) { const data = db.store.get(path); if (!data) throw new Error('missing'); db.store.set(path, { ...data, ...changes }); } });
  db.collection = (name) => ({ list: async () => ({ docs: [...db.store.entries()].filter(([path]) => path.startsWith(`${name}/`)).map(([path, data]) => ({ id: path.split('/')[1], data: () => data })) }) });
  return db;
}

test('the admin page lists unconfirmed challenges and the corrections in use', async () => {
  const db = listingDb();
  const key = challengeKey('l1', 'something is off in this answer');
  db.store.set(`aiChallenges/${key}`, { lessonId: 'l1', claim: 'something is off in this answer', status: 'unclear', count: 2, at: '2026-12-26T10:00:00Z' });
  db.store.set('aiChallenges/other', { lessonId: 'l1', claim: 'x', status: 'rejected', at: '2026-12-26T09:00:00Z' });
  db.store.set('lessonCorrections/l1', { lessonId: 'l1', items: [{ key: 'k1', correction: 'A fact.', textbook: [], online: [] }] });
  const report = await adminChallengeReport({ db });
  assert.equal(report.pending.length, 1);
  assert.equal(report.pending[0].key, key);
  assert.equal(report.corrections.length, 1);
  assert.equal((await adminChallengeReport({ db: null })).configured, false);
});

test('an admin can dismiss, accept in their own words, and remove again', async () => {
  const db = listingDb();
  const claim = 'something is off in this answer';
  const key = challengeKey('l1', claim);
  db.store.set(`aiChallenges/${key}`, { lessonId: 'l1', claim, status: 'unclear', count: 1, at: 'a' });

  assert.equal((await adminChallengeAction({ op: 'accept', key, lessonId: 'l1', correction: 'short', db })).status, 400);
  assert.equal((await adminChallengeAction({ op: 'accept', key: 'nope', lessonId: 'l1', correction: 'A full correct sentence.', db })).status, 400);

  assert.equal((await adminChallengeAction({ op: 'accept', key, lessonId: 'l1', correction: 'PFK-1 is inhibited by ATP and citrate.', db })).status, 200);
  assert.equal(db.store.get(`aiChallenges/${key}`).status, 'verified');
  const items = db.store.get('lessonCorrections/l1').items;
  assert.equal(items.length, 1);
  assert.equal(items[0].by, 'admin');
  assert.match(correctionsBlock(await correctionsFor('l1', { db })), /PFK-1/);

  assert.equal((await adminChallengeAction({ op: 'remove', key, lessonId: 'l1', db })).status, 200);
  assert.equal(db.store.get('lessonCorrections/l1').items.length, 0);
  assert.equal(db.store.get(`aiChallenges/${key}`).status, 'dismissed');
  assert.deepEqual(await correctionsFor('l1', { db }), []);

  db.store.set(`aiChallenges/${key}`, { lessonId: 'l1', claim, status: 'unclear', count: 1, at: 'a' });
  assert.equal((await adminChallengeAction({ op: 'dismiss', key, lessonId: 'l1', db })).status, 200);
  assert.equal(db.store.get(`aiChallenges/${key}`).status, 'dismissed');
  assert.equal((await adminChallengeAction({ op: 'bogus', key, lessonId: 'l1', db })).status, 400);
});
