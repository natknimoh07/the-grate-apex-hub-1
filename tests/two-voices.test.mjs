import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { pidginDay, slotMessage } from '../api/_push-logic.mjs';
import { getCompliment } from '../src/data/compliments.ts';
import { recapCheer, runView, STREAK_MILESTONES, streakCheer } from '../src/data/learning/cheers.ts';
import { momentWords } from '../src/data/reward-moments-rules.ts';
import { dayVoice, hardQuestionLines, voiceOf } from '../src/data/two-voices.ts';

// Half of the remarks and reminders are in Ghanaian pidgin (owner, 2026-12-31).

const days = Array.from({ length: 28 }, (_, i) => new Date(Date.UTC(2026, 11, 31 + i)).toISOString().slice(0, 10));
const rights = (count) => Array.from({ length: count }, () => ({ right: true }));

test('the voices take turns, so it is half and half', () => {
  for (const line of ['daily', 'weakest', 'review', 'evening']) {
    assert.equal(days.filter((day) => dayVoice(day, line) === 'pidgin').length, 14, line);
  }
  // Someone who has been away is reminded only on even days, and must still hear both.
  const even = days.filter((day) => Math.floor(Date.parse(day) / 86_400_000) % 2 === 0);
  assert.equal(even.filter((day) => dayVoice(day, 'evening') === 'pidgin').length, 7);
  // In a quiz: from one milestone to the next, whichever voice the quiz began with.
  for (const sitting of [0, 1]) {
    const pidgin = STREAK_MILESTONES.map((run) => runView(rights(run), 0, sitting).cheer.title.startsWith('You get'));
    assert.equal(pidgin.filter(Boolean).length, STREAK_MILESTONES.length / 2);
    pidgin.forEach((now, i) => i && assert.notEqual(now, pidgin[i - 1]));
  }
});

const plain = (text) => text.replace(/\s?\p{Extended_Pictographic}/gu, '');

test('the owner\u2019s five lines are in the app, word for word', () => {
  const five = streakCheer(5, 0, 'pidgin');
  assert.equal(plain(`${five.title} ${five.text}`), 'You get five in a row! Chale, you dey bee.');
  assert.deepEqual([...hardQuestionLines(['a'], 1).values()].map(plain), ['This question e hard small, but you go fit.']);
  const day = days.find((item) => dayVoice(item, 'evening') === 'pidgin');
  const holding = momentWords({ kind: 'freezeHolding', id: 'h', streak: 5, missed: 1, freezes: 1 }, { today: day, balance: 0 });
  assert.match(holding.body, /Make you no let your streak die oo, do one quiz sharp\./);
  const morning = days.find((item) => pidginDay(item, 'morning'));
  const alert = slotMessage('morning', { today: morning, lastActivityDate: morning, streak: 4, synced: {} });
  assert.match(plain(`${alert.title} ${alert.body}`), /^Chale, how far\? You learn finish anaa you still dey top\?/);
  assert.match(readFileSync('src/components/learning/exam-countdown-card.tsx', 'utf8'), /Exam dey come, so make we start learn now now\./);
});

test('a phone alert and the bell speak in the same voice on the same day', () => {
  for (const day of days) {
    for (const [slot, line] of [['morning', 'daily'], ['midday', 'review'], ['afternoon', 'weakest'], ['evening', 'evening']]) {
      assert.equal(pidginDay(day, slot), dayVoice(day, line) === 'pidgin', `${day} ${slot}`);
      const message = slotMessage(slot, { today: day, lastActivityDate: day, streak: 4, synced: {}, due: 9 });
      assert.ok(message && !('pidgin' in message), 'only the chosen words are sent');
      assert.ok(message.title.length <= 48 && message.body.length <= 120, message.body);
      assert.ok(message.href && message.tag && message.pref);
    }
  }
});

test('results: every score has a remark in both voices', () => {
  for (const right of [0, 3, 6, 8, 19, 20]) {
    const english = recapCheer({ right, total: 20, longest: 4 });
    const pidgin = recapCheer({ right, total: 20, longest: 4, voice: 'pidgin' });
    assert.notEqual(english.text, pidgin.text);
    if (right < 20) assert.match(pidgin.text, new RegExp(`^${right} of 20`));
  }
  for (const seconds of [10, 40, 90, 150, 400]) {
    for (const percent of [10, 60, 72, 85, 100]) {
      const { id, message } = getCompliment('Glycolysis', percent, seconds, {}, 'pidgin');
      assert.match(id, /^pidgin-/);
      assert.match(message, /Glycolysis/);
      assert.doesNotMatch(message, /[{}]/);
    }
  }
});

test('what costs coins stays in plain English', () => {
  for (const today of days.slice(0, 4)) {
    const lost = momentWords({ kind: 'streakLost', id: 'l', lost: { streak: 12, on: today } }, { today, balance: 40 });
    assert.match(lost.body, /You have \d days? left to revive it, and you need 60 more coins/);
  }
});

test('a hard question gets a word now and then, not every time', () => {
  const lines = hardQuestionLines(Array.from({ length: 20 }, (_, i) => `q${i}`), 0);
  assert.deepEqual([...lines.keys()], ['q0', 'q4', 'q8', 'q12', 'q16']);
  assert.equal(new Set(lines.values()).size, 2);
  assert.equal(voiceOf(0), 'english');
});

test('emojis: at most one to a remark, none when a run ends, and the English stays plain', () => {
  const count = (text) => (text.match(/\p{Extended_Pictographic}/gu) ?? []).length;
  for (const run of STREAK_MILESTONES) {
    for (const seed of [0, 1]) {
      const { title, text } = streakCheer(run, seed, 'pidgin');
      assert.ok(count(title + text) <= 1, text);
      assert.equal(count(Object.values(streakCheer(run, seed)).join(' ')), 0);
    }
  }
  for (const right of [0, 6, 12, 16, 19, 20]) {
    const { title, text } = recapCheer({ right, total: 20, longest: 5, voice: 'pidgin' });
    assert.ok(count(title + text) <= 1, title);
  }
  for (const sitting of [0, 1]) assert.equal(count(runView([...rights(4), { right: false }], 0, sitting).note), 0);
  for (const day of days) {
    for (const slot of ['morning', 'midday', 'afternoon', 'evening']) {
      const { title, body } = slotMessage(slot, { today: day, lastActivityDate: day, streak: 4, synced: {}, due: 9 });
      assert.equal(count(title + body), pidginDay(day, slot) ? 1 : 0);
    }
  }
});
