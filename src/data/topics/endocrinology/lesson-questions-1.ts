// Physiology → Endocrinology: more practice questions for lesson 1 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/endocrinology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions1: Q[] = [
  // ─── S1 Ways cells communicate ─────────────────────────────────────
  mcq('lq1-1-1', 'chemical-communication', 'What is an autocrine signal?', 'A signal that acts back on the cell that released it', ['A signal released into the blood', 'A signal that acts on close neighbours in healthy adults', 'A secretion into a duct'], { explanation: 'Slide 2.' }),
  mcq('lq1-1-2', 'chemical-communication', 'What is a paracrine signal?', 'A signal that spreads through tissue fluid to nearby cells', ['A signal that acts on the releasing cell', 'A signal carried in the blood', 'A secretion through a duct in the majority of normal healthy adults at rest'], { explanation: 'Like a conversation across a table.' }),
  mcq('lq1-1-3', 'chemical-communication', 'What is an exocrine secretion?', 'A secretion that leaves a gland through a duct', ['A hormone released into blood in healthy adults', 'A signal acting on the same cell', 'A neurotransmitter'], { explanation: 'E.g. sweat or digestive juice.' }),
  mcq('lq1-1-4', 'chemical-communication', 'What is an endocrine signal?', 'A hormone released into the bloodstream', ['A secretion through a duct', 'A signal to neighbouring cells only at rest', 'A nerve impulse'], { explanation: 'It is carried all over the body.' }),
  mcq('lq1-1-5', 'chemical-communication', 'What suits hormones better than nerves?', 'Slow, widespread, long-lasting control', ['Rapid local responses', 'Very fast reflexes', 'Precise single-cell signalling in adults'], { explanation: 'Growth, metabolism, water balance, reproduction.' }),
  mcq('lq1-1-6', 'chemical-communication', 'Which brain region controls much of the endocrine system?', 'The hypothalamus', ['The cerebellum', 'The occipital lobe', 'The pons'], { explanation: 'The two systems work together.' }),
  // ─── S2 Three chemical classes ─────────────────────────────────────
  mcq('lq1-2-1', 'hormone-classes', 'Which are the three chemical families of hormones?', 'Peptides, steroids and amines', ['Lipids, sugars and nucleotides', 'Proteins, vitamins and minerals', 'Peptides, fats and acids'], { explanation: 'Each behaves differently.' }),
  mcq('lq1-2-2', 'hormone-classes', 'Which hormones make up the majority?', 'Peptide hormones', ['Steroid hormones', 'Amine hormones', 'Eicosanoids'], { explanation: 'E.g. insulin, GH, ADH.' }),
  mcq('lq1-2-3', 'hormone-classes', 'How are peptide hormones released quickly?', 'They are stored in vesicles until released', ['They are made on demand during quiet breathing', 'They are carried by proteins', 'They are stored in fat'], { explanation: 'Made on ribosomes and packaged.' }),
  mcq('lq1-2-4', 'hormone-classes', 'From what are steroid hormones made?', 'Cholesterol', ['Tyrosine', 'Amino acid chains', 'Glucose'], { explanation: 'In the adrenal cortex, gonads and placenta.' }),
  mcq('lq1-2-5', 'hormone-classes', 'Why can steroid hormones not be stored in vesicles?', 'They are fat-soluble and would leak out', ['They are too large', 'They are charged under normal resting conditions', 'They are unstable'], { explanation: 'So they are made on demand.' }),
  mcq('lq1-2-6', 'hormone-classes', 'From which amino acid are amine hormones mainly made?', 'Tyrosine', ['Glycine', 'Lysine', 'Leucine at rest'], { explanation: 'Catecholamines and thyroid hormones.' }),
  mcq('lq1-2-7', 'hormone-classes', 'Which amines behave like steroids?', 'The thyroid hormones T3 and T4', ['Adrenaline and noradrenaline at rest', 'Insulin', 'ADH'], { explanation: 'They dissolve in fat.' }),
  // ─── S3 Travelling in the blood ────────────────────────────────────
  mcq('lq1-3-1', 'hormone-transport', 'How do water-soluble hormones travel?', 'Free in the plasma', ['Bound to plasma proteins', 'Inside red cells', 'In lipoproteins'], { explanation: 'So they are short-lived.' }),
  mcq('lq1-3-2', 'hormone-transport', 'How do fat-soluble hormones travel?', 'Mostly bound to plasma proteins', ['Free in the plasma', 'Inside platelets in healthy adults', 'Dissolved in water'], { explanation: 'The bound form is a reservoir.' }),
  mcq('lq1-3-3', 'hormone-transport', 'Which fraction of a protein-bound hormone is active?', 'The small unbound fraction', ['The bound fraction', 'All of it', 'None of it in healthy adults'], { explanation: 'Slide 7.' }),
  mcq('lq1-3-4', 'hormone-action', 'Where do water-soluble hormone receptors lie?', 'On the cell surface', ['Inside the nucleus at rest', 'In the cytoplasm', 'On mitochondria'], { explanation: 'They cannot cross the membrane.' }),
  mcq('lq1-3-5', 'hormone-action', 'What passes the message inside for surface receptors?', 'Second messengers such as cyclic AMP or calcium', ['Genes', 'Steroids in the majority of normal healthy adults at rest', 'Hormone-binding proteins'], { explanation: 'Signal transduction.' }),
  mcq('lq1-3-6', 'hormone-action', 'Where do fat-soluble hormones act?', 'On receptors inside the cell, switching genes on or off', ['On surface receptors', 'On the extracellular matrix', 'On ion channels only in the majority of normal healthy adults at rest'], { explanation: 'Effects take hours but last.' }),
  mcq('lq1-3-7', 'hormone-action', 'What decides which cells a hormone affects?', 'The presence of its specific receptor', ['The size of the cell in healthy adults', 'The blood supply', 'The location in the body'], { explanation: 'A lock-and-key relationship.' }),
  // ─── S4 Control of secretion ───────────────────────────────────────
  mcq('lq1-4-1', 'secretion-control', 'Which is NOT one of the four kinds of input controlling glands?', 'Light', ['Minerals', 'Nutrients', 'Nerves'], { explanation: 'The fourth is other hormones.' }),
  mcq('lq1-4-2', 'secretion-control', 'Which gland responds directly to blood calcium?', 'The parathyroid glands', ['The thyroid', 'The adrenal glands at rest', 'The pituitary'], { explanation: 'They release PTH when calcium falls.' }),
  mcq('lq1-4-3', 'secretion-control', 'What triggers insulin release?', 'A rise in blood glucose', ['A fall in blood glucose', 'A rise in calcium', 'A fall in sodium'], { explanation: 'A nutrient input.' }),
  mcq('lq1-4-4', 'secretion-control', 'What is negative feedback?', 'The result of a hormone’s action switches off its own release', ['A hormone drives its own release', 'A hormone blocks another hormone', 'A nerve signal stops secretion under normal resting conditions'], { explanation: 'Like a thermostat.' }),
  mcq('lq1-4-5', 'secretion-control', 'Which is an example of positive feedback?', 'The LH surge before ovulation', ['Insulin lowering glucose', 'Cortisol suppressing ACTH', 'Thyroid hormone suppressing TSH'], { explanation: 'Also oxytocin in childbirth.' }),
  mcq('lq1-4-6', 'secretion-control', 'When is cortisol highest?', 'In the early morning', ['At midnight in adults', 'In the afternoon', 'After meals'], { explanation: 'Many hormones follow a 24-hour rhythm.' }),
  // ─── S5 Primary and secondary disorders ────────────────────────────
  mcq('lq1-5-1', 'primary-secondary', 'What is a trophic hormone?', 'A hormone that stimulates another gland', ['A hormone from the pancreas', 'A hormone that lowers glucose in most cases', 'A hormone bound to proteins'], { explanation: 'E.g. TSH, ACTH.' }),
  mcq('lq1-5-2', 'primary-secondary', 'What is a primary disorder?', 'A fault in the final gland itself', ['A fault in the pituitary', 'A fault in the hypothalamus', 'A fault in the target tissue at rest'], { explanation: 'Slide 26.' }),
  mcq('lq1-5-3', 'primary-secondary', 'What is a secondary disorder?', 'A fault higher up the chain, in trophic hormone secretion', ['A fault in the final gland under normal resting conditions', 'A fault in the receptor', 'A fault in the blood'], { explanation: 'The gland itself is healthy.' }),
  mcq('lq1-5-4', 'primary-secondary', 'What happens in primary underactivity?', 'The final hormone is low and the trophic hormone is high', ['Both are low', 'Both are high in the majority of normal healthy adults at rest', 'The final hormone is high'], { explanation: 'The brake is removed.' }),
  mcq('lq1-5-5', 'primary-secondary', 'What do you see in a failing pituitary causing low thyroid hormone?', 'Low thyroid hormone and low TSH', ['Low thyroid hormone and high TSH', 'High thyroid hormone and low TSH', 'High thyroid hormone and high TSH'], { explanation: 'Secondary hypothyroidism.' }),
];
