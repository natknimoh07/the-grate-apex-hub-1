// Gives every HB2 past question the lesson it is about, so a lesson's practice can include
// the past exam questions on that lesson (owner, 2026-12-06).
//
// A past question already has a topic (`tp`, scripts/sort-past-questions-by-topic.mjs). This
// script chooses the lesson inside that topic whose text it matches best: words the question
// shares with a lesson count more when few lessons use them (TF-IDF style), and a question
// that matches no lesson well stays with its topic only. Each question goes to one lesson, so a
// lesson's practice never shows another lesson's questions.
//
// It writes src/data/past-question-lessons.ts (generated, do not edit by hand). Run it again
// after adding past questions or changing a topic's lessons:
//   node --import ./tests/register.mjs scripts/past-questions-by-lesson.mjs [--report]
import { readFileSync, writeFileSync } from 'node:fs';

import { lessonToText } from '@/data/ai-study';
import { getSubjectTopics } from '@/data/curriculum';
import { plainText } from '@/data/legacy-questions';
import { PAST_FACTS, PAST_SKIPS, pastFactQuestionIds } from '@/data/past-facts';

const COURSES = { anatomy: 'hb2-anatomy', biochemistry: 'hb2-biochemistry', physiology: 'hb2-physiology' };
const MIN_COVERAGE = 0.2; // share of a question's key words (by weight) that its lesson must contain
const MIN_MARGIN = 1.05; // the best lesson must beat the second best by this factor
const MIN_PER_LESSON = 5; // a lesson with fewer is topped up with its topic's best matching questions
// Strict (owner, 2026-12-22: "practice questions for a lesson should only be based on that lesson"): an earlier
// assignment is kept only while the lesson really covers the question, and a top-up takes only questions the
// lesson covers. What no lesson covers is listed in docs/past-question-lesson-gaps.json, to be taught.
const KEEP_COVERAGE = 0.15;
const TOPUP_COVERAGE = 0.15;
const gaps = {};

// "Asked in past papers" statements (src/data/past-facts/) teach a question's idea in one named lesson, so
// that lesson gets the question.
const FACT_LESSON = new Map();
for (const [lessonId, facts] of Object.entries(PAST_FACTS)) for (const fact of facts) for (const id of pastFactQuestionIds(fact)) FACT_LESSON.set(id, lessonId);

// These newly imported questions have short stems or repeat a lecture's exact terminology,
// so the word matcher cannot always choose the correct lesson. Keep the explicit assignments
// here so regenerating the lesson practice map preserves their intended lesson destinations.
const LESSON_OVERRIDES = {
  'hb2-physiology': {
    '17cecc': 'cardiovascular-physiology-3',
    'd751a4': 'cardiovascular-physiology-5',
    'bd1192': 'central-nervous-system-9',
    '2c41ad': 'gastrointestinal-physiology-7',
    'c16606': 'gastrointestinal-physiology-5',
    'c61b0b': 'gastrointestinal-physiology-5',
    'c2c33b': 'gastrointestinal-physiology-2',
    '250179': 'gastrointestinal-physiology-1',
    'bbe2e3': 'gastrointestinal-physiology-3',
  },
  'hb2-biochemistry': {
    '85eb45': 'inborn-errors-of-metabolism-1',
    'd0fd17': 'amino-acid-metabolism-1',
    'a6de12': 'cholesterol-and-bile-biosynthesis-4',
    'e45f25': 'amino-acid-metabolism-3',
    '2f948a': 'amino-acid-metabolism-1',
    '5c3cbd': 'cholesterol-and-bile-biosynthesis-4',
    '43259d': 'cholesterol-and-bile-biosynthesis-4',
    '1dd60a': 'cholesterol-and-bile-biosynthesis-4',
    '20cb24': 'cholesterol-and-bile-biosynthesis-5',
    '3fec08': 'fatty-acid-biosynthesis-5',
    'c53600': 'fatty-acid-biosynthesis-5',
    'bb31c8': 'amino-acid-metabolism-1',
    '7175c5': 'amino-acid-metabolism-3',
    '9e6058': 'amino-acid-metabolism-1',
    '88d7e5': 'amino-acid-metabolism-1',
    'e29fa1': 'amino-acid-metabolism-8',
    '3dfd08': 'cholesterol-and-bile-biosynthesis-4',
    'a374f1': 'cholesterol-and-bile-biosynthesis-4',
    '4407ac': 'cholesterol-and-bile-biosynthesis-4',
    'a10dbe': 'cholesterol-and-bile-biosynthesis-4',
    '515339': 'cholesterol-and-bile-biosynthesis-5',
    'd1fd40': 'cholesterol-and-bile-biosynthesis-4',
    '9dbd61': 'fatty-acid-biosynthesis-4',
    '3d4c77': 'free-radicals-and-oxygen-toxicity-1',
    '5f188a': 'free-radicals-and-oxygen-toxicity-1',
    'fb55c7': 'free-radicals-and-oxygen-toxicity-3',
    'bbab44': 'free-radicals-and-oxygen-toxicity-3',
    '611e14': 'amino-acid-metabolism-2',
    'f357f4': 'amino-acid-metabolism-2',
    'de8d9d': 'fatty-acid-biosynthesis-4',
    '188dd2': 'fatty-acid-biosynthesis-5',
    '214744': 'free-radicals-and-oxygen-toxicity-3',
    '4ceba7': 'free-radicals-and-oxygen-toxicity-4',
    'd681bf': 'amino-acid-metabolism-7',
    '5cbe9c': 'amino-acid-metabolism-3',
  },
};

