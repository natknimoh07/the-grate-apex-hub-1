// The original app's courses (HB1 Semester 1 and Semester 2), studied inside
// this app. Courses are kept exactly as the original app had them: a subject
// that appears in two classes (e.g. Biochemistry in HB1 S2 and HB2 S1) is two
// different courses with different content — never merged.
//
//   Lessons    read from the shared database, as the original app does:
//              lessons (titles, sections), lessonContent (the body — only for
//              the student's own class, by the deployed rules), lessonImages.
//   Questions  the original question banks, exported to public/curriculum/
//              (scripts/legacy-curriculum/export-banks.mjs), loaded on demand.
//   Progress   the original app's section counts (progress/{uid}.lessons) are
//              read, never rewritten; sections read here are kept on the device
//              and a finished lesson is recorded as a completion.
import { SITE_BASE } from '@/lib/live-site';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { easyLesson, loadEasyParagraphs } from '@/data/easy-reading';
import { easyReadingOn } from '@/data/settings';
import { collection, doc, getDoc, getDocs } from 'firebase/firestore';

import type { ClassSelection } from '@/data/class-curriculum';
import { auth, db } from '@/lib/firebase';
import { answerOrFallback, waitAtMost } from '@/lib/slow-fallback';
import { isOffline, offlineSupported, readOffline, readSavedFile, writeOffline } from '@/lib/offline-study';
import { type BankQuestion } from '@/data/legacy-questions';
import { HB2_COURSES, hb2Course, hb2LessonById, hb2Lessons, hb2Sets, lessonBody } from '@/data/hb2-study';
import type { SubjectId } from '@/data/lesson-types';

// The HB1 lessons written in the app (~4 MB of text, 150 files) are only needed once an HB1 course
// or lesson is opened, so they are a separate downloaded chunk instead of part of the start-up
// script (owner, 2026-12-05: the whole app was slow to start). Opening an HB1 course list loads it, so
// Settings → Offline study (which loads every lesson) fetches it too, and the service worker keeps it
// like the other scripts.
const loadHb1Lessons = () => import('@/data/hb1-lessons');

export { buildPractice, parseRich, plainText, toQuestion, type BankQuestion, type Run } from '@/data/legacy-questions';

/** A course: the original app's (HB1), or an HB2 course built from this app's lessons (`subject` set; data/hb2-study.ts). */
export type LegacyCourse = { id: string; name: string; icon: string; desc: string; classId: 'HB1' | 'HB2' | 'HB3'; semester: 1 | 2; gradient: readonly [string, string]; subject?: SubjectId };

