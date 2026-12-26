// Textbook notes (owner, 2026-10-29: "instead of just saying read more in a
// textbook, add a small extract that communicates what you want to teach").
// The books are copyrighted and the app is public, so these are NOT extracts:
// each is a short summary, in our own words, of what the section's own textbook
// pages (data/textbook-refs/) add to the slides — a clearer explanation, the
// "why", a link or a clinical point. Shown as "From the textbook (summarised)"
// with the pages, on the Read tab and HB2 lesson pages. Sections whose only
// textbook is Lehninger have none yet (its text was not available).
// tests/textbook-notes.test.mjs checks every note belongs to a section that has
// textbook pages.
import type { TextbookNotes } from '@/data/textbook-notes/types';
import { notes as aminoAcidMetabolism } from '@/data/textbook-notes/amino-acid-metabolism';
import { notes as bloodCoagulationAndFibrinolysis } from '@/data/textbook-notes/blood-coagulation-and-fibrinolysis';
import { notes as cardiovascularPhysiology } from '@/data/textbook-notes/cardiovascular-physiology';
import { notes as cardiovascularSystemGross } from '@/data/textbook-notes/cardiovascular-system-gross';
import { notes as centralNervousSystemLectures } from '@/data/textbook-notes/central-nervous-system';
import { notes as centralNervousSystemMore } from '@/data/textbook-notes/central-nervous-system-more';
import { notes as collagenSynthesis } from '@/data/textbook-notes/collagen-synthesis';
import { notes as endocrinologyLectures } from '@/data/textbook-notes/endocrinology';
import { notes as endocrinologyMore } from '@/data/textbook-notes/endocrinology-more';
import { notes as freeRadicalsAndOxygenToxicity } from '@/data/textbook-notes/free-radicals-and-oxygen-toxicity';
import { notes as gastrointestinalPhysiology } from '@/data/textbook-notes/gastrointestinal-physiology';
import { notes as gastrointestinalSystemGross } from '@/data/textbook-notes/gastrointestinal-system-gross';
import { notes as headAndNeck } from '@/data/textbook-notes/head-and-neck';
import { notes as hormonesEndocrineBiochemistry } from '@/data/textbook-notes/hormones-endocrine-biochemistry';
import { notes as immunologyLectures } from '@/data/textbook-notes/immunology';
import { notes as immunologyMore } from '@/data/textbook-notes/immunology-more';
import { notes as neuroanatomy } from '@/data/textbook-notes/neuroanatomy';
import { notes as nucleicAcids } from '@/data/textbook-notes/nucleic-acids';
import { notes as organology } from '@/data/textbook-notes/organology';
import { notes as oxygenCarriers } from '@/data/textbook-notes/oxygen-carriers';
import { notes as renalPhysiology } from '@/data/textbook-notes/renal-physiology';
import { notes as reproductivePhysiology } from '@/data/textbook-notes/reproductive-physiology';
import { notes as respiratoryPhysiology } from '@/data/textbook-notes/respiratory-physiology';
import { notes as respiratorySystemGross } from '@/data/textbook-notes/respiratory-system-gross';
import { notes as specialSenses } from '@/data/textbook-notes/special-senses';
import { notes as metabolismAndTemperature } from '@/data/textbook-notes/metabolism-and-temperature';
import { notes as upperLimb } from '@/data/textbook-notes/upper-limb';
import { notes as urinarySystemGross } from '@/data/textbook-notes/urinary-system-gross';
import { notes as cardiovascularSystemMicro } from '@/data/textbook-notes/cardiovascular-system-micro';
import { notes as respiratorySystemMicro } from '@/data/textbook-notes/respiratory-system-micro';
import { notes as inbornMore } from '@/data/textbook-notes/inborn-errors-of-metabolism-more';
import { notes as vitaminAAndVision } from '@/data/textbook-notes/vitamin-a-and-vision';
import { notes as biochemistryPracticals } from '@/data/textbook-notes/biochemistry-practicals';
import { notes as physiologyPractical } from '@/data/textbook-notes/physiology-practicals';
import { notes as generalAnatomy } from '@/data/textbook-notes/general-anatomy';
import { notes as generalHistology } from '@/data/textbook-notes/general-histology';
import { notes as embryologyLectures } from '@/data/textbook-notes/embryology';
import { notes as embryologyIntro } from '@/data/textbook-notes/embryology-intro';
import { notes as embryologyMore } from '@/data/textbook-notes/embryology-more';
import { notes as embryologySystems } from '@/data/textbook-notes/embryology-systems';
import { notes as gastrointestinalSystemMicro } from '@/data/textbook-notes/gastrointestinal-system-micro';

const byTopic: Record<string, TextbookNotes> = {
  'amino-acid-metabolism': aminoAcidMetabolism,
  'blood-coagulation-and-fibrinolysis': bloodCoagulationAndFibrinolysis,
  'cardiovascular-physiology': cardiovascularPhysiology,
  'cardiovascular-system-gross': cardiovascularSystemGross,
  'central-nervous-system': { ...centralNervousSystemLectures, ...centralNervousSystemMore },
  'collagen-synthesis': collagenSynthesis,
  'endocrinology': { ...endocrinologyLectures, ...endocrinologyMore },
  'free-radicals-and-oxygen-toxicity': freeRadicalsAndOxygenToxicity,
  'gastrointestinal-physiology': gastrointestinalPhysiology,
  'gastrointestinal-system-gross': gastrointestinalSystemGross,
  'head-and-neck': headAndNeck,
  'hormones-endocrine-biochemistry': hormonesEndocrineBiochemistry,
  'immunology': { ...immunologyLectures, ...immunologyMore },
  'neuroanatomy': neuroanatomy,
  'nucleic-acids': nucleicAcids,
  organology,
  'oxygen-carriers': oxygenCarriers,
  'renal-physiology': renalPhysiology,
  'reproductive-physiology': reproductivePhysiology,
  'respiratory-physiology': respiratoryPhysiology,
  'respiratory-system-gross': respiratorySystemGross,
  histology: generalHistology,
  'vitamin-a-and-vision': vitaminAAndVision,
  'biochemistry-practicals': biochemistryPracticals,
  'physiology-practicals': physiologyPractical,
  'inborn-errors-of-metabolism': inbornMore,
  'general-anatomy': generalAnatomy,
  'special-senses': specialSenses,
  'metabolism-and-temperature': metabolismAndTemperature,
  'upper-limb': upperLimb,
  'urinary-system-gross': urinarySystemGross,
  'cardiovascular-system-micro': cardiovascularSystemMicro,
  'respiratory-system-micro': respiratorySystemMicro,
  embryology: { ...embryologyLectures, ...embryologyMore, ...embryologyIntro, ...embryologySystems },
  'gastrointestinal-system-micro': gastrointestinalSystemMicro,
};

export const textbookNoteTopics = Object.keys(byTopic);

/** The note for one lesson section, if there is one. */
export function textbookNoteFor(topicId: string, lessonId: string, index: number): string | undefined {
  return byTopic[topicId]?.[lessonId]?.[index];
}

/** Every note of a topic (for checks). */
export const textbookNotesOf = (topicId: string): TextbookNotes => byTopic[topicId] ?? {};
