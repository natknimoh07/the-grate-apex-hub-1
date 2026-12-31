// Learning services — the ONLY place where learning side-effects happen.
// Screens call these; they never write progress, history or XP directly.
//
// Order of operations is always:
//   1. record the learning outcome (answers → history → memory model)
//   2. then the game reward (XP, milestones) — rewards never alter what
//      was recorded as correct or incorrect
//   3. then the event log (timeline / analytics)
import { celebrate } from '@/data/celebration-queue';
import { routes } from '@/lib/routes';
import { questForQuiz } from '@/data/learning/quest-rules';
import { bankLessonOf, buildBankIdeas } from '@/data/learning/bank-ideas';
import { examHorizon } from '@/data/learning/exam-horizon';
import {
  conceptKey,
  findLesson,
  getConceptEntry,
  getTopic,
  isTrackableConcept,
} from '@/data/curriculum';
import type { AttemptMode } from '@/data/learning-sync';
import { slugKey } from '@/data/activity-rules';
import { logLearningEvent } from '@/data/learning/events';
import { getLessonSession, saveLessonSession, type LessonSession, openLessonSession } from '@/data/learning/lesson-sessions';
import type { MemoryModel } from '@/data/learning/memory';
import type { Confidence } from '@/data/learning/scheduler';
import { completionsFromProgress, currentMemoryModel } from '@/data/learning/state';
import { touchClock } from '@/data/learning/use-learning';
import {
  apexXp,
  lessonCompletionXp,
  milestoneXp,
  quizXp,
  reviewXp,
  XP_RULES,
  type XpBreakdown,
  type XpLine,
} from '@/data/learning/xp-rules';
import { awardXp, completeLesson, getProgressSnapshot, hasAward, type XpSourceType } from '@/data/progress';
import { awardApexCoins } from '@/data/apex-coins';
import { consumePowerup, grantPowerup, returnPowerup, withBoost } from '@/data/learning/powerups';
import { type Answer, isAnswerComplete, isAnswerCorrect, type Question } from '@/data/questions';
import { noteForStats } from '@/data/question-stats';
import { getQuestionHistory, type QuestionAttempt, recordQuestionAttempts } from '@/data/question-history';
import { type AttemptKind, type CustomQuizSettings, type QuizAttempt, recordQuizAttempt, syncQuizAttemptToCloud } from '@/data/quiz-history';
import type { RecallPrompt } from '@/data/lesson-types';
import { guidedFor, guidedVersion } from '@/data/guided-lesson';
import { tickAnswerQuests } from '@/data/answer-quests';
import { markQuest } from '@/data/daily-quest';

export function attemptFor(
  question: Question,
  correct: boolean,
  mode: AttemptMode,
  sessionId?: string,
  at = Date.now(),
  extra: { answer?: Answer; confidence?: Confidence } = {}
): QuestionAttempt {
  const chosen = !correct ? chosenOption(question, extra.answer) : undefined;
  return {
    ...(extra.confidence ? { confidence: extra.confidence } : {}),
    ...(chosen ? { chosen } : {}),
    questionId: question.id,
    topicId: question.topicId ?? 'unknown',
    lessonId: question.lessonId ?? '',
    concept: question.concept,
    conceptId: question.conceptId,
    correct,
    attemptedAt: at,
    mode,
    sessionId,
  };
}

/** Records answers and notes them for the anonymous question totals (data/question-stats.ts). */
function recordAndCount(attempts: Parameters<typeof recordQuestionAttempts>[0]) {
  const before = getQuestionHistory();
  const done = recordQuestionAttempts(attempts);
  void noteForStats(attempts, before);
  return done;
}

/** The wrong option picked in a multiple-choice question (for confused pairs). */
function chosenOption(question: Question, answer: Answer | undefined): string | undefined {
  if (question.type !== 'choice' || typeof answer !== 'number') return undefined;
  return question.options[answer];
}

