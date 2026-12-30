// Earned Apex Coins, paid by the server (server/coin-bank.mjs, 2026-12-24).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

import { COIN_LESSONS, COIN_TOPICS } from '../server/coin-catalog.mjs';
import { COIN_DAILY_LIMIT, handleCoinAction } from '../server/coin-bank.mjs';
import { memoryAdmin } from './helpers/memory-admin.mjs';

const { coinCatalog } = await import('../scripts/build-coin-catalog.mjs');
const NOW = Date.parse('2026-12-24T12:00:00Z');
const ID = '11111111-1111-1111-1111-111111111111';
const main = (more = {}) => memoryAdmin({ 'users/ama': { username: 'ama_k', coins: 5 }, ...more });
const earn = (mainAdmin, kind, ref, liveAdmin = memoryAdmin(), now = NOW) => handleCoinAction({ mainAdmin, liveAdmin, uid: 'ama', body: { kind, ref }, now });

describe('earned coins', () => {
  it('the list of lessons and topics is up to date (run scripts/build-coin-catalog.mjs)', async () => {
    // A Windows checkout turns the generated file's LF into CRLF (core.autocrlf), so compare the text itself.
    const onDisk = readFileSync(new URL('../server/coin-catalog.mjs', import.meta.url), 'utf8');
    assert.equal(onDisk.replace(/\r\n/g, '\n'), (await coinCatalog()).replace(/\r\n/g, '\n'));
  });

  it('pays for the sign language lessons too', async () => {
    const { SIGN_LESSONS } = await import('@/data/sign-language');
    for (const lesson of SIGN_LESSONS) assert.ok(COIN_LESSONS.includes(lesson.id), lesson.id);
  });

  it('pays a real lesson once', async () => {
    const admin = main();
    assert.deepEqual((await earn(admin, 'lesson', COIN_LESSONS[0])).body, { balance: 15 });
    assert.deepEqual((await earn(admin, 'lesson', COIN_LESSONS[0])).body, { balance: null });
    assert.equal(admin.read('users/ama').coins, 15);
    assert.equal(admin.read('users/ama').username, 'ama_k');
    assert.equal(admin.read(`users/ama/coinLog/lesson_${COIN_LESSONS[0]}`).amount, 10);
  });

  it('pays once when two devices ask at the same moment', async () => {
    const admin = main();
    await Promise.all([1, 2, 3].map(() => earn(admin, 'lesson', COIN_LESSONS[0])));
    assert.equal(admin.read('users/ama').coins, 15);
  });

  it('refuses made-up lessons, topics, challenges, quests and kinds', async () => {
    const admin = main();
    for (const [kind, ref] of [['lesson', 'free-money'], ['topic', 'constructor'], ['quest', '2026-12-24_free'], ['quest', '2026-11-01_daily'], ['apex', 'x'], ['gift', 'g1'], ['constructor', 'x'], ['lesson', '../x']]) {
      assert.equal((await earn(admin, kind, ref)).status, 400, `${kind} ${ref}`);
    }
    assert.equal(admin.read('users/ama').coins, 5);
  });

  it('holds each kind to its daily limit, and carries on the next day', async () => {
    const admin = main();
    for (const id of COIN_LESSONS.slice(0, COIN_DAILY_LIMIT.lesson)) await earn(admin, 'lesson', id);
    const next = COIN_LESSONS[COIN_DAILY_LIMIT.lesson];
    assert.equal((await earn(admin, 'lesson', next)).body.code, 'daily-limit');
    assert.equal((await earn(admin, 'lesson', next, undefined, NOW + 86_400_000)).status, 200);
  });

  it('pays five quests a day, not eight', async () => {
    const admin = main();
    const paid = [];
    for (const quest of ['daily', 'review', 'weakest', 'label', 'lesson', 'quiz', 'sprint', 'stamp']) paid.push((await earn(admin, 'quest', `2026-12-24_${quest}`)).status);
    assert.deepEqual(paid, [200, 200, 200, 200, 200, 429, 429, 429]);
  });

  it('opens the doctor\'s bag only on quests it paid for: 5 coins at three, 10 at five, once each', async () => {
    const admin = main();
    const quests = ['daily', 'review', 'weakest', 'fix', 'stamp'];
    const bag = async (step, now) => (await earn(admin, 'bag', `2026-12-24_${step}`, undefined, now));
    for (const quest of quests.slice(0, 2)) await earn(admin, 'quest', `2026-12-24_${quest}`);
    assert.equal((await bag(3)).body.code, 'not-yet');
    await earn(admin, 'quest', '2026-12-24_weakest');
    assert.equal((await bag(3)).body.balance, 5 + 15 + 5);
    assert.equal((await bag(3)).body.balance, null, 'never twice');
    assert.equal((await bag(5)).body.code, 'not-yet');
    for (const quest of quests.slice(3)) await earn(admin, 'quest', `2026-12-24_${quest}`);
    assert.equal((await bag(5, NOW + 86_400_000)).body.balance, 5 + 25 + 5 + 10, 'a bag not opened in time is still paid the next day');
    assert.equal((await bag(4)).status, 400);
    assert.equal((await earn(admin, 'bag', '2026-12-24_constructor')).status, 400);
    assert.equal((await earn(admin, 'friend', '2026-12-21')).status, 400, 'only the server pays a friend quest');
  });

  it('pays an Apex Challenge that is saved on the account and took a real amount of time', async () => {
    const attempt = (timeSeconds, attemptType = 'apex_challenge') => memoryAdmin({ [`xpLedgers/ama/attempts/${ID}`]: { attemptType, total: 20, timeSeconds } });
    assert.equal((await earn(main(), 'apex', ID, attempt(90))).body.balance, 15);
    assert.equal((await earn(main(), 'apex', ID, attempt(2))).status, 400);
    assert.equal((await earn(main(), 'apex', ID, attempt(90, 'practice'))).status, 400);
    assert.equal((await earn(main(), 'apex', ID)).body.code, 'not-yet');
  });

  it('pays a topic once its lessons are done (the last may still be on its way)', async () => {
    const [topic, lessons] = Object.entries(COIN_TOPICS).find(([, list]) => list.length > 3);
    const live = (count) => memoryAdmin({ 'xpLedgers/ama': { lessonProgress: Object.fromEntries(lessons.slice(0, count).map((id) => [id, 1])) } });
    assert.equal((await earn(main(), 'topic', topic, live(1))).body.code, 'not-yet');
    assert.equal((await earn(main(), 'topic', topic, live(lessons.length - 1))).body.balance, 10);
  });
});
