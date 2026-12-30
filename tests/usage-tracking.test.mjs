// Counting app use for the team (owner, 2026-12-30): what each page counts as, quiz steps, searches
// that found nothing, and crash totals, with nothing that says who it was.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { cleanCrashMessage, cleanRelease, cleanSearch, CRASH_SAVE_EVERY_MS, deviceKind, handleUsageAction, saveCrash } from '../api/_usage-totals.mjs';
import { withRelease, withScriptPolicy } from '../scripts/add-script-policy.mjs';
import { cleanMissedSearch, quizStepReached, shouldCount, usageForRoute } from '../src/data/usage-rules.ts';

const sentinel = (value) => value && typeof value === 'object' && value.kind === 'increment';

/** A small stand-in for grate-apex-8. */
function fakeDb() {
  const docs = new Map();
  let writes = 0;
  const apply = (data, changes) => {
    for (const [key, value] of Object.entries(changes)) {
      const parts = key.split('.');
      let at = data;
      for (const part of parts.slice(0, -1)) at = at[part] ??= {};
      const last = parts.at(-1);
      at[last] = sentinel(value) ? (at[last] ?? 0) + value.value : value;
    }
  };
  return {
    docs,
    get writes() { return writes; },
    doc: (path) => ({
      get: async () => ({ data: () => (docs.has(path) ? structuredClone(docs.get(path)) : undefined) }),
      set: async (data, rule) => {
        if (rule?.exists === false && docs.has(path)) throw Object.assign(new Error('exists'), { code: 9 });
        docs.set(path, structuredClone(data));
      },
      update: async (changes, rule = { exists: true }) => {
        if (rule?.exists && !docs.has(path)) throw Object.assign(new Error('No document to update'), { code: 'NOT_FOUND' });
        if (!docs.has(path)) docs.set(path, {});
        writes += 1;
        apply(docs.get(path), changes);
      },
    }),
  };
}

test('pages count as the part of the app they belong to', () => {
  assert.equal(usageForRoute('/'), 'feed');
  assert.equal(usageForRoute('/learn/'), 'studyHome');
  assert.equal(usageForRoute('/explore/watch', { v: 'x' }), 'videos');
  assert.equal(usageForRoute('/learn/sign-lesson'), 'signLanguage');
  assert.equal(usageForRoute('/learn/flashcards'), 'flashcards');
  assert.equal(usageForRoute('/learn/quiz', { exam: 'mock' }), 'mock');
  assert.equal(usageForRoute('/games/golden-hour'), 'games');
  for (const page of ['/settings', '/login', '/privacy', '/learn/admin-health', '/learn/question-reports']) assert.equal(usageForRoute(page), null, page);
});

test('the same part counts once in 20 minutes', () => {
  assert.equal(shouldCount(undefined, 1000), true);
  assert.equal(shouldCount(1000, 1000 + 19 * 60_000), false);
  assert.equal(shouldCount(1000, 1000 + 20 * 60_000), true);
});

test('quiz steps', () => {
  assert.equal(quizStepReached(0, 10), 0);
  assert.equal(quizStepReached(1, 10), 1);
  assert.equal(quizStepReached(4, 10), 1);
  assert.equal(quizStepReached(5, 10), 2);
  assert.equal(quizStepReached(1, 1), 2);
  assert.equal(quizStepReached(0, 0), 0);
});

test('a missed search leaves the device only when it looks like a topic', () => {
  assert.equal(cleanMissedSearch('  Cranial   NERVES table '), 'cranial nerves table');
  assert.equal(cleanMissedSearch('vitamin b12'), 'vitamin b12');
  for (const typed of ['ab', 'ama@example.com', '@ama_m', '0241234567', 'https://x.y', 'my friend said that he would call me', '12 34']) assert.equal(cleanMissedSearch(typed), null, typed);
  assert.equal(cleanSearch('cranial nerves table'), 'cranial nerves table');
  for (const text of [null, 7, 'a@b.co', '0241234567', '<b>bold</b>', 'one two three four five six']) assert.equal(cleanSearch(text), null, String(text));
});

