// Exam practice (owner's request, 2026-10-20): the mock exam builder, spotter
// mode for practicals, and "Your weakest 20". The settings travel in the quiz
// link (/learn/quiz?exam=…) and are kept on the attempt, so Results can name it
// and "Retake" builds the same kind of paper again. Pure: checked by
// tests/exam-practice.test.mjs.
import type { SubjectId } from '@/data/lesson-types';

/** What a spotter station is: a part on a 3D model, or a picture (diagram, micrograph, past paper). */
export type StationKind = '3d' | 'pictures';

export type ExamSettings =
  /** A timed paper mixed from one HB2 course's past papers, answers at the end. */
  | { kind: 'mock'; bank: string; size: number; minutes: number; paper?: string }
  /**
   * Timed stations on pictures and 3D models, answers at the end. `topics`: only these topics of the
   * subject (none = all of them); `stations`: only the 3D models or only the pictures (none = both).
   */
  | { kind: 'spotter'; subject: SubjectId | 'all'; size: number; seconds: number; topics?: string[]; stations?: StationKind }
  /** The learner's most-missed questions, with instant feedback. */
  | { kind: 'weakest' }
  /** Daily 10 (2026-10-28): due questions mixed across every course. */
  | { kind: 'daily' }
  /** 2-minute sprint: as many as possible from what has been studied. */
  | { kind: 'sprint' }
  /** Confused pairs: the answers the learner mixes up, asked side by side. */
  | { kind: 'pairs' }
  /** Anatomy drills (2026-10-28): "Stack the layers", "What gets hit?" or "Find it" (2026-12-23) for one topic; size: how many questions (0 = all, missing = DRILL_SIZE). */
  | { kind: 'drill'; topic: string; drill: AnatomyDrill; size?: number }
  /** Micrograph drills (2026-12-23). `scope`: a set (epithelium…), a Microanatomy topic (all its sets) or 'all'; size as above. */
  | { kind: 'micro'; scope: string; drill: MicroDrill; size?: number };

/** The anatomy drills (data/anatomy-drills). Embryology asks about time, so it has "when" and its own names (2026-12-24). */
export type AnatomyDrill = 'layers' | 'cases' | 'find' | 'when';
const DRILL_TITLE: Record<AnatomyDrill, string> = { layers: 'Stack the layers', cases: 'What gets hit?', find: 'Find it', when: 'Which day or week?' };
export const drillTitle = (topicId: string, drill: AnatomyDrill): string =>
  topicId === 'embryology' && drill === 'layers' ? 'Put it in order' : topicId === 'embryology' && drill === 'cases' ? 'What goes wrong?' : DRILL_TITLE[drill];

/** The micrograph drills (data/micrographs/questions.ts). */
export type MicroDrill = 'name' | 'work' | 'same' | 'tap';
const MICRO_TITLE: Record<MicroDrill, string> = { name: 'Name it', work: 'Work it out', same: 'Same or not?', tap: 'Tap it' };

export const MOCK_SIZES = [20, 40, 60, 100] as const;
export const MOCK_MINUTES = [15, 30, 45, 60, 90, 120] as const;
export const SPOTTER_STATIONS = [10, 20, 30, 40] as const;
/** One-tap times; the learner can set any other from SPOTTER_MIN_SECONDS to SPOTTER_MAX_SECONDS. */
export const SPOTTER_SECONDS = [30, 45, 60, 120, 180, 300] as const;
export const SPOTTER_MIN_SECONDS = 15;
export const SPOTTER_MAX_SECONDS = 600;
export const SPOTTER_STEP_SECONDS = 15;
export const DEFAULT_SPOTTER_SECONDS = 45;

/** The usual pace: about a minute a question (rounded to a listed time). */
export function defaultMockMinutes(size: number): number {
  return MOCK_MINUTES.reduce((best, minutes) => (Math.abs(minutes - size) < Math.abs(best - size) ? minutes : best), MOCK_MINUTES[0]);
}

/** "45 seconds", "2 minutes", "1 min 30 s". */
export function stationTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  if (!minutes) return `${rest} seconds`;
  if (!rest) return minutes === 1 ? '1 minute' : `${minutes} minutes`;
  return `${minutes} min ${rest} s`;
}

/** One step longer or shorter, landing on whole steps and staying in range. */
export function stepStationTime(seconds: number, by: 1 | -1): number {
  const step = SPOTTER_STEP_SECONDS;
  const next = by > 0 ? (Math.floor(seconds / step) + 1) * step : (Math.ceil(seconds / step) - 1) * step;
  return Math.max(SPOTTER_MIN_SECONDS, Math.min(SPOTTER_MAX_SECONDS, next));
}

/** Names the pool a spotter draws from: its saved draft and its "no repeats" memory. */
export const spotterKey = (exam: Extract<ExamSettings, { kind: 'spotter' }>) =>
  `spotter:${exam.subject}${exam.topics?.length ? `:${[...exam.topics].sort().join('+')}` : ''}${exam.stations ? `:${exam.stations}` : ''}`;

const SUBJECTS: readonly (SubjectId | 'all')[] = ['anatomy', 'physiology', 'biochemistry', 'all'];
/** Questions in an anatomy drill: what the learner can pick (0 = all), and the length when a link names none. */
export const DRILL_SIZES = [5, 10, 20, 30, 50, 0] as const;
export const DRILL_SIZE = 10;
/** How many a drill of this length asks from a pool. */
export const drillLength = (size: number | undefined, pool: number) => Math.min(size === 0 ? pool : (size ?? DRILL_SIZE), pool);

