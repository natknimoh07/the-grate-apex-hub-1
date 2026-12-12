// Apex Wrapped's guess-your-stat game and its shattering glass (owner, 2026-12-12:
// "interactive and exciting where you try to guess your stat", "shattering glass").
import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  glassShards, guessChoices, guessVerdict, nameChoices, roundLikeAGuess, scoreLine, seededRandom, verdictLine,
} from '../src/data/wrapped-game-rules.ts';

test('the same seed gives the same sequence', () => {
  const a = seededRandom('x');
  const b = seededRandom('x');
  const c = seededRandom('y');
  const first = [a(), a(), a()];
  assert.deepEqual(first, [b(), b(), b()]);
  assert.notDeepEqual(first, [c(), c(), c()]);
  for (const n of first) assert.ok(n >= 0 && n < 1);
});

test('guesses are rounded like a person would', () => {
  assert.equal(roundLikeAGuess(7.4), 7);
  assert.equal(roundLikeAGuess(43), 43);
  assert.equal(roundLikeAGuess(347), 350);
  assert.equal(roundLikeAGuess(1234), 1200);
  assert.equal(roundLikeAGuess(0.2), 1);
});

test('three different choices, the real number among them, the same every time', () => {
  for (const answer of [0, 1, 2, 5, 12, 47, 348, 1234, 98765]) {
    const choices = guessChoices(answer, 'answered');
    assert.equal(choices.length, 3, String(answer));
    assert.equal(new Set(choices).size, 3, String(answer));
    assert.ok(choices.includes(answer), String(answer));
    assert.deepEqual(choices, [...choices].sort((a, b) => a - b));
    assert.deepEqual(choices, guessChoices(answer, 'answered'));
  }
  // A real choice: the other numbers are clearly apart from the answer.
  const [low, , high] = guessChoices(1000, 'q');
  assert.ok(low < 800 && high > 1300);
});

test('name choices hold the real one and two others', () => {
  const list = nameChoices('Lessons', ['Lessons', 'Flashcards', 'Apex AI', 'Battles'], 'top');
  assert.equal(list.length, 3);
  assert.ok(list.includes('Lessons'));
  assert.equal(new Set(list).size, 3);
  assert.deepEqual(list, nameChoices('Lessons', ['Lessons', 'Flashcards', 'Apex AI', 'Battles'], 'top'));
  assert.deepEqual(nameChoices('Lessons', ['Lessons'], 'top'), ['Lessons']);
});

test('the reveal says how the guess went', () => {
  assert.equal(guessVerdict(40, 40), 'right');
  assert.equal(guessVerdict(20, 40), 'low');
  assert.equal(guessVerdict(80, 40), 'high');
  assert.equal(guessVerdict('Battles', 'Lessons'), 'low');
  assert.match(verdictLine('right', 'number'), /Spot on/);
  assert.match(verdictLine('low', 'number'), /more than you thought/);
  assert.equal(scoreLine(0, 0), null);
  assert.match(scoreLine(3, 3), /all 3/);
  assert.match(scoreLine(1, 3), /1 of 3/);
});

const area = (points) => {
  const p = points.split(' ').map((pair) => pair.split(',').map(Number));
  let sum = 0;
  for (let i = 0; i < p.length; i++) {
    const [x1, y1] = p[i];
    const [x2, y2] = p[(i + 1) % p.length];
    sum += x1 * y2 - x2 * y1;
  }
  return Math.abs(sum) / 2;
};

test('the shards cover the whole pane, wherever it is hit', () => {
  for (const [x, y] of [[160, 120], [20, 30], [300, 230], [0.5, 239.5]]) {
    const shards = glassShards(320, 240, x, y, `pane${x}`);
    assert.equal(shards.length, 18);
    const total = shards.reduce((sum, shard) => sum + area(shard.points), 0);
    assert.ok(Math.abs(total - 320 * 240) < 320 * 240 * 0.01, `${x},${y}: ${total}`);
    for (const shard of shards) {
      assert.ok(Number.isFinite(shard.dx) && Number.isFinite(shard.dy) && Number.isFinite(shard.spin));
      assert.ok(shard.cx >= -1 && shard.cx <= 321 && shard.cy >= -1 && shard.cy <= 241);
    }
  }
});