// One answered question (instant feedback, interactive checkpoints).
export async function recordAnswer(
  question: Question,
  answer: Answer | undefined,
  mode: AttemptMode,
  sessionId?: string,
  confidence?: Confidence
) {
  const correct = isAnswerCorrect(question, answer);
  await recordAndCount([attemptFor(question, correct, mode, sessionId, Date.now(), { answer, confidence })]);
  touchClock();
  return correct;
}

// A self-rated open-recall prompt.
export async function recordRecall(recall: RecallPrompt, rating: 'yes' | 'partial' | 'no', sessionId?: string) {
  await recordQuestionAttempts([
    {
      questionId: recall.id,
      topicId: recall.topicId ?? 'unknown',
      lessonId: recall.lessonId ?? '',
      concept: recall.concept,
      conceptId: recall.conceptId,
      correct: rating !== 'no',
      partial: rating === 'partial',
      attemptedAt: Date.now(),
      mode: 'recall',
      sessionId,
    },
  ]);
  touchClock();
}

// ─── Lessons ─────────────────────────────────────────────────────────

export async function beginLesson(lessonId: string, options: { restart?: boolean } = {}): Promise<LessonSession | null> {
  const found = findLesson(lessonId);
  if (!found) return null;
  const { session, started } = await openLessonSession(lessonId, guidedFor(lessonId)?.steps ?? [], guidedVersion(found.topic.contentVersion), {
    restart: options.restart,
    before: found.lesson.interactive,
  });
  if (started) void logLearningEvent('LESSON_STARTED', { topicId: found.topic.id, lessonId, data: { restart: Boolean(options.restart) } });
  return session;
}

export type MilestoneAward = { label: string; xp: number };

async function awardTopicMilestone(topicId: string): Promise<MilestoneAward | null> {
  const topic = getTopic(topicId);
  if (!topic) return null;
  const completed = getProgressSnapshot().completedLessons;
  if (!topic.lessons.every((lesson) => completed.includes(lesson.id))) return null;
  const sourceId = `topic-completed:${topicId}`;
  if (hasAward(`milestone:${sourceId}`)) return null;
  const xp = await awardXp({
    sourceType: 'milestone',
    sourceId,
    amount: milestoneXp('topicCompleted'),
    label: `Topic completed · ${topic.title}`,
  });
  void logLearningEvent('TOPIC_COMPLETED', { topicId, refId: topicId });
  celebrate({ id: `topic-${topicId}`, title: 'Topic completed!', body: `Congratulations, you finished every lesson in ${topic.title}.`, action: 'View topic', href: String(routes.topic(topic.id)) });
  void import('@/data/activity-share').then((share) => share.shareActivity({ k: 'topic', t: topic.title, m: slugKey('topic', String(topicId)) })).catch(() => undefined);
  void awardApexCoins('topic_completion', topicId).catch((error) => {
    if (typeof __DEV__ !== 'undefined' && __DEV__) console.warn('Could not award Apex Coins for topic completion.', error);
  });
  return { label: `Topic completed · ${topic.title}`, xp };
}

export type LessonFinish = {
  awarded: boolean;
  /** Everything the lesson paid, a boost's share included. */
  xp: number;
  boost: XpLine | null;
  milestones: MilestoneAward[];
};

export async function finishLesson(lessonId: string, via: 'lesson' | 'mastery-check' = 'lesson'): Promise<LessonFinish> {
  const found = findLesson(lessonId);
  if (!found) return { awarded: false, xp: 0, boost: null, milestones: [] };
  const alreadyComplete = getProgressSnapshot().completedLessons.includes(lessonId);
  const session = getLessonSession(lessonId);
  const { xp, line: boost } = await withBoost(alreadyComplete ? 0 : lessonCompletionXp(found.lesson.xp), async (amount) => ((await completeLesson(lessonId, found.topic.subject, amount)) ? amount : 0), session?.startedAt);
  const awarded = xp > 0;

  if (session) saveLessonSession({ ...session, phase: 'complete' });
  void markQuest('lesson').catch(() => undefined);

  const milestones: MilestoneAward[] = [];
  if (awarded) {
    void logLearningEvent('LESSON_COMPLETED', { topicId: found.topic.id, lessonId, data: { via, xp } });
    await grantPowerup('lesson', lessonId, 1.5);
    const milestone = await awardTopicMilestone(found.topic.id);
    if (milestone) milestones.push(milestone);
  }
  touchClock();
  return { awarded, xp, boost, milestones };
}

