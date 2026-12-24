// Ghanaian Sign Language for HB1 (owner, 2026-12-24): video lessons by Richard Adade on the
// YouTube channel RichmousClasses. Semester 1 has the basics (alphabet, numerals, finger
// spelling) and Lessons 1-10; Semester 2 has Lessons 11-20. Page: /learn/sign-language.
//
// The videos play in YouTube's own player and are credited to the channel. `words` are the
// signs the teacher lists in the video's own description (never guessed); `more` means the
// list we could read was cut short. Questions come from the course book and slides the owner gave
// (data/sign-questions.ts, data/sign-pictures.ts); practice sheets from the lesson's own signs
// (data/sign-practice.ts). They are not in a course question bank.
//
// Lesson ids are `gsl-<two digits>` so their completions are saved like the other HB1 lessons
// (data/legacy-ids.ts). Never change an id: progress is kept by it.
import type { ClassSelection } from '@/data/class-curriculum';
import type { LegacyCourse } from '@/data/legacy-study';

export const SIGN_LANGUAGE_CHANNEL = { name: 'RichmousClasses', teacher: 'Richard Adade', url: 'https://www.youtube.com/@richmousclasses' } as const;

export type SignVideo = { id: string; length: string; label?: string; about?: string; words?: readonly string[]; more?: true };
export type SignLesson = { id: string; semester: 1 | 2; part: 'The basics' | 'Lessons' | 'Exercises'; title: string; videos: readonly SignVideo[] };

const list = (words: string) => words.split(',').map((word) => word.trim());

