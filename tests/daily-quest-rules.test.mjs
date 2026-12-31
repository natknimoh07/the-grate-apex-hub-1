// Today's quest, the stamp streak and the day's reminder slots (owner, 2026-12-22). Run with: npm test
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

import {
  BAG_COINS, bagState, dayNumber, liveStampStreak, nextStampStreak, QUEST_COUNT, QUEST_IDS, questRows, questSetFor, stampDayXp, stampMilestoneXp,
} from '../src/data/learning/quest-rules.ts';
import { questsFromRecords } from '../src/data/learning/quest-rules.ts';
import {
  daysBetween, inQuietHours, SLOT_HOURS, slotAllowedByLimit, slotAtHour, slotMessage,
} from '../api/_push-logic.mjs';

const all = () => true;

describe('Today\'s five quests', () => {
  it('shows five separate quests, never an "or"', () => {
    for (let d = 0; d < 20; d += 1) {
      const day = new Date(Date.UTC(2026, 11, 1 + d)).toISOString().slice(0, 10);
      const set = questSetFor(day, all);
      assert.equal(set.length, QUEST_COUNT);
      assert.equal(new Set(set).size, QUEST_COUNT);
      assert.deepEqual(set.slice(0, 3), ['daily', 'review', 'weakest'], 'the three daily habits come first');
      for (const id of set) assert.ok(QUEST_IDS.includes(id));
    }
  });

  it('adds one quest made for the learner and one of the others, each taking turns', () => {
    const seen = new Map();
    for (let d = 0; d < 15; d += 1) {
      const day = new Date(Date.UTC(2026, 11, 1 + d)).toISOString().slice(0, 10);
      const [personal, other] = questSetFor(day, all).slice(3);
      assert.ok(['row', 'fix', 'past'].includes(personal), personal);
      for (const id of [personal, other]) seen.set(id, (seen.get(id) ?? 0) + 1);
    }
    assert.deepEqual(Object.fromEntries([...seen].sort()), { fix: 5, label: 3, lesson: 3, past: 5, quiz: 3, row: 5, sprint: 3, stamp: 3 });
  });

  it('fills up with the others when nothing personal is possible, and never comes up short for a new learner', () => {
    assert.equal(questSetFor('2026-12-22', (id) => !['row', 'fix', 'past'].includes(id)).length, QUEST_COUNT);
    const newcomer = questSetFor('2026-12-22', (id) => ['label', 'lesson', 'quiz', 'stamp', 'past'].includes(id));
    assert.deepEqual([...newcomer].sort(), ['label', 'lesson', 'past', 'quiz', 'stamp']);
  });

  it('says exactly what a personal quest asks for', () => {
    const goals = { row: 8, fix: { course: 'hb2-biochemistry', name: 'Biochemistry', n: 5 } };
    assert.deepEqual(questRows(['row', 'fix'], [], goals).rows.map((row) => row.label), ['Get 8 right in a row', 'Fix 5 old mistakes in Biochemistry']);
  });

  it('is the same for the whole day and replaces a quest that cannot be done', () => {
    assert.deepEqual(questSetFor('2026-12-22', all), questSetFor('2026-12-22', all));
    const noReview = questSetFor('2026-12-22', (id) => id !== 'review');
    assert.ok(!noReview.includes('review'));
    assert.equal(noReview.length, QUEST_COUNT);
  });

  it('counts the done quests', () => {
    const set = questSetFor('2026-12-22', all);
    const rows = questRows(set, [set[0], set[4]]);
    assert.equal(rows.doneCount, 2);
    assert.equal(rows.complete, false);
    assert.ok(dayNumber('2026-12-22') > 0);
  });
});

describe('The doctor\'s bag', () => {
  it('opens at three and at five, one opening at a time', () => {
    assert.deepEqual(bagState(2, []), { ready: null, next: 3, left: 1 });
    assert.deepEqual(bagState(3, []), { ready: 3, next: 5, left: 2 });
    assert.deepEqual(bagState(4, [3]), { ready: null, next: 5, left: 1 });
    assert.equal(bagState(5, []).ready, 3, 'the first one is not lost');
    assert.deepEqual(bagState(5, [3]), { ready: 5, next: null, left: 0 });
    assert.equal(bagState(5, [3, 5]).ready, null);
  });
  it('says the same amounts and knows the same quests as the server that pays', async () => {
    const bank = await import('../server/coin-bank.mjs');
    assert.deepEqual({ ...BAG_COINS }, bank.BAG_COINS);
    assert.deepEqual([...QUEST_IDS].sort(), [...bank.QUESTS].sort());
  });
});

