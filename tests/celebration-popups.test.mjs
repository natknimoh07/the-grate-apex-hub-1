import assert from 'node:assert/strict';
import { test } from 'node:test';

import { celebrate, clearCelebrations, closeCelebration, waitingCelebrations } from '../src/data/celebration-queue.ts';
import { cheersToShow } from '../src/data/celebration-rules.ts';

const NOW = Date.UTC(2026, 11, 29, 12);
const note = (id, more = {}) => ({ id, kind: 'cheer', read: false, at: NOW - 1000, title: 'T', body: 'B', href: '/social/person?user=a', ...more });

test('only new, unread congratulations pop up, oldest first', () => {
  const notes = [
    note('b', { at: NOW - 10 }),
    note('a', { at: NOW - 20 }),
    note('read', { read: true }),
    note('old', { at: NOW - 8 * 86_400_000 }),
    note('closed'),
    note('like', { kind: 'like' }),
  ];
  assert.deepEqual(cheersToShow(notes, new Set(['closed']), NOW).map((item) => item.id), ['a', 'b']);
});

test('a milestone waits once until it is closed', () => {
  const item = { id: 'level-5', title: 'Level 5 reached!', body: 'B', action: 'See', href: '/progress' };
  celebrate(item);
  celebrate(item);
  assert.equal(waitingCelebrations().length, 1);
  closeCelebration('level-5');
  assert.equal(waitingCelebrations().length, 0);
  clearCelebrations();
});
