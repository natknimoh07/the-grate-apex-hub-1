import { ATLAS_OPTION_LABELS, ATLAS_OPTIONS } from '@/data/figures/gross-atlas-options';
import { grossAtlasImages, type GrossAtlasImage } from '@/data/figures/gross-atlas-manifest';
import { mcq, type QuestionDraft } from '@/data/topics/build';

type GrossSystem = GrossAtlasImage['system'];

/**
 * Atlas reference questions (one per Commons image in the manifest).
 *
 * These pictures are reference plates and photos, many with their own printed
 * labels, so they are NOT blind spotter stations: they ask which part of the
 * course a picture mainly shows. Unlabelled "What is the marked part?" practice
 * stays with the dissection-photo and lecture-diagram figures (data/figures/).
 *
 * Every option is a course objective, so the answer cannot be picked out by its
 * wording. Wrong options come from a different part of the course than the
 * answer, because a picture of the heart also shows the pericardium and great
 * vessels, and a picture of the abdomen shows several organs at once.
 */

/** The part of the course each lesson (1, 2, …) belongs to. */
const PART_OF_LESSON: Record<GrossSystem, string[]> = {
  cardiovascular: ['mediastinum', 'heart', 'heart', 'heart', 'heart', 'vessels', 'vessels'],
  respiratory: ['airway', 'airway', 'airway', 'wall', 'wall', 'lungs', 'lungs'],
  gastrointestinal: ['wall', 'wall', 'wall', 'posterior wall', 'gut tube', 'gut tube', 'gut tube', 'glands', 'supply', 'supply'],
};

/** Whole-region objectives: too broad to be a wrong option; their own questions use other systems' options. */
const BROAD = new Set(['cvs-overview', 'vascular-organization', 'rs-components', 'gross-organ-recognition']);

type Choice = { conceptId: string; system: GrossSystem; part: string; label: string };

const lessonNumber = (item: GrossAtlasImage) => Number(item.lessonId.match(/-(\d+)$/)?.[1] ?? 1);
const partOf = (item: GrossAtlasImage) => PART_OF_LESSON[item.system][lessonNumber(item) - 1] ?? 'other';

/** A small stable hash, so each question keeps the same options on every device. */
function hash(text: string): number {
  let value = 2166136261;
  for (let i = 0; i < text.length; i++) value = Math.imul(value ^ text.charCodeAt(i), 16777619) >>> 0;
  return value;
}

/** One label per objective: the one most images use (then alphabetical). */
const CHOICES: Choice[] = (() => {
  const counts = new Map<string, { item: GrossAtlasImage; labels: Map<string, number> }>();
  for (const item of grossAtlasImages) {
    const key = `${item.system}:${item.conceptId}`;
    const entry = counts.get(key) ?? { item, labels: new Map<string, number>() };
    entry.labels.set(item.objective, (entry.labels.get(item.objective) ?? 0) + 1);
    counts.set(key, entry);
  }
  return [...counts.values()].map(({ item, labels }) => ({
    conceptId: item.conceptId,
    system: item.system,
    part: partOf(item),
    label: [...labels.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0][0],
  }));
})();

/**
 * The three wrong options for one picture, worked out from the course objectives. Hashing every
 * objective for every one of the 1,001 pictures took ~0.26 s while the app started (about 1 s on a
 * phone), so the answers are saved in gross-atlas-options.ts (made by
 * scripts/gross-atlas/build-options.mjs) and this runs only for a picture that is not in it. The
 * test tests/gross-atlas-options.test.mjs fails if the saved list and this function ever differ.
 */
