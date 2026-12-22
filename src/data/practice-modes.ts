// Course practice modes, from the original app (in this app's look):
//   practice   the whole course, mixed question types (20)
//   lesson     a lesson's own questions (all of them)
//   set        one of the course's quizzes (30), or a whole paper as an exam
//   pastTopic  every past question on one topic, sat as an exam (HB1 and HB2; data/past-question-topics.ts)
//   apex       the Apex Challenge (30 questions, 10 seconds each)
//   review     spaced review: due questions or last time's mistakes (20)
//   mock       Predicted test N: a 70-question mock exam, answers at the end
//   drill      Timed drill: rapid fire, a countdown on every question (20 × 15 s)
//   prepost    Pre-test / post-test: 10 questions before studying, 10 different ones after
//   custom     Custom quiz: chosen lessons or sets, size, timer and feedback
// Pure, for tests.
import { APEX } from '@/data/learning/apex';

/** After a lesson (owner, 2026-12-22): practise only the questions GrateApex wrote for it, only the past exam questions on it, or both (no value). */
export type LessonPracticeSource = 'app' | 'past';
/** Is a question one the learner asked for? Past exam questions are marked `past`; everything else was written for the lesson. */
export const lessonSourceTest = (source?: LessonPracticeSource) => (question: { past?: boolean }) =>
  source === 'past' ? question.past === true : source === 'app' ? question.past !== true : true;
/** The saved-practice key of a lesson: one unfinished practice for each choice of questions. */
export const lessonPracticeKey = (lessonId: string, source?: LessonPracticeSource) => (source ? `${lessonId}~${source}` : lessonId);

/** `topics`: past-question topics (`tp`) of the course (Study → Custom quiz, owner 2026-11-04). */
export type CustomSettings = { lessons: string[]; sets: string[]; topics?: string[]; count: number; seconds?: number; feedback: 'instant' | 'submit' };
export type PracticeMode =
  | { kind: 'practice' }
  | { kind: 'lesson'; lessonId: string; count?: number; source?: LessonPracticeSource }
  | { kind: 'set'; setId: string; exam: boolean; count?: number }
  | { kind: 'pastTopic'; topicId: string; count?: number }
  | { kind: 'apex' }
  | { kind: 'review'; which: 'due' | 'missed' }
  | { kind: 'mock'; n: number }
  | { kind: 'drill' }
  | { kind: 'prepost'; phase: 'pre' | 'post' }
  | { kind: 'custom'; custom: CustomSettings }
  /** HB1: the 100-question mock before a timetabled paper (data/paper-mock-rules.ts). */
  | { kind: 'paper'; paper: string };

export const MOCK_TESTS = 5;
export const MOCK_SIZE = 70;
export const DRILL = { questions: 20, seconds: 15 } as const;
export const PREPOST_SIZE = 10;
export const CUSTOM_COUNTS = [10, 20, 30, 50] as const;
export const CUSTOM_SECONDS = [0, 10, 20, 30] as const;
/** "By topic" past questions: how many to sit (0 in the picker = all of them). */
export const PAST_TOPIC_COUNTS = [10, 20, 30, 50, 100] as const;
/** A question set or past paper: how many to sit (owner, 2026-12-22); none = the whole set (a paper) or 30 (practice). */
export const SET_COUNTS = [10, 20, 30, 50, 100] as const;
/** After a lesson: how many of its practice questions to sit (owner, 2026-12-07); no number = all of them. */
export const LESSON_PRACTICE_COUNTS = [10, 20, 30, 40, 50] as const;

const list = (value: string | undefined) => (value ? value.split(',').map((item) => item.trim()).filter(Boolean) : []);

/** The mode a practice link asks for (unknown values fall back to plain practice). */
export function parsePracticeMode(get: (key: string) => string | undefined): PracticeMode {
  const lesson = get('lesson');
  const set = get('set');
  const mock = Number(get('mock'));
  if (get('apex') === '1') return { kind: 'apex' };
  const paper = get('paper');
  if (paper && /^[a-z0-9-]+$/.test(paper)) return { kind: 'paper', paper };
  if (get('review') === 'due' || get('review') === 'missed') return { kind: 'review', which: get('review') as 'due' | 'missed' };
  if (Number.isInteger(mock) && mock >= 1 && mock <= MOCK_TESTS) return { kind: 'mock', n: mock };
  if (get('drill') === '1') return { kind: 'drill' };
  if (get('prepost') === 'pre' || get('prepost') === 'post') return { kind: 'prepost', phase: get('prepost') as 'pre' | 'post' };
  if (get('custom') === '1') {
    const count = Number(get('count'));
    const seconds = Number(get('seconds'));
    return {
      kind: 'custom',
      custom: {
        lessons: list(get('lessons')),
        sets: list(get('sets')),
        ...(list(get('ptopics')).length ? { topics: list(get('ptopics')) } : {}),
        count: (CUSTOM_COUNTS as readonly number[]).includes(count) ? count : 20,
        seconds: (CUSTOM_SECONDS as readonly number[]).includes(seconds) && seconds > 0 ? seconds : undefined,
        feedback: get('feedback') === 'submit' ? 'submit' : 'instant',
      },
    };
  }
  if (get('ptopic')) {
    // How many to sit (owner, 2026-11-02: a topic can have about 400); none = all of them.
    const count = Number(get('pcount'));
    return { kind: 'pastTopic', topicId: get('ptopic')!, ...((PAST_TOPIC_COUNTS as readonly number[]).includes(count) ? { count } : {}) };
  }
  if (lesson) {
    const count = Number(get('lcount'));
    const source = get('lsrc');
    return {
      kind: 'lesson', lessonId: lesson,
      ...((LESSON_PRACTICE_COUNTS as readonly number[]).includes(count) ? { count } : {}),
      ...(source === 'app' || source === 'past' ? { source } : {}),
    };
  }
  if (set) {
    const count = get('scount') === 'all' ? Infinity : Number(get('scount'));
    return { kind: 'set', setId: set, exam: get('exam') === '1', ...(count === Infinity || (SET_COUNTS as readonly number[]).includes(count) ? { count } : {}) };
  }
  return { kind: 'practice' };
}