const existingMap = readFileSync('src/data/past-question-lessons.ts', 'utf8');
const existingLessonByCourseAndQuestion = new Map();
const existingQuestionOrderByCourseAndLesson = new Map();
for (const [, course, courseBody] of existingMap.matchAll(/'([^']+)': \{([\s\S]*?)\n  \},/g)) {
  for (const [, lesson, ids] of courseBody.matchAll(/^\s*"([^"]+)": '([^']*)',/gm)) {
    const list = ids.split(/\s+/).filter(Boolean);
    existingQuestionOrderByCourseAndLesson.set(`${course}:${lesson}`, list);
    for (const id of list) existingLessonByCourseAndQuestion.set(`${course}:${id}`, lesson);
  }
}

const STOP = new Set(
  'the and for are was were with that this from which these those have has had not but can may will its their they them than then into onto over under between within without about also such only other more most some any all each both either neither one two three four five six seven eight nine ten following correct incorrect true false statement statements option options answer answers below above except include includes included including called known name named which what when where how why does did done being been use used uses using form forms formed type types'.split(' ')
);
const stem = (w) => w.replace(/(ations?|ation|ing|ed|es|s)$/, '');
const tokens = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9α-ωβγ]+/g, ' ')
    .split(' ')
    .filter((w) => w.length > 2 && !STOP.has(w))
    .map(stem)
    .filter((w) => w.length > 1);

const report = process.argv.includes('--report');
const out = {};
let total = 0;
let mapped = 0;

