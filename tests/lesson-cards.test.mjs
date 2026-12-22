// Every lesson has at least 30 flashcards, built from its own text (owner, 2026-12-22).
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { getLessonQuizBank, getSubjectTopics } from '@/data/curriculum';
import { glossaryOf } from '@/data/flashcards';
import { lessonBody } from '@/data/hb2-study';
import { HB1_LOCAL_LESSONS, hb1LessonBody, hb1QuizQuestions } from '@/data/hb1-lessons/index';
import { buildLessonDeck, deckQuestionsFrom, MIN_CARDS } from '@/data/lesson-cards';

test('every HB1 lesson written in the app has at least 30 flashcards, all with a front and a back', () => {
  for (const lesson of HB1_LOCAL_LESSONS) {
    const body = hb1LessonBody(lesson);
    const questions = hb1QuizQuestions(lesson).map((q) => ({ prompt: q.q, options: q.o, answer: q.a, explanation: q.e }));
    const deck = buildLessonDeck({ lessonId: lesson.id, sections: body.sections, extras: body.extras, glossary: glossaryOf(body.sections), questions });
    assert.ok(deck.length >= MIN_CARDS, `${lesson.id} has only ${deck.length} cards`);
    assert.equal(new Set(deck.map((card) => card.id)).size, deck.length, `${lesson.id} has repeated card ids`);
    for (const card of deck) assert.ok(card.front.trim() && card.back.trim(), `${lesson.id}: an empty card (${card.id})`);
  }
});

test('every HB2 lesson has at least 30 flashcards', () => {
  for (const subject of ['anatomy', 'biochemistry', 'physiology']) {
    for (const topic of getSubjectTopics(subject)) {
      for (const lesson of topic.lessons) {
        const body = lessonBody(lesson);
        const deck = buildLessonDeck({ lessonId: lesson.id, sections: body.sections, extras: body.extras, glossary: glossaryOf(body.sections), questions: deckQuestionsFrom(getLessonQuizBank(lesson.id)) });
        assert.ok(deck.length >= MIN_CARDS, `${lesson.id} has only ${deck.length} cards`);
      }
    }
  }
});
