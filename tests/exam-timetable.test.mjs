// The mid-semester exam timetable (data/exam-timetables.ts, rules in data/exam-timetable-rules.ts):
// only HB1 and HB2 see it, each sees only its own papers, papers are marked written /
// in progress / today / next by the clock, the button goes 2 hours after the last paper,
// and reminders come on exam mornings and an hour before each paper.
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { EXAM_TIMETABLES, MID_SEMESTER_DEC_2026 as T } from '../src/data/exam-timetables.ts';
import { activeTimetable, clockLabel, dayLabel, examReminders, papersWithStatus, timetableVisible } from '../src/data/exam-timetable-rules.ts';

const at = (text) => Date.parse(`${text}+00:00`);

test('every paper has a real date and times, ending after it starts', () => {
  for (const timetable of EXAM_TIMETABLES) {
    for (const cls of ['HB1', 'HB2']) {
      const ids = new Set();
      for (const paper of timetable.papers[cls]) {
        assert.ok(!ids.has(paper.id), `${cls} ${paper.id} is listed once`);
        ids.add(paper.id);
        assert.match(paper.date, /^\d{4}-\d{2}-\d{2}$/);
        assert.match(paper.start, /^\d{2}:\d{2}$/);
        assert.ok(!Number.isNaN(Date.parse(`${paper.date}T${paper.start}:00${timetable.utcOffset}`)), `${paper.id} start`);
        if (paper.end) assert.ok(paper.end > paper.start, `${paper.id} ends after it starts`);
        assert.ok(paper.venue && paper.course && paper.code);
      }
    }
  }
  assert.equal(activeTimetable(), T);
});

test('only HB1 and HB2 see it, until 2 hours after their own last paper', () => {
  const before = at('2026-12-08T12:00:00');
  for (const cls of ['HB3', 'MB1', undefined, null]) assert.equal(timetableVisible(T, cls, before), false);
  assert.equal(timetableVisible(T, 'HB1', before), true);
  assert.equal(timetableVisible(T, 'HB2', before), true);
  // HB1's last paper (Computer Appreciation) ends 15 Dec 19:45.
  assert.equal(timetableVisible(T, 'HB1', at('2026-12-15T21:44:00')), true);
  assert.equal(timetableVisible(T, 'HB1', at('2026-12-15T21:45:00')), false);
  // HB2's last paper (Anatomy, no end time) counts as ending at midnight.
  assert.equal(timetableVisible(T, 'HB2', at('2026-12-16T01:58:00')), true);
  assert.equal(timetableVisible(T, 'HB2', at('2026-12-16T02:00:00')), false);
  assert.equal(timetableVisible(null, 'HB1', before), false);
});

test('each class sees only its own papers', () => {
  const hb1 = papersWithStatus(T, 'HB1', 0).map((item) => item.paper.code);
  const hb2 = papersWithStatus(T, 'HB2', 0).map((item) => item.paper.code);
  assert.deepEqual(hb1, ['BIOL 151', 'ENGL 157', 'MATHS 157', 'SMS 151', 'MATHS 153', 'BIOL 157', 'DRS 159', 'CSM 177']);
  assert.deepEqual(hb2, ['SMS 273', 'SMS 265', 'SMS 251', 'SMS 251']);
});

test('papers are marked by the clock', () => {
  const statuses = (cls, text) => papersWithStatus(T, cls, at(text)).map((item) => item.status);
  // The day before: the first paper is next.
  assert.deepEqual(statuses('HB2', '2026-12-08T20:00:00'), ['next', 'upcoming', 'upcoming', 'upcoming']);
  // During Physiology: it is the highlighted one ("next" moves on once nothing is left today).
  assert.deepEqual(statuses('HB2', '2026-12-09T10:30:00'), ['now', 'upcoming', 'upcoming', 'upcoming']);
  // After it.
  assert.deepEqual(statuses('HB2', '2026-12-09T11:00:00'), ['written', 'next', 'upcoming', 'upcoming']);
  // Two HB1 papers on 10 Dec: both "today" in the morning, then written / today.
  assert.deepEqual(statuses('HB1', '2026-12-10T07:00:00').slice(0, 3), ['written', 'today', 'today']);
  assert.deepEqual(statuses('HB1', '2026-12-10T12:00:00').slice(0, 3), ['written', 'written', 'today']);
});

test('reminders: exam mornings and an hour before each paper, for the own class only', () => {
  const ids = (cls, text) => examReminders(T, cls, at(text)).map((item) => item.id);
  assert.deepEqual(ids('HB2', '2026-12-09T05:59:00'), []);
  assert.deepEqual(ids('HB2', '2026-12-09T06:00:00'), ['exam:mid-sem-2026-12:HB2:2026-12-09:morning']);
  assert.deepEqual(ids('HB2', '2026-12-09T09:00:00'), ['exam:mid-sem-2026-12:HB2:2026-12-09:morning', 'exam:mid-sem-2026-12:HB2:sms273:hour']);
  assert.deepEqual(ids('HB2', '2026-12-09T11:00:00'), []);
  // No HB2 paper on 10 Dec: nothing that day.
  assert.deepEqual(ids('HB2', '2026-12-10T09:00:00'), []);
  // HB1 has two papers on 10 Dec: one morning reminder naming both.
  const morning = examReminders(T, 'HB1', at('2026-12-10T06:30:00'));
  assert.equal(morning.length, 1);
  assert.equal(morning[0].title, 'Exam day: 2 papers today');
  assert.match(morning[0].body, /Communication Skills .*Algebra/);
  assert.deepEqual(ids('HB3', '2026-12-09T09:00:00'), []);
});

test('labels', () => {
  assert.equal(clockLabel('09:45'), '9:45am');
  assert.equal(clockLabel('12:45'), '12:45pm');
  assert.equal(clockLabel('18:45'), '6:45pm');
  assert.equal(dayLabel('2026-12-09'), 'Wednesday 9 December');
  assert.equal(dayLabel('2026-12-15'), 'Tuesday 15 December');
});
