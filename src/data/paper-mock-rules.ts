// The mock recommended before an HB2 paper (owner, 2026-12-08): 100 questions,
// 65 from the past papers and 35 of the app's own, from the topics that paper
// covers. Pure: checked by tests/paper-mock.test.mjs.
import { seededShuffle } from '@/data/learning/selection';
import { activeTimetable, paperStart } from '@/data/exam-timetable-rules';
import type { ExamPaper, ExamTimetable } from '@/data/exam-timetables';
import type { Question } from '@/data/questions';

export const PAPER_MOCK_PAST = 65;
export const PAPER_MOCK_APP = 35;
export const PAPER_MOCK_SIZE = PAPER_MOCK_PAST + PAPER_MOCK_APP;
export const PAPER_MOCK_MINUTES = 60;

export type PaperMock = { bank: string; topics: readonly string[]; covers: string };

/** By the paper's id in data/exam-timetables.ts. Anatomy has no mock yet. */
export const PAPER_MOCKS: Record<string, PaperMock> = {
  sms273: { bank: 'hb2-physiology', topics: ['gastrointestinal-physiology'], covers: 'Gastrointestinal physiology' },
  sms265: {
    bank: 'hb2-biochemistry',
    topics: ['fatty-acid-biosynthesis', 'cholesterol-and-bile-biosynthesis', 'free-radicals-and-oxygen-toxicity', 'amino-acid-metabolism', 'heme-metabolism'],
    covers: 'Fatty acid synthesis, cholesterol synthesis, free radicals, amino acid metabolism, haem and porphyrin metabolism',
  },
};

/** The next HB2 paper that has a mock and has not started yet (null for other classes). */
export function nextPaperMock(cls: unknown, now: number, timetable: ExamTimetable | null = activeTimetable()): { paper: ExamPaper; mock: PaperMock } | null {
  if (!timetable || cls !== 'HB2') return null;
  const paper = [...timetable.papers.HB2]
    .sort((a, b) => paperStart(timetable, a) - paperStart(timetable, b))
    .find((item) => PAPER_MOCKS[item.id] && now < paperStart(timetable, item));
  return paper ? { paper, mock: PAPER_MOCKS[paper.id] } : null;
}

// One from each topic in turn, so every topic gets a fair share.
function takeEvenly(groups: readonly (readonly Question[])[], count: number, seed: string, used: Set<string>): Question[] {
  const queues = groups.map((group, i) => seededShuffle(group, `${seed}:${i}`));
  const out: Question[] = [];
  while (out.length < count && queues.some((queue) => queue.length)) {
    for (const queue of queues) {
      if (out.length >= count) break;
      while (queue.length) {
        const question = queue.shift()!;
        const prompt = question.prompt.toLowerCase().replace(/[^a-z0-9]+/g, '');
        // Picture questions often share their wording, so they are told apart by id only.
        const key = question.figure || question.image ? question.id : prompt;
        if (used.has(key)) continue;
        used.add(key);
        out.push(question);
        break;
      }
    }
  }
  return out;
}

/** Picks the paper: `past` and `app` hold one list of questions per topic. */
export function pickPaperMock(past: readonly (readonly Question[])[], app: readonly (readonly Question[])[], seed: string): Question[] {
  const used = new Set<string>();
  const fromPast = takeEvenly(past, PAPER_MOCK_PAST, `${seed}:past`, used);
  return [...fromPast, ...takeEvenly(app, PAPER_MOCK_SIZE - fromPast.length, `${seed}:app`, used)];
}
