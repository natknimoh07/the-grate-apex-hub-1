import assert from 'node:assert/strict';
import test from 'node:test';

import { isNotesKey, lessonOfQuestion } from '../src/data/notes-shortcut-rules.ts';

const key = (more) => ({ key: 'n', ctrlKey: false, altKey: false, shiftKey: false, metaKey: false, ...more });

test('N opens the notes, and nothing else does', () => {
  assert.equal(isNotesKey(key(), null), true);
  assert.equal(isNotesKey(key({ key: 'N' }), { tagName: 'BODY' }), true, 'caps lock');
  for (const more of [{ ctrlKey: true }, { altKey: true }, { metaKey: true }, { shiftKey: true }, { key: 'm' }, { key: undefined }]) assert.equal(isNotesKey(key(more), null), false);
});

test('N is a letter while typing', () => {
  for (const target of [{ tagName: 'TEXTAREA' }, { tagName: 'INPUT', type: 'text' }, { tagName: 'INPUT', type: 'search' }, { tagName: 'DIV', isContentEditable: true }]) assert.equal(isNotesKey(key(), target), false);
  assert.equal(isNotesKey(key(), { tagName: 'INPUT', type: 'radio' }), true);
});

test('a question adds to the notes of its own lesson', () => {
  const lists = [{ lessonId: 'one', course: 'bmc', ids: ['a1', 'a2'] }, { lessonId: 'two', course: 'bmc', ids: ['b1'] }, { lessonId: 'other', course: 'cell', ids: ['b1'] }];
  const of = (id, lessonId) => lessonOfQuestion({ id, lessonId }, lists);
  assert.equal(of('x', 'kept'), 'kept');
  assert.equal(of('legacy:bmc:b1'), 'two');
  assert.equal(of('legacy:bmc:b1:tf'), 'two');
  assert.equal(of('legacy:bmc:a2:type'), 'one');
  assert.equal(of('legacy:bmc:match:zz-b1-a1-a2'), 'two');
  assert.equal(of('legacy:bmc:zz'), null);
  assert.equal(of('hb2-anything'), null);
});