export const SIGN_LESSONS: readonly SignLesson[] = [
  { id: 'gsl-31', semester: 1, part: 'The basics', title: 'The Alphabet', videos: [{ id: 'U-fpMtYoryc', length: '14:01', about: 'How to sign each letter of the alphabet.' }] },
  { id: 'gsl-32', semester: 1, part: 'The basics', title: 'Numerals 1 to 30', videos: [{ id: 'LZp6UVugJok', length: '7:07', about: 'How to sign the numbers 1 to 30.' }] },
  { id: 'gsl-33', semester: 1, part: 'The basics', title: 'Finger Spelling Exercise', videos: [{ id: 'pvZ6nzYSTkk', length: '5:42', about: 'Practise reading words spelled on the fingers. Learn the alphabet first.' }] },
  { id: 'gsl-01', semester: 1, part: 'Lessons', title: 'Lesson 1: Pronouns, Greetings and Days', videos: [{ id: 'IKu_VAvAM8Y', length: '13:16', about: 'Personal pronouns with the index finger, possessives with the flat hand, basic greetings and the days of the week.' }] },
  { id: 'gsl-02', semester: 1, part: 'Lessons', title: 'Lesson 2', videos: [{ id: '0AMTzYVWoc8', length: '19:26', about: 'Starts with personal pronouns, signed with the index finger.' }] },
  { id: 'gsl-03', semester: 1, part: 'Lessons', title: 'Lesson 3: Questions and Colours', videos: [{ id: 'xpAWKrvMIp0', length: '14:43', words: list('who, where, why, what, which, when, how, yes, no, fine, deaf, speak/hear, name, like, sign, language, will, meet, nice, tell, colour, black, white, red, blue, yellow, brown, green, orange, today, tomorrow, yesterday') }] },
  { id: 'gsl-04', semester: 1, part: 'Lessons', title: 'Lesson 4', videos: [{ id: 'Q3U-PmNLVRk', length: '16:01' }] },
  { id: 'gsl-05', semester: 1, part: 'Lessons', title: 'Lesson 5', videos: [
    { id: 'pp3TUyyX0U4', length: '18:51', words: list('not, start, never, all, know'), more: true },
    { id: 'u5zyV_bwOW0', length: '19:27', label: 'Newer Lesson 5' },
  ] },
  { id: 'gsl-06', semester: 1, part: 'Lessons', title: 'Lesson 6: The Body and Illness', videos: [
    { id: '6lq0kpICjo8', length: '16:04', words: list('bath, blood, body, health, breast, cold, cough, dead, hospital, clinic, dizzy, injection, HIV, operation/surgery, pain, sick, malaria, intercourse (sex), sleep, smell, taste, prevent, pregnant, abortion') },
    { id: 'Ye2LMqOPoCA', length: '26:20', label: 'Newer Lesson 6' },
  ] },
  { id: 'gsl-07', semester: 1, part: 'Lessons', title: 'Lesson 7', videos: [
    { id: 'LdCIW_w_X_w', length: '10:07' },
    { id: '32Vxyub5lIk', length: '19:07', label: 'Newer Lesson 7', words: list('fruit, tomato, vegetables, carrot'), more: true },
  ] },
  { id: 'gsl-08', semester: 1, part: 'Lessons', title: 'Lesson 8: Time', videos: [
    { id: 'yawLLeJublc', length: '16:34', words: list('time, hours, minute, seconds, week, month, year, now/present, past, future, last week, last month, last year, than, keep, visit, understand, church, play, get/receive, long, clear/obvious, fingerspell, add, late, early') },
    { id: 'drqNcxGhMVo', length: '24:40', label: 'Newer Lesson 8' },
  ] },
  { id: 'gsl-09', semester: 1, part: 'Lessons', title: 'Lesson 9: Position and Everyday Words', videos: [{ id: '0o-HdlYJUcQ', length: '14:09', words: list('wait, talk, always, help, idea, stop, on, in, out, under, toilet/washroom, for, because, and, about, after, before, send, call, put, take, give, same/alike, different, dirty, improve, decline, accept') }] },
  { id: 'gsl-10', semester: 1, part: 'Lessons', title: 'Lesson 10', videos: [{ id: 'jQB0ol2hfk0', length: '12:30', words: list('group, can’t, make, with'), more: true }] },
  // The teacher's own exercises ("GSL Exercise 1 new" to 7). They are matched to the book's exercises by number.
  { id: 'gsl-41', semester: 1, part: 'Exercises', title: 'Exercise 1', videos: [{ id: '2vstsNUxRfs', length: '2:44' }] },
  { id: 'gsl-42', semester: 1, part: 'Exercises', title: 'Exercise 2', videos: [{ id: 'l48_Ahcy7k8', length: '5:03' }] },
  { id: 'gsl-43', semester: 1, part: 'Exercises', title: 'Exercise 3', videos: [{ id: 'QGLYMyaoU88', length: '6:07' }] },
  { id: 'gsl-44', semester: 1, part: 'Exercises', title: 'Exercise 4', videos: [{ id: '9nSlAVvAgLc', length: '6:55' }] },
  { id: 'gsl-45', semester: 1, part: 'Exercises', title: 'Exercise 5', videos: [{ id: 'kIVKDssjU5E', length: '6:02' }] },
  { id: 'gsl-46', semester: 1, part: 'Exercises', title: 'Exercise 6', videos: [{ id: 'EFqBiDAulSM', length: '7:14' }] },
  { id: 'gsl-47', semester: 1, part: 'Exercises', title: 'Exercise 7', videos: [{ id: 'Joj0ezKqFjw', length: '7:09' }] },

  { id: 'gsl-11', semester: 2, part: 'Lessons', title: 'Lesson 11: Thought, Emotions and Ideas I', videos: [{ id: 'N5YY9ZxzqVI', length: '13:17', words: list('afraid, agree, aim/objective, doesn’t matter, analyse, arrogant/proud, attention, boasting, burden, responsibility, compare, conflict, confuse, cry, deceive, disappoint, dream, interest, emotion, jealous, evaluate, forget, experience, funny, foolish, feel, favourite, guess, heart') }] },
  { id: 'gsl-12', semester: 2, part: 'Lessons', title: 'Lesson 12: Thought, Emotions and Ideas II', videos: [{ id: '0Np-SgN12HQ', length: '24:00' }] },
  { id: 'gsl-13', semester: 2, part: 'Lessons', title: 'Lesson 13: Health I', videos: [{ id: 'GuJydepjaRg', length: '19:59', words: list('bone, vagina, penis, breastfeed, sore, TB, transmit, wheelchair, condom, cancer, diarrhoea, disabled, emergency, insurance, kill, laboratory, hospitalised/lie down, pill, rehabilitation, malaria, menses, poison, sperm, temperature, germs/virus, smoking, health, human') }] },
  { id: 'gsl-14', semester: 2, part: 'Lessons', title: 'Lesson 14: Health II', videos: [{ id: 'd2nkwNKDEG0', length: '14:11', words: list('danger/risk, wash, spread, grow, hand sanitiser, mask, soap, breath, sweat, Covid-19, vomit, mouth, eye, ear, nose, tongue, teeth, stomach, toothbrush, touch') }] },
  { id: 'gsl-15', semester: 2, part: 'Lessons', title: 'Lesson 15: Food', videos: [{ id: 'Qy_QJyXq31k', length: '22:30', words: list('onion, tomato, okro, pear, kenkey'), more: true }] },
  { id: 'gsl-16', semester: 2, part: 'Lessons', title: 'Lesson 16: Actions I', videos: [{ id: '5b-BUf2YjAo', length: '16:26' }] },
  { id: 'gsl-17', semester: 2, part: 'Lessons', title: 'Lesson 17: Actions II', videos: [{ id: '-GpCs_Prpcg', length: '19:43', words: list('forgive/excuse, fall, cause, protect, hide, hurry, introduce, laugh, lead, line up/queue, match, arrange, postpone, praise, applaud, clap, prevent, propose/suggest/offer, push, reject, punish, safe, free, service, show, stay, apply, volunteer, steal, stuck, supervise, run, support, use, warn, welcome/invite, any/another/other, join') }] },
  { id: 'gsl-18', semester: 2, part: 'Lessons', title: 'Lesson 18: Opposites and Questions', videos: [{ id: '3csiGJ_EFMI', length: '16:43' }] },
  { id: 'gsl-19', semester: 2, part: 'Lessons', title: 'Lesson 19: Animals, Nature and Science', videos: [{ id: '337n00d3g5w', length: '22:17', words: list('animal, butterfly, insect, cat, chicken, earth, electricity, environment'), more: true }] },
  { id: 'gsl-20', semester: 2, part: 'Lessons', title: 'Lesson 20: Money and Quality', videos: [{ id: 'iZwHlTprPPo', length: '20:10' }] },
];

