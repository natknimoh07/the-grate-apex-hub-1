// Finding a friend quickly, and who to stamp next (owner, 2026-12-30).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { closestFirst, findFriends, FIRST_FRIENDS, namesOf, shownFriends, suggestFriends } from '../src/data/friend-picker-rules.ts';

const people = ['Ama Mensah', 'Kofi Boateng', 'Kwame', 'Élodie', 'Abena Ama', 'Yaw', 'Esi', 'Adwoa', 'Kojo', 'Efua', 'Nana', 'Akosua']
  .map((displayName, i) => ({ userId: `u${i}`, displayName, username: `user_${i}` }));
const names = (list) => list.map((person) => person.displayName);

test('search finds by name or username, best match first', () => {
  assert.deepEqual(names(findFriends(people, 'ama')), ['Ama Mensah', 'Abena Ama'], 'starts with it, then a later word');
  assert.deepEqual(names(findFriends(people, 'boat')), ['Kofi Boateng']);
  assert.deepEqual(names(findFriends(people, 'ELODIE')), ['Élodie'], 'accents and capitals do not matter');
  assert.deepEqual(names(findFriends(people, '@user_5')), ['Yaw']);
  assert.deepEqual(findFriends(people, 'zzz'), []);
});

test('the list starts short, and someone chosen stays in it', () => {
  const start = shownFriends(people, { query: '', count: FIRST_FRIENDS, picked: [] });
  assert.equal(start.shown.length, FIRST_FRIENDS);
  assert.equal(start.more, people.length - FIRST_FRIENDS);
  const picked = shownFriends(people, { query: '', count: FIRST_FRIENDS, picked: ['u9'] });
  assert.equal(picked.shown.at(-1).userId, 'u9');
  assert.equal(picked.more, people.length - FIRST_FRIENDS - 1);
  assert.equal(shownFriends(people, { query: 'kojo', count: FIRST_FRIENDS, picked: [] }).more, 0);
});

const close = { u5: { points: 60, streak: 3 }, u8: { points: 10, streak: 6, atRisk: true }, u2: { points: 80, streak: 0 } };
test('closest friends come first, after those chosen beforehand', () => {
  assert.deepEqual(closestFirst(people, close).slice(0, 3).map((p) => p.userId), ['u2', 'u5', 'u8']);
  assert.equal(closestFirst(people, close, ['u9'])[0].userId, 'u9');
});

test('after sending, streaks that end today are suggested first, and nobody twice', () => {
  const next = suggestFriends(people, close, ['u2']);
  assert.equal(next.length, 4);
  assert.equal(next[0].person.userId, 'u8');
  assert.equal(next[0].reason, 'Your 6-day streak ends today');
  assert.equal(next[1].person.userId, 'u5');
  assert.ok(!next.some((item) => item.person.userId === 'u2'), 'already sent to them');
  assert.deepEqual(suggestFriends(people.slice(0, 1), {}, ['u0']), []);
});

test('who it goes to reads as a sentence', () => {
  assert.equal(namesOf(['Ama']), 'Ama');
  assert.equal(namesOf(['Ama', 'Kofi']), 'Ama and Kofi');
  assert.equal(namesOf(['Ama', 'Kofi', 'Yaw']), 'Ama, Kofi and 1 other');
});

test('the Home coin button sends coins there, without opening You', () => {
  const button = readFileSync('src/components/apex-coin-button.tsx', 'utf8');
  assert.match(button, /<SendCoinsSheet /);
  assert.doesNotMatch(button, /'\/profile'/);
});
