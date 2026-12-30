// Review questions answered anywhere count as reviewed (owner, 2026-12-30). Run with: npm test
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { buildMemoryModel, extendMemoryModel } = await import('@/data/learning/memory');
const { buildBankIdeas, bankIdeaQuestionIds } = await import('@/data/learning/bank-ideas');
const { reviewStrip } = await import('@/data/learning/calendar');
const { asReviewAnswers, reviewedEnough, reviewedSince, studiedReviews } = await import('@/data/learning/review-credit');
const { questsFromRecords } = await import('@/data/learning/quest-rules');
const { conceptKeyForItem, publishedTopics } = await import('@/data/curriculum');
const { HB1_IDEAS } = await import('@/data/hb1-ideas');

const DAY = 86_400_000;
const T0 = new Date(2026, 11, 1, 9).getTime();
const lesson = publishedTopics[0].lessons[0];
const { getLessonQuizBank } = await import('@/data/curriculum');
const question = getLessonQuizBank(lesson.id).find((item) => conceptKeyForItem(item.id, { lessonId: lesson.id, concept: item.concept }));
const answer = (at, mode, correct = true) => ({ questionId: question.id, lessonId: lesson.id, concept: question.concept, correct, attemptedAt: at, mode });
const completions = [{ lessonId: lesson.id, completedAt: T0 }];

describe('review questions answered in another part of the app', () => {
  it('count once the idea was due, whichever part asked', () => {
    for (const mode of ['practice', 'lesson-quiz', 'apex', 'review']) {
      const model = buildMemoryModel({ attempts: [answer(T0 + 2 * DAY, mode)], completions, now: T0 + 2 * DAY });
      assert.equal(studiedReviews(model).length, 1, mode);
    }
  });

  it('do not count before the idea is due, twice in a row, or for a lesson not studied', () => {
    const early = buildMemoryModel({ attempts: [answer(T0 + 60_000, 'practice')], completions, now: T0 + DAY });
    assert.equal(studiedReviews(early).length, 0);
    const twice = buildMemoryModel({ attempts: [answer(T0 + 2 * DAY, 'practice'), answer(T0 + 2 * DAY + 60_000, 'practice')], completions, now: T0 + 3 * DAY });
    assert.equal(studiedReviews(twice).length, 1);
    const unread = buildMemoryModel({ attempts: [answer(T0, 'practice'), answer(T0 + 3 * DAY, 'practice')], completions: [], now: T0 + 4 * DAY });
    assert.equal(studiedReviews(unread).length, 0);
  });

  it('are the same whether the history is replayed or extended', () => {
    const attempts = [answer(T0 + 2 * DAY, 'practice'), answer(T0 + 9 * DAY, 'practice', false), answer(T0 + 11 * DAY, 'practice')];
    const full = buildMemoryModel({ attempts, completions, now: T0 + 12 * DAY });
    const grown = extendMemoryModel(buildMemoryModel({ attempts: attempts.slice(0, 1), completions, now: T0 + 2 * DAY }), attempts.slice(1), T0 + 12 * DAY);
    assert.deepEqual(studiedReviews(grown), studiedReviews(full));
    assert.equal(studiedReviews(full).length, 3);
  });

  it('show in the review calendar, while other quiz answers still do not', () => {
    const attempts = [answer(T0 + 60_000, 'practice'), answer(T0 + 2 * DAY, 'practice')];
    const now = T0 + 2 * DAY + 60_000;
    const model = buildMemoryModel({ attempts, completions, now });
    const days = reviewStrip(model, asReviewAnswers(attempts, studiedReviews(model)), now).filter((day) => day.reviewed.total > 0);
    assert.equal(days.length, 1);
    assert.ok(days[0].isToday);
  });

  it('count for HB1 lessons too', () => {
    const lessonId = Object.keys(HB1_IDEAS).find((id) => bankIdeaQuestionIds(id).length > 0);
    const attempt = { questionId: bankIdeaQuestionIds(lessonId)[0], lessonId, concept: '', correct: true, attemptedAt: T0 + 2 * DAY, mode: 'practice' };
    const reviews = [];
    buildBankIdeas([attempt], [{ lessonId, completedAt: T0 }], T0 + 2 * DAY, null, reviews);
    assert.equal(reviews.length, 1);
  });

  it('tick the review quest after ten, or when nothing is left due', () => {
    assert.equal(reviewedEnough(10, 40), true);
    assert.equal(reviewedEnough(3, 0), true);
    assert.equal(reviewedEnough(3, 5), false);
    assert.equal(reviewedEnough(0, 0), false);
    assert.equal(reviewedSince([answer(T0, 'practice'), answer(T0 + DAY, 'practice')], T0 + DAY), 1);
    const records = { todayStart: T0, quizzes: [], lessonTimes: [], stampedToday: false, weakestDone: false };
    assert.deepEqual(questsFromRecords({ ...records, reviewDone: true }), ['review']);
    assert.deepEqual(questsFromRecords(records), []);
  });
});
