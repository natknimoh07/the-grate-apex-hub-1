import assert from 'node:assert/strict';
import test from 'node:test';

import { friendStreakStatus, todaysStreakKey } from '../src/data/friend-streaks.ts';
import { addToMine, countsFor, groupNotes, isQuietShare, isRealNote, keepsStreak, readSharedPad, sharedPadOf, sharedStrokes, thanksByNote, withSent } from '../src/data/note-share-rules.ts';
import { mostFor } from '../server/xp-bank.mjs';

const line = (y, c = 0) => ({ c, w: 4, p: [0, y, 100, y] });
const pad = (more = {}) => ({ lessonId: 'haem-1', title: 'Haem', group: 'Biochemistry', topic: 'Haem', text: 'Iron sits in the middle of haem', strokes: [], at: 1, ...more });
const note = (id, from, at, more = {}) => ({ id, sender_id: from, created_at: at, share: { kind: 'note', id: 'haem-1', ok: true, pad: sharedPadOf(pad(more)) } });

test('one word, or one word over and over, is not a note; a drawing is', () => {
  assert.equal(isRealNote(pad({ text: 'hi' })), false);
  assert.equal(isRealNote(pad({ text: 'hi hi hi hi hi hi hi hi' })), false);
  assert.equal(isRealNote(pad()), true);
  assert.equal(isRealNote(pad({ text: '', strokes: [1, 2, 3, 4, 5].map((n) => line(n * 10)) })), true);
});

test('the same note to the same friend counts once, until something is added', () => {
  const sent = withSent([], 'amara', pad());
  assert.equal(countsFor([], 'amara', pad()), true);
  assert.equal(countsFor(sent, 'amara', pad()), false);
  assert.equal(countsFor(sent, 'amara', pad({ text: `${pad().text}!` })), false);
  assert.equal(countsFor(sent, 'amara', pad({ text: `${pad().text}\nCatalase and peroxidases use haem` })), true);
  assert.equal(countsFor(sent, 'tobi', pad()), true);
  assert.equal(countsFor(sent, 'amara', pad({ lessonId: 'haem-2' })), true);
  assert.equal(withSent(sent, 'amara', pad({ text: 'a longer one than before' })).length, 1);
});

test('a friend streak counts a stamp from one and a note from the other', () => {
  const now = Date.parse('2027-01-03T12:00:00');
  const at = (d, h) => new Date(`2027-01-0${d}T${h}:00:00`).toISOString();
  const say = (from, when, share) => ({ sender_id: from, created_at: when, stump: keepsStreak(share), share });
  const good = { kind: 'note', ok: true };
  const list = [say('a', at(2, '09'), { kind: 'stump' }), say('b', at(2, '10'), good), say('a', at(3, '09'), good), say('b', at(3, '10'), { kind: 'stump' })];
  assert.equal(friendStreakStatus(list, 'a', 'b', now).streak, 2);
  // A note that does not count, a thank-you and a request keep nothing.
  for (const share of [{ kind: 'note', ok: false }, { kind: 'noteThanks', ok: true }, { kind: 'noteAsk', ok: true }]) {
    assert.equal(friendStreakStatus([...list.slice(0, 3), say('b', at(3, '10'), share)], 'a', 'b', now).today, false);
  }
  assert.match(todaysStreakKey([{ sender_id: 'a', created_at: at(3, '09'), share: good }], 'a', now), /:10$/);
});

test('only someone else can thank the writer, once each', () => {
  const at = '2027-01-01T10:00:00Z';
  const thank = (from, id) => ({ id: `t${from}`, sender_id: from, created_at: at, share: { kind: 'noteThanks', id } });
  const found = thanksByNote([note('n1', 'a', at), thank('a', 'n1'), thank('b', 'n1'), thank('b', 'n1'), thank('c', 'n1'), thank('b', 'gone')]);
  assert.deepEqual([...found], [['n1', ['b', 'c']]]);
  assert.ok(isQuietShare('noteThanks') && !isQuietShare('note'));
});

test('a friend’s note goes under mine, and only once', () => {
  const theirs = sharedPadOf(pad({ text: 'Lead blocks two steps', strokes: [line(10, 2)] }));
  const mine = pad({ strokes: [line(400)] });
  const next = addToMine(mine, theirs, 'Amara');
  assert.equal(next.text, `${mine.text}\n\nFrom Amara:\nLead blocks two steps`);
  assert.deepEqual(next.strokes, [line(400), line(490, 2)]);
  assert.equal(addToMine({ ...mine, ...next }, theirs, 'Amara'), 'same');
  assert.equal(addToMine(pad({ text: 'x'.repeat(19_990) }), theirs, 'Amara'), 'full');
  assert.equal(addToMine(undefined, theirs, 'Amara').text, 'From Amara:\nLead blocks two steps');
});

test('a note from someone else’s app is held to size and shape', () => {
  assert.equal(readSharedPad('x'), null);
  const read = readSharedPad({ title: 5, text: 'y'.repeat(30_000), ink: 'z'.repeat(400_000) });
  assert.deepEqual([read.title, read.text.length, read.ink], ['', 20_000, '']);
  const ink = JSON.stringify([{ c: 9, w: 5000, p: [0, 9e9, 5, 5] }, { c: 0, w: 4, p: [0, 'a'] }, { c: 1, w: 4, p: [1, 2, 3] }]);
  assert.deepEqual(sharedStrokes({ ink }), [{ c: 3, w: 60, p: [0, 30_000, 5, 5] }, { c: 1, w: 4, p: [1, 2] }]);
});

test('group notes show each member’s newest note for a lesson', () => {
  const list = [note('old', 'a', '2027-01-01T10:00:00Z'), note('new', 'a', '2027-01-02T10:00:00Z'), note('b1', 'b', '2027-01-01T11:00:00Z'), { id: 'm', sender_id: 'b', created_at: '2027-01-01T11:00:00Z', share: null }];
  const [group] = groupNotes(list);
  assert.equal(group.group, 'Biochemistry');
  assert.deepEqual(group.topics[0].notes.map((n) => n.message.id).sort(), ['b1', 'new']);
});

test('the server holds the XP to +2 and +3 (three times that with a boost)', () => {
  assert.equal(mostFor('practice:note-sent:a:haem-1:30-0'), 6);
  assert.equal(mostFor('practice:note-thanks:n1:b'), 9);
});
