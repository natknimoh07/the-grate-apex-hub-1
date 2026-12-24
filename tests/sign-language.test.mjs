// Ghanaian Sign Language (HB1): both semesters hold the lessons the owner asked for, and every id is sound.
import assert from 'node:assert/strict';
import { it } from 'node:test';

const { SIGN_LESSONS, signLessonsOf, signLanguageCourses, signCourseLessons } = await import('@/data/sign-language');
const { isYoutubeId } = await import('@/data/apex-explained');
const { isLegacyLessonId } = await import('@/data/legacy-ids');
const { LEGACY_COURSES } = await import('@/data/legacy-study');

const numbers = (semester) => signLessonsOf(semester).filter((lesson) => lesson.part === 'Lessons').map((lesson) => Number(/^Lesson (\d+)/.exec(lesson.title)[1]));

it('Semester 1 has the basics and Lessons 1-10, Semester 2 has Lessons 11-20', () => {
  assert.deepEqual(numbers(1), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.deepEqual(numbers(2), [11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
  assert.deepEqual(signLessonsOf(1).slice(0, 3).map((lesson) => lesson.title), ['The Alphabet', 'Numerals 1 to 30', 'Finger Spelling Exercise']);
});

it('every lesson and video id is valid and used once, and completions are saved to the account', () => {
  const videos = SIGN_LESSONS.flatMap((lesson) => lesson.videos);
  assert.ok(videos.every((video) => isYoutubeId(video.id) && /^\d+:\d{2}$/.test(video.length)));
  assert.equal(new Set(videos.map((video) => video.id)).size, videos.length);
  assert.equal(new Set(SIGN_LESSONS.map((lesson) => lesson.id)).size, SIGN_LESSONS.length);
  for (const lesson of SIGN_LESSONS) assert.ok(isLegacyLessonId(lesson.id), lesson.id);
  for (const video of videos) if (video.words) assert.equal(new Set(video.words).size, video.words.length, video.id);
});

it('shows one course card in each HB1 semester only, apart from the courses with a question bank', () => {
  assert.deepEqual(signLanguageCourses({ classId: 'HB1', semester: 1 }).map((course) => course.id), ['gsl1']);
  assert.deepEqual(signLanguageCourses({ classId: 'HB1', semester: 2 }).map((course) => course.id), ['gsl2']);
  assert.deepEqual(signLanguageCourses({ classId: 'HB2', semester: 1 }), []);
  assert.deepEqual(signLanguageCourses(null), []);
  assert.equal(signCourseLessons('anatomy'), null);
  assert.ok(!LEGACY_COURSES.some((course) => course.id.startsWith('gsl')));
});

const { lessonSheet, spellingSheet, mixedSheet, drawSheet, MIXED_SIZE } = await import('@/data/sign-practice');
const byId = (id) => SIGN_LESSONS.find((lesson) => lesson.id === id);

it('practice sheets hold only what the lesson teaches', () => {
  assert.equal(lessonSheet(byId('gsl-31')).items.length, 26);
  assert.equal(lessonSheet(byId('gsl-32')).items.length, 30);
  assert.equal(lessonSheet(byId('gsl-04')), null, 'a lesson with no list has no sheet');
  for (const lesson of SIGN_LESSONS.filter((item) => item.part === 'Lessons')) {
    const words = lesson.videos.flatMap((video) => video.words ?? []);
    assert.deepEqual(lessonSheet(lesson)?.items ?? [], [...new Set(words)]);
    for (const word of spellingSheet(lesson)?.items ?? []) { assert.match(word, /^[A-Za-z]+$/); assert.ok(words.includes(word)); }
  }
  for (const word of spellingSheet(byId('gsl-33')).items) assert.match(word, /^[a-z]+$/);
});

it('mixed practice uses finished lessons only, without repeats, at most ten signs', () => {
  assert.equal(mixedSheet([]), null);
  assert.equal(mixedSheet([byId('gsl-04')]), null);
  const sheet = mixedSheet([byId('gsl-13'), byId('gsl-14')]);
  const drawn = drawSheet(sheet.items, MIXED_SIZE);
  assert.equal(drawn.length, MIXED_SIZE);
  assert.equal(new Set(drawn).size, MIXED_SIZE);
  assert.ok(drawn.every((word) => sheet.items.includes(word)));
  assert.equal(drawSheet(['a', 'b']).length, 2);
});

const { SIGN_PICTURES } = await import('@/data/sign-pictures');
const { DEAFNESS, exerciseQuestions, factQuestions, mixedPictureQuestions, pictureQuestions, sentenceQuestions, signPicture } = await import('@/data/sign-questions');
const { existsSync, readdirSync } = await import('node:fs');

const sound = (question) => {
  assert.equal(question.options.length, 4, question.id);
  assert.equal(new Set(question.options).size, 4, question.id);
  assert.ok(question.options.every((option) => option.trim()), question.id);
  assert.ok(question.answer >= 0 && question.answer < 4, question.id);
};

it('every drawing exists, belongs to a lesson, and its file name does not give the answer', () => {
  const used = new Set();
  for (const [id, rows] of Object.entries(SIGN_PICTURES)) {
    assert.ok(byId(id), id);
    assert.equal(new Set(rows.map((row) => row[1])).size, rows.length, `${id} names a sign twice`);
    for (const [picture] of rows) { assert.match(picture, /^\d+-r?\d+$/); assert.ok(existsSync(`public${signPicture(picture)}`), picture); used.add(`${picture}.png`); }
  }
  assert.deepEqual(readdirSync('public/figures/sign-language').filter((file) => !used.has(file)), []);
  for (const lesson of SIGN_LESSONS.filter((item) => item.part !== 'Exercises')) assert.ok(SIGN_PICTURES[lesson.id], lesson.id);
});

it('picture questions ask each sign once, with three other signs that do not look the same', () => {
  for (const [id, rows] of Object.entries(SIGN_PICTURES)) {
    const questions = pictureQuestions(id);
    assert.equal(questions.length, rows.length);
    for (const question of questions) { sound(question); assert.equal(question.options[question.answer], rows.find((row) => row[0] === question.picture)[1]); }
  }
  for (let round = 0; round < 40; round += 1) {
    for (const question of pictureQuestions('gsl-18')) if (question.options[question.answer] === 'With') assert.ok(!question.options.includes('Without'));
  }
  const mixed = mixedPictureQuestions(['gsl-07', 'gsl-15']);
  const names = mixed.map((question) => question.options[question.answer]);
  assert.equal(new Set(names).size, names.length);
});

it('each exercise video has the book’s questions with its printed key', () => {
  const counts = [41, 42, 43, 44, 45, 46, 47].map((n) => exerciseQuestions(`gsl-${n}`));
  assert.deepEqual(counts.map((questions) => questions.length), [10, 30, 30, 30, 30, 30, 30]);
  counts.flat().forEach(sound);
  assert.equal(counts[0][0].options[counts[0][0].answer], 'Thursday');
  assert.equal(counts[6][29].options[counts[6][29].answer], 'Buy different books for the students.');
  assert.deepEqual(exerciseQuestions('gsl-01'), []);
});

it('sentence and fact questions are sound, and the right answer is not the longest one too often', () => {
  const ids = [DEAFNESS, ...SIGN_LESSONS.map((lesson) => lesson.id)];
  ids.flatMap((id) => sentenceQuestions(id)).forEach(sound);
  const facts = ids.flatMap((id) => factQuestions(id));
  facts.forEach(sound);
  const longest = facts.filter((question) => {
    const others = Math.max(...question.options.filter((_, index) => index !== question.answer).map((option) => option.length));
    const right = question.options[question.answer].length;
    assert.ok(right < 1.5 * others || right - others < 8, `the right answer stands out: ${question.ask}`);
    return right > others;
  });
  assert.ok(longest.length / facts.length <= 0.15, `longest is right in ${longest.length} of ${facts.length}: ${longest.map((q) => q.ask).join(' | ')}`);
});
