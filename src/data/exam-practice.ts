// The question pools for exam practice (src/data/exam-practice-rules.ts has the
// settings): which questions a mock exam, a spotter or "Your weakest 20" draws from.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

import { getQuestion, getTopic, getTopicQuestions, publishedTopics } from '@/data/curriculum';
import type { ExamSettings, StationKind } from '@/data/exam-practice-rules';
import { weakestQuestionIds, localDay } from '@/data/learning/weakest';
import { PAPER_MOCKS, pickPaperMock } from '@/data/paper-mock-rules';
import { ensureDrillQuestions, modelStations } from '@/data/anatomy-drills';
import { hb1MicroSpotterQuestions } from '@/data/hb1-micro-spotter';
import { ensureMicrographQuestions, micrographQuestions, scopeTitle } from '@/data/micrographs';
import type { MemoryModel } from '@/data/learning/memory';
import type { SubjectId } from '@/data/lesson-types';
import { PAST_TOPICS, pastCourseForSubject } from '@/data/past-question-topics';
import { allPastQuestions, loadPastQuestions, pastCourseOf, pastQuestionsFor } from '@/data/past-questions';
import type { Question } from '@/data/questions';
import { canDrawModels } from '@/lib/webgl';

export * from '@/data/exam-practice-rules';

export type SpotterSettings = Extract<ExamSettings, { kind: 'spotter' }>;

// Anatomy drill questions are found by id like any other (quiz, results, weakest 20).
ensureDrillQuestions();
// So are the micrograph drills, and the atlas micrographs asked before them (kept for old results).
ensureMicrographQuestions();
hb1MicroSpotterQuestions();

export const EXAM_SUBJECTS: readonly SubjectId[] = ['anatomy', 'physiology', 'biochemistry'];
/** The HB2 past-paper banks (one per subject). */
export const EXAM_BANKS = EXAM_SUBJECTS.map(pastCourseForSubject);
export const SUBJECT_NAME: Record<SubjectId, string> = { anatomy: 'Anatomy', physiology: 'Physiology', biochemistry: 'Biochemistry' };
export const bankSubject = (bank: string) => EXAM_SUBJECTS.find((subject) => pastCourseForSubject(subject) === bank);

/** The past-paper banks an exam needs loaded before it can be planned. */
export function examBanks(exam: ExamSettings | null): string[] {
  if (!exam) return [];
  if (exam.kind === 'mock') return [exam.bank];
  if (exam.kind === 'spotter') return exam.subject === 'all' ? [...EXAM_BANKS] : [pastCourseForSubject(exam.subject)];
  // Daily 10, sprints and anatomy drills ask the app's own questions.
  if (exam.kind === 'daily' || exam.kind === 'sprint' || exam.kind === 'drill' || exam.kind === 'micro') return [];
  return [...EXAM_BANKS];
}

/** A mock exam's pool: every past question of the course (once). */
export const mockPool = (bank: string): Question[] => allPastQuestions(bank);

/** The mock before a timetabled paper: 65 past and 35 app questions from its topics. */
export function paperMockQuestions(paperId: string, seed: string): Question[] {
  const mock = PAPER_MOCKS[paperId];
  if (!mock) return [];
  const past = mock.topics.map((topic) => pastQuestionsFor(mock.bank, topic));
  const app = mock.topics.map((topic) => getTopicQuestions(topic).filter((question) => question.usage !== 'learn' && !question.past));
  return pickPaperMock(past, app, seed);
}

export type Station = { question: Question; topicId: string; kind: StationKind };

const stationsMade = new Map<string, Station[]>();

/**
 * A subject's spotter stations: the lecture diagrams' "what is the marked part?" questions, organology's
 * "name the organ" pictures, past-paper questions with a picture, the HB1 micrographs, and (where the
 * device can draw them) parts on the Anatomy drills' 3D models.
 */
function subjectStations(subject: SubjectId, models: boolean): Station[] {
  const bank = pastCourseForSubject(subject);
  const past = allPastQuestions(bank);
  const key = `${subject}:${models}:${past.length}`;
  const made = stationsMade.get(key);
  if (made) return made;
  const seen = new Set<string>();
  const out: Station[] = [];
  const add = (topicId: string, kind: StationKind, questions: readonly Question[]) => {
    for (const question of questions) {
      if (seen.has(question.id)) continue;
      seen.add(question.id);
      out.push({ question, topicId, kind });
    }
  };
  for (const topic of publishedTopics) {
    if (topic.subject !== subject) continue;
    add(topic.id, 'pictures', getTopicQuestions(topic.id).filter((question) => question.type === 'choice' && (question.figure?.spot || (question.usage !== 'learn' && question.image && /^Name the /.test(question.prompt)))));
    if (models) add(topic.id, '3d', modelStations(topic.id));
  }
  for (const topic of PAST_TOPICS[bank] ?? []) add(topic.id, 'pictures', pastQuestionsFor(bank, topic.id).filter((question) => Boolean(question.image)));
  // The micrographs of the drills: clean pictures only, with no printed answer on them.
  if (subject === 'anatomy') for (const question of micrographQuestions('all', 'name')) add(question.topicId!, 'pictures', [question]);
  stationsMade.set(key, out);
  return out;
}

