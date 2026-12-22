import assert from 'node:assert/strict';
import { test } from 'node:test';

import { modeSettings, parsePracticeMode, setKind } from '../src/data/practice-modes.ts';
import { shuffleSeeded } from '../src/data/legacy-questions.ts';

const from = (query) => { const p = new URLSearchParams(query); return (key) => p.get(key) ?? undefined; };

test('practice links pick the right mode', () => {
  assert.deepEqual(parsePracticeMode(from('mock=3')), { kind: 'mock', n: 3 });
  assert.equal(parsePracticeMode(from('mock=9')).kind, 'practice');
  assert.equal(parsePracticeMode(from('drill=1')).kind, 'drill');
  assert.deepEqual(parsePracticeMode(from('prepost=post')), { kind: 'prepost', phase: 'post' });
  assert.deepEqual(parsePracticeMode(from('set=q1&exam=1')), { kind: 'set', setId: 'q1', exam: true });
  const custom = parsePracticeMode(from('custom=1&lessons=a,b&sets=s1&count=30&seconds=20&feedback=submit'));
  assert.deepEqual(custom, { kind: 'custom', custom: { lessons: ['a', 'b'], sets: ['s1'], count: 30, seconds: 20, feedback: 'submit' } });
  assert.equal(parsePracticeMode(from('custom=1&count=999&seconds=7')).custom.count, 20);
  // Study → Custom quiz for HB1: past-question topics of the course.
  assert.deepEqual(parsePracticeMode(from('custom=1&ptopics=t1,t2')).custom.topics, ['t1', 't2']);
});

test('exams show answers at the end and keep questions as written; drills are timed', () => {
  const mock = modeSettings({ kind: 'mock', n: 1 });
  assert.equal(mock.count, 70);
  assert.equal(mock.feedback, 'submit');
  assert.equal(mock.variants, false);
  assert.equal(mock.fixed, true);
  assert.equal(modeSettings({ kind: 'set', setId: 'p', exam: true }).count, Infinity);
  assert.equal(modeSettings({ kind: 'drill' }).seconds, 15);
  assert.equal(modeSettings({ kind: 'prepost', phase: 'pre' }).count, 10);
  assert.equal(setKind('Predicted Paper 2'), 'predicted');
  assert.equal(setKind('Past Questions 1'), 'past');
  assert.equal(setKind('Quiz 4 · Enzymes'), 'quiz');
});

test('a seeded shuffle gives the same paper every time', () => {
  const items = Array.from({ length: 50 }, (_, i) => i);
  assert.deepEqual(shuffleSeeded(items, 'mock:anatomy:1'), shuffleSeeded(items, 'mock:anatomy:1'));
  assert.notDeepEqual(shuffleSeeded(items, 'mock:anatomy:1'), shuffleSeeded(items, 'mock:anatomy:2'));
  assert.deepEqual([...shuffleSeeded(items, 'x')].sort((a, b) => a - b), items);
});

// "By topic" past questions ask how many (owner, 2026-11-02: choosing 30 gave about 400).
test('a past-question topic sits the chosen number, or all of them', () => {
  assert.equal(modeSettings(parsePracticeMode(from('course=anatomy&ptopic=heart&pcount=30'))).count, 30);
  assert.equal(modeSettings(parsePracticeMode(from('course=anatomy&ptopic=heart&pcount=50'))).count, 50);
  assert.equal(modeSettings(parsePracticeMode(from('course=anatomy&ptopic=heart'))).count, Infinity);
  assert.equal(modeSettings(parsePracticeMode(from('course=anatomy&ptopic=heart&pcount=400'))).count, Infinity);
});

// After a lesson, the learner picks 10, 20, 30, 40, 50 or all of its practice questions (owner, 2026-12-07).
test('a lesson practice sits the chosen number, or all of its questions', () => {
  for (const n of [10, 20, 30, 40, 50]) {
    const mode = parsePracticeMode(from(`course=anatomy&lesson=anatomy-01&lcount=${n}`));
    assert.equal(mode.kind, 'lesson');
    assert.equal(modeSettings(mode).count, n);
  }
  assert.equal(modeSettings(parsePracticeMode(from('course=anatomy&lesson=anatomy-01'))).count, Infinity);
  assert.equal(modeSettings(parsePracticeMode(from('course=anatomy&lesson=anatomy-01&lcount=35'))).count, Infinity);
});

test('a lesson practice can be limited to the app’s questions or the past questions', async () => {
  const { lessonPracticeKey, lessonSourceTest } = await import('../src/data/practice-modes.ts');
  const both = parsePracticeMode(from('lesson=l1'));
  const app = parsePracticeMode(from('lesson=l1&lsrc=app&lcount=20'));
  const past = parsePracticeMode(from('lesson=l1&lsrc=past'));
  assert.equal(both.source, undefined);
  assert.equal(app.source, 'app');
  assert.equal(modeSettings(app).count, 20);
  assert.equal(past.source, 'past');
  assert.notEqual(modeSettings(app).key, modeSettings(past).key);
  assert.equal(lessonPracticeKey('l1'), 'l1');
  assert.equal(lessonSourceTest('past')({ past: true }), true);
  assert.equal(lessonSourceTest('past')({}), false);
  assert.equal(lessonSourceTest('app')({ past: true }), false);
  assert.equal(lessonSourceTest(undefined)({ past: true }), true);
});

test('a question set or paper can be sat in part, and each pool remembers what was answered', async () => {
  const { rotationPool, SET_COUNTS } = await import('../src/data/practice-modes.ts');
  assert.ok(SET_COUNTS.includes(30));
  assert.equal(modeSettings(parsePracticeMode(from('set=q1'))).count, 30);
  assert.equal(modeSettings(parsePracticeMode(from('set=q1&scount=50'))).count, 50);
  assert.equal(modeSettings(parsePracticeMode(from('set=q1&scount=all'))).count, Infinity);
  assert.equal(modeSettings(parsePracticeMode(from('set=q1&exam=1&scount=20'))).count, 20);
  assert.equal(modeSettings(parsePracticeMode(from('set=q1&exam=1'))).count, Infinity);
  assert.equal(modeSettings(parsePracticeMode(from('set=q1&scount=7'))).count, 30, 'an unlisted number falls back');
  // A set and the same set sat as a paper share one pool, so a question answered in one is not asked in the other.
  assert.equal(rotationPool(parsePracticeMode(from('set=q1'))), rotationPool(parsePracticeMode(from('set=q1&exam=1'))));
  assert.equal(rotationPool(parsePracticeMode(from('ptopic=t1'))), 'topic:t1');
  // Reviews and fixed mock papers repeat on purpose.
  assert.equal(rotationPool(parsePracticeMode(from('review=due'))), null);
  assert.equal(rotationPool(parsePracticeMode(from('mock=2'))), null);
  assert.equal(rotationPool(parsePracticeMode(from('prepost=pre'))), null);
});
