// Micrograph drills (owner, 2026-12-23): the questions made from the pictures (pictures.ts) and the tissue
// ladders (tissues.ts). Four drills:
//   Name it       see a micrograph, choose the tissue or organ. Id `micro:<picture>`: also the Spotter's stations.
//   Work it out   answer layers, shape, nuclei, surface one at a time; wrong tissues drop off. `micro:work:<picture>`
//   Same or not?  two different pictures: one tissue or two? `micro:same:<picture>~<picture>`
//   Tap it        tap the goblet cell, the lumen, the basement membrane… `micro:tap:<picture>:<part>`
// All are ordinary multiple-choice questions, so the quiz engine, results, Review and "weakest 20" know them;
// the picture and the tapping are components/learning/micrograph-stage.tsx.
import { findLesson, getTopic, registerExtraQuestions } from '@/data/curriculum';
import type { MicroDrill } from '@/data/exam-practice-rules';
import type { ChoiceQuestion } from '@/data/questions';

import { getMicrograph, MICROGRAPHS, type Micrograph, PARTS } from './pictures';
import { leavesOf, MICRO_SETS, microSet, type MicroSet, nearestTissues, setOfTissue, TISSUES } from './tissues';

export const MICRO_DRILLS: readonly { id: MicroDrill; title: string; detail: string }[] = [
  { id: 'name', title: 'Name it', detail: 'See a micrograph and choose what it is. The wrong choices are its look-alikes.' },
  { id: 'work', title: 'Work it out', detail: 'Short questions about one picture: layers, shape, nuclei, surface. Your answers lead you to its name.' },
  { id: 'same', title: 'Same or not?', detail: 'Two pictures side by side: one tissue in two different stains, or two that only look alike?' },
  { id: 'tap', title: 'Tap it', detail: 'Find the goblet cell, the lumen or the basement membrane, and tap it on the picture.' },
];

/** The lesson and the idea in it that each set teaches: answers feed that idea's memory (Review). */
const TAUGHT_IN: Record<string, readonly [lessonId: string, conceptId: string]> = {
  epithelium: ['histology-1', 'l1-characteristics-and-classification-of-ep'],
  glands: ['histology-1', 'l1-glands-and-modes-of-secretion'],
  connective: ['histology-2', 'l2-types-of-connective-tissue-proper'],
  'cartilage-bone': ['histology-3', 'l3-the-types-of-cartilage-and-what-cartilag'],
  'muscle-nerve': ['histology-4', 'l4-skeletal-cardiac-and-smooth-muscle'],
  male: ['histology-7', 'l7-the-testis-epididymis-and-seminal-vesicl'],
  female: ['histology-7', 'l7-the-uterus-cervix-and-vulva'],
  organs: ['histology-5', 'l5-lymph-nodes-spleen-and-the-lymphatic-sys'],
  // Tissues taught apart from the rest of their set.
  ...each(['histology-2', 'l2-white-and-brown-adipose-tissue'], 'white-fat', 'brown-fat'),
  ...each(['histology-3', 'l3-bone-tissue-and-the-osteon'], 'compact-bone'),
  ...each(['histology-3', 'l3-ossification-and-bone-growth'], 'developing-bone'),
  ...each(['histology-4', 'l4-neurons-myelin-and-neuroglia'], 'neurons', 'nerve'),
  ...each(['histology-5', 'l5-the-dermis-hair-and-skin-glands'], 'thick-skin', 'scalp'),
  ...each(['histology-6', 'l6-the-kidney'], 'kidney', 'ureter'),
  ...each(['histology-7', 'l7-the-penis-and-erectile-tissue'], 'penis'),
  ...each(['histology-7', 'l7-the-ovary-and-follicles-in-section'], 'whole-ovary', 'primordial', 'unilaminar', 'multilaminar', 'secondary', 'graafian', 'corpus-luteum'),
  'elastic-artery': ['cardiovascular-system-micro-2', 'elastic-arteries'],
  'muscular-artery': ['cardiovascular-system-micro-2', 'muscular-arteries'],
  arteriole: ['cardiovascular-system-micro-2', 'arterioles'],
  venule: ['cardiovascular-system-micro-4', 'veins-small'],
  'medium-vein': ['cardiovascular-system-micro-4', 'medium-veins'],
  'large-vein': ['cardiovascular-system-micro-4', 'large-veins'],
  lymphatic: ['cardiovascular-system-micro-4', 'lymphatics'],
  olfactory: ['respiratory-system-micro-1', 'olfactory-epithelium'],
  trachea: ['respiratory-system-micro-2', 'trachea'],
  larynx: ['respiratory-system-micro-2', 'larynx'],
  bronchus: ['respiratory-system-micro-3', 'bronchi'],
  'terminal-bronchiole': ['respiratory-system-micro-3', 'bronchioles'],
  'respiratory-bronchiole': ['respiratory-system-micro-3', 'bronchioles'],
  'club-cells': ['respiratory-system-micro-3', 'club-cells'],
  alveoli: ['respiratory-system-micro-4', 'alveoli'],
  tongue: ['gastrointestinal-system-micro-2', 'tongue'],
  oesophagus: ['gastrointestinal-system-micro-4', 'oesophagus'],
  stomach: ['gastrointestinal-system-micro-4', 'stomach-regions'],
  'oesophago-gastric': ['gastrointestinal-system-micro-5', 'git-junctions'],
  'small-intestine': ['gastrointestinal-system-micro-5', 'small-intestine'],
  ...each(['gastrointestinal-system-micro-5', 'large-intestine'], 'large-intestine', 'appendix'),
  liver: ['gastrointestinal-system-micro-6', 'liver-lobules'],
  pancreas: ['gastrointestinal-system-micro-6', 'pancreas'],
};
function each(where: readonly [string, string], ...tissues: string[]) {
  return Object.fromEntries(tissues.map((tissue) => [tissue, where]));
}
const taughtIn = (tissue: string) => TAUGHT_IN[tissue] ?? TAUGHT_IN[setOfTissue(tissue).id];

