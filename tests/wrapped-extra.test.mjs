// Apex Wrapped, fourth round (owner, 2026-12-12: "more stuff have to be added", "show
// the number of friends they've made", "let the users rate the app ... sent to our
// email", "track it instead of users saying I've used this before").
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { addUse, emptyTally, FEATURES, mergeTallies, spottableUnused, TALLY_TRUSTED_AFTER_MS, cleanTally } from '../src/data/feature-use-rules.ts';
import { badgeSummary, biggestDay, focusComparison, focusTime, friendsSummary, ratingEmail, ratingRequest, ratingWord } from '../src/data/wrapped-extra-rules.ts';

const at = (y, m, d, h = 10) => new Date(y, m, d, h, 0).getTime();

test('the biggest day is the day of the year with the most answers', () => {
  const times = [at(2026, 9, 14), at(2026, 9, 14, 20), at(2026, 9, 14, 23), at(2026, 2, 1), at(2025, 0, 1), at(2025, 0, 1), at(2025, 0, 1), at(2025, 0, 1)];
  const day = biggestDay(times, 2026);
  assert.equal(day.count, 3);
  assert.equal(day.date, '14 October');
  assert.equal(day.weekday, 'Wednesday');
  assert.equal(biggestDay([], 2026), null);
  // A tie goes to the earlier day.
  assert.equal(biggestDay([at(2026, 4, 2), at(2026, 3, 9)], 2026).date, '9 April');
});

test('friends are mutual follows, and new ones are counted by when the friendship began', () => {
  const people = [
    { relationship: 'friends', since: at(2026, 5, 1) },
    { relationship: 'friends', since: at(2025, 5, 1) },
    { relationship: 'friends', since: null },
    { relationship: 'following', since: at(2026, 5, 1) },
    { relationship: 'incoming', since: at(2026, 5, 1) },
  ];
  assert.deepEqual(friendsSummary(people, 2026), { friends: 3, newThisYear: 1 });
  assert.deepEqual(friendsSummary([], 2026), { friends: 0, newThisYear: 0 });
});

test('badges add up every level earned and list the highest', () => {
  const states = [
    { def: { name: 'First steps' }, level: 5 },
    { def: { name: 'On the money' }, level: 2 },
    { def: { name: 'Bookworm' }, level: 0 },
    { def: { name: 'Night owl' }, level: 3 },
  ];
  const b = badgeSummary(states);
  assert.equal(b.levels, 10);
  assert.equal(b.mastered, 1);
  assert.equal(b.started, 3);
  assert.deepEqual(b.top.map((t) => t.name), ['First steps', 'Night owl', 'On the money']);
});

test('focus time reads in minutes, then hours', () => {
  assert.deepEqual(focusTime(45), { value: 45, unit: 'minutes' });
  assert.deepEqual(focusTime(60), { value: 60, unit: 'minutes' });
  assert.deepEqual(focusTime(600), { value: 10, unit: 'hours' });
  assert.deepEqual(focusTime(90), { value: 2, unit: 'hours' });
  assert.equal(focusComparison(10), null);
  assert.match(focusComparison(50), /2 focus blocks/);
  assert.match(focusComparison(60 * 24 * 3), /3 full days/);
});

test('a rating needs a star, and the suggestion is optional and limited', () => {
  assert.ok('error' in ratingRequest(0, '', 2026));
  assert.ok('error' in ratingRequest(6, '', 2026));
  assert.ok('error' in ratingRequest(4, 'x'.repeat(1001), 2026));
  const ok = ratingRequest(4, '  Add more physiology  ', 2026);
  assert.deepEqual(ok.body, { kind: 'app-rating', rating: 4, suggestion: 'Add more physiology', source: 'Apex Wrapped 2026' });
  assert.equal(ratingWord(5), 'Love it');
  const email = ratingEmail(3, '', 'Apex Wrapped 2026');
  assert.equal(email.subject, 'App rating: 3/5 (Apex Wrapped 2026)');
  assert.match(email.text, /★★★☆☆/);
  assert.match(email.text, /Suggestion: None/);
});