/** The stations of a spotter with these settings; `models`: whether this device can draw the 3D ones. */
export function spotterStations(exam: Pick<SpotterSettings, 'subject' | 'topics' | 'stations'>, models = canDrawModels()): Station[] {
  return (exam.subject === 'all' ? EXAM_SUBJECTS : [exam.subject])
    .flatMap((subject) => subjectStations(subject, models))
    .filter((station) => (!exam.topics?.length || exam.topics.includes(station.topicId)) && (!exam.stations || station.kind === exam.stations));
}

export const spotterPool = (exam: Pick<SpotterSettings, 'subject' | 'topics' | 'stations'>): Question[] => spotterStations(exam).map((station) => station.question);

const topicName = (subject: SubjectId | 'all', id: string) =>
  getTopic(id)?.title ?? (subject === 'all' ? undefined : PAST_TOPICS[pastCourseForSubject(subject)]?.find((topic) => topic.id === id)?.title) ?? id;

/** The topics of a subject that have stations, in course order, with how many. */
export function spotterTopics(subject: SubjectId, stations: readonly Station[]): { id: string; title: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const station of stations) counts.set(station.topicId, (counts.get(station.topicId) ?? 0) + 1);
  const order = [...publishedTopics.filter((topic) => topic.subject === subject).map((topic) => topic.id), ...(PAST_TOPICS[pastCourseForSubject(subject)] ?? []).map((topic) => topic.id)];
  return [...new Set(order)].filter((id) => counts.has(id)).map((id) => ({ id, title: topicName(subject, id), count: counts.get(id)! }));
}

/** What an exam covers, for its title: the subject, or the topics picked. */
export function examCovers(exam: ExamSettings): string | undefined {
  if (exam.kind === 'mock') return SUBJECT_NAME[bankSubject(exam.bank) ?? 'anatomy'];
  if (exam.kind === 'drill') return getTopic(exam.topic)?.title;
  if (exam.kind === 'micro') return scopeTitle(exam.scope);
  if (exam.kind !== 'spotter' || !exam.topics?.length) return undefined;
  return exam.topics.length > 2 ? `${exam.topics.length} topics` : exam.topics.map((id) => topicName(exam.subject, id)).join(' and ');
}

/** "Your weakest 20": the most-missed questions the app can still show. */
export const weakestPool = (memory: MemoryModel): string[] => weakestQuestionIds(memory.questions.values(), (id) => Boolean(getQuestion(id)));

/** How many questions today's weakest 20 will have (past questions counted before their papers load). */
export const weakestCount = (memory: MemoryModel): number =>
  weakestQuestionIds(memory.questions.values(), (id) => Boolean(getQuestion(id)) || pastCourseOf(id) !== null).length;

/** Loads the past papers (so missed past questions can be asked), then picks the weakest 20. */
export async function prepareWeakest(memory: MemoryModel): Promise<string[]> {
  // HB1 questions come from their own course banks.
  const missed = [...memory.questions.keys()].map(pastCourseOf).filter((id): id is string => Boolean(id));
  await Promise.allSettled([...new Set([...EXAM_BANKS, ...missed])].map(loadPastQuestions));
  return weakestPool(memory);
}

// ── "Your weakest 20" done today (this device) ──────────────────────

const WEAKEST_DAY_KEY = 'grateapex_weakest_day';
let weakestDay: string | null = null;
const listeners = new Set<() => void>();

export async function markWeakestDone() {
  weakestDay = localDay();
  listeners.forEach((listener) => listener());
  await AsyncStorage.setItem(WEAKEST_DAY_KEY, weakestDay).catch(() => undefined);
}

/** True once today's weakest 20 has been finished on this device. */
export function useWeakestDoneToday(): boolean {
  const [day, setDay] = useState(weakestDay);
  useEffect(() => {
    let live = true;
    const update = () => live && setDay(weakestDay);
    listeners.add(update);
    if (weakestDay === null)
      void AsyncStorage.getItem(WEAKEST_DAY_KEY)
        .then((value) => {
          if (value && weakestDay === null) weakestDay = value;
          update();
        })
        .catch(() => undefined);
    return () => {
      live = false;
      listeners.delete(update);
    };
  }, []);
  return day === localDay();
}
