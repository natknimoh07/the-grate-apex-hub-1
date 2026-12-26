import assert from 'node:assert/strict';
import { test } from 'node:test';

import { rankSuggestions } from '../src/data/friend-suggestions.ts';
import { countPicks, rotateForSlot, stumpOptionPercentages, suggestionSlot } from '../src/data/feed-suggestion-rules.ts';

test('a row of suggestions follows the first two posts, then every three or four', () => {
  const at = Array.from({ length: 60 }, (_, index) => [suggestionSlot(index), index + 1]).filter(([slot]) => slot !== null);
  assert.deepEqual(at.slice(0, 5), [[0, 2], [1, 5], [2, 9], [3, 13], [4, 16]]);
  const gaps = at.slice(1).map(([, posts], i) => posts - at[i][1]);
  assert.deepEqual([...new Set(gaps)].sort(), [3, 4]);
  assert.deepEqual(at.map(([slot]) => slot), at.map((_, i) => i));
});

test('later rows start with other people and keep everyone', () => {
  assert.deepEqual(rotateForSlot([1, 2, 3, 4, 5], 1), [4, 5, 1, 2, 3]);
  assert.deepEqual(rotateForSlot([], 2), []);
});

test('each stamp option shows the share who chose it, adding up to 100', () => {
  assert.deepEqual(stumpOptionPercentages([1, 1, 1, 0]), [34, 33, 33, 0]);
  assert.deepEqual(stumpOptionPercentages([0, 1, 0, 3]), [0, 25, 0, 75]);
  assert.deepEqual(stumpOptionPercentages([0, 0, 0]), [0, 0, 0]);
  assert.deepEqual(countPicks([1, 9, NaN], 2), [0, 1]); // an unreadable answer is left out
});

const person = (uid, extra = {}) => ({ uid, username: uid, ...extra });

test('Feed suggestions: linked people first, someone new in every fourth place', () => {
  const list = rankSuggestions({
    me: { uid: 'me', hall: 'HB1', semester: 1 },
    following: [person('pal')],
    followers: Array.from({ length: 20 }, (_, i) => person(`fan${i}`)),
    secondDegree: [],
    top: Array.from({ length: 30 }, (_, i) => person(`new${i}`, { hall: 'HB2' })),
    max: 16,
    mixNewFrom: 2,
  });
  assert.equal(list.length, 16);
  assert.deepEqual(list.flatMap((item, index) => (item.uid.startsWith('new') ? [[index, item.uid]] : [])), [[3, 'new2'], [7, 'new3'], [11, 'new4'], [15, 'new5']]);
});

test('Feed suggestions: friends and followers of the people I follow, and classmates outside the top', () => {
  const pal = person('pal');
  const list = rankSuggestions({
    me: { uid: 'me', hall: 'HB1', semester: 1 },
    following: [pal],
    followers: [],
    secondDegree: [{ via: pal, follows: [person('both'), person('star')], followers: [person('both'), person('fan'), person('me')] }],
    top: [...Array.from({ length: 60 }, (_, i) => person(`new${i}`)), person('mate', { hall: 'HB1', semester: 1 })],
    max: 16,
    mixNewFrom: 0,
  });
  const reasons = Object.fromEntries(list.map((item) => [item.uid, item.reason]));
  assert.equal(reasons.both, 'Friends with @pal');
  assert.equal(reasons.star, 'Followed by @pal');
  assert.equal(reasons.fan, 'Follows @pal');
  assert.equal(reasons.mate, 'Same class: HB1');
  assert.ok(!('me' in reasons) && !('pal' in reasons));
  assert.equal(list.length, 16); // new people fill the rest
});
