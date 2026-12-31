// Chats ran out of free daily reads (2026-12-30): "Chats could not be reached. Try again in a moment."
// The badges beside chats read up to 400 days of messages at every opening of the app, nothing read was
// kept in the browser, and the message did not say what was wrong.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { CHAT_QUOTA_MESSAGE as SERVER_MESSAGE, handleChatAction, openChat } from '../api/_chat-home.mjs';
import { closenessOf } from '../src/data/besties-rules.ts';
import { CHAT_QUOTA_MESSAGE, chatProblem, ChatServerError, isChatOutage } from '../src/data/chat-problems.ts';
import { badgesToRefresh, packChat, STREAK_WINDOW_DAYS, trimForStreak, unpackChat } from '../src/data/friend-streak-saving.ts';
import { friendStreakStatus } from '../src/data/friend-streaks.ts';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const DAY = 86_400_000;
const NOW = Date.parse('2026-12-30T21:00:00Z');
const quota = () => Object.assign(new Error('Quota exceeded.'), { code: 'RESOURCE_EXHAUSTED' });

/** A repeatable made-up chat: `perDay` messages on most days, from both, with stamps and answers. */
function chat(seed, days = 380, perDay = 6) {
  let state = seed;
  const random = () => (state = (state * 48271) % 2147483647) / 2147483647;
  const list = [];
  for (let back = days; back >= 0; back -= 1) {
    if (random() < 0.08) continue;
    for (let i = 0; i < perDay; i += 1) {
      const kind = random();
      list.push({ sender_id: random() < 0.5 ? 'me' : 'pal', created_at: new Date(NOW - back * DAY - Math.floor(random() * 20) * 3600_000).toISOString(), stump: kind < 0.4, answer: kind > 0.75 });
    }
  }
  return list.sort((a, b) => a.created_at.localeCompare(b.created_at));
}

test('what the device keeps gives the same streak and friendship level as the whole chat', () => {
  for (let seed = 1; seed <= 60; seed += 1) {
    const whole = chat(seed);
    const kept = unpackChat(packChat({ messages: trimForStreak(whole, NOW), newest: 5, fullAt: 6, covered: ['2026-12-01'] }, 'me'), 'me', 'pal');
    assert.ok(kept.messages.length < whole.length / 2, 'much smaller than the chat');
    assert.deepEqual(friendStreakStatus(kept.messages, 'me', 'pal', NOW, kept.covered), friendStreakStatus(whole, 'me', 'pal', NOW, kept.covered));
    assert.deepEqual(closenessOf(kept.messages, 'me', 'pal', NOW), closenessOf(whole, 'me', 'pal', NOW));
    // The same after more days pass and new messages are added to the kept ones.
    const later = NOW + 3 * DAY;
    const extra = chat(seed + 500, 2, 6).map((message) => ({ ...message, created_at: new Date(Date.parse(message.created_at) + 3 * DAY).toISOString() }));
    const added = trimForStreak([...kept.messages, ...extra], later);
    assert.deepEqual(friendStreakStatus(added, 'me', 'pal', later), friendStreakStatus([...whole, ...extra], 'me', 'pal', later));
    assert.deepEqual(closenessOf(added, 'me', 'pal', later), closenessOf([...whole, ...extra], 'me', 'pal', later));
  }
});

test('days outside the streak window are dropped, and unusable saved data means a whole read', () => {
  const old = { sender_id: 'me', created_at: new Date(NOW - (STREAK_WINDOW_DAYS + 5) * DAY).toISOString(), stump: true, answer: false };
  assert.deepEqual(trimForStreak([old], NOW), []);
  for (const saved of [null, '', 'x', '{}', '{"v":2}', '{"v":1,"rows":[]}']) assert.equal(unpackChat(saved, 'me', 'pal'), null);
});

