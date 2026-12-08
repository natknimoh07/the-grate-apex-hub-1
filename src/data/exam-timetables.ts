// Exam timetables for the Study page's "Mid-Sem Timetable" button
// (owner, 2026-12-08). Edit this file to change a paper or add a new timetable;
// the rules that use it are in data/exam-timetable-rules.ts.
//
// Only HB1 and HB2 papers are kept. Each paper's date and times are exactly as
// printed (24-hour clock, Ghana time, UTC+0). A paper with no end time printed
// has no `end`: it counts as written at the end of its day.
//
// Reuse for the end-of-semester exams: add a new timetable below with its own id,
// set `active: true` on it and `false` on this one. Nothing is shown once a
// class's last paper has ended (plus 2 hours), so an old timetable can stay here.

export type ExamClass = 'HB1' | 'HB2';

export type ExamPaper = {
  /** Stable id: reminders already shown are remembered by it. */
  id: string;
  course: string;
  code: string;
  /** 'YYYY-MM-DD' */
  date: string;
  /** 'HH:MM', 24-hour clock */
  start: string;
  end?: string;
  venue: string;
  note?: string;
};

export type ExamTimetable = {
  id: string;
  title: string;
  /** Shown under the title, e.g. the dates. */
  period: string;
  /** Only the first active timetable is used. */
  active: boolean;
  /** The time zone the times are printed in ('+00:00' for Ghana). */
  utcOffset: string;
  papers: Record<ExamClass, ExamPaper[]>;
  /** Venue key and reminders from the timetable itself. */
  notes: string[];
};

const LECTURE_ROOMS = 'BSF-1, BTF-1, BTF-2';

// "FINAL FINAL FINAL First Semester Mid Semester Exams Timetable DEC 2026.pdf"
// (KNUST School of Medical Sciences, 9–15 December 2026).
export const MID_SEMESTER_DEC_2026: ExamTimetable = {
  id: 'mid-sem-2026-12',
  title: 'Mid-Semester Exams',
  period: '9–15 December 2026',
  active: true,
  utcOffset: '+00:00',
  papers: {
    HB1: [
      { id: 'biol151', course: 'Cell Structure', code: 'BIOL 151', date: '2026-12-09', start: '11:45', end: '12:45', venue: LECTURE_ROOMS },
      { id: 'engl157', course: 'Communication Skills', code: 'ENGL 157', date: '2026-12-10', start: '09:45', end: '10:45', venue: 'Computer Lab' },
      { id: 'maths157', course: 'Algebra', code: 'MATHS 157', date: '2026-12-10', start: '14:45', end: '15:45', venue: 'Computer Lab' },
      { id: 'sms151', course: 'Basic Medical Chemistry', code: 'SMS 151', date: '2026-12-11', start: '08:15', end: '09:15', venue: LECTURE_ROOMS },
      {
        id: 'maths153', course: 'Statistical Methods', code: 'MATHS 153', date: '2026-12-11', start: '11:15', end: '12:15', venue: 'Computer Lab',
        note: 'The timetable prints “11:15pm–12:15pm”; 11:15am is meant. Check with your class rep.',
      },
      { id: 'biol157', course: 'Biological Chemistry', code: 'BIOL 157', date: '2026-12-14', start: '13:30', end: '14:30', venue: LECTURE_ROOMS },
      { id: 'drs159', course: 'Ghanaian Sign Language', code: 'DRS 159', date: '2026-12-15', start: '17:15', end: '18:15', venue: 'Computer Lab' },
      { id: 'csm177', course: 'Computer Appreciation', code: 'CSM 177', date: '2026-12-15', start: '18:45', end: '19:45', venue: 'Computer Lab' },
    ],
    HB2: [
      { id: 'sms273', course: 'Physiology', code: 'SMS 273', date: '2026-12-09', start: '10:00', end: '11:00', venue: LECTURE_ROOMS },
      { id: 'sms265', course: 'Biochemistry', code: 'SMS 265', date: '2026-12-11', start: '13:30', end: '14:30', venue: LECTURE_ROOMS },
      { id: 'sms251-1', course: 'Anatomy', code: 'SMS 251', date: '2026-12-14', start: '08:00', end: '17:00', venue: 'Dissection Hall' },
      { id: 'sms251-2', course: 'Anatomy', code: 'SMS 251', date: '2026-12-15', start: '10:00', venue: 'Dissection Hall', note: 'No end time is printed on the timetable.' },
    ],
  },
  notes: [
    'All exams are at the Boadi KSMD Building, Block B (Boadi New Site), unless stated otherwise.',
    'BSF-1: Lecture Room 1, second floor. BTF-1: Lecture Room 2, third floor. BTF-2: Lecture Room 3, third floor.',
    'Bring your student ID card: without it you will not be allowed into the exam hall.',
    'Bring your own pens, pencils, eraser and scientific calculator: no sharing is allowed.',
    'Do not talk to other candidates in the exam room, only to the invigilator.',
    'Switch off your phone and other devices and leave them in your bag where the invigilator shows you. Programmable calculators, scanners and phones found on you will be taken.',
  ],
};

export const EXAM_TIMETABLES: readonly ExamTimetable[] = [MID_SEMESTER_DEC_2026];
