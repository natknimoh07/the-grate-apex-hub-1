// Apex Wrapped (owner, 2026-12-12): when it shows, the strongest and weakest topic,
// and a share picture that keeps what is private off it.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { grouped, hasWrapped, isPreviewHost, topicResults, wrappedSeason, wrappedShareCard, wrappedStats } from '../src/data/wrapped-rules.ts';

test('the Study card shows from Dec 16 to Jan 10, for the year that is ending', () => {
  assert.deepEqual(wrappedSeason(new Date(2026, 11, 15, 23).getTime()), { year: 2026, open: false });
  assert.deepEqual(wrappedSeason(new Date(2026, 11, 16, 0, 1).getTime()), { year: 2026, open: true });
  assert.deepEqual(wrappedSeason(new Date(2027, 0, 10, 22).getTime()), { year: 2026, open: true });
  assert.deepEqual(wrappedSeason(new Date(2027, 0, 11, 8).getTime()), { year: 2027, open: false });
});

const answers = (topicId, right, wrong) => [
  ...Array.from({ length: right }, () => ({ topicId, correct: true })),
  ...Array.from({ length: wrong }, () => ({ topicId, correct: false })),
];
const names = { upper: 'Upper limb', thorax: 'Thorax', hb1: 'HB1', tiny: 'Tiny' };

test('strongest and weakest topics need ten answers and a name', () => {
  const all = [...answers('upper', 18, 2), ...answers('thorax', 6, 6), ...answers('tiny', 1, 4), ...answers('gone', 0, 20)];
  const { strongest, weakest } = topicResults(all, (id) => names[id]);
  assert.equal(strongest.name, 'Upper limb');
  assert.equal(strongest.accuracy, 90);
  assert.equal(weakest.name, 'Thorax');
  assert.equal(weakest.accuracy, 50);
  assert.deepEqual(topicResults(answers('upper', 12, 0), (id) => names[id]).weakest, null, 'one topic has no weakest');
  assert.deepEqual(topicResults([], () => 'x'), { strongest: null, weakest: null });
});

const stats = wrappedStats({
  year: 2026, lessons: 34, answered: 1250, correct: 1000, longestStreak: 12, studyDays: 40, bestDay: 120, xp: 5400,
  strongest: { topicId: 'upper', name: 'Upper limb', answered: 20, accuracy: 90 },
  weakest: { topicId: 'thorax', name: 'Thorax', answered: 12, accuracy: 50 },
  league: { name: 'Gold', emoji: '🥇' },
  battles: 3,
  used: [1, 2, 3, 4, 5, 6].map((n) => ({ id: `f${n}`, name: `Feature ${n}`, blurb: '', href: '/learn', count: 10 - n })),
});

test('the stats keep the top five features and work out the accuracy', () => {
  assert.equal(stats.accuracy, 80);
  assert.equal(stats.mostUsed.length, 5);
  assert.equal(grouped(1250), '1,250');
  assert.equal(grouped(999), '999');
  assert.ok(hasWrapped(stats));
  assert.ok(!hasWrapped({ lessons: 0, answered: 3 }));
});

test('the share picture has the highlights but not the weakest topic', () => {
  const card = wrappedShareCard(stats, 'https://grateapex.vercel.app/wrapped');
  assert.equal(card.kicker, 'MY 2026 ON GRATE APEX');
  assert.match(card.title, /1,250 questions/);
  const text = JSON.stringify(card);
  assert.match(text, /Upper limb/);
  assert.match(text, /Gold/);
  assert.match(text, /Feature 1/);
  assert.doesNotMatch(text, /Thorax/, 'the weakest topic stays private');
  assert.ok(card.lines.length <= 6);
  assert.match(card.message, /12-day best streak/);
  assert.match(card.message, /https:\/\/grateapex\.vercel\.app\/wrapped$/);
});

test('the Wrapped page never puts "not tried yet" on the share picture', () => {
  const screen = readFileSync(new URL('../src/app/wrapped.tsx', import.meta.url), 'utf8');
  assert.match(screen, /wrappedShareCard\(stats/);
  assert.doesNotMatch(screen, /wrappedShareCard\([^)]*unused/);
});

test('preview builds show the Study card now; the live app waits for Dec 16', () => {
  assert.ok(isPreviewHost('the-grate-apex-hub-1-git-feat-apex-wrapped-grateapex.vercel.app'));
  assert.ok(isPreviewHost('localhost'));
  assert.ok(!isPreviewHost('grateapex.vercel.app'));
  assert.ok(!isPreviewHost('GrateApex.vercel.app'));
  assert.ok(!isPreviewHost(undefined));
  assert.ok(!isPreviewHost('example.com'));
});

test('the Study card is on both Study layouts (HB1/HB2 courses and subjects)', () => {
  const study = readFileSync(new URL('../src/app/learn/index.tsx', import.meta.url), 'utf8');
  assert.equal(study.match(/\{wrappedCard\}/g)?.length, 2);
});
