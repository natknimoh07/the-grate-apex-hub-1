import type { Href } from 'expo-router';

import { examQuery, type ExamSettings } from '@/data/exam-practice-rules';
import type { SubjectId } from '@/data/lesson-types';

// Every learning URL in the app is built here.
//
// IDs are always URL-encoded, and a missing ID never produces a broken
// link such as "/learn/lesson?lesson=undefined": the builder falls back
// to a safe parent page instead (and warns in development). Screens must
// not assemble learning URLs by hand.

function enc(value: string) {
  return encodeURIComponent(value);
}

function valid(id: string | null | undefined): id is string {
  return typeof id === 'string' && id.trim() !== '' && id !== 'undefined' && id !== 'null';
}

function fallback(kind: string, href: string): Href {
  if (typeof __DEV__ !== 'undefined' && __DEV__) {
    console.warn(`routes.${kind}: missing id — falling back to ${href}`);
  }
  return href as Href;
}

function query(params: Record<string, string | number | boolean | undefined | null>) {
  const parts = Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== null && value !== false && value !== '')
    .map(([key, value]) => `${enc(key)}=${enc(String(value))}`);
  return parts.length ? `?${parts.join('&')}` : '';
}

/** A link that opens one thing on a page (`?open=`, `?part=`, `?section=`), made to work again the next time it is pressed. */
export function freshLink(href: string): Href {
  return (/[?&](part|section|open|battle)=/.test(href) && !/[?&]t=/.test(href) ? `${href}&t=${Date.now()}` : href) as Href;
}

