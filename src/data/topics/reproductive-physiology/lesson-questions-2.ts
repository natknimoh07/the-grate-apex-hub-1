// Physiology → Reproductive Physiology: more practice questions for lesson 2 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/reproductive-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions2: Q[] = [
  // ─── S1 Spermatogenesis ────────────────────────────────────────────
  mcq('lq2-1-1', 'spermatogenesis', 'When does spermatogenesis begin?', 'At puberty', ['At birth', 'In the fetus', 'At menopause'], { explanation: 'It continues through life.' }),
  mcq('lq2-1-2', 'spermatogenesis', 'How long does each sperm take to develop?', 'About 74 days', ['About 7 days', 'About 7 months', 'About 24 hours'], { explanation: 'Slide 22.' }),
  mcq('lq2-1-3', 'spermatogenesis', 'What are the three phases?', 'Proliferative, meiotic and spermiogenic', ['Meiotic, mitotic and fusion', 'Proliferative, mitotic and storage at rest', 'Growth, division and capacitation'], { explanation: 'Slide text.' }),
  mcq('lq2-1-4', 'spermatogenesis', 'What cells divide by mitosis in the proliferative phase?', 'Type A spermatogonia', ['Spermatids', 'Secondary spermatocytes', 'Sperm'], { explanation: 'Some stay as stem cells.' }),
  mcq('lq2-1-5', 'spermatogenesis', 'What happens in the meiotic phase?', 'Chromosome number is halved', ['Chromosome number is doubled', 'Cells grow tails', 'Sperm are stored'], { explanation: 'Primary spermatocytes form spermatids.' }),
  mcq('lq2-1-6', 'spermatogenesis', 'How many spermatids come from one primary spermatocyte?', 'Four', ['One', 'Two', 'Eight'], { explanation: 'Each genetically different.' }),
  mcq('lq2-1-7', 'spermatogenesis', 'What happens in the spermiogenic phase?', 'Round spermatids are reshaped into sperm without dividing', ['Cells divide into spermatids', 'Cells undergo meiosis', 'Sperm mature in the epididymis under normal resting conditions'], { explanation: 'A tail, acrosome and tight nucleus form.' }),
  mcq('lq2-1-8', 'spermatogenesis', 'What is spermiation?', 'Release of finished sperm into the tubule lumen', ['Division of spermatogonia during quiet breathing', 'Meiosis', 'Capacitation'], { explanation: 'Slide 25.' }),
  // ─── S2 The spermatozoon ───────────────────────────────────────────
  mcq('lq2-2-1', 'sperm-structure', 'What does the sperm head contain?', 'The nucleus with tightly packed DNA and the acrosome', ['Mitochondria', 'The flagellum in the majority of normal healthy adults at rest', 'Cytoplasm'], { explanation: 'Slide text.' }),
  mcq('lq2-2-2', 'sperm-structure', 'What is the acrosome?', 'A cap of digestive enzymes', ['A mitochondrial coil', 'The tail', 'The nucleus in healthy adults'], { explanation: 'It cuts through the egg’s coverings.' }),
  mcq('lq2-2-3', 'sperm-structure', 'What is in the midpiece?', 'Spiral mitochondria that provide ATP', ['The nucleus under normal resting conditions', 'The acrosome', 'Microtubules only'], { explanation: 'The engine.' }),
  mcq('lq2-2-4', 'sperm-structure', 'What is the tail?', 'A flagellum of microtubules', ['A cilium of actin', 'A muscle during quiet breathing', 'A nerve'], { explanation: 'It beats like a whip.' }),
  mcq('lq2-2-5', 'sperm-structure', 'What is the sperm like as a vehicle?', 'Head the cargo, midpiece the engine, tail the propeller', ['Head the engine, tail the cargo', 'Midpiece the cargo', 'Head the propeller in the majority of normal healthy adults at rest'], { explanation: 'Slide text.' }),
  // ─── S3 Maturation and storage ─────────────────────────────────────
  mcq('lq2-3-1', 'sperm-maturation', 'Where do sperm gain the ability to swim forward?', 'In the epididymis', ['In the seminiferous tubule', 'In the vas deferens', 'In the female tract'], { explanation: 'Slide 41.' }),
  mcq('lq2-3-2', 'sperm-maturation', 'How long do sperm spend in the epididymis?', 'About two weeks', ['About two days', 'About two months', 'About two hours'], { explanation: 'They mature and develop motility.' }),
  mcq('lq2-3-3', 'sperm-maturation', 'In what state are sperm stored?', 'Quiet and inactive', ['Highly active at rest', 'Hyperactivated', 'Capacitated'], { explanation: 'It saves energy.' }),
  mcq('lq2-3-4', 'sperm-maturation', 'Where are sperm also stored until ejaculation?', 'The vas deferens', ['The prostate', 'The urethra at rest', 'The scrotum'], { explanation: 'Slide text.' }),
  // ─── S4 Capacitation ───────────────────────────────────────────────
  mcq('lq2-4-1', 'capacitation', 'Where does capacitation occur?', 'In the female reproductive tract', ['In the epididymis', 'In the testis', 'In the vas deferens in most cases'], { explanation: 'Triggered by its secretions.' }),
  mcq('lq2-4-2', 'capacitation', 'How long does capacitation take?', 'About 5–7 hours', ['About 5–7 seconds', 'About 5–7 days', 'About 5–7 weeks'], { explanation: 'Slide 42.' }),
  mcq('lq2-4-3', 'capacitation', 'What is stripped from the sperm?', 'Seminal fluid proteins', ['The tail in healthy adults', 'The acrosome', 'The nucleus'], { explanation: 'The membrane also loses cholesterol.' }),
  mcq('lq2-4-4', 'capacitation', 'What is hyperactivated motility?', 'A vigorous, whip-like swimming pattern', ['Loss of motility', 'Slow swimming under normal resting conditions', 'Swimming backwards'], { explanation: 'It helps push through the egg’s layers.' }),
  mcq('lq2-4-5', 'capacitation', 'What does capacitation prepare the sperm for?', 'The acrosome reaction', ['Meiosis', 'Storage', 'Spermiation in most cases'], { explanation: 'Slide 43.' }),
  mcq('lq2-4-6', 'capacitation', 'Why must sperm wait for capacitation in the female tract?', 'So the acrosome is not released too early', ['To gain a tail under normal resting conditions', 'To mature the nucleus', 'To make testosterone'], { explanation: 'Slide text.' }),
];
