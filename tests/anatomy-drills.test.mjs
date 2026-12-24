// Anatomy drills (data/anatomy-drills/). Run with: npm test
// - every gross anatomy topic has layers, cases and why cards
// - every item belongs to a real lesson of its topic and is written from that
//   lesson's text (its key words appear there), so nothing is invented
// - layers have distinct items; cases have three distinct wrong answers
// - every drill question is tied to a concept of its lesson
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const { allDrills, grossDrills, drillQuestions, ensureDrillQuestions } = await import('@/data/anatomy-drills');
const { builtTopics } = await import('@/data/topics');
const { getQuestion, getConceptEntry, conceptKey } = await import('@/data/curriculum');
const { lessonToText } = await import('@/data/ai-study');
const { DRILL_SCENES } = await import('@/data/anatomy-drills/scenes');
const { getFigure } = await import('@/data/figures');
const { DRILL_SIZES, drillLength, examQuery, parseExam } = await import('@/data/exam-practice-rules');

const STOP = new Set(
  'that this with from into than then them they their there where which while what when your have been were will would could should only also each both most more less very much many some such other about over under after before between because through along does done make made makes kind part parts side sides from first second third lies lying runs running called just like'.split(' ')
);
const norm = (text) =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, ' ');
const stem = (word) => (word.length > 4 && word.endsWith('s') && !word.endsWith('ss') ? word.slice(0, -1) : word);
const keyWords = (text) => norm(text).split(' ').filter((word) => word.length >= 4 && !STOP.has(word)).map(stem);

const problems = [];
function grounded(text, lessonText, share, label) {
  const words = keyWords(text);
  if (words.length === 0) return;
  const haystack = new Set(norm(lessonText).split(' ').map(stem));
  const found = words.filter((word) => haystack.has(word));
  if (found.length / words.length < share) problems.push(`${label}: not in its lesson: ${words.filter((word) => !haystack.has(word)).join(', ')}`);
}

const anatomyTopics = builtTopics.map(({ topic }) => topic).filter((topic) => topic.subject === 'anatomy' && topic.section === 'Gross Anatomy');
const drillTopics = builtTopics.map(({ topic }) => topic).filter((topic) => allDrills.some((drills) => drills.topicId === topic.id));