for (const [subject, course] of Object.entries(COURSES)) {
  const bank = JSON.parse(readFileSync(`public/curriculum/${course}.json`, 'utf8'));
  const topics = getSubjectTopics(subject);
  // Word counts per lesson, and how many lessons (of the subject) use each word.
  const docs = [];
  for (const topic of topics) {
    for (const lesson of topic.lessons) {
      const counts = new Map();
      for (const w of tokens(`${lesson.title} ${lessonToText(lesson)}`)) counts.set(w, (counts.get(w) ?? 0) + 1);
      docs.push({ topic: topic.id, lesson: lesson.id, title: lesson.title, counts });
    }
  }
  const df = new Map();
  for (const doc of docs) for (const w of doc.counts.keys()) df.set(w, (df.get(w) ?? 0) + 1);
  const idf = (w) => Math.log(1 + docs.length / (df.get(w) ?? 1));

  const seen = new Set();
  const pool = []; // every past question on a topic with lessons: { id, topic, words }
  const owner = new Map(); // question id → lesson id
  const topicIds = new Set(topics.map((topic) => topic.id));
  for (const set of bank.sets) {
    for (const q of set.questions) {
      if (seen.has(q.id) || !topicIds.has(q.tp)) continue;
      seen.add(q.id);
      total++;
      const candidates = docs.filter((doc) => doc.topic === q.tp);
      if (candidates.length === 0) continue;
      pool.push({ id: q.id, topic: q.tp, words: [...new Set(tokens(`${plainText(q.q)} ${(q.o ?? []).map(plainText).join(' ')} ${plainText(q.e ?? '')}`))] });
      let best;
      // Put back together from True/False pieces (scripts/merge-split-statements.mjs).
      const joined = Boolean(q.as) || / EXCEPT:$/.test(q.q);
      const factLesson = FACT_LESSON.get(q.id);
      const override = LESSON_OVERRIDES[course]?.[q.id] ?? (candidates.some((doc) => doc.lesson === factLesson) ? factLesson : undefined);
      const earlier = existingLessonByCourseAndQuestion.get(`${course}:${q.id}`);
      const words = [...new Set(tokens(`${plainText(q.q)} ${(q.o ?? []).map(plainText).join(' ')} ${plainText(q.e ?? '')}`))];
      const weight = words.reduce((sum, w) => sum + idf(w), 0);
      const scored = weight === 0 ? [] : candidates
        .map((doc) => ({ doc, score: words.reduce((sum, w) => sum + (doc.counts.has(w) ? idf(w) * Math.min(1, 0.5 + Math.log(1 + doc.counts.get(w)) / 4) : 0), 0) / weight }))
        .sort((a, b) => b.score - a.score);
      const scoreOf = (lesson) => scored.find((item) => item.doc.lesson === lesson)?.score ?? 0;
      if (override) {
        best = candidates.find((doc) => doc.lesson === override);
        if (!best) throw new Error(`Invalid lesson override for ${q.id}: ${override}`);
      } else if (earlier && candidates.some((doc) => doc.lesson === earlier) && scoreOf(earlier) >= KEEP_COVERAGE && scoreOf(earlier) * 1.25 >= (scored[0]?.score ?? 0)) {
        best = candidates.find((doc) => doc.lesson === earlier);
      } else if (scored.length === 0) {
        (gaps[course] ??= []).push({ id: q.id, topic: q.tp, why: 'no usable words' });
        continue;
      } else if (candidates.length === 1) {
        // A joined-up question always goes to its best lesson: its statements were practised there.
        if (scored[0].score < KEEP_COVERAGE && !joined) { (gaps[course] ??= []).push({ id: q.id, topic: q.tp, best: scored[0].doc.lesson, coverage: Math.round(scored[0].score * 100) / 100 }); continue; }
        best = candidates[0];
      } else {
        if (!joined && (scored[0].score < MIN_COVERAGE || (scored[1] && scored[0].score < scored[1].score * MIN_MARGIN))) {
          (gaps[course] ??= []).push({ id: q.id, topic: q.tp, best: scored[0].doc.lesson, coverage: Math.round(scored[0].score * 100) / 100 });
          continue;
        }
        best = scored[0].doc;
      }
      ((out[course] ??= {})[best.lesson] ??= []).push(q.id);
      owner.set(q.id, best.lesson);
      mapped++;
    }
  }
  // Top-up: every lesson gets at least MIN_PER_LESSON past questions when its topic has enough.
  // First the best-matching questions nobody owns, then (still the best matching) ones taken
  // from a lesson of the same topic that has plenty.
  const lessonScore = (doc, entry) => {
    const weight = entry.words.reduce((sum, w) => sum + idf(w), 0) || 1;
    return entry.words.reduce((sum, w) => sum + (doc.counts.has(w) ? idf(w) * Math.min(1, 0.5 + Math.log(1 + doc.counts.get(w)) / 4) : 0), 0) / weight;
  };
  const countOf = (lesson) => out[course]?.[lesson]?.length ?? 0;
  const giveTo = (doc, entry) => {
    const from = owner.get(entry.id);
    if (from) out[course][from] = out[course][from].filter((id) => id !== entry.id);
    ((out[course] ??= {})[doc.lesson] ??= []).push(entry.id);
    owner.set(entry.id, doc.lesson);
    if (!from) mapped++;
  };
  for (const doc of docs) {
    const inTopic = pool.filter((entry) => entry.topic === doc.topic).length;
    const target = Math.min(MIN_PER_LESSON, Math.floor(inTopic / docs.filter((d) => d.topic === doc.topic).length));
    if (countOf(doc.lesson) >= target) continue;
    // A question a past-paper statement teaches stays with that lesson.
    const ranked = pool.filter((entry) => entry.topic === doc.topic && !FACT_LESSON.has(entry.id)).map((entry) => ({ entry, score: lessonScore(doc, entry) })).sort((a, b) => b.score - a.score);
    for (const { entry } of ranked) {
      if (countOf(doc.lesson) >= target) break;
      if (owner.get(entry.id) === doc.lesson) continue;
      if (lessonScore(doc, entry) < TOPUP_COVERAGE) break; // ranked best first: the rest do not cover this lesson either
      const from = owner.get(entry.id);
      if (from && lessonScore(docs.find((d) => d.lesson === from), entry) * 1.3 >= lessonScore(doc, entry)) continue; // keep it with the lesson that covers it at least as well
      giveTo(doc, entry);
    }
  }
  if (report) {
    console.log(`\n${course}`);
    for (const doc of docs) console.log(`  ${String(out[course]?.[doc.lesson]?.length ?? 0).padStart(4)}  ${doc.topic} / ${doc.title}`);
  }
}

