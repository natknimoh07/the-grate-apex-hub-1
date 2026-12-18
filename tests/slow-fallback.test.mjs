// A slow database must never hold a page: lib/slow-fallback.ts.
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { answerOrFallback, waitAtMost } from '../src/lib/slow-fallback.ts';

const later = (ms, value, fail = false) => new Promise((resolve, reject) => setTimeout(() => (fail ? reject(new Error(String(value))) : resolve(value)), ms));

test('a quick answer is used, and the fallback is never asked', async () => {
  let asked = 0;
  const value = await answerOrFallback(later(5, 'fresh'), async () => { asked += 1; return 'saved'; }, 60);
  assert.equal(value, 'fresh');
  await later(90, null);
  assert.equal(asked, 0);
});

test('a slow answer is replaced by the saved copy once the wait is over', async () => {
  const started = Date.now();
  const value = await answerOrFallback(later(400, 'fresh'), async () => 'saved', 40);
  assert.equal(value, 'saved');
  assert.ok(Date.now() - started < 300, 'did not wait for the slow request');
});

test('with nothing saved the page waits for the request, as before', async () => {
  assert.equal(await answerOrFallback(later(120, 'fresh'), async () => null, 30), 'fresh');
});

test('a fallback that fails is the same as having nothing saved', async () => {
  assert.equal(await answerOrFallback(later(80, 'fresh'), async () => { throw new Error('storage'); }, 20), 'fresh');
});

test('an early failure still reaches the page; a late one does not become an unhandled error', async () => {
  await assert.rejects(answerOrFallback(later(5, 'down', true), async () => 'saved', 60), /down/);
  const value = await answerOrFallback(later(60, 'down', true), async () => 'saved', 10);
  assert.equal(value, 'saved');
  await later(120, null); // the late failure happens here; the test run would fail on an unhandled rejection
});

test('waitAtMost returns when the work ends or the time is up, and never throws', async () => {
  const started = Date.now();
  await waitAtMost(later(500, 'slow'), 40);
  assert.ok(Date.now() - started < 300);
  await waitAtMost(later(5, 'x', true), 100);
  await waitAtMost(later(5, 'ok'), 100);
});