describe('Stamp-a-friend streak', () => {
  it('grows day by day, does not count the same day twice and starts again after a missed day', () => {
    let streak = nextStampStreak(null, '2026-12-22');
    assert.equal(streak.count, 1);
    assert.equal(nextStampStreak(streak, '2026-12-22'), streak);
    streak = nextStampStreak(streak, '2026-12-23');
    streak = nextStampStreak(streak, '2026-12-24');
    assert.equal(streak.count, 3);
    assert.equal(streak.start, '2026-12-22');
    assert.equal(nextStampStreak(streak, '2026-12-26').count, 1);
    assert.equal(liveStampStreak(streak, '2026-12-25'), 3, 'yesterday still counts');
    assert.equal(liveStampStreak(streak, '2026-12-26'), 0, 'a whole day missed ends it');
    assert.equal(nextStampStreak({ last: '2026-12-31', count: 4, start: '2026-12-28' }, '2027-01-01').count, 5, 'across the new year');
  });

  it('pays more the longer it goes and tops out', () => {
    assert.deepEqual([1, 2, 3, 4, 5, 6, 40].map(stampDayXp), [10, 15, 20, 25, 30, 30, 30]);
    assert.equal(stampMilestoneXp(7), 50);
    assert.equal(stampMilestoneXp(8), 0);
  });
});

describe('The day\'s reminder slots', () => {
  const base = { today: '2026-12-22', lastActivityDate: '2026-12-22', streak: 4, synced: {}, due: 0, now: Date.parse('2026-12-22T20:10:00Z'), tz: 0 };

  it('has four slots at the owner\'s hours, and the learner\'s own evening hour', () => {
    assert.deepEqual(Object.values(SLOT_HOURS), [8, 13, 17, 20]);
    assert.equal(slotAtHour(8), 'morning');
    assert.equal(slotAtHour(13), 'midday');
    assert.equal(slotAtHour(17), 'afternoon');
    assert.equal(slotAtHour(20), 'evening');
    assert.equal(slotAtHour(21), null);
    assert.equal(slotAtHour(21, 21), 'evening');
    assert.equal(slotAtHour(20, 21), null);
  });

  it('asks about each habit once, in its own slot, and skips what is done', () => {
    const morning = slotMessage('morning', base);
    assert.match(`${morning.title} ${morning.body}`, /Daily 10/);
    assert.equal(slotMessage('morning', { ...base, synced: { quests: { day: base.today, done: ['daily'] } } }), null);
    // yesterday's ticks do not count today
    assert.ok(slotMessage('morning', { ...base, synced: { quests: { day: '2026-12-21', done: ['daily'] } } }));

    assert.equal(slotMessage('midday', { ...base, due: 2 }), null, 'too little due');
    assert.match(slotMessage('midday', { ...base, due: 7 }).title, /7 topics/);
    assert.equal(slotMessage('midday', { ...base, due: 7, synced: { quests: { day: base.today, done: ['review'] } } }), null);

    assert.match(slotMessage('afternoon', base).title, /weakest 20/);
    assert.equal(slotMessage('afternoon', { ...base, synced: { quests: { day: base.today, done: [], weakestLeft: 0 } } }), null, 'nothing weak to practise');
    assert.equal(slotMessage('afternoon', { ...base, synced: { quests: { day: base.today, done: ['weakest'] } } }), null);
  });

  it('evening: the streak first, then the stamp, and nothing once stamped', () => {
    const atRisk = slotMessage('evening', { ...base, lastActivityDate: '2026-12-21' });
    assert.match(atRisk.title, /4-day streak/);
    assert.equal(atRisk.kind, 'streakReminders');
    const stamp = slotMessage('evening', base);
    assert.match(stamp.title, /stamp(ed)? (a|your) friend/);
    assert.match(slotMessage('evening', { ...base, synced: { stampStreak: { last: '2026-12-21', count: 3, start: '2026-12-19' } } }).body, /3-day stamp streak/);
    assert.equal(slotMessage('evening', { ...base, synced: { stampStreak: { last: '2026-12-22', count: 3, start: '2026-12-20' } } }), null);
    assert.equal(slotMessage('evening', { ...base, synced: { quests: { day: base.today, done: ['stamp'] } } }), null);
  });

  it('sends at most four a day and never more than one per slot', () => {
    const slots = ['morning', 'midday', 'afternoon', 'evening'];
    const sent = slots.map((slot) => slotMessage(slot, { ...base, lastActivityDate: '2026-12-21', due: 9 })).filter(Boolean);
    assert.ok(sent.length <= 4);
    assert.equal(new Set(sent.map((message) => message.tag)).size, sent.length, 'every reminder has its own tag');
  });

  it('eases off for learners who are away and stops after two weeks', () => {
    const away = { ...base, lastActivityDate: '2026-12-17', due: 9 }; // 5 days
    assert.equal(slotMessage('morning', away), null);
    assert.equal(slotMessage('midday', away), null);
    assert.equal(slotMessage('afternoon', away), null);
    const evenDay = slotMessage('evening', { ...away, today: '2026-12-22' });
    const oddDay = slotMessage('evening', { ...away, today: '2026-12-23' });
    assert.ok(Boolean(evenDay) !== Boolean(oddDay), 'only every other day');
    assert.equal(slotMessage('evening', { ...base, lastActivityDate: '2026-12-01' }), null);
    assert.equal(daysBetween('2026-12-20', '2026-12-22'), 2);
  });
});

