// Physiology taught the way a textbook teaches (owner, 2026-10-29: "the slides
// do not teach, they just state — the physiology courses should actually teach
// you like a textbook"). For each reading section, a few paragraphs that build
// the idea from the basics: what it is, how it works step by step, why, and
// what happens when it goes wrong. Written in our own words from the lecture
// (its facts and numbers are kept) and the course textbooks' explanations
// (Guyton & Hall, Costanzo); never copied text. buildTopic puts them on the
// section as `teach`; the Read tab and HB2 lesson pages show them first, then
// the lecture's key points. tests/teaching.test.mjs checks them.
import type { Teaching } from '@/data/teaching/types';
import { teaching as aminoAcidMetabolism } from '@/data/teaching/amino-acid-metabolism';
import { teaching as bloodCoagulationAndFibrinolysis } from '@/data/teaching/blood-coagulation-and-fibrinolysis';
import { teaching as cardiovascularPhysiology } from '@/data/teaching/cardiovascular-physiology';
import { teaching as cardiovascularSystemMicro } from '@/data/teaching/cardiovascular-system-micro';
import { teaching as cardiovascularSystemGross } from '@/data/teaching/cardiovascular-system-gross';
import { teaching as centralNervousSystemLectures } from '@/data/teaching/central-nervous-system';
import { teaching as centralNervousSystemMore } from '@/data/teaching/central-nervous-system-more';
import { teaching as cholesterolAndBileBiosynthesis } from '@/data/teaching/cholesterol-and-bile-biosynthesis';
import { teaching as collagenSynthesis } from '@/data/teaching/collagen-synthesis';
import { teaching as endocrinologyLectures } from '@/data/teaching/endocrinology';
import { teaching as endocrinologyMore } from '@/data/teaching/endocrinology-more';
import { teaching as fattyAcidBiosynthesis } from '@/data/teaching/fatty-acid-biosynthesis';
import { teaching as freeRadicalsAndOxygenToxicity } from '@/data/teaching/free-radicals-and-oxygen-toxicity';
import { teaching as gastrointestinalPhysiology } from '@/data/teaching/gastrointestinal-physiology';
import { teaching as gastrointestinalSystemGross } from '@/data/teaching/gastrointestinal-system-gross';
import { teaching as headAndNeck } from '@/data/teaching/head-and-neck';
import { teaching as hemeMetabolism } from '@/data/teaching/heme-metabolism';
import { teaching as hormonesEndocrineBiochemistry } from '@/data/teaching/hormones-endocrine-biochemistry';
import { teaching as immunologyLectures } from '@/data/teaching/immunology';
import { teaching as immunologyMore } from '@/data/teaching/immunology-more';
import { teaching as inbornLectures } from '@/data/teaching/inborn-errors-of-metabolism';
import { teaching as inbornMore } from '@/data/teaching/inborn-errors-of-metabolism-more';
import { teaching as neuroanatomy } from '@/data/teaching/neuroanatomy';
import { teaching as nucleicAcids } from '@/data/teaching/nucleic-acids';
import { teaching as organology } from '@/data/teaching/organology';
import { teaching as oxygenCarriers } from '@/data/teaching/oxygen-carriers';
import { teaching as renalPhysiology } from '@/data/teaching/renal-physiology';
import { teaching as reproductivePhysiology } from '@/data/teaching/reproductive-physiology';
import { teaching as respiratoryPhysiology } from '@/data/teaching/respiratory-physiology';
import { teaching as respiratorySystemMicro } from '@/data/teaching/respiratory-system-micro';
import { teaching as vitaminAAndVision } from '@/data/teaching/vitamin-a-and-vision';
import { teaching as biochemistryPracticals } from '@/data/teaching/biochemistry-practicals';
import { teaching as physiologyPractical } from '@/data/teaching/physiology-practicals';
import { teaching as generalAnatomy } from '@/data/teaching/general-anatomy';
import { teaching as generalHistology } from '@/data/teaching/general-histology';
import { teaching as embryologyLectures } from '@/data/teaching/embryology';
import { teaching as embryologyIntro } from '@/data/teaching/embryology-intro';
import { teaching as embryologyMore } from '@/data/teaching/embryology-more';
import { teaching as embryologySystems } from '@/data/teaching/embryology-systems';
import { teaching as gastrointestinalSystemMicro } from '@/data/teaching/gastrointestinal-system-micro';
import { teaching as respiratorySystemGross } from '@/data/teaching/respiratory-system-gross';
import { teaching as specialSenses } from '@/data/teaching/special-senses';
import { teaching as metabolismAndTemperature } from '@/data/teaching/metabolism-and-temperature';
import { teaching as upperLimb } from '@/data/teaching/upper-limb';
import { teaching as urinarySystemGross } from '@/data/teaching/urinary-system-gross';

