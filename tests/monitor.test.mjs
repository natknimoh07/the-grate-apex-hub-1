import assert from 'node:assert/strict';
import test from 'node:test';

import { alertAiLimit, sendAlert } from '../api/_alert.mjs';
import { aiLeft, resetStart, warnings } from '../api/_monitor.mjs';

test('the free day starts at 08:00 GMT', () => {
  assert.equal(resetStart(Date.parse('2026-12-23T07:59:00Z')), Date.parse('2026-12-22T08:00:00Z'));
  assert.equal(resetStart(Date.parse('2026-12-23T08:00:00Z')), Date.parse('2026-12-23T08:00:00Z'));
});

test('warnings start at 70% or on a used-up allowance', () => {
  const lines = warnings([{ id: 'a', name: 'A', share: 0.69 }, { id: 'b', name: 'B', share: 0.7, reads: 1, writes: 14000 }], [{ id: 'c', name: 'C', quota: true }]);
  assert.equal(lines.length, 2);
});

test('AI requests left come from the answer headers', async () => {
  const fetchImpl = async () => new Response('{}', { headers: { 'x-ratelimit-remaining-requests': '12', 'x-ratelimit-limit-requests': '1000' } });
  assert.deepEqual(await aiLeft({ env: { CHAT_API_KEY: 'k' }, fetchImpl }), { model: 'openai/gpt-oss-120b', left: 12, limit: 1000 });
});

test('an alert is sent once a day, and a short AI wait sends none', async () => {
  let calls = 0;
  const options = { env: { RESEND_API_KEY: 'k' }, fetchImpl: async () => { calls += 1; return new Response('{}'); } };
  await sendAlert('t', 's', 'x', options);
  await sendAlert('t', 's', 'x', options);
  assert.equal(calls, 1);
  assert.equal(await alertAiLimit(5000, 'x'), false);
});