test('at most 12 badges are loaded every 10 minutes, and one that fails is not asked for again and again', () => {
  const ids = Array.from({ length: 40 }, (_, i) => `f${i}`);
  const asked = new Map();
  const look = (id) => asked.get(id) ?? 0;
  const next = (now, changed = new Set()) => { const list = badgesToRefresh(ids, look, changed, now, 600_000, 12); list.forEach((id) => asked.set(id, now)); return list; };
  assert.deepEqual(next(NOW), ids.slice(0, 12));
  assert.deepEqual(next(NOW + 1000), [], 'drawn again after each badge: nothing more is read');
  assert.deepEqual(next(NOW + 2000, new Set(['f3'])), ['f3'], 'a streak that just changed is loaded at once');
  assert.deepEqual(next(NOW + 700_000), ids.slice(12, 24), 'then the ones not looked at for longest');
});

test('streaks are saved on the device, and never from an answer that may be missing messages', () => {
  const store = read('src/data/friend-streak-store.ts');
  assert.match(store, /where\('createdAt', '>', Timestamp\.fromMillis\(kept\.newest\)\)/);
  assert.match(store, /!snap\.metadata\.fromCache/);
  assert.match(store, /if \(!answered\) return status;[\s\S]*seenMessages\.set/);
  assert.match(store, /chatCopyFinished\(\) && [\s\S]*writeLearningCache/);
});

test('chats are kept in the browser, and that is decided after its constants exist', () => {
  assert.match(read('src/lib/grate-apex-6-firebase.ts'), /firestoreWithBrowserCopy\(grateApex6App/);
  const copy = read('src/lib/firestore-browser-copy.ts');
  assert.match(copy, /persistentLocalCache/);
  assert.doesNotMatch(copy, /^(?:export )?const \w+ = (?:firestoreWithBrowserCopy|keptInMemory)\(/m, 'must not run while the file loads');
});

test('a used-up allowance is said plainly, on the server and in the app', async () => {
  assert.equal(SERVER_MESSAGE, CHAT_QUOTA_MESSAGE);
  const failing = { db: { doc: () => ({ get: async () => { throw quota(); } }) } };
  const answer = await handleChatAction({ action: 'chat-open', mainAdmin: failing, uid: 'a', body: { friendId: 'b' }, homeAdmin: failing });
  assert.deepEqual(answer, { status: 503, body: { error: CHAT_QUOTA_MESSAGE, code: 'chat-quota' } });

  assert.equal(chatProblem(new ChatServerError('x', 503, true), 'no'), CHAT_QUOTA_MESSAGE);
  assert.equal(chatProblem({ code: 'resource-exhausted' }, 'no'), CHAT_QUOTA_MESSAGE);
  assert.match(chatProblem({ code: 'permission-denied' }, 'no'), /follow each other/);
  assert.equal(chatProblem(new ChatServerError('You can message friends who follow you back.', 403), 'no'), 'You can message friends who follow you back.');
  assert.doesNotMatch(read('src/components/chat/chat-thread.tsx'), /\{error\} Messages work between friends/);
});

test('only an outage opens the saved copy, never a refusal', () => {
  assert.equal(isChatOutage(new ChatServerError('x', 503, true)), true);
  assert.equal(isChatOutage(new ChatServerError('no internet', 0)), true);
  assert.equal(isChatOutage(new ChatServerError('not friends', 403)), false);
  assert.equal(isChatOutage(new Error('Please sign in again.')), false);
  assert.match(read('src/data/community.ts'), /if \(!me \|\| !isChatOutage\(error\)\) throw error;[\s\S]*?getDocFromCache/);
});

test('an existing chat still opens when only the main project is out of reads, as it was last left', async () => {
  const main = { doc: () => ({ get: async () => { throw quota(); } }) };
  for (const closed of [true, false]) {
    const home = { doc: () => ({ get: async () => ({ exists: true, data: () => ({ closed }) }), update: async () => assert.fail('nothing is changed') }) };
    assert.deepEqual(await openChat({ mainDb: main, homeDb: home, uid: 'a', friendId: 'b' }), { id: 'a_b', closed });
  }
  // A new chat still needs the friendship check.
  const none = { doc: () => ({ get: async () => ({ exists: false }) }) };
  await assert.rejects(openChat({ mainDb: main, homeDb: none, uid: 'a', friendId: 'b' }), /Quota/);
});