const byTopic: Record<string, Teaching> = {
  'amino-acid-metabolism': aminoAcidMetabolism,
  'blood-coagulation-and-fibrinolysis': bloodCoagulationAndFibrinolysis,
  'cardiovascular-physiology': cardiovascularPhysiology,
  'cardiovascular-system-gross': cardiovascularSystemGross,
  'cardiovascular-system-micro': cardiovascularSystemMicro,
  'central-nervous-system': { ...centralNervousSystemLectures, ...centralNervousSystemMore },
  'cholesterol-and-bile-biosynthesis': cholesterolAndBileBiosynthesis,
  'collagen-synthesis': collagenSynthesis,
  'endocrinology': { ...endocrinologyLectures, ...endocrinologyMore },
  'fatty-acid-biosynthesis': fattyAcidBiosynthesis,
  'free-radicals-and-oxygen-toxicity': freeRadicalsAndOxygenToxicity,
  'gastrointestinal-physiology': gastrointestinalPhysiology,
  'gastrointestinal-system-gross': gastrointestinalSystemGross,
  'head-and-neck': headAndNeck,
  'heme-metabolism': hemeMetabolism,
  'hormones-endocrine-biochemistry': hormonesEndocrineBiochemistry,
  'immunology': { ...immunologyLectures, ...immunologyMore },
  'inborn-errors-of-metabolism': { ...inbornLectures, ...inbornMore },
  'neuroanatomy': neuroanatomy,
  'nucleic-acids': nucleicAcids,
  organology,
  'oxygen-carriers': oxygenCarriers,
  'renal-physiology': renalPhysiology,
  'reproductive-physiology': reproductivePhysiology,
  'respiratory-physiology': respiratoryPhysiology,
  'respiratory-system-gross': respiratorySystemGross,
  'respiratory-system-micro': respiratorySystemMicro,
  embryology: { ...embryologyLectures, ...embryologyMore, ...embryologyIntro, ...embryologySystems },
  'gastrointestinal-system-micro': gastrointestinalSystemMicro,
  histology: generalHistology,
  'vitamin-a-and-vision': vitaminAAndVision,
  'biochemistry-practicals': biochemistryPracticals,
  'physiology-practicals': physiologyPractical,
  'general-anatomy': generalAnatomy,
  'special-senses': specialSenses,
  'metabolism-and-temperature': metabolismAndTemperature,
  'upper-limb': upperLimb,
  'urinary-system-gross': urinarySystemGross,
};

export const teachingTopics = Object.keys(byTopic);

/** The teaching paragraphs for one lesson section, if there are any. */
export function teachingFor(topicId: string, lessonId: string, index: number): string[] | undefined {
  const paragraphs = byTopic[topicId]?.[lessonId]?.[index];
  return paragraphs?.length ? paragraphs : undefined;
}

/** Every teaching paragraph of a topic (for checks). */
export const teachingOf = (topicId: string): Teaching => byTopic[topicId] ?? {};
