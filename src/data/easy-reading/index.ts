// Easy reading (owner, 2027-01-02): the same notes set out with small headings, tables, flow charts, cards, questions with
// answers and key facts, in simpler words. A learner turns it on in Settings → Easy reading. It is off for everyone until
// they do, and then lessons show the notes in data/teaching/ as they always were.
// Each topic's text is its own download, fetched when a lesson of that topic is opened with Easy reading on.
import { rechunk } from '@/data/lazy-chunk';
import { plainStops } from '@/data/lesson-marks';
import type { Lesson, LessonChunk } from '@/data/lesson-types';
import type { Teaching } from '@/data/teaching/types';

const FILES: Record<string, readonly (() => Promise<{ teaching: Teaching }>)[]> = {
  'amino-acid-metabolism': [() => import('@/data/easy-reading/amino-acid-metabolism')],
  'blood-coagulation-and-fibrinolysis': [() => import('@/data/easy-reading/blood-coagulation-and-fibrinolysis')],
  'cardiovascular-physiology': [() => import('@/data/easy-reading/cardiovascular-physiology')],
  'cardiovascular-system-gross': [() => import('@/data/easy-reading/cardiovascular-system-gross')],
  'cardiovascular-system-micro': [() => import('@/data/easy-reading/cardiovascular-system-micro')],
  'central-nervous-system': [() => import('@/data/easy-reading/central-nervous-system'), () => import('@/data/easy-reading/central-nervous-system-more')],
  'cholesterol-and-bile-biosynthesis': [() => import('@/data/easy-reading/cholesterol-and-bile-biosynthesis')],
  'collagen-synthesis': [() => import('@/data/easy-reading/collagen-synthesis')],
  'endocrinology': [() => import('@/data/easy-reading/endocrinology'), () => import('@/data/easy-reading/endocrinology-more')],
  'fatty-acid-biosynthesis': [() => import('@/data/easy-reading/fatty-acid-biosynthesis')],
  'free-radicals-and-oxygen-toxicity': [() => import('@/data/easy-reading/free-radicals-and-oxygen-toxicity')],
  'gastrointestinal-physiology': [() => import('@/data/easy-reading/gastrointestinal-physiology')],
  'gastrointestinal-system-gross': [() => import('@/data/easy-reading/gastrointestinal-system-gross')],
  'head-and-neck': [() => import('@/data/easy-reading/head-and-neck')],
  'heme-metabolism': [() => import('@/data/easy-reading/heme-metabolism')],
  'hormones-endocrine-biochemistry': [() => import('@/data/easy-reading/hormones-endocrine-biochemistry')],
  'immunology': [() => import('@/data/easy-reading/immunology'), () => import('@/data/easy-reading/immunology-more')],
  'inborn-errors-of-metabolism': [() => import('@/data/easy-reading/inborn-errors-of-metabolism'), () => import('@/data/easy-reading/inborn-errors-of-metabolism-more')],
  'neuroanatomy': [() => import('@/data/easy-reading/neuroanatomy')],
  'nucleic-acids': [() => import('@/data/easy-reading/nucleic-acids')],
  'organology': [() => import('@/data/easy-reading/organology')],
  'oxygen-carriers': [() => import('@/data/easy-reading/oxygen-carriers')],
  'renal-physiology': [() => import('@/data/easy-reading/renal-physiology')],
  'reproductive-physiology': [() => import('@/data/easy-reading/reproductive-physiology')],
  'respiratory-physiology': [() => import('@/data/easy-reading/respiratory-physiology')],
  'respiratory-system-gross': [() => import('@/data/easy-reading/respiratory-system-gross')],
  'respiratory-system-micro': [() => import('@/data/easy-reading/respiratory-system-micro')],
  'embryology': [() => import('@/data/easy-reading/embryology'), () => import('@/data/easy-reading/embryology-more'), () => import('@/data/easy-reading/embryology-intro'), () => import('@/data/easy-reading/embryology-systems')],
  'gastrointestinal-system-micro': [() => import('@/data/easy-reading/gastrointestinal-system-micro')],
  'histology': [() => import('@/data/easy-reading/general-histology')],
  'vitamin-a-and-vision': [() => import('@/data/easy-reading/vitamin-a-and-vision')],
  'biochemistry-practicals': [() => import('@/data/easy-reading/biochemistry-practicals')],
  'physiology-practicals': [() => import('@/data/easy-reading/physiology-practicals')],
  'general-anatomy': [() => import('@/data/easy-reading/general-anatomy')],
  'special-senses': [() => import('@/data/easy-reading/special-senses')],
  'metabolism-and-temperature': [() => import('@/data/easy-reading/metabolism-and-temperature')],
  'upper-limb': [() => import('@/data/easy-reading/upper-limb')],
  'urinary-system-gross': [() => import('@/data/easy-reading/urinary-system-gross')],
};
export const EASY_TOPICS = Object.keys(FILES);

const loaded = new Map<string, Promise<Teaching>>();

/** A topic's easy-reading text. A failed download is tried again the next time. */
export function loadEasyTeaching(topicId: string): Promise<Teaching> {
  const hit = loaded.get(topicId);
  if (hit) return hit;
  const files = Promise.all((FILES[topicId] ?? []).map((load) => load())).then((parts) => Object.assign({}, ...parts.map((part) => part.teaching)) as Teaching);
  loaded.set(topicId, files);
  files.catch(() => loaded.delete(topicId));
  return files;
}

/** Fetches every topic's text quietly (when Easy reading is turned on), so the lessons also open without a connection. */
export async function keepEasyReading(): Promise<void> {
  for (const id of EASY_TOPICS) await loadEasyTeaching(id).catch(() => undefined);
}

/** Every text in a value without semicolons (the owner's rule for these notes). */
function plain<T>(value: T): T {
  if (typeof value === 'string') return plainStops(value) as T;
  if (Array.isArray(value)) return value.map(plain) as T;
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, plain(item)])) as T;
  return value;
}

/** What a learner reads in a section or a lesson. Everything else (ids, sources, figures, questions) stays as it is. */
const CHUNK_TEXT = ['teach', 'paragraphs', 'steps', 'table', 'terms', 'keyPoints', 'notes', 'textbookNote'] as const satisfies readonly (keyof LessonChunk)[];
const LESSON_TEXT = ['objectives', 'summary', 'highYield', 'pastFacts', 'confusions'] as const satisfies readonly (keyof Lesson)[];
function plainFields<T extends object>(item: T, keys: readonly (keyof T)[]): T {
  const out = { ...item };
  for (const key of keys) if (out[key] !== undefined) out[key] = plain(out[key]);
  return out;
}

/** The lesson with its easy-reading text. */
export function withEasyTeaching(lesson: Lesson, teaching: Teaching): Lesson {
  const sections = teaching[lesson.id];
  if (!sections) return lesson;
  return {
    ...plainFields(lesson, LESSON_TEXT),
    chunks: lesson.chunks.map((chunk, index) => (sections[index] ? plainFields(rechunk(chunk, { teach: sections[index] }), CHUNK_TEXT) : chunk)),
  };
}

/** The lesson as Easy reading shows it, or as it always was when the text cannot be fetched (no connection). */
export async function easyLesson(topicId: string, lesson: Lesson): Promise<Lesson> {
  try {
    return withEasyTeaching(lesson, await loadEasyTeaching(topicId));
  } catch {
    return lesson;
  }
}