// From old-reference/src/data/catalog.ts and access.json (and the course colours of the original Study screen).
export const LEGACY_COURSES: readonly LegacyCourse[] = [
  { id: 'biolchem', name: 'Biological Chemistry', icon: '⚗️', desc: 'Elements, bonds, carbohydrates, nucleic acids, proteins, enzymes, metabolism and lipids.', classId: 'HB1', semester: 1, gradient: ['#14b8a6', '#0f766e'] },
  { id: 'medgen', name: 'Basic Medical Genetics', icon: '🧬', desc: 'Cells, chromosomes, inheritance, molecular genetics and gene regulation.', classId: 'HB1', semester: 1, gradient: ['#ec4899', '#be185d'] },
  { id: 'cellstruct', name: 'Cell Structure', icon: '🔬', desc: 'Microscopy, prokaryotes vs eukaryotes, organelles and the plasma membrane.', classId: 'HB1', semester: 1, gradient: ['#06b6d4', '#0e7490'] },
  { id: 'bmc', name: 'Basic Medical Chemistry', icon: '🧫', desc: 'Organic chemistry for medicine: amines, alcohols, acids, aromatics, alkenes.', classId: 'HB1', semester: 1, gradient: ['#84cc16', '#4d7c0f'] },
  { id: 'algebra', name: 'Algebra', icon: '➗', desc: 'Sets, equations, logs, sequences, trigonometry, matrices, calculus.', classId: 'HB1', semester: 1, gradient: ['#6366f1', '#4338ca'] },
  { id: 'stats', name: 'Statistical Methods', icon: '📊', desc: 'Descriptive statistics, probability and distributions.', classId: 'HB1', semester: 1, gradient: ['#8b5cf6', '#6d28d9'] },
  { id: 'commskills', name: 'Communication Skills', icon: '🗣️', desc: 'Grammar, punctuation, concord, sentences and clear communication.', classId: 'HB1', semester: 1, gradient: ['#f97316', '#c2410c'] },
  { id: 'compapp', name: 'Computer Appreciation', icon: '💻', desc: 'Excel and PowerPoint skills for coursework and presentations.', classId: 'HB1', semester: 1, gradient: ['#0ea5e9', '#0369a1'] },
  { id: 'biochemistry', name: 'Biochemistry', icon: '🧪', desc: 'Metabolism, enzymes, and the pathways that keep cells running.', classId: 'HB1', semester: 2, gradient: ['#10b981', '#047857'] },
  { id: 'physiology', name: 'Physiology', icon: '🫀', desc: 'How the body’s systems work, from single cells to whole organs.', classId: 'HB1', semester: 2, gradient: ['#f43f5e', '#b91c3c'] },
  { id: 'anatomy', name: 'Anatomy', icon: '🩻', desc: 'Structures, regions, and how the body is put together.', classId: 'HB1', semester: 2, gradient: ['#3b82f6', '#1d4ed8'] },
  { id: 'behavioural', name: 'Behavioural Science', icon: '🧠', desc: 'Psychology, behaviour, and the mind behind medicine.', classId: 'HB1', semester: 2, gradient: ['#a855f7', '#7c3aed'] },
  { id: 'entomology', name: 'Entomology', icon: '🦟', desc: 'Insects, vectors, and the essentials of medical entomology.', classId: 'HB1', semester: 2, gradient: ['#f59e0b', '#d97706'] },
  // HB3 (owner, 2026-12-28): past and trial questions first; lessons follow when the lecture slides arrive.
  { id: 'hb3micro', name: 'Medical Microbiology', icon: '🦠', desc: 'Bacteria that cause disease, and how to identify and treat them.', classId: 'HB3', semester: 1, gradient: ['#0d9488', '#115e59'] },
  { id: 'hb3path1', name: 'Pathology I', icon: '🔬', desc: 'How disease changes cells and tissues: inflammation, repair, blood flow and shock.', classId: 'HB3', semester: 1, gradient: ['#be123c', '#881337'] },
  { id: 'hb3comm1', name: 'Community Health I', icon: '🏘️', desc: 'Epidemiology and prevention: causes, measuring disease, study designs, screening and outbreaks.', classId: 'HB3', semester: 1, gradient: ['#4f7cd6', '#1c2f6b'] },
  { id: 'hb3beh1', name: 'Behavioural Science I', icon: '🧠', desc: 'Intelligence, memory, development and psychopathology.', classId: 'HB3', semester: 1, gradient: ['#a35be8', '#4c1d95'] },
  { id: 'hb3pharm1', name: 'Pharmacology I', icon: '⚗️', desc: 'General principles, drug action, nerves, gut, heart, kidney and clotting drugs.', classId: 'HB3', semester: 1, gradient: ['#db2777', '#831843'] },
  { id: 'hb3path2', name: 'Pathology II', icon: '🧬', desc: 'Cell injury, genetics, immune disease, environment, nutrition and infections.', classId: 'HB3', semester: 2, gradient: ['#c026d3', '#701a75'] },
  { id: 'hb3haem', name: 'Haematology', icon: '🩸', desc: 'Blood cells, anaemias, bleeding, clotting and blood cancers.', classId: 'HB3', semester: 2, gradient: ['#e11d48', '#881337'] },
  { id: 'hb3comm2', name: 'Community Health II', icon: '🏘️', desc: 'Community entry and diagnosis, surveillance, chronic diseases and health promotion.', classId: 'HB3', semester: 2, gradient: ['#0d9488', '#134e4a'] },
  { id: 'hb3beh2', name: 'Behavioural Science II', icon: '🎭', desc: 'Personality, its disorders, the whole patient, and medical ethics.', classId: 'HB3', semester: 2, gradient: ['#8b5cf6', '#4c1d95'] },
  { id: 'hb3paravir', name: 'Parasitology and Virology', icon: '🧫', desc: 'Viruses and parasites: spread, disease, diagnosis and prevention.', classId: 'HB3', semester: 2, gradient: ['#7c3aed', '#5b21b6'] },
  { id: 'hb3pharm2', name: 'Pharmacology II', icon: '💊', desc: 'Hormones, inflammation, brain drugs and lipid-lowering drugs.', classId: 'HB3', semester: 2, gradient: ['#db2777', '#9d174d'] },
];

