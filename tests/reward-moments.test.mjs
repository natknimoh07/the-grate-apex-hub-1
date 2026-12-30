// The reward pop-ups: which is shown, when, and how many (owner, 2026-12-30).
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const rules = await import('@/data/reward-moments-rules');
const { addMoment, DAILY_MAX, freezeLine, logFor, momentWords, nextMoment, nextStreakBoost, noteShown, restoreDaysLeft, weekMarks } = rules;

const TODAY = '2026-12-30'; // a Wednesday
const streak = (id = 'streak:1') => ({ kind: 'streak', id, streak: 6, isNew: true, freezesUsed: 0 });
const freeze = { kind: 'freezeEarned', id: 'freeze:1', freezes: 1 };
const boost = (id, multiplier = 2) => ({ kind: 'boost', id, boostId: id, multiplier, durationSeconds: 900, reason: 'Level 2', more: 0 });
const coins = { kind: 'coins', id: 'coins:first-100', balance: 105 };
const lost = { kind: 'streakLost', id: 'lost:1', lost: { streak: 12, on: '2026-12-29' } };
const at = (over = {}) => ({ log: logFor(null, TODAY), recent: 0, openingShown: 0, pathname: '/learn', ...over });

test('the most important waiting moment is shown first', () => {
  const waiting = [coins, boost('b1'), freeze, streak()];
  assert.equal(nextMoment(waiting, at()).kind, 'streak');
  assert.equal(nextMoment([coins, boost('b1'), freeze], at()).kind, 'freezeEarned');
  assert.equal(nextMoment([...waiting, lost], at()).kind, 'streakLost');
});

test('two after studying, one on opening, four a day, and never the same one again', () => {
  assert.ok(nextMoment([freeze], at({ recent: 1 })));
  assert.equal(nextMoment([freeze], at({ recent: 2 })), null);
  assert.ok(nextMoment([lost], at({ recent: 2 })), 'the opening one is counted on its own');
  assert.equal(nextMoment([lost], at({ openingShown: 1 })), null);
  let log = logFor(null, TODAY);
  for (let i = 0; i < DAILY_MAX; i += 1) {
    assert.ok(nextMoment([streak('new')], at({ log })), `pop-up ${i + 1} of the day`);
    log = noteShown(log, `seen:${i}`);
  }
  assert.equal(nextMoment([streak('new')], at({ log })), null);
  assert.ok(nextMoment([streak('new')], at({ log: logFor(log, '2026-12-31') })), 'a new day starts again');
  assert.equal(nextMoment([streak('seen:0')], at({ log: logFor(log, '2026-12-31') })), null, 'but nothing seen comes back');
});

test('never over a quiz, a battle or a game', () => {
  for (const pathname of ['/learn/quiz', '/learn/apex', '/social/battle', '/games/pathway-lab']) {
    assert.equal(nextMoment([streak()], at({ pathname })), null, pathname);
  }
});

test('one of a kind waits; several boosts become one', () => {
  assert.deepEqual(addMoment([streak('a')], streak('b')).map((item) => item.id), ['b']);
  const merged = addMoment(addMoment([boost('a', 2)], boost('b', 3)), boost('c', 1.5));
  assert.equal(merged.length, 1);
  assert.equal(merged[0].multiplier, 3, 'the best one is named');
  assert.equal(merged[0].more, 2);
});

test('the week marks studied, frozen and open days', () => {
  assert.deepEqual(
    weekMarks({ today: TODAY, monday: '2026-12-28', streak: 5, lastActivityDate: TODAY, frozenDays: ['2026-12-29'] }),
    ['done', 'frozen', 'done', 'open', 'open', 'open', 'open'],
  );
  assert.deepEqual(weekMarks({ today: TODAY, monday: '2026-12-28', streak: 1, lastActivityDate: TODAY, frozenDays: [] }), ['open', 'open', 'done', 'open', 'open', 'open', 'open']);
});

test('the words say what to do, in short lines', () => {
  const challenge = { week: '2026-12-28', kind: 'lessons', target: 5, done: 3, complete: false };
  assert.match(freezeLine({ freezes: 0, challenge, earnedThisWeek: false }), /^2 more lessons by Sunday earns one/);
  assert.match(freezeLine({ freezes: 2, challenge, earnedThisWeek: false }), /by itself/);
  assert.deepEqual(nextStreakBoost(6, [{ days: 7, multiplier: 2 }, { days: 15, multiplier: 3 }]), { left: 1, multiplier: 2, days: 7, part: 6 / 7 });
  assert.ok(restoreDaysLeft({ streak: 12, on: '2026-12-29' }, TODAY) >= 1);
  for (const moment of [streak(), { ...streak(), freezesUsed: 1 }, { kind: 'freezeHolding', id: 'h', streak: 9, missed: 1, freezes: 1 }, freeze, boost('b'), lost, coins,
    { kind: 'bag', id: 'b3', step: 3 }, { kind: 'bag', id: 'b5', step: 5, got: { coins: 10, xp: 25 } }, { kind: 'badge', id: 'm', month: '2027-09' }, { kind: 'friendQuest', id: 'f', name: 'a_long_username_here', xp: 2950, coins: 20 }]) {
    const { title, body } = momentWords(moment, { today: TODAY, balance: 40 });
    assert.ok(title.length <= 48, title);
    assert.ok(body.length <= 170, body);
  }
  assert.match(momentWords(lost, { today: TODAY, balance: 40 }).body, /60 more coins/);
});

test('every reward picture is in the app and small', () => {
  const names = [...readFileSync('src/components/reward-art.tsx', 'utf8').match(/type RewardArtName = ([^;]+);/)[1].matchAll(/'([\w-]+)'/g)].map((match) => match[1]);
  assert.ok(names.length >= 13);
  for (const name of names) {
    const file = `public/images/rewards/${name}-v1.webp`;
    assert.ok(existsSync(file), file);
    assert.ok(readFileSync(file).length < 60_000, `${file} is too large`);
  }
});
