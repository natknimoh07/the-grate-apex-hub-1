// A boost counts for everything that gives XP, and can be started wherever XP is earned (owner,
// 2026-12-30: "whatever activity that gives XP in the app must be affected", "when I open any XP
// gaining activity the option should come").
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { activityKey, boostToOffer, earnsXpHere, offerWords, startedWords } from '../src/data/boost-offer-rules.ts';
import { boostCovers } from '../src/data/learning/boosts.ts';
import { apexXp, atlasQuizXp, reviewXp } from '../src/data/learning/xp-rules.ts';
import { mostFor } from '../server/xp-bank.mjs';

const MIN = 60_000;
const at = Date.parse('2026-12-30T12:00:00Z');
const running = { id: 'b', multiplier: 2, activatedAt: at, durationSeconds: 15 * 60, source: 'gift' };

test('a boost covers what is done while it runs, and what was begun in it, for an hour at most', () => {
  assert.equal(boostCovers(running, at + MIN, at + 10 * MIN), true, 'running');
  assert.equal(boostCovers(running, at + 5 * MIN, at + 25 * MIN), true, 'begun while it ran, finished after');
  assert.equal(boostCovers(running, at + 16 * MIN, at + 25 * MIN), false, 'begun after it ended');
  assert.equal(boostCovers(running, at + 5 * MIN, at + 61 * MIN), false, 'more than an hour after it was started');
  assert.equal(boostCovers(null, at, at), false);
});

const load = async (t) => {
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: at });
  const powerups = await import('@/data/learning/powerups');
  const progress = await import('@/data/progress');
  await powerups.resetPowerups();
  return { powerups, progress };
};
const start = async (powerups, id, multiplier) => {
  await powerups.grantPowerup('gift', id, multiplier, 900);
  await powerups.activatePowerup(powerups.powerupInventory().find((item) => item.kind === 'timed').id);
};

test('every reward is multiplied while a boost runs, and losses are not', async (t) => {
  const { powerups, progress } = await load(t);
  assert.equal(await progress.awardXp({ sourceType: 'practice', sourceId: 'plain:1', amount: 10, label: 'Question of the Day' }), 10);
  await start(powerups, 'all', 2);
  assert.equal(await progress.awardXp({ sourceType: 'practice', sourceId: 'boosted:1', amount: 10, label: 'Question of the Day' }), 20);
  assert.equal(await progress.awardXp({ sourceType: 'practice', sourceId: 'boosted:1', amount: 10, label: 'Question of the Day' }), 0, 'still only once');
  assert.equal(await progress.awardXp({ sourceType: 'quiz', sourceId: 'boosted:2', amount: { lines: [], gained: 30, penalty: -6, net: 24, multiplier: 1 }, label: 'Quiz' }), 54, 'only the gain is doubled');
  assert.equal(await progress.awardXp({ sourceType: 'quiz', sourceId: 'boosted:3', amount: 40, label: 'Quiz', boost: false }), 40, 'never boosted twice');
});

test('a small reward never uses up a single-use boost', async (t) => {
  const { powerups, progress } = await load(t);
  await powerups.grantPowerup('lesson', 'one', 1.5);
  await progress.awardXp({ sourceType: 'practice', sourceId: 'small:1', amount: 10, label: 'Stamp streak' });
  assert.equal(powerups.powerupInventory().length, 1);
  assert.equal((await powerups.consumePowerup()).multiplier, 1.5, 'the next lesson or quiz still has it');
});

test('withBoost pays once with the boost, for something begun while it ran', async (t) => {
  const { powerups } = await load(t);
  await start(powerups, 'lesson', 3);
  const begun = Date.now() + 10 * MIN;
  t.mock.timers.tick(20 * MIN);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(powerups.activeBoostNow(), null, 'it has ended');
  const paid = await powerups.withBoost(20, async (amount) => amount, begun);
  assert.equal(paid.xp, 60);
  assert.equal(paid.line.amount, 40);
  assert.equal((await powerups.withBoost(20, async (amount) => amount, Date.now())).xp, 20, 'begun after it');
});

test('reviews, Apex and the atlas use it too, and the server accepts the most they can be worth', () => {
  assert.equal(reviewXp({ recalledDue: 5, answered: 10, multiplier: 2 }).net, reviewXp({ recalledDue: 5, answered: 10 }).net * 2);
  assert.equal(apexXp({ correct: 10, total: 10, answered: 10, multiplier: 2 }).net, apexXp({ correct: 10, total: 10, answered: 10 }).net * 2);
  assert.ok(mostFor('practice:atlas-quiz:1') >= atlasQuizXp({ correct: 50, total: 50, multiplier: 3 }).net);
  assert.ok(mostFor('quiz:battle-room:1') >= 285 * 3, 'the best race, ×3');
});

test('no quiz kind is left out of the boost', () => {
  const actions = readFileSync('src/data/learning/actions.ts', 'utf8');
  for (const call of ['reviewXp({', 'apexXp({', 'quizXp({']) {
    const line = actions.split('\n').find((row) => row.includes(`xp = ${call}`));
    assert.match(line, /multiplier \}\)/, call);
  }
});

const nobody = () => false;
test('the offer comes on every page that gives XP, and not elsewhere', () => {
  for (const page of ['/learn/lesson', '/learn/hb-lesson', '/learn/sign-lesson', '/learn/quiz', '/learn/review', '/learn/hb-practice', '/learn/apex', '/learn/label', '/social/battle', '/games']) {
    assert.equal(earnsXpHere(page, { lesson: 'x' }, nobody), true, page);
  }
  for (const page of ['/', '/learn', '/profile', '/social', '/learn/mock-session', '/learn/results', '/learn/hb-course']) assert.equal(earnsXpHere(page, {}, nobody), false, page);
  assert.equal(earnsXpHere('/learn/hb-course', { tab: 'atlas' }, nobody), true, 'the atlas quiz pays');
  assert.equal(earnsXpHere('/learn/lesson', { lesson: 'done' }, (id) => id === 'done'), false, 'a finished lesson pays nothing');
});

test('one boost at a time, not again after "Not now", and once per activity', () => {
  const timed = { id: 't', multiplier: 2, kind: 'timed', durationSeconds: 900 };
  const single = { id: 's', multiplier: 1.5 };
  const ask = (extra) => boostToOffer({ here: true, running: false, waiting: [single, timed], quietUntil: 0, now: at, ...extra });
  assert.equal(ask({}), timed);
  assert.equal(ask({ running: true }), null);
  assert.equal(ask({ here: false }), null);
  assert.equal(ask({ quietUntil: at + 1 }), null);
  assert.equal(ask({ waiting: [single] }), null, 'a single-use boost is used by itself');
  const lesson = { lesson: 'l1', section: '1' };
  assert.equal(activityKey('/learn/hb-lesson', lesson), activityKey('/learn/hb-lesson', { lesson: 'l1', section: '4', tab: 'learn' }), 'turning a page is not a new activity');
  assert.notEqual(activityKey('/learn/hb-lesson', lesson), activityKey('/learn/hb-lesson', { lesson: 'l2' }));
  assert.equal(offerWords(timed, 1).text, '15 minutes of ×2 XP, and 1 more waiting');
  assert.match(startedWords(running).text, /15 minutes.*up to an hour/);
});
