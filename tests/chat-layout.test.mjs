import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { dayName, nearBottom, placeMessages } from '../src/data/chat-layout.ts';

const at = (iso, sender = 'a') => ({ sender_id: sender, created_at: new Date(iso).toISOString() });

test('messages from one person close together form one group', () => {
  const placed = placeMessages([at('2026-12-30T10:00:00'), at('2026-12-30T10:01:00'), at('2026-12-30T10:02:00', 'b'), at('2026-12-30T11:00:00', 'b'), at('2026-12-31T09:00:00', 'b')]);
  assert.deepEqual(placed.map((p) => [p.newDay, p.first, p.last]), [[true, true, false], [false, false, true], [false, true, true], [false, true, true], [true, true, true]]);
});

test('days are named', () => {
  const now = new Date('2026-12-30T12:00:00').getTime();
  assert.equal(dayName(new Date('2026-12-30T01:00:00').getTime(), now), 'Today');
  assert.equal(dayName(new Date('2026-12-29T23:00:00').getTime(), now), 'Yesterday');
  assert.notEqual(dayName(new Date('2026-12-01T10:00:00').getTime(), now), 'Today');
});

test('new messages are followed only from the bottom', () => {
  assert.equal(nearBottom(900, 600, 1500), true);
  assert.equal(nearBottom(300, 600, 1500), false);
});

test('the chat sends without waiting, and keeps the stamp button beside the box', () => {
  const thread = readFileSync('src/components/chat/chat-thread.tsx', 'utf8');
  assert.doesNotMatch(thread, /await sendChatMessage\(chatId, draft/);
  assert.match(thread, /styles\.stampButton/);
  assert.match(readFileSync('src/data/community.ts', 'utf8'), /hasPendingWrites/);
});