export const legacyCourse = (id: string | undefined): LegacyCourse | null => LEGACY_COURSES.find((course) => course.id === id) ?? hb2Course(id);

/** The courses of a class in the original study style: HB1 (the original app's) and HB2 Semester 1 (this app's lessons). */
export function legacyCoursesForClass(selection: ClassSelection | null | undefined): LegacyCourse[] {
  if (selection?.classId === 'HB2' && selection.semester === 1) return [...HB2_COURSES];
  if (!selection || (selection.classId !== 'HB1' && selection.classId !== 'HB3')) return [];
  return LEGACY_COURSES.filter((course) => course.classId === selection.classId && course.semester === selection.semester);
}

// ── Lessons ─────────────────────────────────────────────────────────

export type LegacyLessonMeta = {
  id: string; course: string; order: number; title: string; sub?: string; icon: string; summary: string; minutes: number;
  sections: { id: string; title: string }[]; qids?: string[]; qcount?: number; extras?: string[]; v?: string;
  /** HB2 only: the topic the lesson belongs to, its subject and completion XP. */
  group?: string; subject?: SubjectId; xp?: number;
  /** HB2 only: the part of the subject the topic belongs to (e.g. Gross Anatomy). */
  section?: string;
  /** HB1 lessons written in the app: past-question topics (`tp`) practised with the lesson. */
  ptopics?: string[];
  /** …and whole sets of the course bank (ids) practised with it. */
  psets?: string[];
  /** The lecture slides the lesson was built from, shown before it is opened ("Built from: …"; owner, 2026-11-14). */
  lecture?: string;
};
export type Rich = string;
export type Block =
  | { k: 'p'; x: Rich; lede?: 1 }
  | { k: 'h'; x: Rich; l: 3 | 4 }
  // The easy-reading shapes (data/lesson-marks.ts); HB1 lessons write them as blocks.
  | { k: 'flow'; steps: { label?: Rich; boxes: { title: Rich; detail?: Rich }[] }[] }
  | { k: 'facts'; cards: { title: Rich; lines: Rich[] }[] }
  | { k: 'qa'; items: { q: Rich; a: Rich[] }[] }
  | { k: 'keys'; pairs: { key: Rich; fact: Rich }[] }
  | { k: 'remember'; x: Rich }
  | { k: 'ul'; items: Rich[]; ol?: 1; /** "Asked in past papers": each gets "Explain it simply". */ asked?: 1 }
  | { k: 'table'; head: Rich[]; rows: { c: Rich[] }[] }
  | { k: 'term'; name: Rich; def: Rich }
  | { k: 'box'; title: Rich; tone?: string; blocks: Block[] }
  // Hidden until tapped: "guess first, then tap to reveal" (micrograph atlas pages).
  | { k: 'reveal'; title: Rich; blocks: Block[] }
  | { k: 'step'; n: string; title: Rich; tone?: string; tags?: string[]; blocks?: Block[] }
  | { k: 'cards'; items: { title: Rich; blocks: Block[] }[] }
  | { k: 'video'; url: string; title: Rich; desc: Rich; tag?: string }
  | { k: 'fig'; svg?: string; img?: string; w?: number; h?: number; cap?: Rich; alt?: string }
  /** A tappable lecture diagram (data/figures/), in lessons built from this app's topics. */
  | { k: 'lfig'; id: string }
  /**
   * A picture beside the reading (data/illustrations.ts), in lessons built from this app's topics.
   * `side`: a lecture-slide picture page — beside the whole section on wide screens, first on phones.
   */
  | { k: 'illus'; src: string; w: number; h: number; cap: string; credit: string; url: string; num?: string; note?: string; lic?: string; real?: boolean; side?: 1; /** Opened from its small number only. */ tap?: 1 };