// Keep the pre-existing practice order stable and append newly mapped questions after it.
for (const [course, lessons] of Object.entries(out)) {
  for (const [lesson, ids] of Object.entries(lessons)) {
    const existing = existingQuestionOrderByCourseAndLesson.get(`${course}:${lesson}`) ?? [];
    const present = new Set(ids);
    const previous = existing.filter((id) => present.has(id));
    const previousSet = new Set(previous);
    lessons[lesson] = [...previous, ...ids.filter((id) => !previousSet.has(id))];
  }
}

const NL = String.fromCharCode(10);
for (const [course, list] of Object.entries(gaps)) {
  const given = new Set(Object.values(out[course] ?? {}).flat());
  gaps[course] = list.filter((item) => !given.has(item.id)).map((item) => (PAST_SKIPS[item.id] ? { ...item, skipped: PAST_SKIPS[item.id] } : item));
}
writeFileSync('docs/past-question-lesson-gaps.json', JSON.stringify({ about: 'Past questions that no lesson of their topic covers well (scripts/past-questions-by-lesson.mjs). They stay in By topic and the custom quiz; a lesson should be updated to teach each concept (AGENTS.md, "When new past questions are added").', gaps }, null, 1));
const courses = Object.entries(out)
  .sort(([x], [y]) => x.localeCompare(y))
  .map(([course, lessons]) => {
    const rows = Object.entries(lessons)
      .sort(([x], [y]) => x.localeCompare(y))
      .map(([lesson, ids]) => `    ${JSON.stringify(lesson)}: '${ids.join(' ')}',`);
    return `  '${course}': {
${rows.join(NL)}
  },`;
  });
writeFileSync(
  'src/data/past-question-lessons.ts',
  `// GENERATED by scripts/past-questions-by-lesson.mjs — do not edit by hand.
// The HB2 past questions (public/curriculum/hb2-*.json) that each lesson's practice asks:
// course → lesson id → the bank's question ids (space-separated; the app's id is "legacy:<course>:<id>").
export const PAST_QUESTION_LESSONS: Record<string, Record<string, string>> = {
${courses.join(NL)}
};
`
);