test('the email service takes an app rating and emails it to the team', () => {
  const api = readFileSync(new URL('../api/question-report.mjs', import.meta.url), 'utf8');
  assert.match(api, /body\.kind === 'app-rating'/);
  assert.match(api, /async function submitRating/);
  assert.match(api, /rating < 1 \|\| rating > 5/);
});

test('the tally remembers when it started, keeping the earliest copy', () => {
  const first = addUse(emptyTally(), 'a', 'ai', 1000).tally;
  assert.equal(first.since, 1000);
  assert.equal(addUse(first, 'a', 'tutor', 5_000_000).tally.since, 1000);
  const other = addUse(emptyTally(), 'b', 'ai', 500).tally;
  assert.equal(mergeTallies(first, other).since, 500);
  assert.equal(cleanTally({ devices: {}, since: 'x' }).since, undefined);
});

test('not spotted yet lists only features the app can vouch for until the tally has watched long enough', () => {
  const unused = FEATURES.filter((f) => ['tutor', 'games', 'mock', 'focus'].includes(f.id));
  const now = Date.UTC(2026, 11, 20);
  const early = spottableUnused(unused, now - 1000, now);
  assert.deepEqual(early.list.map((f) => f.id).sort(), ['focus', 'mock']);
  assert.equal(early.unsure, 2);
  assert.equal(spottableUnused(unused, null, now).unsure, 2);
  const later = spottableUnused(unused, now - TALLY_TRUSTED_AFTER_MS, now);
  assert.equal(later.list.length, 4);
  assert.equal(later.unsure, 0);
});

test('Wrapped has no "I\'ve used it" button, reads nothing extra, and has the new pages', () => {
  const screen = readFileSync(new URL('../src/app/wrapped.tsx', import.meta.url), 'utf8');
  assert.doesNotMatch(screen, /I&apos;ve used it|I've used it|markUsed/);
  assert.doesNotMatch(screen, /getDocs|getDoc\(|collection\(/);
  for (const page of ['bigDay', 'focus', 'badges', 'friends', 'rate']) assert.match(screen, new RegExp(`page === '${page}'`));
  assert.match(screen, /'share', 'rate'/); // the rating is the last page
});

test('the chosen song is in public/audio and carries its CC BY credit', async () => {
  const { WRAPPED_SONG } = await import('../src/data/wrapped-song.ts');
  assert.ok(WRAPPED_SONG);
  const file = new URL(`../public${WRAPPED_SONG.src}`, import.meta.url);
  const { statSync } = await import('node:fs');
  assert.ok(statSync(file).size > 1_000_000);
  assert.equal(WRAPPED_SONG.licence, 'CC BY 4.0');
  assert.match(WRAPPED_SONG.credit, /Newer Wave.*Kevin MacLeod.*CC BY 4\.0/);
  assert.equal(WRAPPED_SONG.bpm, 110);
});

test('the leagues climbed are every league below the highest one reached', async () => {
  const { leaguesClimbed, climbLine, listJoin } = await import('../src/data/wrapped-extra-rules.ts');
  assert.deepEqual(leaguesClimbed(0), []);
  assert.deepEqual(leaguesClimbed(3), [0, 1, 2]);
  assert.deepEqual(leaguesClimbed(2, { tier: 3, outcome: 'relegated' }), [0, 1, 2]);
  assert.deepEqual(leaguesClimbed(2, { tier: 1, outcome: 'promoted' }), [0, 1]);
  assert.deepEqual(leaguesClimbed(99), [0, 1, 2, 3, 4, 5, 6, 7, 8]);
  assert.equal(listJoin(['Bronze', 'Silver', 'Gold']), 'Bronze, Silver and Gold');
  assert.equal(climbLine([], 'Bronze'), null);
  assert.equal(climbLine(['Bronze'], 'Silver'), 'You completed the Bronze League and moved up to Silver.');
  assert.equal(climbLine(['Bronze', 'Silver', 'Gold'], 'Sapphire'), 'You completed 3 leagues on the way up: Bronze, Silver and Gold.');
  const screen = readFileSync(new URL('../src/app/wrapped.tsx', import.meta.url), 'utf8');
  assert.match(screen, /climbed: leaguesClimbed\(tier, prevLeague\)/);
  assert.match(screen, /climbed\.map\(\(t, i\) =>/);
});