export type LegacySection = { id: string; title: Rich; kicker?: string; blocks: Block[] };
export type LegacyExtras = { mnemonics?: { h: Rich; lines: Rich[] }[]; facts?: { h: Rich; lines: Rich[] }[]; steps?: { title: string; items: { t: Rich; d: Rich }[] } };
/** `usual`: the usual notes, when `sections` are the Easy reading ones (Learn by answering and LAMLA always use the usual ones). */
export type LegacyLessonBody = { sections: LegacySection[]; extras?: LegacyExtras; usual?: LegacyLessonBody };

let lessonList: Promise<LegacyLessonMeta[]> | null = null;
// When the list had to be made without the database (0: it was not).
let listMissedAt = 0;

// How long the lesson list waits for the database before it uses the copy saved on the last visit.
// The database can be slow (a weak connection) or can stop answering altogether (its free daily
// reads used up: Firebase then keeps retrying quietly for about ten seconds), and every HB1 course
// page waited behind it (2026-12-18, "I tap and it takes a while before something opens").
const SLOW_LIST_MS = 3000;
const LESSON_LIST_KEEP_MS = 12 * 60 * 60_000;
// After the database could not be read, how long the in-app lessons are used before it is asked again.
const RETRY_LIST_MS = 5 * 60_000;

/** Every original lesson's title and sections (the list is open to any signed-in student). */
export function loadLegacyLessonList(): Promise<LegacyLessonMeta[]> {
  if (lessonList && listMissedAt && Date.now() - listMissedAt > RETRY_LIST_MS) lessonList = null;
  if (!lessonList) {
    listMissedAt = 0;
    // With no connection (or when the database cannot be reached) the copy saved on the last visit is used.
    const saved = async (error: unknown) => {
      const list = await readOffline<LegacyLessonMeta[]>('lesson-list');
      if (list?.length) return list;
      throw error;
    };
    // The whole list is one read per lesson in the main project, and it was asked at every start (the
    // Learn page's next step for HB1, Study, Find anything), which helped use up the project's free daily
    // reads (2026-12-23). The list changes rarely, so a copy saved in the last LESSON_LIST_KEEP_MS is used
    // as it is; after that the database is asked again (and its answer saved).
    const fromDatabase = async () => {
      const savedAt = Number(await readOffline<number>('lesson-list-at')) || 0;
      if (Date.now() - savedAt < LESSON_LIST_KEEP_MS) {
        const list = await readOffline<LegacyLessonMeta[]>('lesson-list');
        if (list?.length) return list;
      }
      return getDocs(collection(db, 'lessons'))
        .then((snap) => snap.docs.map((item) => ({ ...(item.data() as Omit<LegacyLessonMeta, 'id'>), id: item.id, course: item.id.split('-')[0] })))
        .then((list) => {
          void writeOffline('lesson-list', list).then((ok) => (ok ? writeOffline('lesson-list-at', Date.now()) : false));
          return list;
        })
        .catch(saved);
    };
    // The late answer still saves the newest copy for next time.
    const fromDatabaseOrSaved = () => answerOrFallback(
      fromDatabase(),
      async () => {
        const list = await readOffline<LegacyLessonMeta[]>('lesson-list');
        return list?.length ? list : null;
      },
      SLOW_LIST_MS,
    );
    // The lessons written in the app (a ~1 MB download) load while the database answers, not after it.
    const local = loadHb1Lessons();
    local.catch(() => undefined);
    lessonList = (isOffline()
      ? saved(new Error('You are offline and the lessons have not been saved on this device yet.'))
      : fromDatabaseOrSaved())
      // Every HB1 course is written in the app now (data/hb1-lessons/). When the database cannot be read and
      // this device has no saved copy (offline, or the main project's free daily reads used up: 2026-12-27, a
      // learner's custom quiz did not come up), the in-app lessons are listed on their own instead of failing.
      // The database is asked again a few minutes later.
      .catch(() => {
        listMissedAt = Date.now();
        return [] as LegacyLessonMeta[];
      })
      // HB1 lessons written in the app (data/hb1-lessons/) join their course, in lecture order.
      .then(async (list) => {
        const { HB1_LOCAL_LESSONS, hb1LessonMeta } = await local;
        const own = HB1_LOCAL_LESSONS.map(hb1LessonMeta);
        const ids = new Set(own.map((lesson) => lesson.id));
        return [...list.filter((lesson) => !ids.has(lesson.id)), ...own].sort((a, b) => a.order - b.order);
      })
      .catch((error) => {
        lessonList = null;
        throw error;
      });
  }
  return lessonList;
}