export function computeWrongOptions(item: GrossAtlasImage, correct: string): string[] {
  const broad = BROAD.has(item.conceptId);
  const itemPart = partOf(item);
  const correctLower = correct.toLowerCase();
  const labels = CHOICES.filter((choice) =>
    !BROAD.has(choice.conceptId)
    && choice.label.toLowerCase() !== correctLower
    && (broad ? choice.system !== item.system : choice.system === item.system && choice.part !== itemPart))
    .map((choice) => choice.label);
  // Each option's sort key is worked out once, not again on every comparison: this runs for all
  // 1,001 atlas pictures while the app starts, and hashing inside the sort made it one of the
  // slowest parts of start-up (2026-12-06). Same keys, same stable sort, so the same options.
  const pool = [...new Set(labels)]
    .map((label) => ({ label, key: hash(`${item.id}${label}`) }))
    .sort((a, b) => a.key - b.key)
    .map((entry) => entry.label);
  const picked = pool.slice(0, 3);
  // "Pick the longest option" must not win: usually give the answer a wrong option at least as long,
  // and never leave it far longer than every wrong one.
  const longestWrong = Math.max(0, ...picked.map((label) => label.length));
  const farLonger = correct.length >= longestWrong * 1.5 && correct.length - longestWrong >= 10;
  if (picked.length === 3 && correct.length > longestWrong && (hash(item.id) % 8 !== 0 || farLonger)) {
    const rest = pool.slice(3);
    const longer = rest.find((label) => label.length >= correct.length)
      ?? rest.reduce<string | undefined>((best, label) => (label.length > (best?.length ?? longestWrong) ? label : best), undefined);
    if (longer) picked[picked.indexOf(picked.reduce((a, b) => (b.length < a.length ? b : a)))] = longer;
  }
  return picked;
}

function wrongOptions(item: GrossAtlasImage, correct: string): string[] {
  const saved = ATLAS_OPTIONS[item.id];
  if (saved) {
    const labels = saved.split(',').map((index) => ATLAS_OPTION_LABELS[Number(index)]);
    if (labels.every((label) => typeof label === 'string')) return labels;
  }
  return computeWrongOptions(item, correct);
}

/**
 * Pictures looked at and found unfit for a question (owner, 2026-12-22: "review the 1,001 atlas questions"): they show
 * something that is not the course's anatomy. They stay in the manifest (their licence audit is kept) but are not asked.
 * Add an id here, with the reason, when a report or a review finds another.
 */
export const ATLAS_BLOCKED: Record<string, string> = {
  bb6a51be85553dfb27: 'a letter of the Meitei script, not anatomy',
  b46f287d89b5ea799f: 'an adjustable gastric band, a surgical device on the stomach, not the course stomach',
  '09923d89ef9a8c2727': 'worms being removed from a bile duct: parasitology, not the biliary anatomy asked',
  '9cbad3b6dcd0f16d89': 'a research map of islet density, not a course picture',
  '75ab8de317c48615d4': 'a computational mesh made from MRI, not a course picture',
  ec256cdcfdcb995715: 'bronchopulmonary segments as bare letters with no key: it cannot teach or be answered',
  '00d97fd455b2978efd': 'heart, great vessels and aorta together (reported): it fits both the aorta and the great-vessels objectives',
  f7783257f17ba45683: 'aorta and branches with Basque labels and no great vessels (reported): it does not fit the objective it was given',
  db7949a5b4b4d6bacd: 'a wax votive offering shaped like a heart, a museum object and not an anatomy picture',
  '0b890757611a8b4e1b': 'a whole-body vascular plate (reported as the wrong region): a region question cannot be answered from it',
  '6005a977678718c2e8': 'a clinic photograph of a 3D-printed pulmonary artery model, not a course picture',
  '98bb5d73f9328ee93e': 'a general picture of the heart (reported): it fits several heart objectives, so the answer is not single',
};

/** Atlas reference questions for one system, built from the rights-audited Commons manifest. */
export function grossAtlasQuestionsFor<K extends string>(system: GrossSystem): QuestionDraft<K>[] {
  return grossAtlasImages.filter((item) => item.system === system && !ATLAS_BLOCKED[item.id]).map((item) => {
    const broad = BROAD.has(item.conceptId);
    return mcq<K>(
      `gross-atlas-${item.id}`,
      item.conceptId as K,
      broad
        ? 'Atlas reference picture (it may carry its own labels). Which region of the body does it mainly show?'
        : 'Atlas reference picture (it may carry its own labels). Which part of the course does it mainly show?',
      item.objective,
      wrongOptions(item, item.objective),
      {
        label: 'Atlas reference',
        skill: 'terminology',
        difficulty: broad ? 'introductory' : 'intermediate',
        objective: item.objective,
        image: item.image,
        imageCredit: { author: item.author, license: item.license, sourceUrl: item.sourceUrl, licenseUrl: item.licenseUrl },
        explanation: `${item.caption === item.objective ? 'This picture' : `This picture (“${item.caption}”)`} goes with the objective “${item.objective}”, matched from its Wikimedia Commons title and description (“${item.title}”). It is a reference view, not a blind spotter: name what you can see, then practise unlabelled identification on the dissection photos and lecture diagrams.`,
        takeaway: item.objective,
      }
    );
  });
}
