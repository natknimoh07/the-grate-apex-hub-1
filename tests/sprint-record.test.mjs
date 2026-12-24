// A broken 2-minute sprint record is congratulated once, and is still known after a restart (owner, 2026-12-24).
import assert from 'node:assert/strict';
import { register } from 'node:module';
import test from 'node:test';

register('./stubs/saving-loader.mjs', import.meta.url);
const { default: storage } = await import('./emulator/async-storage-stub.mjs');
const { state } = await import('./stubs/firebase-lib.mjs');
globalThis.fetch = async () => { throw new Error('offline'); };
console.warn = () => undefined;
console.log = () => undefined;
state.uid = 's';
const { nextSprintRecord, sprintRecordNews } = await import('../src/data/learning/sprint-rules.ts');

test('only beating the best is a record', () => {
  const first = nextSprintRecord(null, 'a', 8);
  assert.equal(sprintRecordNews(first, 'a'), null); // nothing to beat yet
  assert.equal(nextSprintRecord(first, 'b', 8), first);
  assert.equal(nextSprintRecord(null, 'z', 0), null);
  const second = nextSprintRecord(first, 'c', 11);
  assert.match(sprintRecordNews(second, 'c').text, /3 more than your old best of 8/);
  assert.equal(sprintRecordNews(second, 'a'), null);
});

test('a sprint is still a sprint after the app is opened again', async () => {
  const attempt = { id: '11111111-1111-4111-8111-111111111111', kind: 'practice', score: 9, total: 12, percentage: 75, completedAt: 5, practice: true, customQuiz: { lessonIds: [], size: 40, feedback: 'instant', exam: { kind: 'sprint' } }, questions: [{ id: 'q' }], coursePractice: { title: 't' } };
  await storage.setItem('grateapex_quiz_history:s', JSON.stringify([attempt]));
  const history = await import('../src/data/quiz-history.ts');
  await history.ensureQuizHistoryLoaded();
  const [loaded] = history.getQuizHistory();
  assert.equal(loaded.customQuiz.exam.kind, 'sprint');
  assert.equal(loaded.questions.length, 1);
  assert.equal(loaded.coursePractice.title, 't');
});