/** The two course cards on Study. They are not in LEGACY_COURSES, which are courses with a question bank. */
export const SIGN_LANGUAGE_COURSES: readonly LegacyCourse[] = [
  { id: 'gsl1', name: 'Ghanaian Sign Language', icon: '🤟', desc: 'The alphabet, numbers and finger spelling, then video Lessons 1 to 10.', classId: 'HB1', semester: 1, gradient: ['#0891b2', '#155e75'] },
  { id: 'gsl2', name: 'Ghanaian Sign Language', icon: '🤟', desc: 'Video Lessons 11 to 20: feelings, health, food, actions and money.', classId: 'HB1', semester: 2, gradient: ['#0891b2', '#155e75'] },
];

export const signLessonsOf = (semester: 1 | 2) => SIGN_LESSONS.filter((lesson) => lesson.semester === semester);
export const signLesson = (id: string | undefined) => SIGN_LESSONS.find((lesson) => lesson.id === id);

export const signLanguageCourses = (selection: ClassSelection | null | undefined): LegacyCourse[] =>
  SIGN_LANGUAGE_COURSES.filter((course) => course.classId === selection?.classId && course.semester === selection.semester);

/** A sign language course's lessons; null for any other course. */
export function signCourseLessons(courseId: string): SignLesson[] | null {
  const course = SIGN_LANGUAGE_COURSES.find((item) => item.id === courseId);
  return course ? signLessonsOf(course.semester) : null;
}
