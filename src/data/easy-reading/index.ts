// Easy reading (owner, 2027-01-02): the same notes set out with small headings, tables, flow charts, cards, questions with
// answers and key facts, in simpler words. A learner turns it on in Settings → Easy reading. It is off for everyone until
// they do, and then lessons show the notes in data/teaching/ as they always were.
// Each topic's text is its own download, fetched when a lesson of that topic is opened with Easy reading on.
import { rechunk } from '@/data/lazy-chunk';
import { plainStops } from '@/data/lesson-marks';
import type { Lesson, LessonChunk } from '@/data/lesson-types';
import type { EasyParagraphs } from '@/data/easy-reading/class-lessons';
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
/** The HB1 and HB3 courses: the easy-reading text of their longer paragraphs (data/easy-reading/class-lessons.ts). */
const COURSES: Record<string, () => Promise<{ paragraphs: EasyParagraphs }>> = {
  bmc: () => import('@/data/easy-reading/classes/bmc'),
  behavioural: () => import('@/data/easy-reading/classes/behavioural'),
  physiology: () => import('@/data/easy-reading/classes/physiology'),
  biochemistry: () => import('@/data/easy-reading/classes/biochemistry'),
  anatomy: () => import('@/data/easy-reading/classes/anatomy'),
  entomology: () => import('@/data/easy-reading/classes/entomology'),
  cellstruct: () => import('@/data/easy-reading/classes/cellstruct'),
  biolchem: () => import('@/data/easy-reading/classes/biolchem'),
  medgen: () => import('@/data/easy-reading/classes/medgen'),
  stats: () => import('@/data/easy-reading/classes/stats'),
  algebra: () => import('@/data/easy-reading/classes/algebra'),
  compapp: () => import('@/data/easy-reading/classes/compapp'),
  commskills: () => import('@/data/easy-reading/classes/commskills'),
  hb3micro: () => import('@/data/easy-reading/classes/hb3micro'),
  hb3path1: () => import('@/data/easy-reading/classes/hb3path1'),
  hb3comm1: () => import('@/data/easy-reading/classes/hb3comm1'),
  hb3beh1: () => import('@/data/easy-reading/classes/hb3beh1'),
  hb3pharm1: () => import('@/data/easy-reading/classes/hb3pharm1'),
  hb3path2: () => import('@/data/easy-reading/classes/hb3path2'),
  hb3haem: () => import('@/data/easy-reading/classes/hb3haem'),
  hb3comm2: () => import('@/data/easy-reading/classes/hb3comm2'),
  hb3beh2: () => import('@/data/easy-reading/classes/hb3beh2'),
  hb3paravir: () => import('@/data/easy-reading/classes/hb3paravir'),
  hb3pharm2: () => import('@/data/easy-reading/classes/hb3pharm2'),
};
export const EASY_COURSES = Object.keys(COURSES);

/** A lesson's easy-reading paragraphs (none without a connection: its pages are then set out from the usual text). */
export async function loadEasyParagraphs(lessonId: string): Promise<Record<string, string>> {
  try {
    return (await COURSES[lessonId.split('-')[0]]?.())?.paragraphs[lessonId] ?? {};
  } catch {
    return {};
  }
}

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
  for (const load of Object.values(COURSES)) await load().catch(() => undefined);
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
