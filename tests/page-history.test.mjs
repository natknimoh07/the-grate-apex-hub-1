// Back (src/lib/page-history.ts): the app's list of visited pages, run through the real tab router.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { test } from 'node:test';

import { pageHistoryRouter, sameVisit } from '../src/lib/page-history.ts';

const { TabRouter } = createRequire(import.meta.url)('expo-router/build/react-navigation/routers/TabRouter.js');
const NAMES = ['index', 'learn/index', 'learn/topic', 'learn/hb-course', 'learn/hb-lesson', 'learn/quiz', 'learn/review', 'learn/results', 'learn/hb-practice', 'settings'];
const options = { routeNames: NAMES, routeParamList: {}, routeGetIdList: {} };

function app() {
  const original = TabRouter({ backBehavior: 'fullHistory' });
  const router = { ...original, ...pageHistoryRouter(original) };
  let state = router.getInitialState(options);
  const act = (type, name, params) => { state = router.getStateForAction(state, { type, ...(name ? { payload: { name, params } } : {}) }, options) ?? state; };
  const page = (route, params) => `${route.name}${params?.lesson ?? params?.topic ?? params?.course ?? params?.part ?? params?.attempt ? `:${params.lesson ?? params.topic ?? params.course ?? params.part ?? params.attempt}` : ''}`;
  return {
    open: (name, params) => act('NAVIGATE', name, params),
    replace: (name, params) => act('REPLACE', name, params),
    back: () => act('GO_BACK'),
    here: () => page(state.routes[state.index], state.routes[state.index].params),
    length: () => state.history.length,
    canGoBack: () => router.getStateForAction(state, { type: 'GO_BACK' }, options) !== null,
  };
}

test('Back from the results goes to the page the questions were started from', () => {
  for (const questions of ['learn/quiz', 'learn/review', 'learn/hb-practice']) {
    const a = app();
    a.open('learn/index');
    a.open('learn/hb-lesson', { lesson: 'x' });
    a.open(questions, { lesson: 'x' });
    a.replace('learn/results', { attempt: '1' });
    assert.equal(a.here(), 'learn/results:1');
    a.back();
    assert.equal(a.here(), 'learn/hb-lesson:x');
    a.back();
    assert.equal(a.here(), 'learn/index');
  }
});

test('practising the mistakes, then again, still leaves one step back', () => {
  const a = app();
  a.open('learn/topic', { topic: 'heart' });
  a.open('learn/quiz', { topic: 'heart' });
  a.replace('learn/results', { attempt: '1' });
  a.open('learn/quiz', { practice: 'q1', topic: 'heart' });
  a.replace('learn/results', { attempt: '2' });
  a.back();
  assert.equal(a.here(), 'learn/topic:heart');
});

test('leaving the questions for the page under them goes back to it, as it was', () => {
  const a = app();
  a.open('learn/index', { part: 'practise', t: '5' });
  a.open('learn/quiz', { exam: 'daily' });
  a.replace('learn/index');
  assert.equal(a.here(), 'learn/index:practise');
  assert.equal(a.length(), 2);
  a.open('learn/hb-course', { course: 'anat' });
  a.open('learn/hb-practice', { course: 'anat' });
  a.replace('learn/results', { attempt: '3' });
  a.open('learn/hb-course', { course: 'anat' });
  a.back();
  assert.equal(a.here(), 'learn/index:practise');
});

test('each visit keeps its own page: a lesson opened from another is there on the way back', () => {
  const a = app();
  a.open('learn/hb-lesson', { lesson: 'one' });
  a.open('learn/hb-course', { course: 'anat' });
  a.open('learn/hb-lesson', { lesson: 'two' });
  a.back();
  a.back();
  assert.equal(a.here(), 'learn/hb-lesson:one');
});

test('a step forward is one entry and a step back is one less, so the phone’s Back stays in step', () => {
  const a = app();
  a.open('learn/index');
  a.open('settings');
  a.open('index');
  a.open('learn/index');
  assert.equal(a.length(), 5);
  a.replace('settings');
  assert.equal(a.length(), 5);
  for (let i = 4; i >= 1; i -= 1) { a.back(); assert.equal(a.length(), i); }
  assert.equal(a.canGoBack(), false);
});

test('links with a stamp are the same visit; another lesson is not', () => {
  assert.ok(sameVisit({ lesson: 'x', t: '9' }, { lesson: 'x' }));
  assert.ok(sameVisit(undefined, { part: 'practise' }));
  assert.ok(!sameVisit({ lesson: 'y' }, { lesson: 'x' }));
});

test('both shells use these rules', () => {
  for (const file of ['app-tabs.tsx', 'app-tabs.web.tsx']) {
    const source = fs.readFileSync(new URL(`../src/components/${file}`, import.meta.url), 'utf8');
    assert.match(source, /backBehavior="fullHistory"/);
    assert.match(source, /UNSTABLE_router=\{pageHistoryRouter\}/);
  }
});
