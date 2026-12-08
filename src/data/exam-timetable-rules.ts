// Rules for the exam timetable (data in data/exam-timetables.ts). Pure, for tests:
// which class sees which papers, each paper's status, when the button hides and
// which reminders are due.
import { EXAM_TIMETABLES, type ExamClass, type ExamPaper, type ExamTimetable } from '@/data/exam-timetables';

/** After a class's last paper ends, the button stays this long. */
export const HIDE_AFTER_MS = 2 * 3_600_000;
/** Exam-day reminder: this hour on the morning of each exam day. */
export const MORNING_HOUR = 6;
/** The second reminder: this long before each paper starts. */
export const BEFORE_START_MS = 3_600_000;

export type PaperStatus = 'written' | 'now' | 'today' | 'next' | 'upcoming';
export type PaperWithStatus = { paper: ExamPaper; start: number; end: number; status: PaperStatus };

export function isExamClass(value: unknown): value is ExamClass {
  return value === 'HB1' || value === 'HB2';
}

export function activeTimetable(list: readonly ExamTimetable[] = EXAM_TIMETABLES): ExamTimetable | null {
  return list.find((item) => item.active) ?? null;
}

const at = (timetable: ExamTimetable, date: string, time: string) => Date.parse(`${date}T${time}:00${timetable.utcOffset}`);

export function paperStart(timetable: ExamTimetable, paper: ExamPaper) {
  return at(timetable, paper.date, paper.start);
}

/** A paper with no printed end time counts as ending at midnight that day. */
export function paperEnd(timetable: ExamTimetable, paper: ExamPaper) {
  return paper.end ? at(timetable, paper.date, paper.end) : at(timetable, paper.date, '23:59');
}

/** A class's papers in time order, each with its status at `now`. */
export function papersWithStatus(timetable: ExamTimetable, cls: ExamClass, now: number): PaperWithStatus[] {
  const list = [...(timetable.papers[cls] ?? [])]
    .map((paper) => ({ paper, start: paperStart(timetable, paper), end: paperEnd(timetable, paper) }))
    .sort((a, b) => a.start - b.start);
  const today = dayOf(timetable, now);
  let nextGiven = false;
  return list.map((item) => {
    let status: PaperStatus;
    if (now >= item.end) status = 'written';
    else if (now >= item.start) status = 'now';
    else if (item.paper.date === today) status = 'today';
    else if (!nextGiven && !list.some((other) => other.paper.date === today && now < other.end)) status = 'next';
    else status = 'upcoming';
    if (status !== 'written') nextGiven = true;
    return { ...item, status };
  });
}

/** The day ('YYYY-MM-DD') at `now` in the timetable's own time zone. */
export function dayOf(timetable: ExamTimetable, now: number) {
  const [sign, hours, minutes] = /^([+-])(\d\d):(\d\d)$/.exec(timetable.utcOffset)?.slice(1) ?? ['+', '00', '00'];
  const offset = (sign === '-' ? -1 : 1) * (Number(hours) * 60 + Number(minutes)) * 60_000;
  return new Date(now + offset).toISOString().slice(0, 10);
}

/** Whether the class has papers and its last one ended less than 2 hours ago. */
export function timetableVisible(timetable: ExamTimetable | null, cls: unknown, now: number): cls is ExamClass {
  if (!timetable || !isExamClass(cls)) return false;
  const papers = timetable.papers[cls] ?? [];
  if (papers.length === 0) return false;
  const lastEnd = Math.max(...papers.map((paper) => paperEnd(timetable, paper)));
  return now < lastEnd + HIDE_AFTER_MS;
}

/** '13:30' → '1:30pm' */
export function clockLabel(time: string) {
  const [h, m] = time.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')}${h < 12 ? 'am' : 'pm'}`;
}

export function timeLabel(paper: ExamPaper) {
  return paper.end ? `${clockLabel(paper.start)} – ${clockLabel(paper.end)}` : `${clockLabel(paper.start)} (end time not given)`;
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** '2026-12-09' → 'Wednesday 9 December' */
export function dayLabel(date: string) {
  const [y, m, d] = date.split('-').map(Number);
  return `${WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]} ${d} ${MONTHS[m - 1]}`;
}

export type ExamReminder = { id: string; title: string; body: string; at: number };

/**
 * Reminders due at `now` for a class: one on the morning of each exam day (from
 * 6:00 until that day's last paper ends) and one an hour before each paper (until
 * it starts). Ids are stable, so each is shown once (components/notifications.tsx).
 */
export function examReminders(timetable: ExamTimetable | null, cls: unknown, now: number): ExamReminder[] {
  if (!timetable || !isExamClass(cls)) return [];
  const papers = papersWithStatus(timetable, cls, now);
  const out: ExamReminder[] = [];
  for (const date of [...new Set(papers.map((item) => item.paper.date))]) {
    const day = papers.filter((item) => item.paper.date === date);
    const from = at(timetable, date, `${String(MORNING_HOUR).padStart(2, '0')}:00`);
    const until = Math.max(...day.map((item) => item.end));
    if (now < from || now >= until) continue;
    out.push({
      id: `exam:${timetable.id}:${cls}:${date}:morning`,
      title: day.length === 1 ? `Exam day: ${day[0].paper.course} at ${clockLabel(day[0].paper.start)}` : `Exam day: ${day.length} papers today`,
      body: `${day.map((item) => `${item.paper.course} (${item.paper.code}), ${timeLabel(item.paper)}, ${item.paper.venue}`).join(' · ')}. Bring your student ID card.`,
      at: from,
    });
  }
  for (const item of papers) {
    const from = item.start - BEFORE_START_MS;
    if (now < from || now >= item.start) continue;
    out.push({
      id: `exam:${timetable.id}:${cls}:${item.paper.id}:hour`,
      title: `${item.paper.course} starts in an hour`,
      body: `${item.paper.code}, ${timeLabel(item.paper)}, ${item.paper.venue}. Bring your student ID card and your own calculator.`,
      at: from,
    });
  }
  return out;
}