describe('anatomy drills', () => {
  it('cover every gross anatomy topic', () => {
    for (const topic of anatomyTopics) {
      const drills = allDrills.find((item) => item.topicId === topic.id);
      assert.ok(drills, `${topic.id}: no drills`);
      assert.ok(drills.layers.length >= 5, `${topic.id}: too few layer drills`);
      assert.ok(drills.cases.length >= 5, `${topic.id}: too few cases`);
      assert.ok(drills.why.length >= 5, `${topic.id}: too few why cards`);
    }
  });

  it('are written from their own lesson', () => {
    for (const drills of allDrills) {
      const topic = drillTopics.find((item) => item.id === drills.topicId);
      assert.ok(topic, `${drills.topicId}: not a topic`);
      const text = new Map(topic.lessons.map((lesson) => [lesson.id, lessonToText(lesson)]));
      const ids = new Set();
      for (const [kind, list] of [['layers', drills.layers], ['cases', drills.cases], ['when', drills.when ?? []], ['why', drills.why]]) {
        for (const item of list) {
          const label = `${drills.topicId} ${kind} ${item.id}`;
          assert.ok(!ids.has(`${kind}:${item.id}`), `${label}: repeated id`);
          ids.add(`${kind}:${item.id}`);
          const lesson = text.get(item.lessonId);
          assert.ok(lesson, `${label}: lesson ${item.lessonId} is not in this topic`);
          if (kind === 'layers') {
            assert.ok(item.items.length >= 3, `${label}: needs at least 3 items`);
            assert.equal(new Set(item.items).size, item.items.length, `${label}: repeated item`);
            for (const entry of item.items) grounded(entry.replace(/\(.*?\)/g, ''), lesson, 0.5, `${label} "${entry}"`);
            grounded(item.explanation, lesson, 0.75, `${label} explanation`);
          } else if (kind === 'cases') {
            assert.equal(new Set([item.answer, ...item.wrong]).size, 4, `${label}: options must differ`);
            grounded(item.answer.replace(/\(.*?\)/g, ''), lesson, 0.5, `${label} answer`);
            grounded(item.explanation, lesson, 0.75, `${label} explanation`);
          } else if (kind === 'when') {
            grounded(item.event, lesson, 0.5, `${label} event`);
            grounded(item.explanation, lesson, 0.75, `${label} explanation`);
          } else {
            grounded(item.answer, lesson, 0.7, `${label} answer`);
          }
        }
      }
    }
    assert.deepEqual(problems, []);
  });

  it('become quiz questions tied to a concept of their lesson', () => {
    ensureDrillQuestions();
    for (const drills of allDrills) {
      for (const kind of ['layers', 'cases', 'when', 'find']) {
        const questions = drillQuestions(drills.topicId, kind);
        if (kind !== 'find') assert.equal(questions.length, (drills[kind] ?? []).length);
        for (const question of questions) {
          assert.equal(getQuestion(question.id), question, `${question.id}: not registered`);
          const entry = getConceptEntry(conceptKey(drills.topicId, question.conceptId));
          assert.ok(entry && entry.lesson.id === question.lessonId, `${question.id}: no concept in its lesson`);
          assert.equal(entry.concept.name, question.concept);
        }
      }
    }
  });

  it('have a "Find it" for every topic, answered on a real picture', () => {
    const problems = [];
    for (const drills of grossDrills) {
      const questions = drillQuestions(drills.topicId, 'find');
      assert.ok(questions.length >= 8, `${drills.topicId}: only ${questions.length} to find`);
      const text = norm(builtTopics.find(({ topic }) => topic.id === drills.topicId).topic.lessons.map(lessonToText).join(' '));
      for (const question of questions) {
        assert.equal(getQuestion(question.id), question);
        if (new Set(question.options).size !== 4 || question.find.refs.length !== 4) problems.push(`${question.id}: options`);
        // The name asked for must not be readable on the card before it is answered.
        if (question.figure || question.image) problems.push(`${question.id}: its picture would give it away`);
        if ('figure' in question.find) {
          const figure = getFigure(question.find.figure);
          if (!question.find.refs.every((ref, i) => figure.spots.find((spot) => spot.id === ref)?.label === question.options[i])) problems.push(`${question.id}: pins`);
        } else {
          const scene = DRILL_SCENES[question.find.scene];
          if (!question.find.refs.every((ref, i) => scene.parts[ref] === question.options[i])) problems.push(`${question.id}: parts`);
          const missing = keyWords(question.options[0].replace(/\(.*?\)/g, '')).filter((word) => !text.includes(word));
          if (missing.length) problems.push(`${question.id}: its lessons never say ${missing.join(', ')}`);
        }
      }
    }
    assert.deepEqual(problems, []);
  });

  it('"Find it" and 3D stations are never sent to a friend, who would only see the names', () => {
    for (const file of ['src/data/stumps.ts', 'src/components/learning/stamp-question-button.tsx']) assert.match(readFileSync(file, 'utf8'), /!needsDrillPicture\(question\)/, file);
    assert.match(readFileSync('src/components/question-card.tsx', 'utf8'), /needsDrillPicture\(question\) \? null : <ShareQuestionButton/);
  });

  it('survive the quiz link', () => {
    for (const drill of ['layers', 'cases', 'find', 'when']) {
      const exam = { kind: 'drill', topic: 'upper-limb', drill };
      assert.deepEqual(parseExam((name) => examQuery(exam)[name]?.toString()), exam);
    }
    for (const size of DRILL_SIZES) {
      const exam = { kind: 'drill', topic: 'upper-limb', drill: 'find', size };
      assert.deepEqual(parseExam((name) => examQuery(exam)[name]?.toString()), exam);
    }
    assert.equal(parseExam((name) => ({ exam: 'drill', topic: 'upper-limb', drill: 'find', size: '-3' })[name]).size, undefined);
    assert.deepEqual([undefined, 5, 50, 0].map((size) => drillLength(size, 13)), [10, 5, 13, 13]);
    assert.equal(parseExam((name) => ({ exam: 'drill', topic: '../x', drill: 'cases' })[name]), null);
    assert.equal(parseExam((name) => ({ exam: 'drill', topic: 'upper-limb', drill: 'draw' })[name]), null);
  });
});
