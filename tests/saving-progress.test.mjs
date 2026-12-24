// Lessons and the streak survive leaving the app, and the streak pop-up shows once a day (owner, 2026-12-24).
// Runs the real data/progress.ts: each `open()` is one opening of the app on the same device.
import assert from 'node:assert/strict';
import { register } from 'node:module';
import test from 'node:test';

register('./stubs/saving-loader.mjs', import.meta.url);
const { default: storage } = await import('./emulator/async-storage-stub.mjs');
const { state } = await import('./stubs/firebase-lib.mjs');
const { kept } = await import('./stubs/spare-store.mjs');
globalThis.fetch = async () => { throw new Error('offline'); };
console.warn = () => undefined;
console.log = () => undefined;

const { subscribeStreakCelebration } = await import('../src/data/streak-celebration.ts');
const { createCacheStore } = await import('../src/data/learning/cache-store.ts');
const { mergeProgressCopies, streakIsCurrent } = await import('../src/data/learning/progress-merge.ts');
let popups = 0;
subscribeStreakCelebration((data) => { if (data) popups += 1; });
const settle = () => new Promise((done) => setTimeout(done, 20));

let opened = 0;
async function open() {
  const app = await import(new URL(`../src/data/progress.ts?open=${++opened}`, import.meta.url).href);
  await app.preloadProgress();
  return app;
}
const lessons = (app) => app.getProgressSnapshot().completedLessons;
const newLearner = (uid) => { state.uid = uid; popups = 0; kept.clear(); };

test('a full browser storage no longer loses the lesson and the streak', async () => {
  newLearner('full');
  const setItem = storage.setItem;
  storage.setItem = async () => { throw new Error('QuotaExceededError'); };
  try {
    await (await open()).completeLesson('hb1-a', 'anatomy', 20);
    const again = await open();
    assert.deepEqual(lessons(again), ['hb1-a']);
    assert.equal(again.getProgressSnapshot().streak, 1);
    await again.markStudyActivity();
    await settle();
    assert.equal(popups, 1);
  } finally {
    storage.setItem = setItem;
  }
});

test('an older copy of the app left open does not wipe what a newer one saved', async () => {
  newLearner('two');
  const old = await open();
  const fresh = await open();
  await fresh.completeLesson('hb1-b', 'anatomy', 20);
  await old.awardXp({ sourceType: 'practice', sourceId: 'one', amount: 5, label: 'Practice' });
  await old.completeLesson('hb1-c', 'anatomy', 20);
  await fresh.refreshSavedProgress();
  assert.deepEqual([...lessons(fresh)].sort(), ['hb1-b', 'hb1-c']);
  assert.deepEqual([...lessons(await open())].sort(), ['hb1-b', 'hb1-c']);
  assert.equal(fresh.getProgressSnapshot().xp, 45);
  await settle();
  assert.equal(popups, 1);
});

test('the pop-up shows once a day even if the saved streak is lost', async () => {
  newLearner('once');
  await (await open()).markStudyActivity();
  await settle();
  await storage.removeItem('grateapex_progress:once');
  await (await open()).markStudyActivity();
  await settle();
  assert.equal(popups, 1);
});

const copy = (over) => ({ xp: 0, streak: 0, lastActivityDate: null, completedLessons: [], lessonCompletedAt: {}, xpLedger: [], awardedKeys: [], cloudXp: 0, cloudSeq: 0, ledgerBackfilled: true, streakFreezes: 0, freezeWeeks: [], lostStreak: null, resetAt: 0, ...over });
const entry = (key, amount, synced) => ({ key, amount, synced, sourceType: 'quiz', sourceId: key, label: key, at: 1 });

test('joining two copies: later study day wins, XP is counted once, a reset stays reset', () => {
  const mine = copy({ streak: 1, lastActivityDate: '2026-12-20', streakFreezes: 2, xpLedger: [entry('a', 10, false), entry('b', 5, false)] });
  const stored = copy({ streak: 9, lastActivityDate: '2026-12-24', streakFreezes: 1, cloudXp: 110, cloudSeq: 4, xpLedger: [entry('a', 10, true)] });
  const joined = mergeProgressCopies(mine, stored);
  assert.deepEqual([joined.streak, joined.lastActivityDate, joined.streakFreezes, joined.xp], [9, '2026-12-24', 1, 115]);
  assert.equal(mergeProgressCopies(stored, mine).streak, 9);
  assert.equal(mergeProgressCopies(stored, copy({ resetAt: 5 })).streak, 0);
  assert.equal(mergeProgressCopies(copy({ resetAt: 5 }), stored).streak, 0);
  assert.equal(streakIsCurrent('2026-12-24', '2026-12-20'), false);
  assert.equal(streakIsCurrent('2026-12-24', '2026-12-24'), true);
  assert.equal(streakIsCurrent(undefined, null), true);
});

test('when storage is full the big record moves out first, and nothing is lost', async () => {
  const main = new Map();
  const big = new Map();
  const store = createCacheStore({
    getItem: async (key) => main.get(key) ?? null,
    removeItem: async (key) => void main.delete(key),
    setItem: async (key, value) => {
      const used = [...main].reduce((sum, [k, v]) => sum + (k === key ? 0 : v.length), 0);
      if (used + value.length > 100) throw new Error('QuotaExceededError');
      main.set(key, value);
    },
  }, { get: async (key) => big.get(key) ?? null, set: async (key, value) => void big.set(key, value) });
  await store.write('history', 'h'.repeat(90), ['history']);
  await store.write('progress', 'p'.repeat(30), ['history']);
  assert.equal(main.get('progress').length, 30);
  assert.equal(main.has('history'), false);
  assert.equal((await store.read('history')).length, 90);
  await store.write('history', 'n'.repeat(95), ['history']);
  assert.equal((await store.read('history'))[0], 'n');
  await Promise.all([store.write('progress', 'first'), store.write('progress', 'last')]);
  assert.equal(await store.read('progress'), 'last');
});
