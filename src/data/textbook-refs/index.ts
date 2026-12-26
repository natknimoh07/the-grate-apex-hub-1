// Textbook page references for every course (owner, 2026-10-28: "add textbook
// references based on the slides to every course"). Each topic file lists, per
// lesson section, the reference-textbook pages that cover the section's lecture
// content: Gray's Anatomy for Students (anatomy), Guyton and Hall and Costanzo
// (physiology, and the biochemistry topics Guyton covers). They are added to
// the sections' sourceRefs by buildTopic, so they show as "Textbook" in the
// lesson (Read tab, HB2 lesson pages). Lehninger references were already
// written into the biochemistry topics' own sources.ts.
import type { SourceReference } from '@/data/lesson-types';
import type { TextbookPages } from '@/data/textbook-refs/types';
import { textbookPages as aminoAcidMetabolism } from '@/data/textbook-refs/amino-acid-metabolism';
import { textbookPages as bloodCoagulationAndFibrinolysis } from '@/data/textbook-refs/blood-coagulation-and-fibrinolysis';
import { textbookPages as cardiovascularPhysiology } from '@/data/textbook-refs/cardiovascular-physiology';
import { textbookPages as cardiovascularSystemGross } from '@/data/textbook-refs/cardiovascular-system-gross';
import { textbookPages as centralNervousSystemLectures } from '@/data/textbook-refs/central-nervous-system';
import { textbookPages as centralNervousSystemMore } from '@/data/textbook-refs/central-nervous-system-more';
import { textbookPages as collagenSynthesis } from '@/data/textbook-refs/collagen-synthesis';
import { textbookPages as endocrinologyLectures } from '@/data/textbook-refs/endocrinology';
import { textbookPages as endocrinologyMore } from '@/data/textbook-refs/endocrinology-more';
import { textbookPages as freeRadicalsAndOxygenToxicity } from '@/data/textbook-refs/free-radicals-and-oxygen-toxicity';
import { textbookPages as gastrointestinalPhysiology } from '@/data/textbook-refs/gastrointestinal-physiology';
import { textbookPages as gastrointestinalSystemGross } from '@/data/textbook-refs/gastrointestinal-system-gross';
import { textbookPages as headAndNeck } from '@/data/textbook-refs/head-and-neck';
import { textbookPages as hormonesEndocrineBiochemistry } from '@/data/textbook-refs/hormones-endocrine-biochemistry';
import { textbookPages as immunologyLectures } from '@/data/textbook-refs/immunology';
import { textbookPages as immunologyMore } from '@/data/textbook-refs/immunology-more';
import { textbookPages as neuroanatomy } from '@/data/textbook-refs/neuroanatomy';
import { textbookPages as nucleicAcids } from '@/data/textbook-refs/nucleic-acids';
import { textbookPages as organology } from '@/data/textbook-refs/organology';
import { textbookPages as oxygenCarriers } from '@/data/textbook-refs/oxygen-carriers';
import { textbookPages as renalPhysiology } from '@/data/textbook-refs/renal-physiology';
import { textbookPages as reproductivePhysiology } from '@/data/textbook-refs/reproductive-physiology';
import { textbookPages as respiratoryPhysiology } from '@/data/textbook-refs/respiratory-physiology';
import { textbookPages as respiratorySystemGross } from '@/data/textbook-refs/respiratory-system-gross';
import { textbookPages as specialSenses } from '@/data/textbook-refs/special-senses';
import { textbookPages as metabolismAndTemperature } from '@/data/textbook-refs/metabolism-and-temperature';
import { textbookPages as upperLimb } from '@/data/textbook-refs/upper-limb';
import { textbookPages as urinarySystemGross } from '@/data/textbook-refs/urinary-system-gross';
import { textbookPages as cardiovascularSystemMicro } from '@/data/textbook-refs/cardiovascular-system-micro';
import { textbookPages as respiratorySystemMicro } from '@/data/textbook-refs/respiratory-system-micro';
import { textbookPages as inbornMore } from '@/data/textbook-refs/inborn-errors-of-metabolism-more';
import { textbookPages as vitaminAAndVision } from '@/data/textbook-refs/vitamin-a-and-vision';
import { textbookPages as biochemistryPracticals } from '@/data/textbook-refs/biochemistry-practicals';
import { textbookPages as physiologyPractical } from '@/data/textbook-refs/physiology-practicals';
import { textbookPages as generalAnatomy } from '@/data/textbook-refs/general-anatomy';
import { textbookPages as generalHistology } from '@/data/textbook-refs/general-histology';
import { textbookPages as embryologyLectures } from '@/data/textbook-refs/embryology';
import { textbookPages as embryologyIntro } from '@/data/textbook-refs/embryology-intro';
import { textbookPages as embryologyMore } from '@/data/textbook-refs/embryology-more';
import { textbookPages as embryologySystems } from '@/data/textbook-refs/embryology-systems';
import { textbookPages as gastrointestinalSystemMicro } from '@/data/textbook-refs/gastrointestinal-system-micro';

const byTopic: Record<string, TextbookPages> = {
  "amino-acid-metabolism": aminoAcidMetabolism,
  "blood-coagulation-and-fibrinolysis": bloodCoagulationAndFibrinolysis,
  "cardiovascular-physiology": cardiovascularPhysiology,
  "cardiovascular-system-gross": cardiovascularSystemGross,
  "central-nervous-system": { ...centralNervousSystemLectures, ...centralNervousSystemMore },
  "collagen-synthesis": collagenSynthesis,
  "endocrinology": { ...endocrinologyLectures, ...endocrinologyMore },
  "free-radicals-and-oxygen-toxicity": freeRadicalsAndOxygenToxicity,
  "gastrointestinal-physiology": gastrointestinalPhysiology,
  "gastrointestinal-system-gross": gastrointestinalSystemGross,
  "head-and-neck": headAndNeck,
  "hormones-endocrine-biochemistry": hormonesEndocrineBiochemistry,
  "immunology": { ...immunologyLectures, ...immunologyMore },
  "neuroanatomy": neuroanatomy,
  "nucleic-acids": nucleicAcids,
  organology,
  "oxygen-carriers": oxygenCarriers,
  "renal-physiology": renalPhysiology,
  "reproductive-physiology": reproductivePhysiology,
  "respiratory-physiology": respiratoryPhysiology,
  "respiratory-system-gross": respiratorySystemGross,
  "histology": generalHistology,
  "vitamin-a-and-vision": vitaminAAndVision,
  "biochemistry-practicals": biochemistryPracticals,
  "physiology-practicals": physiologyPractical,
  "inborn-errors-of-metabolism": inbornMore,
  "general-anatomy": generalAnatomy,
  "special-senses": specialSenses,
  "metabolism-and-temperature": metabolismAndTemperature,
  "upper-limb": upperLimb,
  "urinary-system-gross": urinarySystemGross,
  "cardiovascular-system-micro": cardiovascularSystemMicro,
  "respiratory-system-micro": respiratorySystemMicro,
  "embryology": { ...embryologyLectures, ...embryologyMore, ...embryologyIntro, ...embryologySystems },
  "gastrointestinal-system-micro": gastrointestinalSystemMicro,
};

/** The textbook references for one reading section (none when not listed). */
export function textbookRefsFor(topicId: string, lessonId: string, chunkIndex: number): SourceReference[] {
  const refs = byTopic[topicId]?.[lessonId]?.[chunkIndex] ?? [];
  return refs.flatMap(([sourceId, pages]) => pages.map((page) => ({ sourceId, page })));
}

/** Every topic with textbook pages (used by the tests). */
export const textbookTopics = Object.keys(byTopic);
