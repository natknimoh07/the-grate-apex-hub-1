// The Apex Wrapped share picture: what goes on it (data/wrapped-picture-rules.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const { wrappedPicture, PICTURE_TILES_MAX } = await import('../src/data/wrapped-picture-rules.ts');

const stats = {
  year: 2026, lessons: 40, answered: 1234, correct: 1000, accuracy: 81, longestStreak: 12, studyDays: 90, bestDay: 80, xp: 5400,
  strongest: { id: 'a', name: 'Anatomy', answered: 300, accuracy: 90 },
  weakest: { id: 'b', name: 'Biochemistry', answered: 100, accuracy: 40 },
  league: { name: 'Emerald', emoji: '💎', tier: 5, climbed: [0, 1, 2, 3, 4] }, battles: 3, mostUsed: [],
};

test('leads with questions answered and fills up to six tiles', () => {
  const pic = wrappedPicture({ stats, studyType: 'Night Owl', focusMinutes: 600, friends: 4, biggestDay: 80 });
  assert.equal(pic.hero.value, '1,234');
  assert.equal(pic.hero.label, 'questions answered');
  assert.equal(pic.hero.sub, '81% right');
  assert.equal(pic.tiles.length, PICTURE_TILES_MAX);
  assert.deepEqual(pic.tiles.map((t) => t.label), ['Lessons', 'Best streak', 'Study days', 'Biggest day', 'Focus time', 'Friends']);
  assert.deepEqual(pic.tiles[4], { label: 'Focus time', value: '10', unit: 'hours' });
  assert.deepEqual(pic.league, { tier: 5, name: 'Emerald', climbed: 5 });
  assert.equal(pic.studyType, 'Night Owl');
  assert.equal(pic.strongest, 'Anatomy');
});

test('never shows the weakest topic, and skips empty figures', () => {
  const pic = wrappedPicture({ stats: { ...stats, answered: 0, correct: 0, accuracy: 0, longestStreak: 1, battles: 0, xp: 0, league: null }, focusMinutes: 2, friends: null, biggestDay: null });
  assert.equal(pic.hero.value, '40');
  assert.equal(pic.hero.label, 'lessons studied');
  assert.equal(pic.hero.sub, null);
  assert.deepEqual(pic.tiles.map((t) => t.label), ['Study days']);
  assert.equal(pic.league, null);
  assert.equal(pic.studyType, null);
  assert.ok(!JSON.stringify(pic).includes('Biochemistry'));
});

test('Wrapped shares its own poster and previews it', () => {
  const wrapped = readFileSync(new URL('../src/app/wrapped.tsx', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  assert.match(wrapped, /drawWrappedPicture\(picture\)/);
  assert.match(wrapped, /shareCardOutside\(wrappedShareCard\([^)]*\), made\)/);
  assert.match(wrapped, /accessibilityLabel="Your Apex Wrapped picture"/);
  const share = readFileSync(new URL('../src/lib/share-card.ts', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  assert.match(share, /picture \? picture\(\) : drawShareCard\(card\)/);
  const image = readFileSync(new URL('../src/lib/wrapped-share-image.ts', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  assert.match(image, /const W = 1080;\nconst H = 1920;/);
  assert.match(image, /leagueGemSvg\(/);
});
