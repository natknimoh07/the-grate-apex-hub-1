// More Apex Wrapped pages (owner, 2026-12-12: "who your alter ego is"): the study type
// from the learner's own habits, and when they study.
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { ALTER_EGOS, alterEgo, hourName, studyRhythm } from '../src/data/wrapped-persona-rules.ts';

const at = (y, m, d, h) => new Date(y, m, d, h, 15).getTime();
const base = { answered: 0, accuracy: 0, longestStreak: 0, studyDays: 0, bestDay: 0, lessons: 0, battles: 0, featuresUsed: 0, nightShare: 0, morningShare: 0 };

test('the rhythm counts answers by hour, weekday and month of the year', () => {
  const times = [at(2026, 2, 3, 22), at(2026, 2, 4, 23), at(2026, 2, 5, 23), at(2026, 5, 1, 7), at(2025, 2, 1, 23)];
  const r = studyRhythm(times, 2026);
  assert.equal(r.total, 5);
  assert.equal(r.peakHour, 23);
  assert.equal(r.peakMonth, 2);
  assert.equal(r.byMonth.reduce((a, b) => a + b, 0), 4); // last year's answer is not in the months
  assert.equal(r.nightShare, 4 / 5);
  assert.equal(r.morningShare, 1 / 5);
  const empty = studyRhythm([], 2026);
  assert.equal(empty.peakHour, null);
  assert.equal(empty.nightShare, 0);
});

test('hours read naturally', () => {
  assert.equal(hourName(0), 'midnight');
  assert.equal(hourName(9), '9 am');
  assert.equal(hourName(12), 'noon');
  assert.equal(hourName(22), '10 pm');
});

test('the alter ego follows the learner\'s strongest habit, with the reason', () => {
  const owl = alterEgo({ ...base, answered: 400, nightShare: 0.6, studyDays: 30, bestDay: 30 });
  assert.equal(owl.id, 'nightOwl');
  assert.match(owl.because, /60% of your answers/);
  assert.equal(alterEgo({ ...base, answered: 400, longestStreak: 40, studyDays: 60, bestDay: 12 }).id, 'marathoner');
  assert.equal(alterEgo({ ...base, answered: 300, accuracy: 93 }).id, 'sharpshooter');
  assert.equal(alterEgo({ ...base, battles: 20 }).id, 'gladiator');
  assert.equal(alterEgo({ ...base, featuresUsed: 14 }).id, 'explorer');
  assert.equal(alterEgo(base).id, 'risingStar');
});

test('every study type has an opposite that exists, and names another type', () => {
  for (const [id, ego] of Object.entries(ALTER_EGOS)) {
    assert.ok(ALTER_EGOS[ego.opposite], id);
    assert.notEqual(ego.opposite, id);
    assert.match(ego.name, /^The /);
  }
});

test('the screen never compares the learner with another learner', async () => {
  const { readFileSync } = await import('node:fs');
  const screen = readFileSync(new URL('../src/app/wrapped.tsx', import.meta.url), 'utf8');
  assert.match(screen, /alterEgo\(/);
  assert.doesNotMatch(screen, /collection\(|getDocs|getDoc\(/);
});

test('the share picture can carry the study type, still within six lines', async () => {
  const { wrappedShareCard, wrappedStats } = await import('../src/data/wrapped-rules.ts');
  const stats = wrappedStats({
    year: 2026, lessons: 34, answered: 1250, correct: 1000, longestStreak: 12, studyDays: 40, bestDay: 120, xp: 5400,
    strongest: { id: 't', name: 'Thorax', answered: 40, correct: 36, accuracy: 90 }, weakest: null,
    league: { name: 'Gold', emoji: '🥇' }, battles: 3,
    used: [{ id: 'lessons', name: 'Lessons', blurb: '', href: '/learn', count: 9 }],
  });
  const card = wrappedShareCard(stats, 'https://grateapex.vercel.app/wrapped', 'The Night Owl');
  assert.ok(card.lines.some((line) => line.label === 'Study type' && line.text === 'The Night Owl'));
  assert.ok(card.lines.length <= 6);
  assert.ok(!wrappedShareCard(stats, 'https://grateapex.vercel.app/wrapped').lines.some((line) => line.label === 'Study type'));
});