const lower = (text: string) => text[0].toLowerCase() + text.slice(1);
/** The same inside a sentence: "simple cuboidal epithelium: …". */
const inSentence = (tissue: string) => (tissue === 'leydig' ? describeTissue(tissue) : lower(describeTissue(tissue)));
/** "Simple cuboidal epithelium: one row of …". */
export const describeTissue = (tissue: string) => `${TISSUES[tissue].name}: ${TISSUES[tissue].shows}.`;

function base(tissue: string) {
  const [lessonId, conceptId] = taughtIn(tissue);
  const concept = findLesson(lessonId)?.lesson.concepts.find((item) => item.id === conceptId);
  const topicId = setOfTissue(tissue).topicId;
  return {
    type: 'choice' as const,
    concept: concept?.name ?? TISSUES[tissue].name,
    conceptId: concept?.id,
    subject: 'anatomy' as const,
    courseId: getTopic(topicId)?.courseId,
    topicId,
    lessonId,
    usage: 'quiz' as const,
    difficulty: 'intermediate' as const,
  };
}

function nameQuestion(picture: Micrograph): ChoiceQuestion {
  const set = setOfTissue(picture.tissue);
  return {
    ...base(picture.tissue),
    id: `micro:${picture.id}`,
    prompt: set.prompt,
    options: [picture.tissue, ...nearestTissues(set, picture.tissue).slice(0, 3)].map((tissue) => TISSUES[tissue].name),
    answer: 0,
    explanation: `${describeTissue(picture.tissue)} ${picture.note}`,
    skill: 'recall',
    label: 'Name it',
    image: picture.src,
  };
}

function workQuestion(picture: Micrograph): ChoiceQuestion {
  const leaves = leavesOf(setOfTissue(picture.tissue).key);
  return {
    ...base(picture.tissue),
    id: `micro:work:${picture.id}`,
    prompt: 'Answer a few short questions about this picture to find out what it is.',
    options: leaves.map((tissue) => TISSUES[tissue].name),
    answer: leaves.indexOf(picture.tissue),
    fixedOrder: true,
    explanation: `${describeTissue(picture.tissue)} ${picture.note}`,
    skill: 'application',
    label: 'Work it out',
    micro: { drill: 'work', pics: [picture.id] },
  };
}

function sameQuestion(a: Micrograph, b: Micrograph): ChoiceQuestion {
  const [first, second] = [a, b].sort((x, y) => x.id.localeCompare(y.id));
  const same = first.tissue === second.tissue;
  return {
    ...base(first.tissue),
    id: `micro:same:${first.id}~${second.id}`,
    prompt: `Do both pictures show the same ${setOfTissue(first.tissue).noun}?`,
    options: ['Yes, the same', 'No, two different ones'],
    answer: same ? 0 : 1,
    fixedOrder: true,
    explanation: same
      ? `Both are the same. ${describeTissue(first.tissue)} Two slides rarely look alike, so go by these signs and not by the colours.`
      : `They are different. The first is ${inSentence(first.tissue)} The second is ${inSentence(second.tissue)}`,
    skill: 'application',
    label: 'Same or not?',
    micro: { drill: 'same', pics: [first.id, second.id] },
  };
}

export const ANOTHER_PART = 'Another part of the picture';

function tapQuestions(picture: Micrograph): ChoiceQuestion[] {
  const marks = picture.marks.filter((mark) => mark.tap);
  return marks.map((mark, index) => ({
    ...base(picture.tissue),
    id: `micro:tap:${picture.id}:${mark.part}`,
    prompt: `Tap this on the picture: ${lower(PARTS[mark.part].name)}.`,
    options: [...marks.map((other) => PARTS[other.part].name), ANOTHER_PART],
    answer: index,
    fixedOrder: true,
    explanation: `${PARTS[mark.part].tell} The picture is ${inSentence(picture.tissue)}`,
    skill: 'recall',
    label: 'Tap it',
    micro: { drill: 'tap', pics: [picture.id], part: mark.part },
  }));
}

/**
 * Pairs for "Same or not?". Same: each picture with the next ones of its tissue from another slide.
 * Different: each picture with a picture of the tissue it is most easily mistaken for. Each set gets as many
 * different pairs as same ones (where it has them), so "different" is not the safe guess.
 */