const clampTo = (value: number, allowed: readonly number[], fallback: number) => (allowed.includes(value) ? value : fallback);

/** Reads exam settings from quiz-link values; null when they do not describe an exam. */
export function parseExam(get: (name: string) => string | undefined): ExamSettings | null {
  const kind = get('exam');
  if (kind === 'weakest' || kind === 'daily' || kind === 'sprint' || kind === 'pairs') return { kind };
  if (kind === 'drill') {
    const topic = get('topic') ?? '';
    const drill = get('drill') ?? '';
    if (!/^[a-z0-9-]+$/.test(topic) || !Object.hasOwn(DRILL_TITLE, drill)) return null;
    const size = Number(get('size') ?? NaN);
    return { kind: 'drill', topic, drill: drill as AnatomyDrill, ...(Number.isInteger(size) && size >= 0 && size <= 500 ? { size } : {}) };
  }
  if (kind === 'micro') {
    const scope = get('scope') ?? '';
    const drill = get('drill') ?? '';
    if (!/^[a-z0-9-]+$/.test(scope) || !Object.hasOwn(MICRO_TITLE, drill)) return null;
    const size = Number(get('size') ?? NaN);
    return { kind: 'micro', scope, drill: drill as MicroDrill, ...(Number.isInteger(size) && size >= 0 && size <= 500 ? { size } : {}) };
  }
  if (kind === 'mock') {
    const bank = get('bank') ?? '';
    if (!/^hb2-[a-z]+$/.test(bank)) return null;
    const size = clampTo(Number(get('size')), MOCK_SIZES, 40);
    // `paper`: the mock recommended before a timetabled paper (data/paper-mock-rules.ts).
    const paper = get('paper');
    return { kind: 'mock', bank, size, minutes: clampTo(Number(get('minutes')), MOCK_MINUTES, defaultMockMinutes(size)), ...(paper && /^[a-z0-9-]+$/.test(paper) ? { paper } : {}) };
  }
  if (kind === 'spotter') {
    const subject = get('subject') as SubjectId | 'all' | undefined;
    if (!subject || !SUBJECTS.includes(subject)) return null;
    const seconds = Number(get('seconds'));
    const topics = [...new Set((get('topics') ?? '').split(',').filter((id) => /^[a-z0-9-]+$/.test(id)))];
    const stations = get('stations');
    return {
      kind: 'spotter',
      subject,
      size: clampTo(Number(get('size')), SPOTTER_STATIONS, 20),
      seconds: Number.isInteger(seconds) && seconds >= SPOTTER_MIN_SECONDS && seconds <= SPOTTER_MAX_SECONDS ? seconds : DEFAULT_SPOTTER_SECONDS,
      ...(topics.length ? { topics } : {}),
      ...(stations === '3d' || stations === 'pictures' ? { stations } : {}),
    };
  }
  return null;
}

/** The quiz-link values for these settings (the opposite of parseExam). */
export function examQuery(exam: ExamSettings): Record<string, string | number> {
  switch (exam.kind) {
    case 'mock':
      return { exam: 'mock', bank: exam.bank, size: exam.size, minutes: exam.minutes, ...(exam.paper ? { paper: exam.paper } : {}) };
    case 'spotter':
      return {
        exam: 'spotter',
        subject: exam.subject,
        size: exam.size,
        seconds: exam.seconds,
        ...(exam.topics?.length ? { topics: exam.topics.join(',') } : {}),
        ...(exam.stations ? { stations: exam.stations } : {}),
      };
    case 'drill':
      return { exam: 'drill', topic: exam.topic, drill: exam.drill, ...(exam.size !== undefined ? { size: exam.size } : {}) };
    case 'micro':
      return { exam: 'micro', scope: exam.scope, drill: exam.drill, ...(exam.size !== undefined ? { size: exam.size } : {}) };
    case 'weakest':
    case 'daily':
    case 'sprint':
    case 'pairs':
      return { exam: exam.kind };
  }
}

/** Its title on the quiz and results pages. */
export function examTitle(exam: ExamSettings, courseName?: string): string {
  switch (exam.kind) {
    case 'mock':
      return `Mock exam${courseName ? ` · ${courseName}` : ''}`;
    case 'spotter':
      return `Spotter${courseName ? ` · ${courseName}` : exam.subject === 'all' ? '' : ` · ${exam.subject[0].toUpperCase()}${exam.subject.slice(1)}`}`;
    case 'weakest':
      return 'Your weakest 20';
    case 'daily':
      return 'Daily 10';
    case 'sprint':
      return '2-minute sprint';
    case 'pairs':
      return 'Confused pairs';
    case 'drill':
      return `${drillTitle(exam.topic, exam.drill)}${courseName ? ` · ${courseName}` : ''}`;
    case 'micro':
      return `${MICRO_TITLE[exam.drill]}${courseName ? ` · ${courseName}` : ''}`;
  }
}

/** Score per topic, weakest topic first (then by name). */
export function scoreByTopic(rows: readonly { topic: string; correct: boolean }[]) {
  const byTopic = new Map<string, { topic: string; right: number; total: number }>();
  for (const row of rows) {
    const entry = byTopic.get(row.topic) ?? { topic: row.topic, right: 0, total: 0 };
    entry.total += 1;
    if (row.correct) entry.right += 1;
    byTopic.set(row.topic, entry);
  }
  return [...byTopic.values()]
    .map((entry) => ({ ...entry, percent: Math.round((entry.right / entry.total) * 100) }))
    .sort((a, b) => a.percent - b.percent || a.topic.localeCompare(b.topic));
}
