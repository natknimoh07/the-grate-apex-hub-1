// Apex High Yield (owner, 2026-12-31): papers and topics out of the real banks, progress, and how many to sit.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';

import { featureForRoute } from '@/data/feature-use-rules';
import { answersFrom, courseYield, firstSize, mostAsked, paperLabel, sitChoices, standing } from '@/data/high-yield-rules';
import { HB2_COURSES } from '@/data/hb2-study';
import { LEGACY_COURSES } from '@/data/legacy-study';
import { OTHER_PAST_TOPIC, PAST_TOPICS } from '@/data/past-question-topics';
import { setKind } from '@/data/practice-modes';

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const bankOf = (id) => JSON.parse(read(`public/curriculum/${id}.json`));
const courses = [...HB2_COURSES, ...LEGACY_COURSES.filter((course) => course.classId === 'HB1')].filter((course) => existsSync(new URL(`../public/curriculum/${course.id}.json`, import.meta.url)));

test('a paper’s name becomes a number and a short title', () => {
  assert.deepEqual(paperLabel('Past Questions 8 — Amino Acid Metabolism'), { kind: 'past', number: 8, title: 'Amino Acid Metabolism', detail: null });
  assert.deepEqual(paperLabel('Past Questions 1 — Anatomy Part 1 · Single-answer'), { kind: 'past', number: 1, title: 'Anatomy Part 1', detail: 'Single-answer' });
  assert.deepEqual(paperLabel('Predicted Paper 3'), { kind: 'predicted', number: 3, title: 'Predicted paper 3', detail: null });
  assert.deepEqual(paperLabel('Past Questions · Prions & Transmissible Spongiform Encephalopathies'), { kind: 'past', number: null, title: 'Prions & Transmissible Spongiform Encephalopathies', detail: null });
  assert.deepEqual(paperLabel('Past Questions'), { kind: 'past', number: null, title: 'Past paper', detail: null });
});

test('every course: all its papers, each with its own title, and every sorted question under a topic', () => {
  assert.ok(courses.length >= 14);
  for (const course of courses) {
    const bank = bankOf(course.id);
    const own = courseYield(course.id, bank, PAST_TOPICS[course.id] ?? []);
    const papers = bank.sets.filter((set) => ['past', 'predicted'].includes(setKind(set.name)));
    assert.deepEqual(own.papers.map((paper) => paper.id).sort(), papers.map((set) => set.id).sort(), course.id);
    assert.equal(new Set(own.papers.map((paper) => `${paper.title} ${paper.number}`)).size, papers.length, `${course.id}: two papers look the same`);
    assert.deepEqual(own.papers.map((paper) => paper.kind), [...own.papers].map((paper) => paper.kind).sort(), 'past papers come first');
    assert.equal(new Set(own.ids).size, own.ids.length);
    assert.equal(new Set(own.topics.flatMap((topic) => topic.ids)).size, new Set(bank.sets.flatMap((set) => set.questions).filter((q) => q.tp).map((q) => q.id)).size, `${course.id}: a question is under no topic`);
    const asked = own.topics.filter((topic) => topic.id !== OTHER_PAST_TOPIC).map((topic) => topic.asked);
    assert.deepEqual(asked, [...asked].sort((a, b) => b - a), 'most asked first');
    for (const topic of own.topics) assert.ok(topic.asked <= topic.ids.length);
  }
});

test('predicted papers do not make a topic look asked, and "Other topics" is never a top topic', () => {
  const bank = { sets: [
    { id: 'a', name: 'Past Questions 1', questions: [{ id: '1', tp: 'x' }, { id: '2', tp: 'y' }, { id: '3', tp: 'y' }, { id: '6', tp: 'other' }, { id: '7', tp: 'other' }, { id: '8', tp: 'other' }] },
    { id: 'b', name: 'Predicted Paper 1', questions: [{ id: '1', tp: 'x' }, { id: '4', tp: 'x' }, { id: '5', tp: 'x' }] },
    { id: 'c', name: 'Quiz 1', questions: [{ id: '9' }] },
  ] };
  const own = courseYield('c', bank, [{ id: 'x', title: 'X' }, { id: 'y', title: 'Y' }, { id: 'other', title: 'Other topics' }]);
  assert.deepEqual(own.topics.map((topic) => [topic.id, topic.asked, topic.ids.length]), [['y', 2, 2], ['x', 1, 3], ['other', 3, 3]]);
  assert.equal(own.ids.length, 8, 'a question in two papers counts once, a quiz question not at all');
  assert.deepEqual(mostAsked([own], 5).map(({ topic }) => topic.id), ['y', 'x']);
});