export type ModeSettings = {
  /** How many questions (Infinity = the whole source). */
  count: number;
  feedback: 'instant' | 'submit';
  seconds?: number;
  /** Mix in true/false, typing and matching versions (false for exams: questions as written). */
  variants: boolean;
  /** Same questions every time (mock exams), or new ones each attempt. */
  fixed: boolean;
  xp: 'apex' | 'practice';
  /** For the once-a-day XP key. */
  key: string;
};

export function modeSettings(mode: PracticeMode): ModeSettings {
  switch (mode.kind) {
    // Apex: single-answer questions as written, so each answer locks instantly in the arena.
    case 'apex': return { count: APEX.questionsPerRun, feedback: 'instant', seconds: APEX.secondsPerQuestion, variants: false, fixed: false, xp: 'apex', key: 'apex' };
    case 'mock': return { count: MOCK_SIZE, feedback: 'submit', variants: false, fixed: true, xp: 'practice', key: `mock${mode.n}` };
    case 'paper': return { count: Infinity, feedback: 'submit', variants: false, fixed: false, xp: 'practice', key: `paper-mock-${mode.paper}` };
    case 'drill': return { count: DRILL.questions, feedback: 'instant', seconds: DRILL.seconds, variants: true, fixed: false, xp: 'practice', key: 'drill' };
    case 'prepost': return { count: PREPOST_SIZE, feedback: 'submit', variants: false, fixed: false, xp: 'practice', key: mode.phase };
    case 'custom': return { count: mode.custom.count, feedback: mode.custom.feedback, seconds: mode.custom.seconds, variants: true, fixed: false, xp: 'practice', key: 'custom' };
    case 'review': return { count: 20, feedback: 'instant', variants: true, fixed: false, xp: 'practice', key: `review-${mode.which}` };
    case 'set': return mode.exam
      ? { count: mode.count ?? Infinity, feedback: 'submit', variants: false, fixed: false, xp: 'practice', key: `paper-${mode.setId}` }
      : { count: mode.count ?? 30, feedback: 'instant', variants: true, fixed: false, xp: 'practice', key: mode.setId };
    case 'pastTopic': return { count: mode.count ?? Infinity, feedback: 'submit', variants: false, fixed: false, xp: 'practice', key: `topic-${mode.topicId}` };
    case 'lesson': return { count: mode.count ?? Infinity, feedback: 'instant', variants: true, fixed: false, xp: 'practice', key: lessonPracticeKey(mode.lessonId, mode.source) };
    default: return { count: 20, feedback: 'instant', variants: true, fixed: false, xp: 'practice', key: 'all' };
  }
}

/**
 * The pool of questions a mode draws from, for "no repeats until the set is finished" (owner, 2026-12-22), or
 * null where repeating is the point (reviews, fixed mock papers, the pre/post test, the HB1 paper mock).
 * A set and the same set sat as a paper share one pool.
 */
export function rotationPool(mode: PracticeMode): string | null {
  switch (mode.kind) {
    case 'set': return `set:${mode.setId}`;
    case 'pastTopic': return `topic:${mode.topicId}`;
    case 'lesson': return `lesson:${lessonPracticeKey(mode.lessonId, mode.source)}`;
    case 'custom': {
      const { lessons, sets, topics } = mode.custom;
      return `custom:${[...lessons].sort().join(',')}|${[...sets].sort().join(',')}|${[...(topics ?? [])].sort().join(',')}`;
    }
    case 'practice': return 'all';
    case 'drill': return 'drill';
    case 'apex': return 'apex';
    default: return null;
  }
}

/** The page title for a mode. */
export function modeTitle(mode: PracticeMode, courseName: string, names: { lesson?: string; set?: string; topic?: string } = {}) {
  switch (mode.kind) {
    case 'apex': return `${courseName} · Apex Challenge`;
    case 'mock': return `${courseName} · Predicted test ${mode.n}`;
    case 'paper': return `${courseName} · Mock before the paper`;
    case 'drill': return `${courseName} · Timed drill`;
    case 'prepost': return `${courseName} · ${mode.phase === 'pre' ? 'Pre-test' : 'Post-test'}`;
    case 'custom': return `${courseName} · Custom quiz`;
    case 'review': return `${courseName} · ${mode.which === 'due' ? 'Due for review' : 'Fix your mistakes'}`;
    case 'set': return names.set ? `${courseName} · ${names.set}` : `${courseName} · practice`;
    case 'pastTopic': return `${courseName} · Past questions: ${names.topic ?? 'one topic'}`;
    case 'lesson': return names.lesson ? `${names.lesson} · practice` : `${courseName} · practice`;
    default: return `${courseName} · practice`;
  }
}

/** Groups a course's question sets the way the original app labelled them. */
export function setKind(name: string): 'predicted' | 'past' | 'test' | 'quiz' {
  if (/^predicted paper/i.test(name)) return 'predicted';
  if (/^past questions/i.test(name)) return 'past';
  if (/^practice test/i.test(name)) return 'test';
  return 'quiz';
}
