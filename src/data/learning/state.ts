// Shared, memoized learning state (no React). Several screens and the
// action services need the same memory model; it is computed once per
// change of history (or per minute, for "due now") and reused.
import { getLegacySchedulesSnapshot } from '@/data/review';
import { getProgressSnapshot, type ProgressData } from '@/data/progress';
import { getQuestionHistory } from '@/data/question-history';
import {
  buildMemoryModel,
  extendMemoryModel,
  type HistoryAttempt,
  type LegacySchedule,
  type LessonCompletion,
  type MemoryModel,
  refreshMemoryModel,
  viewForExam,
} from '@/data/learning/memory';
import { examHorizon } from '@/data/learning/exam-horizon';
import { DAY_MS } from '@/data/learning/time';

// Lesson completions with times. Completions saved before times were
// recorded get an approximate time (the last activity day), so their
// concepts still enter the review schedule.
let completionCache: { source: ProgressData['lessonCompletedAt'] | null; lessons: string[]; value: LessonCompletion[] } = {
  source: null,
  lessons: [],
  value: [],
};

export function completionsFromProgress(progress: Pick<ProgressData, 'completedLessons' | 'lessonCompletedAt' | 'lastActivityDate'>): LessonCompletion[] {
  if (completionCache.source === progress.lessonCompletedAt && completionCache.lessons === progress.completedLessons) {
    return completionCache.value;
  }
  let approx = Date.now() - DAY_MS;
  if (progress.lastActivityDate) {
    const [y, m, d] = progress.lastActivityDate.split('-').map(Number);
    const parsed = new Date(y, (m ?? 1) - 1, d ?? 1, 12).getTime();
    if (Number.isFinite(parsed)) approx = parsed;
  }
  const value = progress.completedLessons.map((lessonId) => ({
    lessonId,
    completedAt: progress.lessonCompletedAt[lessonId] ?? approx,
  }));
  completionCache = { source: progress.lessonCompletedAt, lessons: progress.completedLessons, value };
  return value;
}

function completionSignature(completions: readonly LessonCompletion[]) {
  return completions.map((item) => `${item.lessonId}@${item.completedAt}`).join('|');
}

let modelCache: {
  attempts: readonly HistoryAttempt[];
  completions: string;
  legacy: readonly LegacySchedule[];
  minute: number;
  lastEventAt: number;
  model: MemoryModel;
} | null = null;

function isAppendOnly(previous: readonly HistoryAttempt[], next: readonly HistoryAttempt[], lastEventAt: number) {
  if (next.length <= previous.length) return false;
  for (let index = 0; index < previous.length; index += 1) {
    if (previous[index] !== next[index]) return false;
  }
  // Old or same-millisecond remote events can change replay order, so rebuild
  // when the new events do not come strictly after the events already applied.
  return next[previous.length].attemptedAt > lastEventAt;
}

function latestEventAt(attempts: readonly HistoryAttempt[], completions: readonly LessonCompletion[]) {
  let latest = 0;
  for (const attempt of attempts) latest = Math.max(latest, attempt.attemptedAt);
  for (const completion of completions) latest = Math.max(latest, completion.completedAt);
  return latest;
}

let viewCache: { model: MemoryModel; examAt: number | null; view: MemoryModel } | null = null;

/** The learner's memory model, planned around their exam date when one is set. */
export function getMemoryModel(
  attempts: readonly HistoryAttempt[],
  completions: readonly LessonCompletion[],
  legacy: readonly LegacySchedule[],
  now: number
): MemoryModel {
  const model = rawMemoryModel(attempts, completions, legacy, now);
  const examAt = examHorizon();
  if (!viewCache || viewCache.model !== model || viewCache.examAt !== examAt) viewCache = { model, examAt, view: viewForExam(model, examAt, now) };
  return viewCache.view;
}

function rawMemoryModel(
  attempts: readonly HistoryAttempt[],
  completions: readonly LessonCompletion[],
  legacy: readonly LegacySchedule[],
  now: number
): MemoryModel {
  const minute = Math.floor(now / 60000);
  const signature = completionSignature(completions);
  if (modelCache && modelCache.completions === signature && modelCache.legacy === legacy) {
    if (modelCache.attempts === attempts) {
      if (modelCache.minute === minute) return modelCache.model;
      const model = refreshMemoryModel(modelCache.model, now);
      modelCache = { ...modelCache, minute, model };
      return model;
    }

    if (isAppendOnly(modelCache.attempts, attempts, modelCache.lastEventAt)) {
      const additions = attempts.slice(modelCache.attempts.length);
      const model = extendMemoryModel(modelCache.model, additions, now);
      const lastEventAt = additions.reduce(
        (latest, attempt) => Math.max(latest, attempt.attemptedAt),
        modelCache.lastEventAt
      );
      modelCache = {
        attempts,
        completions: signature,
        legacy,
        minute,
        lastEventAt,
        model,
      };
      return model;
    }
  }
  const model = buildMemoryModel({ attempts, completions, legacy, now });
  modelCache = { attempts, completions: signature, legacy, minute, lastEventAt: latestEventAt(attempts, completions), model };
  return model;
}

// The current model from the stores (for services, outside React).
export function currentMemoryModel(now = Date.now(), excludeSessionId?: string): MemoryModel {
  const progress = getProgressSnapshot();
  const history = getQuestionHistory();
  const attempts = excludeSessionId ? history.filter((attempt) => attempt.sessionId !== excludeSessionId) : history;
  if (excludeSessionId) {
    const model = buildMemoryModel({
      attempts,
      completions: completionsFromProgress(progress),
      legacy: getLegacySchedulesSnapshot(),
      now,
    });
    return viewForExam(model, examHorizon(), now);
  }
  return getMemoryModel(attempts, completionsFromProgress(progress), getLegacySchedulesSnapshot(), now);
}
