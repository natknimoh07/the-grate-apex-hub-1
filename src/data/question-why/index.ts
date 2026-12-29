// Real explanations for questions that only said "Slide 17." (owner, 2026-12-28:
// "fix this Explanations that don't explain ... write real ones from your own
// lesson content, topic by topic"). One file per topic, taken from that topic's
// own lesson text (teaching, key points, tables, notes); nothing is made up.
// The slide number is kept at the end. buildTopic uses one only when the
// question's own explanation just points at a slide (pointsOnlyAtSlide), so an
// explanation written in the draft always wins. tests/question-why.test.mjs
// checks them.
import { pointsOnlyAtSlide } from '@/data/question-why/pointer';
import type { QuestionWhy } from '@/data/question-why/types';
import { why as fattyAcidBiosynthesis } from '@/data/question-why/fatty-acid-biosynthesis';
import { why as cholesterolAndBileBiosynthesis } from '@/data/question-why/cholesterol-and-bile-biosynthesis';
import { why as hemeMetabolism } from '@/data/question-why/heme-metabolism';
import { why as oxygenCarriers } from '@/data/question-why/oxygen-carriers';
import { why as bloodCoagulationAndFibrinolysis } from '@/data/question-why/blood-coagulation-and-fibrinolysis';
import { why as hormonesEndocrineBiochemistry } from '@/data/question-why/hormones-endocrine-biochemistry';
import { why as inbornErrorsOfMetabolism } from '@/data/question-why/inborn-errors-of-metabolism';
import { why as collagenSynthesis } from '@/data/question-why/collagen-synthesis';
import { why as freeRadicalsAndOxygenToxicity } from '@/data/question-why/free-radicals-and-oxygen-toxicity';
import { why as aminoAcidMetabolism } from '@/data/question-why/amino-acid-metabolism';
import { why as nucleicAcids } from '@/data/question-why/nucleic-acids';
import { why as immunology } from '@/data/question-why/immunology';
import { why as cardiovascularPhysiology } from '@/data/question-why/cardiovascular-physiology';
import { why as respiratoryPhysiology } from '@/data/question-why/respiratory-physiology';
import { why as centralNervousSystem } from '@/data/question-why/central-nervous-system';
import { why as endocrinology } from '@/data/question-why/endocrinology';
import { why as gastrointestinalPhysiology } from '@/data/question-why/gastrointestinal-physiology';
import { why as renalPhysiology } from '@/data/question-why/renal-physiology';
import { why as reproductivePhysiology } from '@/data/question-why/reproductive-physiology';
import { why as specialSenses } from '@/data/question-why/special-senses';
import { why as organology } from '@/data/question-why/organology';
import { why as cardiovascularSystemGross } from '@/data/question-why/cardiovascular-system-gross';
import { why as respiratorySystemGross } from '@/data/question-why/respiratory-system-gross';
import { why as gastrointestinalSystemGross } from '@/data/question-why/gastrointestinal-system-gross';
import { why as urinarySystemGross } from '@/data/question-why/urinary-system-gross';
import { why as headAndNeck } from '@/data/question-why/head-and-neck';
import { why as neuroanatomy } from '@/data/question-why/neuroanatomy';
import { why as cardiovascularSystemMicro } from '@/data/question-why/cardiovascular-system-micro';
import { why as respiratorySystemMicro } from '@/data/question-why/respiratory-system-micro';
import { why as gastrointestinalSystemMicro } from '@/data/question-why/gastrointestinal-system-micro';
import { why as embryology } from '@/data/question-why/embryology';

const byTopic: Record<string, QuestionWhy> = {
  'fatty-acid-biosynthesis': fattyAcidBiosynthesis,
  'cholesterol-and-bile-biosynthesis': cholesterolAndBileBiosynthesis,
  'heme-metabolism': hemeMetabolism,
  'oxygen-carriers': oxygenCarriers,
  'blood-coagulation-and-fibrinolysis': bloodCoagulationAndFibrinolysis,
  'hormones-endocrine-biochemistry': hormonesEndocrineBiochemistry,
  'inborn-errors-of-metabolism': inbornErrorsOfMetabolism,
  'collagen-synthesis': collagenSynthesis,
  'free-radicals-and-oxygen-toxicity': freeRadicalsAndOxygenToxicity,
  'amino-acid-metabolism': aminoAcidMetabolism,
  'nucleic-acids': nucleicAcids,
  immunology,
  'cardiovascular-physiology': cardiovascularPhysiology,
  'respiratory-physiology': respiratoryPhysiology,
  'central-nervous-system': centralNervousSystem,
  endocrinology,
  'gastrointestinal-physiology': gastrointestinalPhysiology,
  'renal-physiology': renalPhysiology,
  'reproductive-physiology': reproductivePhysiology,
  'special-senses': specialSenses,
  organology,
  'cardiovascular-system-gross': cardiovascularSystemGross,
  'respiratory-system-gross': respiratorySystemGross,
  'gastrointestinal-system-gross': gastrointestinalSystemGross,
  'urinary-system-gross': urinarySystemGross,
  'head-and-neck': headAndNeck,
  neuroanatomy,
  'cardiovascular-system-micro': cardiovascularSystemMicro,
  'respiratory-system-micro': respiratorySystemMicro,
  'gastrointestinal-system-micro': gastrointestinalSystemMicro,
  embryology,
};

export const whyTopics = Object.keys(byTopic);

/** Every written explanation of a topic, by short question id. */
export const whyOf = (topicId: string): QuestionWhy => byTopic[topicId] ?? {};

/** The explanation to show: the question's own, or the written one when its own only names a slide. */
export function explanationFor(topicId: string, questionId: string, own: string | undefined): string | undefined {
  return pointsOnlyAtSlide(own) ? byTopic[topicId]?.[questionId] ?? own : own;
}
