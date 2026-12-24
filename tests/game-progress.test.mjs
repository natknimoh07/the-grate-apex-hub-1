import assert from 'node:assert/strict';
import { test } from 'node:test';

import { cleanGameProgress, gameRoundXp, mergeGameProgress, NO_PROGRESS, parseGameMessage, progressGrew } from '../src/data/game-progress-rules.ts';

const from = 'grateapex-game';
const p = (numbers, repairs = {}, epoch = 0) => ({ epoch, numbers, repairs });
const repair = (at, step = 0) => ({ due: '2026-12-25', step, at });

test('only a game’s own messages are read', () => {
  assert.equal(parseGameMessage({ type: 'ready' }), null);
  assert.equal(parseGameMessage('ready'), null);
  assert.equal(parseGameMessage({ from, type: 'round', key: '<b>' }), null);
  assert.equal(parseGameMessage({ from, type: 'open', page: 'https://example.com' }), null);
  assert.deepEqual(parseGameMessage({ from, type: 'round', key: 'tca:run', label: 'Krebs cycle, run it' }), { type: 'round', key: 'tca:run', label: 'Krebs cycle, run it' });
});

test('damaged progress is dropped, good progress kept', () => {
  assert.deepEqual(cleanGameProgress(null), NO_PROGRESS);
  assert.deepEqual(cleanGameProgress(p({ 's:tca:run': 3, 'bad key': 1, 's:x': -1, 'b:x': 'many' }, { 'tca|Aconitase': repair(5), y: null, z: { due: 'soon', step: 0, at: 1 } })),
    p({ 's:tca:run': 3 }, { 'tca|Aconitase': repair(5) }));
});

test('two devices: the larger number, the newer repair, either way round', () => {
  const a = p({ 's:a': 3, 's:b': 1 }, { k: repair(10) });
  const b = p({ 's:b': 2 }, { k: repair(20, 1), l: repair(1) });
  const joined = p({ 's:a': 3, 's:b': 2 }, { k: repair(20, 1), l: repair(1) });
  assert.deepEqual(mergeGameProgress(a, b), joined);
  assert.deepEqual(mergeGameProgress(b, a), joined);
  assert.ok(progressGrew(a, joined));
  assert.ok(!progressGrew(joined, mergeGameProgress(joined, a)));
});

test('a reset wins over older progress', () => {
  assert.deepEqual(mergeGameProgress(p({ 's:a': 3 }), p({}, {}, 100)), p({}, {}, 100));
  assert.deepEqual(mergeGameProgress(p({ 's:a': 1 }, {}, 200), p({ 's:a': 3 }, {}, 100)).numbers, { 's:a': 1 });
});

test('XP: a level, the liver, and one scramble today', () => {
  assert.equal(gameRoundXp('blood:parts', '2026-12-24'), 10);
  assert.equal(gameRoundXp('day', '2026-12-24'), 20);
  assert.equal(gameRoundXp('day:2026-12-24', '2026-12-24'), 10);
  assert.equal(gameRoundXp('day:2027-01-01', '2026-12-24'), 0);
});