describe('Each reminder has its own switch', () => {
  it('names a switch for every slot reminder, and Settings and the bell know them', () => {
    const base = { today: '2026-12-22', lastActivityDate: '2026-12-22', streak: 4, synced: {}, due: 9, now: Date.parse('2026-12-22T20:10:00Z'), tz: 0 };
    const prefs = ['morning', 'midday', 'afternoon', 'evening'].map((slot) => slotMessage(slot, base).pref);
    assert.deepEqual(prefs, ['dailyTenReminders', 'reviewReminders', 'weakestReminders', 'stampReminders']);
    const settings = readFileSync(new URL('../src/data/settings.ts', import.meta.url), 'utf8');
    const screen = readFileSync(new URL('../src/app/settings.tsx', import.meta.url), 'utf8');
    for (const key of prefs) {
      assert.ok(settings.includes(key + ': true'), key + ' has a default');
      assert.ok(screen.includes("key: '" + key + "'"), key + ' has a Settings switch');
    }
  });

  it('the Weakest 20 icon shortcut and reminder open it', () => {
    const manifest = JSON.parse(readFileSync(new URL('../public/manifest.webmanifest', import.meta.url), 'utf8'));
    assert.ok(manifest.shortcuts.some((shortcut) => shortcut.url.includes('open=weakest')));
    assert.ok(manifest.shortcuts.length <= 4);
    const study = readFileSync(new URL('../src/app/learn/index.tsx', import.meta.url), 'utf8');
    assert.match(study, /param\(params\.open\) !== 'weakest'/);
  });
});

describe('Quiet hours, the daily limit and the notification sound', () => {
  it('quiet hours can wrap past midnight, and equal hours mean none', () => {
    assert.equal(inQuietHours(23, 22, 7), true);
    assert.equal(inQuietHours(3, 22, 7), true);
    assert.equal(inQuietHours(8, 22, 7), false);
    assert.equal(inQuietHours(7, 22, 7), false);
    assert.equal(inQuietHours(8, 8, 9), true);
    assert.equal(inQuietHours(13, 8, 9), false);
    assert.equal(inQuietHours(8, 5, 5), false);
    assert.equal(inQuietHours(8, undefined, undefined), false);
  });

  it('keeps the most useful slots when a learner wants fewer a day', () => {
    const slots = ['morning', 'midday', 'afternoon', 'evening'];
    const kept = (max) => slots.filter((slot) => slotAllowedByLimit(slot, max));
    assert.deepEqual(kept(4), slots);
    assert.deepEqual(kept(undefined), slots, 'no choice means all four');
    assert.deepEqual(kept(3), ['morning', 'midday', 'evening']);
    assert.deepEqual(kept(2), ['morning', 'evening']);
    assert.deepEqual(kept(1), ['morning']);
    assert.ok(kept(3).length <= 3 && kept(2).length <= 2 && kept(1).length <= 1);
  });

  it('is saved in the notification preferences the server reads, and Settings can change it', () => {
    const settings = readFileSync(new URL('../src/data/settings.ts', import.meta.url), 'utf8');
    for (const key of ['quietFrom', 'quietTo', 'maxPerDay']) assert.ok(settings.includes(key + ':'), key + ' is saved');
    const screen = readFileSync(new URL('../src/app/settings.tsx', import.meta.url), 'utf8');
    assert.match(screen, /Quiet hours/);
    assert.match(screen, /Reminders a day/);
    const handler = readFileSync(new URL('../api/reminders.mjs', import.meta.url), 'utf8');
    assert.match(handler, /inQuietHours\(hour, limits\.quietFrom, limits\.quietTo\)/);
    assert.match(handler, /slotAllowedByLimit\(due\.slot, limits\.maxPerDay\)/);
  });

  it('has its own chime in the app and its own buzz outside it', () => {
    const feedback = readFileSync(new URL('../src/lib/feedback.ts', import.meta.url), 'utf8');
    assert.match(feedback, /export function apexChime/);
    const bell = readFileSync(new URL('../src/components/notifications.tsx', import.meta.url), 'utf8');
    assert.match(bell, /apexChime\(\)/);
    const worker = readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8');
    assert.match(worker, /vibrate: APEX_VIBRATION/);
  });
});