// ─── Quizzes, reviews and Apex runs ──────────────────────────────────

export type QuizSubmission = {
  kind: AttemptKind;
  mode: AttemptMode; // how answers are recorded in history
  sessionId: string;
  lessonId?: string;
  topicId?: string;
  courseId?: string;
  questions: Question[];
  answers: Record<string, Answer>;
  recordedIds: ReadonlySet<string>; // already recorded (instant feedback)
  timeSeconds: number;
  feedbackMode: 'instant' | 'submit' | 'timed';
  practice?: boolean;
  customQuiz?: CustomQuizSettings;
  /** "Sure / Guessing" per question id, picked before checking. */
  confidence?: Record<string, Confidence>;
  /** Skip XP and milestone writes for formal mocks that only record a result. */
  awardRewards?: boolean;
  /** Stable result id so a mock can safely retry a submission. */
  attemptId?: string;
};

export type QuizOutcome = {
  attempt: QuizAttempt;
  xp: XpBreakdown;
  xpApplied: number;
  masteredNow: string[]; // concept names newly mastered
  milestones: MilestoneAward[];
  lessonCompleted: LessonFinish | null; // mastery check passed
  dueRecalled: number;
};

function newlyMastered(before: MemoryModel, after: MemoryModel, keys: Set<string>) {
  const out: string[] = [];
  for (const key of keys) {
    const now = after.concepts.get(key);
    const was = before.concepts.get(key);
    if (now?.state === 'mastered' && was?.state !== 'mastered') out.push(key);
  }
  return out;
}

/** HB1 lessons due for review, leaving out this session's own answers. */
function dueBankLessons(sessionId: string | undefined, now: number): Set<string> {
  const attempts = getQuestionHistory().filter((attempt) => !sessionId || attempt.sessionId !== sessionId);
  const ideas = buildBankIdeas(attempts, completionsFromProgress(getProgressSnapshot()), now, examHorizon());
  return new Set([...ideas.values()].filter((idea) => idea.due).map((idea) => idea.lessonId));
}