// An HB2 lesson's practice also asks its past exam questions (data/past-question-lessons.ts), which are
// known only once the course's past papers have loaded: wait for them, so the lesson list and a lesson's
// "Practice · N questions" count them too (owner, 2026-12-06: the counts had not grown).
async function withPastQuestions(courseId: string) {
  try {
    await (await import('@/data/past-questions')).loadPastQuestions(courseId);
  } catch {
    // offline or the bank is missing: the lessons' own questions are still shown
  }
}

export async function loadLegacyLessons(courseId: string): Promise<LegacyLessonMeta[]> {
  if (hb2Course(courseId)) {
    await withPastQuestions(courseId);
    return hb2Lessons(courseId);
  }
  return (await loadLegacyLessonList()).filter((lesson) => lesson.course === courseId);
}

const bodyCache = new Map<string, LegacyLessonBody>();

/** A lesson's body. Only the student's own class can read it (deployed rules); a copy is kept for offline reading. */
/** A lesson's title and sections: an original lesson, or an HB2 one. */
export async function loadLegacyLessonMeta(id: string): Promise<LegacyLessonMeta | null> {
  const local = hb2LessonById(id);
  if (local) {
    await withPastQuestions(local.course.id);
    return hb2LessonById(id)!.meta;
  }
  return (await loadLegacyLessonList()).find((item) => item.id === id) ?? null;
}

export async function loadLegacyLessonBody(id: string): Promise<LegacyLessonBody> {
  const local = hb2LessonById(id);
  // Settings → Easy reading: the same lesson in the easy-reading text.
  if (local) return lessonBody((await easyReadingOn()) ? await easyLesson(local.topic.id, local.lesson) : local.lesson) as LegacyLessonBody;
  // HB1 lessons written in the app (data/hb1-lessons/), not in the database.
  const { hb1EasyBody, hb1LessonBody, hb1LocalLesson } = await loadHb1Lessons();
  const hb1 = hb1LocalLesson(id);
  if (hb1) return (await easyReadingOn()) ? hb1EasyBody(hb1, await loadEasyParagraphs(hb1.id)) : hb1LessonBody(hb1);
  const hit = bodyCache.get(id);
  if (hit) return hit;
  const key = `grateapex_legacy_lesson_${id}`;
  // The copy kept for offline reading: browser cache on the web (it can hold a whole class; web storage is too small),
  // AsyncStorage on phones. Lessons saved by earlier versions in AsyncStorage are still read.
  const savedBody = async () => {
    const offline = await readOffline<LegacyLessonBody>(`lesson/${id}`);
    if (offline) return offline;
    const old = await AsyncStorage.getItem(key).catch(() => null);
    return old ? (JSON.parse(old) as LegacyLessonBody) : null;
  };
  try {
    if (isOffline()) {
      const body = await savedBody();
      if (body) {
        bodyCache.set(id, body);
        return body;
      }
    }
    const fetched = getDoc(doc(db, 'lessonContent', id)).then((snap) => {
      if (!snap.exists()) throw new Error('This lesson has not been published yet.');
      const data = snap.data() as LegacyLessonBody;
      const fresh: LegacyLessonBody = { sections: data.sections ?? [], extras: data.extras };
      bodyCache.set(id, fresh);
      if (offlineSupported()) void writeOffline(`lesson/${id}`, fresh);
      else AsyncStorage.setItem(key, JSON.stringify(fresh)).catch(() => {});
      return fresh;
    });
    // A slow database shows the copy saved on the last visit after a few seconds (the late answer is still saved).
    const body = await answerOrFallback(fetched, async () => (await savedBody()) ?? null, SLOW_LIST_MS);
    bodyCache.set(id, body);
    return body;
  } catch (error) {
    const body = await savedBody();
    if (body) {
      bodyCache.set(id, body);
      return body;
    }
    if ((error as { code?: string })?.code === 'permission-denied') throw new Error('This lesson belongs to another class. Choose that class to study it.');
    throw error;
  }
}