test('progress: answered anywhere counts, a score needs five answers', () => {
  const ids = Array.from({ length: 10 }, (_, i) => `q${i}`);
  const latest = new Map([['q0', true], ['q1', false], ['q2', true], ['q3', true]]);
  assert.deepEqual(standing(ids, answersFrom(latest, ['q9', 'q0'])), { total: 10, done: 5, score: null });
  assert.equal(standing(ids, answersFrom(new Map([...latest, ['q4', false]]), [])).score, 0.6);
  assert.deepEqual(standing([], answersFrom(new Map(), [])), { total: 0, done: 0, score: null });
});

test('how many to sit: only sizes smaller than what is left, and the button says the true number', () => {
  assert.deepEqual(sitChoices(168, 0), { left: 168, again: false, sizes: [10, 20, 30, 50, 100, 0] });
  assert.deepEqual(sitChoices(168, 143), { left: 25, again: false, sizes: [10, 20, 0] });
  assert.deepEqual(sitChoices(25, 25), { left: 25, again: true, sizes: [10, 20, 0] }, 'a finished set starts again');
  assert.deepEqual(sitChoices(5, 0).sizes, [0]);
  assert.equal(firstSize('topic', sitChoices(168, 0)), 30);
  assert.equal(firstSize('topic', sitChoices(12, 0)), 0);
  assert.equal(firstSize('paper', sitChoices(92, 0)), 0, 'a paper is sat whole');
  assert.equal(firstSize('paper', sitChoices(662, 0)), 30, 'a 662-question paper is not');
});

test('the pictures are there, small, and kept by browsers', () => {
  const used = [...read('src/components/learning/high-yield.tsx').matchAll(/\/images\/study\/(high-yield-[\w-]+\.webp)/g)].map((match) => match[1]);
  assert.deepEqual(used.sort(), readdirSync(new URL('../public/images/study/', import.meta.url)).filter((file) => file.startsWith('high-yield')).sort());
  for (const file of used) assert.ok(statSync(new URL(`../public/images/study/${file}`, import.meta.url)).size < 90 * 1024, file);
  assert.match(read('vercel.json'), /images\/study\/high-yield-/);
});

test('a course has its own page, so Back goes home, course, questions one step at a time', () => {
  for (const file of ['src/components/app-tabs.web.tsx', 'src/components/app-tabs.tsx']) assert.match(read(file), /name="learn\/high-yield"/);
  assert.equal(featureForRoute('/learn/high-yield', { course: 'hb2-anatomy' }), 'highYield');
  assert.match(read('src/app/learn/past-questions.tsx'), /<Redirect href=\{routes\.highYield\(course/, 'older links with ?course= still work');
  assert.match(read('src/app/learn/hb-practice.tsx'), /const home: Href = highYield \? routes\.highYield/);
});

// Owner, 2026-12-31: "fix the progress not showing the first time too". React Compiler skipped the redraw when the
// account's answers arrived, because the screens read them from a plain variable.
test('screens that show what has been answered follow the store, so they redraw when it arrives', () => {
  for (const file of ['src/components/learning/high-yield-pages.tsx', 'src/components/learning/question-sets-sheet.tsx']) {
    assert.match(read(file), /= useSeenPools\(\);/, file);
    assert.doesNotMatch(read(file), /poolState\(|loadSeenPools/, `${file} must not read the store behind React's back`);
  }
  const store = read('src/data/question-rotation.ts');
  assert.match(store, /useSyncExternalStore\(subscribe, \(\) => store/);
  assert.doesNotMatch(store, /store\[[^\]]+\] = |delete store\[/, 'the store is replaced, never changed in place');
  assert.equal(store.match(/^ *store = /gm).length, 2, 'only change() and the test hook replace it');
  // The stamp streak had the same fault: it stayed 0 on the quest card and in the bell.
  assert.match(read('src/data/stamp-streak.ts'), /useSyncExternalStore\(follow, standing, standing\)/);
});