export const routes = {
  home: () => '/' as Href,
  onboarding: (options: { replay?: boolean } = {}) => `/onboarding${query({ replay: options.replay ? 1 : undefined })}` as Href,
  classSelection: () => '/class-selection' as Href,
  learn: () => '/learn' as Href,
  learnEnvironment: (selection: { classId: string; semester: number }) =>
    `/learn${query({ viewClass: selection.classId, viewSemester: selection.semester })}` as Href,
  /** Settings, opened on one section (data/settings-sections.ts). */
  settings: (section: string, edit?: 'name') => `/settings${query({ section, edit, t: Date.now() })}` as Href,
  progress: () => '/progress' as Href,
  explore: () => '/explore' as Href,

  subject: (subject: SubjectId, selection?: { classId: string; semester: number }) =>
    `/learn/${subject}${query({ viewClass: selection?.classId, viewSemester: selection?.semester })}` as Href,

  /** A learner's profile (your own goes to You). */
  profile: (userId: string | null | undefined) => (valid(userId) ? (('/social/person' + query({ user: userId })) as Href) : ('/profile' as Href)),

  // The original app's courses (HB1), studied in this app (data/legacy-study.ts).
  legacyCourse: (courseId: string | null | undefined, selection?: { classId: string; semester: number }) =>
    valid(courseId)
      ? (`/learn/hb-course${query({ course: courseId, viewClass: selection?.classId, viewSemester: selection?.semester })}` as Href)
      : fallback('legacyCourse', '/learn'),
  /** One lesson's simulation on its own page (Physiology → Simulations tab). */
  simulation: (lessonId: string | null | undefined) =>
    valid(lessonId) ? (`/learn/simulation${query({ lesson: lessonId })}` as Href) : fallback('simulation', '/learn'),
  /** Every Physiology simulation, with the ones to come back to first. */
  simulations: () => '/learn/physiology?tab=simulations' as Href,
  legacyLesson: (lessonId: string | null | undefined, section?: number, tab?: 'cards' | 'glossary' | 'learn' | 'lamla' | 'practice') =>
    valid(lessonId) ? (`/learn/hb-lesson${query({ lesson: lessonId, section, tab, t: tab === 'learn' ? Date.now() : undefined })}` as Href) : fallback('legacyLesson', '/learn'),
  /** Apex High Yield: past and predicted papers, all of a class's courses or one of them. */
  highYield: (courseId?: string, view?: 'paper') => (courseId ? `/learn/high-yield${query({ course: courseId, view })}` : '/learn/past-questions') as Href,
  legacyPractice: (options: {
    course: string; lesson?: string; lessonCount?: number; lessonSource?: 'app' | 'past'; set?: string; setCount?: number | 'all'; pastTopic?: string; pastTopicCount?: number; apex?: boolean; review?: 'due' | 'missed';
    exam?: boolean; mock?: number; paper?: string; drill?: boolean; prepost?: 'pre' | 'post';
    custom?: { lessons: string[]; sets: string[]; topics?: string[]; count: number; seconds?: number; feedback: 'instant' | 'submit' };
  }) =>
    valid(options.course)
      ? (`/learn/hb-practice${query({
          course: options.course, lesson: options.lesson, lcount: options.lessonCount || undefined, lsrc: options.lessonSource, set: options.set, scount: options.setCount || undefined, ptopic: options.pastTopic, pcount: options.pastTopicCount || undefined, apex: options.apex ? 1 : undefined, review: options.review,
          exam: options.exam ? 1 : undefined, mock: options.mock, paper: options.paper, drill: options.drill ? 1 : undefined, prepost: options.prepost,
          custom: options.custom ? 1 : undefined, lessons: options.custom?.lessons.join(',') || undefined, sets: options.custom?.sets.join(',') || undefined,
          ptopics: options.custom?.topics?.join(',') || undefined,
          count: options.custom?.count, seconds: options.custom?.seconds, feedback: options.custom ? options.custom.feedback : undefined,
          attempt: Date.now(),
        })}` as Href)
      : fallback('legacyPractice', '/learn'),

  course: (courseId: string | null | undefined) =>
    valid(courseId) ? (`/learn/course${query({ course: courseId })}` as Href) : fallback('course', '/learn'),

  topic: (topicId: string | null | undefined) =>
    valid(topicId) ? (`/learn/topic${query({ topic: topicId })}` as Href) : fallback('topic', '/learn'),

  /** Learn by answering for the whole topic; `again` starts a finished topic from the beginning. */
  topicLearn: (topicId: string | null | undefined, options: { again?: boolean } = {}) =>
    valid(topicId) ? (`/learn/topic-learn${query({ topic: topicId, again: options.again ? 1 : undefined })}` as Href) : fallback('topicLearn', '/learn'),
  topicSummary: (topicId: string | null | undefined) =>
    valid(topicId) ? (`/learn/topic-summary${query({ topic: topicId })}` as Href) : fallback('topicSummary', '/learn'),

  // A "learn" link carries `t` so it always opens: the tab keeps the last page mounted, and the same
  // address again did nothing. The new page resumes from the saved place.
  lesson: (lessonId: string | null | undefined, options: { layer?: 'learn' | 'read' | 'summary'; restart?: boolean } = {}) =>
    valid(lessonId)
      ? (`/learn/lesson${query({ lesson: lessonId, layer: options.layer, restart: options.restart ? 1 : undefined, t: options.restart || options.layer === 'learn' ? Date.now() : undefined })}` as Href)
      : fallback('lesson', '/learn'),

  lessonQuiz: (lessonId: string | null | undefined, options: { masteryCheck?: boolean } = {}) =>
    valid(lessonId)
      ? (`/learn/quiz${query({ lesson: lessonId, masteryCheck: options.masteryCheck ? 'true' : undefined, attempt: Date.now() })}` as Href)
      : fallback('lessonQuiz', '/learn'),

  topicQuiz: (topicId: string | null | undefined) =>
    valid(topicId)
      ? (`/learn/quiz${query({ topic: topicId, attempt: Date.now() })}` as Href)
      : fallback('topicQuiz', '/learn'),

  /** One of the team's short videos on its own page, open to everyone (app/watch.tsx). */
  teamVideo: (video: string) => `/watch${query({ v: video })}` as Href,
  practice: (questionIds: string[], from: { lessonId?: string; topicId?: string } = {}) =>
    questionIds.length > 0
      ? (`/learn/quiz${query({
          practice: questionIds.join(','),
          lesson: valid(from.lessonId) ? from.lessonId : undefined,
          topic: valid(from.topicId) ? from.topicId : undefined,
          attempt: Date.now(),
        })}` as Href)
      : fallback('practice', '/learn'),

  customQuizBuilder: () => '/learn/custom-quiz' as Href,

  customQuiz: (options: { lessonIds: string[]; pastTopicIds?: string[]; size: number; feedback: 'instant' | 'submit'; secondsPerQuestion?: number }) =>
    options.lessonIds.length > 0 || (options.pastTopicIds?.length ?? 0) > 0
      ? (`/learn/quiz${query({
          custom: 1,
          lessons: options.lessonIds.join(',') || undefined,
          past: options.pastTopicIds?.join(',') || undefined,
          size: options.size,
          feedback: options.feedback,
          seconds: options.secondsPerQuestion,
          attempt: Date.now(),
        })}` as Href)
      : fallback('customQuiz', '/learn/custom-quiz'),

  /** A mock exam, spotter or "Your weakest 20" (data/exam-practice-rules.ts); the weakest 20 also needs its question ids. */
  exam: (exam: ExamSettings, questionIds: string[] = []) =>
    `/learn/quiz${query({ ...examQuery(exam), practice: questionIds.join(',') || undefined, attempt: Date.now() })}` as Href,
  mockExamBuilder: () => '/learn/mock-exam' as Href,
  scheduledMocks: () => '/learn/mocks' as Href,
  scheduledMock: (mockId: string) => `/learn/mock-session${query({ mock: /^[a-z0-9-]+$/.test(mockId) ? mockId : undefined })}` as Href,
  spotterBuilder: () => '/learn/spotter' as Href,
  /** Ghanaian Sign Language, HB1 (data/sign-language.ts): a semester's list, and one lesson's own page. */
  signLanguage: (semester: 1 | 2) => `/learn/sign-language${query({ semester })}` as Href,
  signLesson: (lessonId: string) => `/learn/sign-lesson${query({ lesson: lessonId })}` as Href,
  /** The video library (data/video-library.ts) and one video's own page. */
  videos: (tab?: 'ours' | 'teachers') => `/explore/videos${query({ tab })}` as Href,
  /** A lesson's own videos page. With a video it starts playing; without one the first waits for a tap. */
  lessonVideos: (lessonId: string, videoId?: string) => `/learn/lesson-videos${query({ lesson: lessonId, v: videoId })}` as Href,
  watch: (videoId: string) => `/explore/watch${query({ v: videoId })}` as Href,
  focusTimer: () => '/learn/focus' as Href,
  /** "Label a diagram": a lecture diagram to label (2026-10-28). */
  labelDiagram: () => '/learn/label' as Href,
  /** Micrograph drills (2026-12-23): the Microanatomy half of the drills page, optionally on one set (`epithelium`…) or topic. */
  micrographDrills: (scope?: string | null) => `/learn/anatomy-drills${query({ part: 'micro', set: valid(scope) ? scope : undefined })}` as Href,
  /** Anatomy drills (2026-10-28): layers, cases and why cards, optionally opened on one topic. */
  /** "Why is it there?" ("Why does it happen?" for Embryology) by itself (owner, 2026-12-24). */
  anatomyWhy: (topicId: string) => `/learn/anatomy-drills${query({ topic: valid(topicId) ? topicId : undefined, view: 'why' })}` as Href,
  anatomyDrills: (topicId?: string | null) => `/learn/anatomy-drills${query({ topic: valid(topicId) ? topicId : undefined })}` as Href,

  results: (attemptId: string | null | undefined) =>
    valid(attemptId) ? (`/learn/results${query({ attempt: attemptId })}` as Href) : fallback('results', '/progress'),

  review: (
    options: { topicId?: string; courseId?: string; lessonId?: string; focus?: 'mixed' | 'due' | 'weak'; size?: number } = {}
  ) =>
    `/learn/review${query({
      topic: valid(options.topicId) ? options.topicId : undefined,
      course: valid(options.courseId) ? options.courseId : undefined,
      lesson: valid(options.lessonId) ? options.lessonId : undefined,
      focus: options.focus,
      size: options.size,
      t: Date.now(),
    })}` as Href,

  apex: (courseId?: string | null) =>
    `/learn/apex${query({ course: valid(courseId) ? courseId : undefined })}` as Href,

  liveQuiz: (code?: string | null) =>
    `/live${query({ code: valid(code) ? code : undefined })}` as Href,

  liveQuizHost: (code?: string | null) =>
    `/live/host${query({ code: valid(code) ? code : undefined })}` as Href,

  liveQuizHistory: (code?: string | null) =>
    `/live/history${query({ code: valid(code) ? code : undefined })}` as Href,
};

// Reads one string value from an expo-router search param.
export function param(value: string | string[] | undefined): string | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  return valid(raw) ? raw : undefined;
}
