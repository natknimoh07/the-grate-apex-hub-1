import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';

import { getTopicQuestions } from '../src/data/curriculum.ts';
import { examQuery, parseExam } from '../src/data/exam-practice-rules.ts';
import { nextPaperMock, PAPER_MOCKS, pickPaperMock } from '../src/data/paper-mock-rules.ts';

const question = (id) => ({ id, type: 'choice', prompt: id, concept: 'c', options: ['a', 'b'], answer: 0 });

test('every paper mock has 65 past and 35 app questions available, shared between its topics', () => {
  for (const mock of Object.values(PAPER_MOCKS)) {
    const bank = JSON.parse(fs.readFileSync(new URL(`../public/curriculum/${mock.bank}.json`, import.meta.url)));
    const all = bank.sets.flatMap((set) => set.questions);
    const past = mock.topics.map((topic) => all.filter((q) => q.tp === topic).map((q) => question(`past:${q.id}`)));
    const app = mock.topics.map((topic) => getTopicQuestions(topic).filter((q) => q.usage !== 'learn' && !q.past));
    const picked = pickPaperMock(past, app, 'seed');
    assert.equal(new Set(picked.map((q) => q.id)).size, 100);
    assert.equal(picked.filter((q) => q.id.startsWith('past:')).length, 65);
    mock.topics.forEach((_, i) => assert.ok(picked.some((q) => past[i].includes(q)) && picked.some((q) => app[i].includes(q))));
  }
});

test('the next HB2 paper is recommended until it starts', () => {
  const at = (time) => Date.parse(time);
  assert.equal(nextPaperMock('HB2', at('2026-12-08T22:00:00Z')).paper.id, 'sms273');
  assert.equal(nextPaperMock('HB2', at('2026-12-09T10:00:00Z')).paper.id, 'sms265');
  assert.equal(nextPaperMock('HB2', at('2026-12-11T13:30:00Z')), null);
  assert.equal(nextPaperMock('HB1', at('2026-12-08T22:00:00Z')).paper.id, 'biol151');
  assert.equal(nextPaperMock('HB1', at('2026-12-10T10:00:00Z')).paper.id, 'maths157');
  assert.equal(nextPaperMock('HB1', at('2026-12-15T19:00:00Z')), null);
  assert.equal(nextPaperMock('HB1', at('2026-12-09T11:50:00Z')).paper.id, 'engl157');
});

test('the paper stays in the quiz link, and an unknown one is ignored', () => {
  const exam = { kind: 'mock', bank: 'hb2-physiology', size: 100, minutes: 60, paper: 'sms273' };
  const read = (values) => parseExam((name) => (values[name] === undefined ? undefined : String(values[name])));
  assert.deepEqual(read(examQuery(exam)), exam);
  assert.equal(read({ ...examQuery(exam), paper: '../x' }).paper, undefined);
});

import { HB1_PAPER_MOCKS, pickHb1PaperMock } from '../src/data/paper-mock-rules.ts';
import { parsePracticeMode } from '../src/data/practice-modes.ts';

test('every HB1 paper mock fills 100 questions from its own scope', () => {
  const timetable = fs.readFileSync(new URL('../src/data/exam-timetables.ts', import.meta.url), 'utf8');
  for (const [paperId, mock] of Object.entries(HB1_PAPER_MOCKS)) {
    assert.ok(timetable.includes(`id: '${paperId}'`), `${paperId} is on the timetable`);
    const bank = JSON.parse(fs.readFileSync(new URL(`../public/curriculum/${mock.course}.json`, import.meta.url)));
    for (const id of mock.sets) assert.ok(bank.sets.some((set) => set.id === id), `${paperId}: set ${id}`);
    const all = bank.sets.flatMap((set) => set.questions.map((q) => ({ ...q, set: set.id, setName: set.name })));
    const picked = pickHb1PaperMock(all, mock, 'seed');
    assert.equal(new Set(picked.map((q) => q.id)).size, picked.length);
    assert.ok(picked.length >= 99, `${paperId}: ${picked.length} questions`);
    const past = picked.filter((q) => /^past questions|^predicted paper/i.test(q.setName));
    assert.ok(mock.pastOnly ? past.length === picked.length : past.length >= 60 && past.length <= 65, `${paperId}: ${past.length} past`);
    for (const q of picked) assert.ok(q.tp ? mock.topics.includes(q.tp) : mock.sets.includes(q.set), `${paperId}: ${q.id} is out of scope`);
  }
});

test('the HB1 mock link opens the paper mode', () => {
  const get = (name) => ({ paper: 'sms151' })[name];
  assert.deepEqual(parsePracticeMode(get), { kind: 'paper', paper: 'sms151' });
});
