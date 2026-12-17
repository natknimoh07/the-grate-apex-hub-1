// Physiology → Endocrinology: more practice questions for lesson 3 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/endocrinology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions3: Q[] = [
  // ─── S1 Anterior pituitary hormones ────────────────────────────────
  mcq('lq3-1-1', 'anterior-pituitary', 'Why is the anterior pituitary called the master gland?', 'Most of its hormones control other glands', ['It is the largest gland', 'It makes all hormones during quiet breathing', 'It is under no control'], { explanation: 'Trophic hormones.' }),
  mcq('lq3-1-2', 'anterior-pituitary', 'What does TSH act on?', 'The thyroid', ['The adrenal cortex', 'The ovaries', 'The breast'], { explanation: 'It drives T3 and T4 production.' }),
  mcq('lq3-1-3', 'anterior-pituitary', 'What does ACTH act on?', 'The adrenal cortex', ['The thyroid', 'The testes', 'The breast in adults'], { explanation: 'It makes cortisol.' }),
  mcq('lq3-1-4', 'anterior-pituitary', 'Which hormones are the gonadotropins?', 'FSH and LH', ['TSH and ACTH', 'GH and prolactin', 'ADH and oxytocin'], { explanation: 'They act on ovaries and testes.' }),
  mcq('lq3-1-5', 'anterior-pituitary', 'Which two anterior pituitary hormones act directly on tissues?', 'Growth hormone and prolactin', ['TSH and ACTH in healthy adults', 'FSH and LH', 'ACTH and MSH'], { explanation: 'The rest are trophic hormones.' }),
  mcq('lq3-1-6', 'anterior-pituitary', 'What does prolactin act on?', 'The breast', ['The thyroid', 'The bone', 'The liver'], { explanation: 'Development and milk production.' }),
  // ─── S2 What growth hormone does ───────────────────────────────────
  mcq('lq3-2-1', 'gh-actions', 'What does growth hormone do to cells?', 'Makes them bigger and more numerous', ['Makes them smaller', 'Only makes them bigger in most cases', 'Kills old cells'], { explanation: 'Hypertrophy and hyperplasia.' }),
  mcq('lq3-2-2', 'gh-actions', 'What is its effect on protein?', 'Increases amino acid uptake and protein synthesis', ['Increases protein breakdown', 'Reduces synthesis', 'No effect in the majority of normal healthy adults at rest'], { explanation: 'Slide 28.' }),
  mcq('lq3-2-3', 'gh-actions', 'What is its effect on fat?', 'It releases stored fat to be burned for energy', ['It stores fat in the majority of normal healthy adults at rest', 'It makes fat', 'No effect'], { explanation: 'Fat for fuel, glucose spared.' }),
  mcq('lq3-2-4', 'gh-actions', 'What is its effect on glucose?', 'It reduces glucose use and raises blood glucose', ['It lowers blood glucose', 'It makes glycogen only under normal resting conditions', 'No effect'], { explanation: 'It is diabetogenic.' }),
  mcq('lq3-2-5', 'gh-actions', 'Why is growth hormone called diabetogenic?', 'It opposes insulin and raises blood glucose', ['It destroys islets', 'It lowers insulin receptors', 'It increases appetite during quiet breathing'], { explanation: 'Excess can cause diabetes.' }),
  mcq('lq3-2-6', 'gh-actions', 'Where does growth hormone lengthen bones?', 'At the growth plates', ['At the periosteum only', 'In the marrow', 'In the joints'], { explanation: 'Chondrocytes multiply and lay down matrix.' }),
  mcq('lq3-2-7', 'gh-actions', 'What mediates many of GH’s effects?', 'Insulin-like growth factors (somatomedins) from the liver', ['Cortisol in the majority of normal healthy adults at rest at rest', 'Thyroxine', 'Insulin'], { explanation: 'Slide 32.' }),
  // ─── S3 Control of growth hormone ──────────────────────────────────
  mcq('lq3-3-1', 'gh-control', 'When is the largest GH burst released?', 'During deep sleep', ['After meals', 'During exercise only', 'At noon'], { explanation: 'It is released in pulses.' }),
  mcq('lq3-3-2', 'gh-control', 'When is GH level highest through life?', 'At puberty', ['In infancy', 'In middle age', 'In old age'], { explanation: 'The growth spurt.' }),
  mcq('lq3-3-3', 'gh-control', 'Which stimulates GH release?', 'Fasting, exercise and low blood sugar', ['High blood glucose', 'Obesity under normal resting conditions', 'Cortisol'], { explanation: 'GH shifts to fat burning.' }),
  mcq('lq3-3-4', 'gh-control', 'Which inhibits GH release?', 'Somatostatin, cortisol and negative feedback', ['GHRH', 'Sleep', 'Stress in the majority of normal healthy adults at rest'], { explanation: 'Slide 32.' }),
  mcq('lq3-3-5', 'gh-control', 'Why can long-term steroids slow children’s growth?', 'Cortisol inhibits GH', ['Cortisol raises GH', 'Steroids close the growth plates', 'Steroids destroy the liver'], { explanation: 'Slide text.' }),
  mcq('lq3-3-6', 'gh-control', 'What stimulates GH after a protein meal?', 'High amino acid levels', ['High glucose in most cases', 'High fat', 'High calcium'], { explanation: 'Plentiful building blocks.' }),
  // ─── S4 Too much or too little growth hormone ──────────────────────
  mcq('lq3-4-1', 'gh-disorders', 'What causes gigantism?', 'Excess GH before the growth plates fuse', ['Excess GH after puberty', 'Too little GH under normal resting conditions', 'Excess thyroid hormone'], { explanation: 'Long bones keep lengthening.' }),
  mcq('lq3-4-2', 'gh-disorders', 'What causes acromegaly?', 'Excess GH after puberty', ['Excess GH in childhood', 'Too little GH', 'Excess cortisol in adults'], { explanation: 'Height cannot increase.' }),
  mcq('lq3-4-3', 'gh-disorders', 'Which is a feature of acromegaly?', 'Enlarged hands and feet and a protruding jaw', ['Short stature under normal resting conditions', 'Weight loss', 'Dry skin'], { explanation: 'Bone thickens under the periosteum.' }),
  mcq('lq3-4-4', 'gh-disorders', 'Why does a pituitary tumour cause visual problems?', 'It presses on the optic nerves', ['It destroys the retina', 'It blocks the cornea in most cases', 'It raises eye pressure'], { explanation: 'Slide 37.' }),
  mcq('lq3-4-5', 'gh-disorders', 'What is pituitary dwarfism?', 'Short stature with normal proportions from GH deficiency', ['Short stature with large head', 'Tall stature', 'Obesity in the majority of normal healthy adults at rest at rest'], { explanation: 'Slide 37.' }),
  mcq('lq3-4-6', 'gh-disorders', 'What is Laron dwarfism?', 'GH is present but its receptors do not work', ['GH is absent under normal resting conditions', 'IGF is excessive', 'Thyroid failure'], { explanation: 'GH levels are high, not low.' }),
  // ─── S5 Prolactin ──────────────────────────────────────────────────
  mcq('lq3-5-1', 'prolactin', 'What does prolactin do after delivery?', 'With insulin and cortisol it makes alveoli secrete milk', ['It stops milk', 'It relaxes the uterus in the majority of normal healthy adults at rest', 'It builds ducts only'], { explanation: 'Slide 40.' }),
  mcq('lq3-5-2', 'prolactin', 'Why is there no milk in pregnancy despite high prolactin?', 'High oestrogen and progesterone block its action', ['Prolactin is absent', 'The breast is not formed', 'Oxytocin blocks it under normal resting conditions'], { explanation: 'Milk begins when the placenta is delivered.' }),
  mcq('lq3-5-3', 'prolactin', 'What is the main control of prolactin?', 'Inhibition by dopamine from the hypothalamus', ['Stimulation by TRH only during quiet breathing', 'Stimulation by dopamine', 'Inhibition by oestrogen'], { explanation: 'A brake rather than an accelerator.' }),
  mcq('lq3-5-4', 'prolactin', 'What raises prolactin?', 'Suckling', ['Dopamine', 'Dopamine agonists', 'Weaning'], { explanation: 'It reduces the dopamine brake.' }),
  mcq('lq3-5-5', 'prolactin', 'What do dopamine-like drugs do to prolactin?', 'Lower it; they are used to stop milk production', ['Raise it', 'No effect in the majority of normal healthy adults at rest', 'Convert it'], { explanation: 'Dopamine inhibits prolactin.' }),
  mcq('lq3-5-6', 'prolactin', 'What is galactorrhoea?', 'Milk flow outside pregnancy and lactation', ['Absence of milk', 'Excess menstrual flow', 'Breast pain under normal resting conditions'], { explanation: 'From a prolactin-secreting tumour.' }),
  mcq('lq3-5-7', 'prolactin', 'Why does high prolactin cause amenorrhoea?', 'It suppresses the gonadotropins and ovulation', ['It destroys the ovary under normal resting conditions', 'It raises oestrogen', 'It increases FSH'], { explanation: 'In men it reduces sperm and causes impotence.' }),
  // ─── S6 Melanocyte-stimulating hormone ─────────────────────────────
  mcq('lq3-6-1', 'msh', 'What does MSH act on?', 'Melanocytes of the skin', ['The adrenal cortex', 'The thyroid in most cases', 'The breast'], { explanation: 'It makes them produce melanin.' }),
  mcq('lq3-6-2', 'msh', 'What is the precursor of MSH and ACTH?', 'Pro-opiomelanocortin (POMC)', ['Thyroglobulin', 'Proinsulin', 'Angiotensinogen in most cases'], { explanation: 'Slide 44.' }),
  mcq('lq3-6-3', 'msh', 'How does ACTH relate to α-MSH?', 'The first 13 amino acids of ACTH are the same as α-MSH', ['They are unrelated in the majority of normal healthy adults at rest', 'ACTH is half of MSH', 'MSH is part of GH'], { explanation: 'So ACTH has some MSH activity.' }),
  mcq('lq3-6-4', 'msh', 'Why does the skin darken in Addison’s disease?', 'High ACTH carries MSH activity', ['Low ACTH', 'High cortisol in healthy adults', 'High thyroid hormone'], { explanation: 'Feedback is lost so ACTH rises.' }),
  mcq('lq3-6-5', 'msh', 'Where is skin darkening a clue to adrenal failure?', 'In skin creases and the gums', ['In the nails only', 'In the sclera only', 'In the palms of infants only'], { explanation: 'Slide text.' }),
];