test('the words of a search are kept only from the third time', async () => {
  const db = fakeDb();
  const now = Date.UTC(2026, 11, 30);
  const send = () => handleUsageAction({ body: { text: 'pharmacokinetics' }, db, now });
  await send();
  await send();
  assert.doesNotMatch(JSON.stringify([...db.docs]), /pharmaco/);
  assert.equal((await send()).body.saved, true);
  const [entry] = Object.values(db.docs.get('searchMisses/2026-12').searches);
  assert.deepEqual(entry, { n: 3, text: 'pharmacokinetics' });
  assert.equal((await handleUsageAction({ body: { text: 'a@b.co' }, db })).status, 400);
  assert.equal((await handleUsageAction({ body: { text: 'pharmacokinetics' }, db: null })).body.saved, false);
});

test('crash totals: one record per error, no learner, at most one write a minute', async () => {
  const db = fakeDb();
  const at = Date.UTC(2026, 11, 30, 12);
  const report = { message: 'TypeError: x of ama@example.com', page: '/learn/quiz?lesson=l1', where: 'window', agent: 'Mozilla (Linux; Android 14)', release: 'b335bdf4e310', user: 'secretUid123', stack: 'secret stack' };
  assert.equal(await saveCrash(report, { db, now: at }), true);
  assert.equal(await saveCrash(report, { db, now: at + 1000 }), false);
  assert.equal(await saveCrash(report, { db, now: at + 2000 }), false);
  assert.equal(await saveCrash({ ...report, release: 'aaaaaaaa' }, { db, now: at + CRASH_SAVE_EVERY_MS }), true);
  assert.equal(await saveCrash(report, { db, now: at + CRASH_SAVE_EVERY_MS }), true);
  assert.equal(db.docs.size, 1);
  assert.equal(db.writes, 3);
  const [saved] = [...db.docs.values()];
  assert.equal(saved.count, 5);
  assert.deepEqual(saved.releases, { rb335bdf4: 4, raaaaaaaa: 1 });
  assert.deepEqual(saved.devices, { android: 5 });
  assert.equal(saved.page, '/learn/quiz');
  assert.equal(saved.firstRelease, 'b335bdf4');
  assert.doesNotMatch(JSON.stringify(saved), /secret|ama@|l1/);
});

test('a database that fails or is not connected never breaks a crash report', async () => {
  const broken = { doc: () => ({ update: async () => { throw new Error('Quota exceeded'); } }) };
  assert.equal(await saveCrash({ message: 'other', page: '/' }, { db: broken }), false);
  assert.equal(await saveCrash({ message: 'other', page: '/' }, { db: null }), false);
});

test('crash details are cleaned', () => {
  assert.equal(cleanCrashMessage('Failed https://grateapex.vercel.app/a.js?token=abc'), 'Failed https://grateapex.vercel.app/a.js');
  assert.equal(cleanCrashMessage('No user aB3dE5gH7jK9mN1pQ3rS5tU7'), 'No user [code]');
  assert.equal(cleanRelease('../x'), 'unknown');
  assert.equal(deviceKind('Mozilla/5.0 (iPhone; CPU)'), 'iphone');
});

test('the build writes its commit into each page, after the script policy', () => {
  const page = '<html><head><title>x</title></head></html>';
  const out = withScriptPolicy(withRelease(page, 'b335bdf4e310efb63355e444a1c092a56468e3a5'));
  assert.match(out, /<head><meta http-equiv="Content-Security-Policy"[^>]*><meta name="app-release" content="b335bdf4"\/>/);
  assert.equal(withRelease(page, undefined), page);
});

test('usage counts carry no typed text to Google Analytics', () => {
  const text = readFileSync('src/data/usage.ts', 'utf8');
  const sent = [...text.matchAll(/track\('([a-z_]+)', \{([^}]*)\}/g)].map((found) => [found[1], found[2].trim()]);
  assert.deepEqual(sent, [['feature_open', 'feature'], ['quiz_step', 'step, kind, questions'], ['ai_request', 'mode']]);
});
