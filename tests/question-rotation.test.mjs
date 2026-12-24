import assert from 'node:assert/strict';
import { test } from 'node:test';

import { baseIdsOf, drawFromPool, inDrawOrder, mergePool, mergeStores, missedBaseIds, rotationNote } from '../src/data/learning/rotation-rules.ts';

const pool = (n) => Array.from({ length: n }, (_, i) => ({ id: `q${i}` }));

test('a draw gives only questions not answered yet, until the set is finished', () => {
  const questions = pool(100);
  let state;
  const answered = new Set();
  for (let round = 0; round < 3; round += 1) {
    const draw = drawFromPool({ pool: questions, size: 30, state, seed: `a${round}` });
    assert.equal(draw.picked.length, 30);
    assert.equal(draw.newRound, false);
    for (const question of draw.picked) {
      assert.ok(!answered.has(question.id), 'never a question already answered');
      answered.add(question.id);
    }
    state = { round: 1, seen: [...answered] };
  }
  assert.equal(answered.size, 90);
  // Only 10 left but 30 asked: the 10 new ones, then a new round starts topped up from the old ones.
  const last = drawFromPool({ pool: questions, size: 30, state, seed: 'last' });
  assert.equal(last.picked.length, 30);
  assert.equal(last.newRound, true);
  assert.deepEqual(last.next, { round: 2, seen: [] });
  const ids = last.picked.map((question) => question.id);
  assert.equal(new Set(ids).size, 30);
  assert.ok(questions.filter((question) => !answered.has(question.id)).every((question) => ids.includes(question.id)));
});

test('when everything has been answered the new round starts with the missed questions', () => {
  const questions = pool(50);
  const state = { round: 1, seen: questions.map((question) => question.id) };
  const missed = new Set(['q3', 'q7', 'q40']);
  const draw = drawFromPool({ pool: questions, size: 10, state, seed: 's', missed: (id) => missed.has(id) });
  assert.equal(draw.newRound, true);
  assert.equal(draw.round, 2);
  assert.deepEqual(new Set(draw.picked.slice(0, 3).map((question) => question.id)), missed);
});

test('"all" means every question not answered yet', () => {
  const questions = pool(20);
  const state = { round: 1, seen: ['q0', 'q1', 'q2'] };
  const draw = drawFromPool({ pool: questions, size: Infinity, state, seed: 'x' });
  assert.equal(draw.picked.length, 17);
  assert.equal(draw.newRound, false);
  const done = drawFromPool({ pool: questions, size: Infinity, state: { round: 1, seen: questions.map((q) => q.id) }, seed: 'x' });
  assert.equal(done.picked.length, 20);
  assert.equal(done.newRound, true);
});

test('a question is the same question whatever version of it was asked', () => {
  const ids = ['legacy:c:a1', 'legacy:c:b2', 'legacy:c:c3', 'legacy:c:d4', 'legacy:c:e5'];
  assert.deepEqual(baseIdsOf('legacy:c:a1:tf', ids), ['legacy:c:a1']);
  assert.deepEqual(baseIdsOf('legacy:c:a1:type', ids), ['legacy:c:a1']);
  assert.deepEqual(baseIdsOf('legacy:c:match:a1-c3-d4-e5', ids).sort(), ['legacy:c:a1', 'legacy:c:c3', 'legacy:c:d4', 'legacy:c:e5']);
  assert.deepEqual(baseIdsOf('match:x1|x2|x3|x4', []), ['x1', 'x2', 'x3', 'x4']);
});

test('the latest answer decides whether a question counts as missed', () => {
  const missed = missedBaseIds([
    { questionId: 'a', correct: false, attemptedAt: 1 },
    { questionId: 'a', correct: true, attemptedAt: 2 },
    { questionId: 'b:tf', correct: true, attemptedAt: 1 },
    { questionId: 'b', correct: false, attemptedAt: 5 },
  ]);
  assert.deepEqual([...missed], ['b']);
});

test('devices merge: the later round wins, the same round shares its answers', () => {
  assert.deepEqual(mergePool({ round: 1, seen: ['a'] }, { round: 2, seen: [] }), { round: 2, seen: [] });
  assert.deepEqual(mergePool({ round: 1, seen: ['a'] }, { round: 1, seen: ['b'] }).seen.sort(), ['a', 'b']);
  assert.deepEqual(Object.keys(mergeStores({ x: { round: 1, seen: [] } }, { y: { round: 1, seen: [] } })).sort(), ['x', 'y']);
});

test('the note tells the learner the app remembers', () => {
  const draw = drawFromPool({ pool: pool(700), size: 30, state: undefined, seed: 's' });
  assert.match(rotationNote(draw), /remembers/);
  const later = drawFromPool({ pool: pool(700), size: 30, state: { round: 1, seen: pool(30).map((q) => q.id) }, seed: 's' });
  assert.match(rotationNote(later), /answered 30 of 700/);
});

test('a resumed practice gets its questions back in the order they were dealt', () => {
  // HB practice builds its screens from the order, so the bank's order would drop saved questions on resume.
  const bank = pool(50);
  const dealt = drawFromPool({ pool: bank, size: 20, seed: 'x' }).picked.map((question) => question.id);
  assert.deepEqual(inDrawOrder(dealt, bank, (question) => question.id).map((question) => question.id), dealt);
  assert.deepEqual(inDrawOrder(['q3', 'gone', 'q1'], bank, (question) => question.id).map((question) => question.id), ['q3', 'q1']);
});