describe('The reminder runs', () => {
  it('are set up: Vercel at each slot, GitHub Actions through the day, no more daily streak or review run', () => {
    const workflow = readFileSync(new URL('../.github/workflows/reminders.yml', import.meta.url), 'utf8');
    assert.match(workflow, /cron: '[\d,]+ \* \* \* \*'/);
    assert.match(workflow, /job=slots/);
    assert.match(workflow, /secrets\.CRON_SECRET/);
    const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
    const slotRuns = vercel.crons.filter((cron) => cron.path.startsWith('/api/reminders?job=slots'));
    // Vercel may start a run anywhere in its hour, so one before 08:30 sends nothing: the 09:00 run makes sure of the morning.
    assert.deepEqual(slotRuns.map((cron) => cron.schedule), ['30 8 * * *', '0 9 * * *', '0 13 * * *', '0 17 * * *', '0 20 * * *'], 'a Vercel run at each slot, Ghana time');
    for (const hour of Object.values(SLOT_HOURS)) assert.ok(slotRuns.some((cron) => Number(cron.schedule.split(' ')[1]) === hour));
    assert.equal(new Set(slotRuns.map((cron) => cron.path)).size, 5, 'each with its own address');
    for (const cron of vercel.crons) assert.match(cron.schedule, /^\d+ \d+ \* \* [*\d]$/, 'the free plan runs a cron at most once a day');
    const handler = readFileSync(new URL('../api/reminders.mjs', import.meta.url), 'utf8');
    assert.match(handler, /const runStreak = only === 'streak'/);
    assert.match(handler, /const runReview = only === 'review'/);
  });

  it('coins for a quest are paid by the server, never by the app itself (2026-12-24)', async () => {
    const rules = readFileSync(new URL('../firestore.grate-apex.rules', import.meta.url), 'utf8');
    assert.doesNotMatch(rules, /e\.kind == '(quest|lesson|apex|topic)'/);
    const { COIN_AMOUNT } = await import('../server/coin-bank.mjs');
    assert.equal(COIN_AMOUNT.quest, 5);
    const coins = readFileSync(new URL('../src/data/apex-coins.ts', import.meta.url), 'utf8');
    assert.match(coins, /awardQuestCoins/);
  });
});

it('work done anywhere is sensed from today\'s records only', () => {
  const todayStart = 1000;
  const quiz = (kind, completedAt, examKind) => ({ kind, completedAt, total: 5, ...(examKind ? { customQuiz: { exam: { kind: examKind } } } : {}) });
  assert.deepEqual(
    questsFromRecords({ todayStart, quizzes: [quiz('practice', 2000, 'weakest'), quiz('review', 500)], lessonTimes: [1500], stampedToday: false, weakestDone: false }),
    ['weakest', 'lesson']
  );
  assert.deepEqual(
    questsFromRecords({ todayStart, quizzes: [quiz('review', 2000, 'daily'), quiz('lesson', 2000)], lessonTimes: [999], stampedToday: true, weakestDone: false }),
    ['daily', 'quiz', 'stamp']
  );
});
