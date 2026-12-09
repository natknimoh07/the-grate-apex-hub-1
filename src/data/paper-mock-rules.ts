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

/**
 * HB1, first semester (owner, 2026-12-09): the same 100-question mock, from the lessons each paper covers.
 * `sets`: the course's own quiz sets (the app's questions); `topics`: its past-question topics (`tp`);
 * `keep`: for a topic shared with later lessons, only past questions whose text matches;
 * `pastOnly`: past questions only (Communication Skills).
 */
export type Hb1PaperMock = { course: string; sets: readonly string[]; topics: readonly string[]; keep?: Record<string, RegExp>; pastOnly?: boolean; covers: string };

export const HB1_PAPER_MOCKS: Record<string, Hb1PaperMock> = {
  biol157: {
    course: 'biolchem', covers: 'Elemental composition of cells up to carbohydrates',
    sets: ['s1', 's2', 's3', 's4', 's5', 'ls-bcel', 'ls-bcev', 'ls-bcat', 'ls-bcbo', 'ls-bcca'],
    topics: ['origins-and-elements', 'general-chemistry', 'carbohydrates'],
  },
  biol151: {
    course: 'cellstruct', covers: 'Microscopy up to the cytoplasmic organelles',
    sets: ['s1', 's2', 's3', 's4', 'ls-csmi', 'ls-cste', 'ls-csce', 'ls-csor'],
    topics: ['microscopy-fundamentals', 'microscopy-techniques', 'lens-aberrations', 'specimen-preparation', 'cell-biology'],
  },
  sms151: {
    course: 'bmc', covers: 'Hydrocarbons, alkenes, alkynes and aromatic compounds',
    sets: ['s4', 's5', 'ls-alk', 'ls-ken', 'ls-yne', 'ls-aro'],
    topics: ['hydrocarbons', 'alkyl-halides-and-aromatics'],
    keep: { 'alkyl-halides-and-aromatics': /aromat|benzene|phenyl|toluene|arene|nitrobenz|electrophilic|phenol/i },
  },
  maths157: {
    course: 'algebra', covers: 'Sets and numbers up to trigonometry',
    sets: ['ls-alst', 'ls-alnm', 'ls-aleq', 'ls-allg', 'ls-alsq', 'ls-albn', 'ls-alln', 'ls-altr'],
    topics: ['numbers-sets-radicals', 'equations-quadratics', 'sequences-series', 'absolute-value-inequalities', 'binomial-theorem', 'trigonometry'],
  },
  maths153: {
    course: 'stats', covers: 'Introduction to statistics up to Bayes’ theorem',
    sets: ['ls-stin', 'ls-stdc', 'ls-stds', 'ls-stpr'],
    topics: ['data-and-surveys', 'descriptive-statistics', 'frequency-distributions', 'dispersion-and-skewness', 'probability', 'bayes-theorem'],
  },
  csm177: {
    course: 'compapp', covers: 'Excel only',
    sets: ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 'ls-cpst', 'ls-cpfm', 'ls-cpfn', 'ls-cpft', 'ls-cppr', 'ls-cpfl', 'ls-cpch'],
    topics: ['excel-basics', 'excel-formulas-functions'],
  },
  engl157: {
    course: 'commskills', covers: 'Past questions only', sets: [], pastOnly: true,
    topics: ['errors-and-concord', 'the-sentence', 'word-classes', 'punctuation', 'ambiguity'],
  },
};

type BankItem = { id: string; q: string; set: string; setName?: string; tp?: string; img?: string };

/**
 * The HB1 mock from a course's whole bank: past questions (past and predicted papers, by topic) first,
 * app questions (the course's quizzes) after, each shared out evenly between topics / sets.
 * If a side runs short the other fills the gap.
 */
export function pickHb1PaperMock(bank: readonly BankItem[], mock: Hb1PaperMock, seed: string): BankItem[] {
  const topics = new Set(mock.topics);
  const sets = new Set(mock.sets);
  const isPastSet = (item: BankItem) => /^(past questions|predicted paper)/i.test(item.setName ?? '');
  const past = mock.topics.map((topic) =>
    bank.filter((item) => isPastSet(item) && item.tp === topic && topics.has(topic) && (!mock.keep?.[topic] || mock.keep[topic].test(item.q)))
  );
  const app = [...sets].map((id) => bank.filter((item) => item.set === id && !isPastSet(item)));
  const used = new Set<string>();
  const take = (groups: readonly (readonly BankItem[])[], count: number, label: string) => {
    const queues = groups.map((group, i) => seededShuffle(group, `${seed}:${label}:${i}`));
    const out: BankItem[] = [];
    while (out.length < count && queues.some((queue) => queue.length)) {
      for (const queue of queues) {
        if (out.length >= count) break;
        while (queue.length) {
          const item = queue.shift()!;
          const key = item.img ? item.id : item.q.toLowerCase().replace(/[^a-z0-9]+/g, '');
          if (used.has(item.id) || used.has(key)) continue;
          used.add(item.id);
          used.add(key);
          out.push(item);
          break;
        }
      }
    }
    return out;
  };
  const wantPast = mock.pastOnly ? PAPER_MOCK_SIZE : PAPER_MOCK_PAST;
  const picked = take(past, wantPast, 'past');
  const rest = mock.pastOnly ? [] : take(app, PAPER_MOCK_SIZE - picked.length, 'app');
  return [...picked, ...rest];
}

export type NextPaperMock = { paper: ExamPaper; covers: string; hb1Course?: string; past: number; app: number };

/** The next paper of the learner's class that has a mock and has not started yet. */
export function nextPaperMock(cls: unknown, now: number, timetable: ExamTimetable | null = activeTimetable()): NextPaperMock | null {
  if (!timetable || (cls !== 'HB2' && cls !== 'HB1')) return null;
  const known = (id: string) => (cls === 'HB2' ? PAPER_MOCKS[id] : HB1_PAPER_MOCKS[id]);
  const paper = [...timetable.papers[cls]]
    .sort((a, b) => paperStart(timetable, a) - paperStart(timetable, b))
    .find((item) => known(item.id) && now < paperStart(timetable, item));
  if (!paper) return null;
  const hb1 = cls === 'HB1' ? HB1_PAPER_MOCKS[paper.id] : undefined;
  return {
    paper,
    covers: hb1 ? hb1.covers : PAPER_MOCKS[paper.id].covers,
    hb1Course: hb1?.course,
    past: hb1?.pastOnly ? PAPER_MOCK_SIZE : PAPER_MOCK_PAST,
    app: hb1?.pastOnly ? 0 : PAPER_MOCK_APP,
  };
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