const images = new Map<string, Promise<string | null>>();

/** A lesson picture (stored in the shared database as base64), as a data address. */
export function loadLegacyImage(name: string): Promise<string | null> {
  const hit = images.get(name);
  if (hit) return hit;
  const id = name.replace(/\.[a-z]+$/i, '');
  const saved = () => readOffline<string>(`image/${id}`);
  const promise = (isOffline() ? saved() : getDoc(doc(db, 'lessonImages', id))
    .then(async (snap) => {
      const rec = snap.data() as { mime?: string; data?: string } | undefined;
      const url = rec?.mime && rec.data ? `data:${rec.mime};base64,${rec.data}` : null;
      if (url) void writeOffline(`image/${id}`, url);
      return url;
    })
    .catch(saved))
    .catch(() => null);
  images.set(name, promise);
  return promise;
}

// ── Question banks ──────────────────────────────────────────────────

export type LegacyBank = { id: string; name: string; sets: { id: string; name: string; questions: BankQuestion[] }[] };

const banks = new Map<string, Promise<LegacyBank>>();
const freshBanks = new Set<string>();
const BASE = SITE_BASE;

/**
 * A course's question bank. `fresh`: straight from the network, past every saved copy (the browser's and
 * the offline one) — for when a copy turns out older than the app (a lesson lists questions it lacks).
 */
export function loadLegacyBank(courseId: string, options: { fresh?: boolean } = {}): Promise<LegacyBank> {
  const hit = banks.get(courseId);
  // A fresh copy is fetched at most once per visit (a lesson may list a question the bank no longer has).
  if (hit && (!options.fresh || freshBanks.has(courseId))) return hit;
  if (options.fresh) freshBanks.add(courseId);
  const promise = fetch(`${BASE}/curriculum/${courseId}.json`, options.fresh ? { cache: 'reload' } : undefined)
    .then((response) => {
      if (!response.ok) throw new Error('The question bank could not be loaded.');
      return response.json() as Promise<LegacyBank>;
    })
    // No connection and no worker serving it: the copy saved for offline study (Settings → Offline study), if any.
    .catch(async (error) => {
      const saved = await readSavedFile<LegacyBank>(`/curriculum/${courseId}.json`);
      if (saved) return saved;
      throw error;
    })
    .catch((error) => {
      banks.delete(courseId);
      throw error;
    });
  banks.set(courseId, promise);
  return promise;
}

/** A course's question sets for the course page (name and size). */
export async function loadCourseSets(courseId: string): Promise<{ id: string; name: string; count: number }[]> {
  if (hb2Course(courseId)) {
    const topicSets = hb2Sets(courseId).map((set) => ({ id: set.id, name: set.name, count: set.questions.length }));
    // Also load the supplementary past-question bank for this HB2 course (e.g. hb2-biochemistry.json).
    const extraSets = await loadLegacyBank(courseId)
      .then((bank) => bank.sets.map((set) => ({ id: set.id, name: set.name, count: set.questions.length })))
      .catch(() => [] as { id: string; name: string; count: number }[]);
    return [...topicSets, ...extraSets];
  }
  return (await loadLegacyBank(courseId)).sets.map((set) => ({ id: set.id, name: set.name, count: set.questions.length }));
}