function pairs(set: MicroSet): ChoiceQuestion[] {
  const of = (tissue: string) => MICROGRAPHS.filter((picture) => picture.tissue === tissue);
  const same = new Map<string, ChoiceQuestion>();
  const different = new Map<string, ChoiceQuestion>();
  const add = (into: Map<string, ChoiceQuestion>, a: Micrograph, b: Micrograph) => {
    const question = sameQuestion(a, b);
    into.set(question.id, question);
  };
  const tissues = leavesOf(set.key);
  // One pass per look-alike, so a trimmed list still holds every tissue.
  for (const step of [1, 2]) for (const tissue of tissues) {
    const pictures = of(tissue);
    pictures.forEach((picture, i) => {
      const other = pictures[(i + step) % pictures.length];
      if (other.group !== picture.group) add(same, picture, other);
    });
  }
  const wanted = Math.max(same.size, 6);
  for (let round = 0; round < 12 && different.size < wanted; round++) for (const tissue of tissues) {
    const mine = of(tissue);
    const theirs = of(nearestTissues(set, tissue)[round % 2]);
    const picture = mine[round % mine.length];
    const other = theirs[(round >> 1) % theirs.length];
    if (picture.group !== other.group) add(different, picture, other);
  }
  return [...same.values(), ...[...different.values()].slice(0, wanted)];
}

type Made = Record<MicroDrill, Map<string, ChoiceQuestion[]>>;
let made: Made | null = null;

/** Every micrograph question by drill and set, built once and registered so it can be found by id. */
function all(): Made {
  if (made) return made;
  const bySet = (build: (set: MicroSet) => ChoiceQuestion[]) => new Map(MICRO_SETS.map((set) => [set.id, build(set)]));
  const pictures = (set: MicroSet) => MICROGRAPHS.filter((picture) => setOfTissue(picture.tissue) === set);
  made = {
    name: bySet((set) => pictures(set).map(nameQuestion)),
    work: bySet((set) => pictures(set).map(workQuestion)),
    same: bySet(pairs),
    tap: bySet((set) => pictures(set).flatMap(tapQuestions)),
  };
  registerExtraQuestions(Object.values(made).flatMap((sets) => [...sets.values()].flat()));
  return made;
}

export const ensureMicrographQuestions = () => void all();

/** What a drill covers: one set, every set of a Microanatomy topic, or everything ('all'). */
export function setsIn(scope: string): MicroSet[] {
  if (scope === 'all') return [...MICRO_SETS];
  const set = microSet(scope);
  return set ? [set] : MICRO_SETS.filter((item) => item.topicId === scope);
}

export const micrographQuestions = (scope: string, drill: MicroDrill): ChoiceQuestion[] => setsIn(scope).flatMap((set) => all()[drill].get(set.id) ?? []);

/** What a drill covers, in words: "Epithelium", "Histology", "All micrographs". */
export const scopeTitle = (scope: string): string => (scope === 'all' ? 'All micrographs' : microSet(scope)?.title ?? getTopic(scope)?.title ?? 'Micrographs');

export const isMicrographQuestionId = (id: string) => id.startsWith('micro:');

/** The pictures a question shows ("micro:same:a~b" → a, b); empty when it is not a micrograph of the drills. */
export function picturesOf(questionId: string): Micrograph[] {
  if (!isMicrographQuestionId(questionId)) return [];
  const [, second, third] = questionId.split(':');
  return (third === undefined ? second : third).split('~').flatMap((id) => getMicrograph(id) ?? []);
}

/**
 * "A missed tissue comes back with a different picture": for each tissue answered wrongly the last time it
 * was asked in these drills, one question of this pool that shows it in another picture. The oldest miss
 * comes first, and they fill at most two fifths of the drill, so the rest is still new.
 */
export function comeBack(pool: readonly { id: string }[], history: readonly { questionId: string; correct: boolean; attemptedAt: number }[], size: number): string[] {
  const last = new Map<string, { correct: boolean; at: number; pictures: string[] }>();
  for (const attempt of history) {
    const shown = picturesOf(attempt.questionId);
    for (const picture of shown) {
      const before = last.get(picture.tissue);
      if (!before || attempt.attemptedAt >= before.at) last.set(picture.tissue, { correct: attempt.correct, at: attempt.attemptedAt, pictures: shown.map((item) => item.group) });
    }
  }
  const missed = [...last].filter(([, value]) => !value.correct).sort((a, b) => a[1].at - b[1].at);
  const answered = new Set(history.map((attempt) => attempt.questionId));
  const out: string[] = [];
  for (const [tissue, { pictures }] of missed) {
    if (out.length >= Math.floor(size * 0.4)) break;
    const fits = pool.filter((question) => {
      const shown = picturesOf(question.id);
      return !out.includes(question.id) && shown.some((picture) => picture.tissue === tissue) && !shown.some((picture) => pictures.includes(picture.group));
    });
    const pick = fits.find((question) => !answered.has(question.id)) ?? fits[0];
    if (pick) out.push(pick.id);
  }
  return out;
}