export async function submitQuiz(submission: QuizSubmission): Promise<QuizOutcome> {
  const { questions, answers, sessionId } = submission;
  const at = Date.now();
  const before = currentMemoryModel(at, sessionId);
  // HB1 lessons that were due before these answers (for the review reward).
  const bankDueBefore = dueBankLessons(sessionId, at);

  // 1. Learning outcome: record every answered question not yet recorded.
  const pending = questions.filter(
    (question) => !submission.recordedIds.has(question.id) && isAnswerComplete(question, answers[question.id])
  );
  await recordAndCount(
    pending.map((question) =>
      attemptFor(question, isAnswerCorrect(question, answers[question.id]), submission.mode, sessionId, at, {
        answer: answers[question.id],
        confidence: submission.confidence?.[question.id],
      })
    )
  );

  const answered = questions.filter((question) => isAnswerComplete(question, answers[question.id]));
  const correctQuestions = answered.filter((question) => isAnswerCorrect(question, answers[question.id]));
  const wrongQuestions = answered.filter((question) => !isAnswerCorrect(question, answers[question.id]));
  const total = questions.length;
  const percentage = total > 0 ? Math.round((correctQuestions.length / total) * 100) : 0;
  // Only a marked quiz earns the next single-use boost, but every kind is paid with the one the learner
  // has (owner, 2026-12-30: "be it lesson, sprint, daily ten or whatever").
  const earnsPowerup = answered.length > 0 && !submission.practice
    && (submission.kind === 'lesson' || submission.kind === 'topic' || submission.kind === 'mastery-check');
  const powerup = answered.length > 0 && submission.awardRewards !== false ? await consumePowerup(at - submission.timeSeconds * 1000) : null;
  const multiplier = powerup?.multiplier ?? 1;

  const after = currentMemoryModel(Date.now());
  const touched = new Set(
    answered
      .map((question) => (question.conceptId && question.topicId ? conceptKey(question.topicId, question.conceptId) : null))
      .filter((key): key is string => Boolean(key))
  );
  const masteredKeys = newlyMastered(before, after, touched);
  const dueRecalled = new Set(
    correctQuestions
      .map((question) => (question.conceptId && question.topicId ? conceptKey(question.topicId, question.conceptId) : null))
      .filter((key): key is string => Boolean(key && before.concepts.get(key)?.due))
  ).size + new Set(
    correctQuestions.map((question) => bankLessonOf(question.id)).filter((id): id is string => Boolean(id && bankDueBefore.has(id)))
  ).size;

  // 2. Reward.
  let xp: XpBreakdown;
  let sourceType: XpSourceType;
  switch (submission.kind) {
    case 'review':
      xp = reviewXp({ recalledDue: dueRecalled, answered: answered.length, multiplier });
      sourceType = 'review';
      break;
    case 'apex':
      xp = apexXp({ correct: correctQuestions.length, total, answered: answered.length, multiplier });
      sourceType = 'apex';
      break;
    default: {
      const customBuilderQuiz = Boolean(submission.customQuiz && !submission.customQuiz.exam);
      const kind = customBuilderQuiz ? 'custom' : submission.practice ? 'practice' : submission.kind === 'topic' ? 'topic' : submission.kind === 'mastery-check' ? 'mastery-check' : 'lesson';
      xp = quizXp({ kind, correct: correctQuestions.length, answered: answered.length, total, multiplier });
      sourceType = submission.practice ? 'practice' : 'quiz';
    }
  }

  if (submission.awardRewards === false) {
    xp = { lines: [], gained: 0, penalty: 0, net: 0, multiplier: 1 };
  }

  // Daily quest (2026-12-22): each way of studying is its own quest. The Daily 10 is ticked when its
  // claim is made (completeDailyQuiz), so it is not ticked here.
  const quest = questForQuiz({
    kind: submission.kind,
    examKind: submission.customQuiz?.exam?.kind,
    answered: answered.length,
  });
  if (quest) void markQuest(quest).catch(() => undefined);
  void tickAnswerQuests().catch(() => undefined);

  const attempt = await recordQuizAttempt({
    id: submission.attemptId,
    kind: submission.practice ? 'practice' : submission.kind,
    lessonId: submission.lessonId ?? '',
    topicId: submission.topicId ?? questions[0]?.topicId ?? '',
    courseId: submission.courseId ?? questions[0]?.courseId ?? '',
    score: correctQuestions.length,
    total,
    answered: answered.length,
    percentage,
    timeSeconds: Math.max(0, Math.round(submission.timeSeconds)),
    wrongConcepts: Array.from(new Set(wrongQuestions.map((question) => question.concept))),
    wrongQuestionIds: wrongQuestions.map((question) => question.id),
    questionIds: questions.map((question) => question.id),
    answers,
    ...(submission.confidence && Object.keys(submission.confidence).length ? { confidence: submission.confidence } : {}),
    feedbackMode: submission.feedbackMode,
    customQuiz: submission.customQuiz,
    practice: Boolean(submission.practice),
    xp: { net: xp.net, lines: xp.lines },
    completedAt: Date.now(),
  });

  const label =
    submission.kind === 'review'
      ? 'Review session'
      : submission.kind === 'apex'
        ? 'Apex Challenge'
        : submission.practice
          ? submission.customQuiz && !submission.customQuiz.exam ? 'Custom quiz' : 'Practice'
          : submission.kind === 'topic'
            ? `Topic quiz · ${getTopic(submission.topicId)?.title ?? ''}`
            : `Quiz · ${findLesson(submission.lessonId)?.lesson.title ?? ''}`;
  const xpApplied = answered.length > 0 && submission.awardRewards !== false
    ? await awardXp({ sourceType, sourceId: attempt.id, amount: xp, label, boost: false })
    : 0;
  if (powerup && xpApplied === 0) await returnPowerup(powerup); // nothing was paid with it
  if (earnsPowerup && submission.awardRewards !== false) await grantPowerup('quiz', attempt.id, 1.5);

  const milestones: MilestoneAward[] = [];
  for (const key of submission.awardRewards === false ? [] : masteredKeys) {
    const entry = getConceptEntry(key);
    if (!entry || !isTrackableConcept(entry.concept)) continue;
    const sourceId = `concept-mastered:${key}`;
    if (hasAward(`milestone:${sourceId}`)) continue;
    const gained = await awardXp({
      sourceType: 'milestone',
      sourceId,
      amount: milestoneXp('conceptMastered'),
      label: `Mastered · ${entry.concept.name}`,
    });
    if (gained > 0) milestones.push({ label: `Mastered · ${entry.concept.name}`, xp: gained });
    void logLearningEvent('CONCEPT_MASTERED', { topicId: entry.topic.id, lessonId: entry.lesson.id, refId: key });
  }

  // Mastery check: proving a lesson you already know completes it.
  let lessonCompleted: LessonFinish | null = null;
  if (submission.kind === 'mastery-check' && submission.lessonId && percentage >= XP_RULES.masteryCheckPercent) {
    lessonCompleted = await finishLesson(submission.lessonId, 'mastery-check');
    milestones.push(...lessonCompleted.milestones);
  }

  // 3. Timeline.
  const eventType =
    submission.kind === 'review'
      ? 'REVIEW_COMPLETED'
      : submission.kind === 'apex'
        ? 'APEX_CHALLENGE_COMPLETED'
        : 'QUIZ_COMPLETED';
  void logLearningEvent(eventType, {
    topicId: attempt.topicId || null,
    lessonId: attempt.lessonId || null,
    refId: attempt.id,
    data: { kind: attempt.kind, score: attempt.score, total, percentage, xp: xp.net },
  });

  // In the background: the coins need the attempt on the server first, and waiting for
  // that (no connection, or the free daily reads used up) kept the results from opening.
  if (attempt.kind === 'apex' && !attempt.practice) {
    void import('@/data/activity-share').then((share) => share.shareActivity({ k: 'apex', t: getTopic(attempt.topicId ?? '')?.title ?? '' })).catch(() => undefined);
    void (async () => {
      const attemptSynced = await syncQuizAttemptToCloud(attempt);
      if (attemptSynced) await awardApexCoins('apex_challenge', attempt.id);
    })().catch((error) => {
      if (typeof __DEV__ !== 'undefined' && __DEV__) console.warn('Could not award Apex Coins for Apex Challenge completion.', error);
    });
  }

  touchClock();
  return {
    attempt,
    xp,
    xpApplied,
    masteredNow: masteredKeys.map((key) => getConceptEntry(key)?.concept.name ?? key),
    milestones,
    lessonCompleted,
    dueRecalled,
  };
}

export function logSessionStart(kind: 'quiz' | 'review' | 'apex', fields: { topicId?: string; lessonId?: string; refId?: string; data?: Record<string, unknown> }) {
  const type = kind === 'review' ? 'REVIEW_STARTED' : kind === 'apex' ? 'APEX_CHALLENGE_STARTED' : 'QUIZ_STARTED';
  void logLearningEvent(type, {
    topicId: fields.topicId ?? null,
    lessonId: fields.lessonId ?? null,
    refId: fields.refId ?? null,
    data: fields.data ?? null,
  });
}