export const bankQuestions = (bank: LegacyBank) => bank.sets.flatMap((set) => set.questions.map((q) => ({ ...q, set: set.id, setName: set.name })));

/** Does the bank hold every one of these question ids? (No: it is a copy saved before the lessons were updated.) */
export function bankHasAll(bank: LegacyBank, ids: readonly string[]) {
  if (!ids.length) return true;
  const have = new Set(bank.sets.flatMap((set) => set.questions.map((q) => q.id)));
  return ids.every((id) => have.has(id));
}

/**
 * Is a bank question one of the lesson's? Only the questions it lists (`qids`). For lessons written in the
 * app that list already holds the past questions on its topics and whole sets (`ptopics`, `psets`), each
 * given to one lesson only (scripts/hb1-review/lesson-sets.mjs): matching `ptopics` / `psets` here as well
 * put a topic shared by several lessons into every one of them (owner, 2026-11-14: a lesson's practice
 * must be about that lesson).
 */
export function lessonQuestionTest(lesson: Pick<LegacyLessonMeta, 'qids'>) {
  const ids = new Set(lesson.qids ?? []);
  return (q: { id: string }) => ids.has(q.id);
}

// ── Progress ────────────────────────────────────────────────────────

const SECTIONS_KEY = 'grateapex_legacy_sections';

// The original app's own section counts (progress/{uid}.lessons) are only ever read here, never
// written, so they are asked of the database once per sign-in and kept for the visit. Before
// 2026-12-18 every course and lesson page asked again and waited for the answer, with no limit.
const SLOW_PROGRESS_MS = 2500;
let remoteSections: { uid: string; counts: Record<string, number> } | null = null;
let remoteAsked: { uid: string; done: Promise<void> } | null = null;

function askRemoteSections(uid: string): Promise<void> {
  if (remoteAsked?.uid === uid) return remoteAsked.done;
  const done = getDoc(doc(db, 'progress', uid))
    .then((snap) => {
      const lessons = (snap.data()?.lessons ?? {}) as Record<string, unknown>;
      const counts: Record<string, number> = {};
      for (const [id, value] of Object.entries(lessons)) if (typeof value === 'number' && Number.isFinite(value) && value < 1000) counts[id] = value;
      remoteSections = { uid, counts };
    })
    .catch(() => {
      // Ask again on the next page; this one carries on with the device's own counts.
      if (remoteAsked?.uid === uid) remoteAsked = null;
    });
  remoteAsked = { uid, done };
  return done;
}

/** Sections read per original lesson: the original app's own counts (read-only) and this device's, whichever is higher. */
export async function loadLegacySectionProgress(): Promise<Record<string, number>> {
  const local = JSON.parse((await AsyncStorage.getItem(SECTIONS_KEY).catch(() => null)) ?? '{}') as Record<string, number>;
  const uid = auth.currentUser?.uid;
  if (!uid) return local;
  if (remoteSections?.uid !== uid) {
    // A slow database never holds the page: after SLOW_PROGRESS_MS this page uses what the device has,
    // and the late answer is kept for the next page.
    await waitAtMost(askRemoteSections(uid), SLOW_PROGRESS_MS);
  }
  const merged = { ...local };
  if (remoteSections?.uid === uid) for (const [id, value] of Object.entries(remoteSections.counts)) merged[id] = Math.max(merged[id] ?? 0, value);
  return merged;
}

/** Remembers how many sections of an original lesson this learner has read (this device). */
export async function saveLegacySectionProgress(lessonId: string, sectionsRead: number) {
  const current = JSON.parse((await AsyncStorage.getItem(SECTIONS_KEY).catch(() => null)) ?? '{}') as Record<string, number>;
  if ((current[lessonId] ?? 0) >= sectionsRead) return;
  current[lessonId] = sectionsRead;
  await AsyncStorage.setItem(SECTIONS_KEY, JSON.stringify(current)).catch(() => {});
}
