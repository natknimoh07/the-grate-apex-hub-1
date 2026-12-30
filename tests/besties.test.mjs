import assert from 'node:assert/strict';
import test from 'node:test';

import { BESTIE_ART } from '../src/data/bestie-art.ts';
import { BESTIE_LEVELS, closenessOf, levelAt, nextStep } from '../src/data/besties-rules.ts';

const NOW = new Date('2026-12-30T20:00:00').getTime();
const msg = (who, daysAgo, extra = {}) => ({ sender_id: who, created_at: new Date(NOW - daysAgo * 86_400_000 - 60_000).toISOString(), ...extra });
const fullDay = (d) => [msg('me', d, { stump: true }), msg('you', d, { stump: true }), msg('me', d, { answer: true }), msg('you', d, { answer: true })];
const days = (n, make) => Array.from({ length: n }, (_, d) => make(d)).flat();

test('a full day is 8 points, and repeats add nothing', () => {
  assert.equal(closenessOf([...fullDay(0), ...fullDay(0)], 'me', 'you', NOW).points, 8);
});

test('one side alone earns nothing', () => {
  const c = closenessOf(days(30, (d) => [msg('me', d, { stump: true }), msg('me', d)]), 'me', 'you', NOW);
  assert.equal(c.points, 0);
  assert.equal(c.level, null);
});

test('messages alone stop at Close friend; stamping makes a Bestie', () => {
  const chatting = closenessOf(days(30, (d) => [msg('me', d), msg('you', d)]), 'me', 'you', NOW);
  assert.equal(chatting.points, 60);
  assert.equal(chatting.level.id, 'close');
  assert.equal(closenessOf(days(13, fullDay), 'me', 'you', NOW).level.id, 'bestie');
});

test('only the last 30 days count, and others do not', () => {
  assert.equal(closenessOf(days(10, (d) => fullDay(d + 30)), 'me', 'you', NOW).points, 0);
  assert.equal(closenessOf([msg('me', 0), msg('someone', 0)], 'me', 'you', NOW).points, 0);
});

test('the next step names what is left today', () => {
  const step = (messages) => nextStep(closenessOf(messages, 'me', 'you', NOW).today, 'Kofi');
  assert.match(step([]), /^Stamp Kofi today/);
  assert.match(step([msg('me', 0, { stump: true })]), /once Kofi joins/);
  assert.match(step([msg('me', 0, { stump: true }), msg('you', 0, { stump: true })]), /^Answer Kofi/);
  assert.match(step(fullDay(0)), /8 points today/);
});

test('every level has its own badge', () => {
  for (const level of BESTIE_LEVELS) assert.match(BESTIE_ART[level.id], /^<svg/);
  assert.equal(new Set(Object.values(BESTIE_ART)).size, 3);
  assert.equal(levelAt(19), null);
  assert.equal(levelAt(20).id, 'buddy');
});
