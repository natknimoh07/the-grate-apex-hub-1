// Physiology → Reproductive Physiology: more practice questions for lesson 1 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/reproductive-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions1: Q[] = [
  // ─── S1 Reproduction ───────────────────────────────────────────────
  mcq('lq1-1-1', 'reproduction', 'For what is reproduction essential?', 'The survival of the species', ['The survival of the individual', 'Daily metabolism', 'Growth of the individual'], { explanation: 'A person can live a healthy life without reproducing.' }),
  mcq('lq1-1-2', 'reproduction', 'What are gametes?', 'Sperm and eggs', ['Sex hormones', 'Gonads in adults', 'Ducts'], { explanation: 'Each has half the normal number of chromosomes.' }),
  mcq('lq1-1-3', 'reproduction', 'Why do children resemble both parents but are not identical to either?', 'Genes from both gametes are mixed', ['They copy one parent', 'Chromosomes double', 'Genes are lost during quiet breathing'], { explanation: 'Half from each parent.' }),
  mcq('lq1-1-4', 'reproduction', 'Which parts do male and female systems share in plan?', 'Gonads, ducts, accessory glands and external genitalia', ['Only gonads in the majority of normal healthy adults at rest', 'Only ducts', 'Only hormones'], { explanation: 'Slide 6.' }),
  mcq('lq1-1-5', 'reproduction', 'Who controls both systems?', 'The same hypothalamic and pituitary hormones', ['Different brain areas', 'The adrenal glands under normal resting conditions', 'The thyroid'], { explanation: 'Slide text.' }),
  // ─── S2 Parts of the male system ───────────────────────────────────
  mcq('lq1-2-1', 'male-organs', 'What are the primary male organs?', 'The testes', ['The epididymis', 'The prostate', 'The penis'], { explanation: 'They make sperm and testosterone.' }),
  mcq('lq1-2-2', 'male-organs', 'What are the two functions of the testis?', 'Spermatogenesis and steroidogenesis', ['Storage and transport', 'Digestion and storage', 'Filtration and secretion in most cases'], { explanation: 'Slide text.' }),
  mcq('lq1-2-3', 'male-organs', 'Where do sperm mature and get stored?', 'The epididymis', ['The vas deferens', 'The urethra', 'The prostate'], { explanation: 'Slide text.' }),
  mcq('lq1-2-4', 'male-organs', 'What carries sperm up into the pelvis?', 'The ductus (vas) deferens', ['The epididymis in most cases', 'The urethra', 'The ejaculatory duct'], { explanation: 'Slide text.' }),
  order('lq1-2-5', 'male-organs', 'Put the male ducts in order from the testis outwards.', ['Epididymis', 'Ductus deferens', 'Ejaculatory duct', 'Urethra'], { explanation: 'Slide text.' }),
  mcq('lq1-2-6', 'male-organs', 'Which are accessory glands?', 'Seminal vesicles, prostate and bulbourethral glands', ['Testes and epididymis', 'Scrotum and penis in the majority of normal healthy adults at rest', 'Vas deferens and urethra'], { explanation: 'They add fluids to make semen.' }),
  mcq('lq1-2-7', 'male-organs', 'Why is the scrotum outside the body?', 'To keep the testes cool', ['To protect against infection', 'To store sperm', 'To make hormones'], { explanation: 'Slide text.' }),
  // ─── S3 The testis ─────────────────────────────────────────────────
  mcq('lq1-3-1', 'testis-structure', 'What is the tunica vaginalis?', 'A smooth double layer derived from the abdominal lining', ['A tough white capsule', 'A layer of blood vessels', 'A muscle in the majority of normal healthy adults at rest'], { explanation: 'It lets the testis move freely.' }),
  mcq('lq1-3-2', 'testis-structure', 'What is the tunica albuginea?', 'A tough white capsule that divides the testis into lobules', ['A double smooth layer in the majority of normal healthy adults at rest', 'A layer of vessels', 'A duct'], { explanation: 'About 250–300 lobules.' }),
  mcq('lq1-3-3', 'testis-structure', 'How long is each seminiferous tubule uncoiled?', 'About 80 cm', ['About 8 cm', 'About 8 m', 'About 80 mm'], { explanation: 'One to four per lobule.' }),
  mcq('lq1-3-4', 'testis-structure', 'Where are sperm made?', 'In the seminiferous tubules', ['In the rete testis', 'In the epididymis in most cases', 'In the prostate'], { explanation: 'Slide text.' }),
  mcq('lq1-3-5', 'testis-structure', 'Through which structure do sperm leave the testis?', 'Efferent ductules', ['Rete testis only', 'Ejaculatory duct', 'Ureter in most cases'], { explanation: 'They enter the epididymis.' }),
  mcq('lq1-3-6', 'testis-structure', 'What is the pampiniform plexus?', 'A network of veins around the testicular artery', ['A network of nerves under normal resting conditions', 'A network of ducts', 'A set of lymph nodes'], { explanation: 'Slides 15–16.' }),
  mcq('lq1-3-7', 'testis-structure', 'Where does testicular lymph drain?', 'To the lumbar (aortic) nodes', ['To the inguinal nodes', 'To the axillary nodes at rest', 'To the iliac nodes'], { explanation: 'Slide 16.' }),
  // ─── S4 Sertoli and Leydig cells ───────────────────────────────────
  mcq('lq1-4-1', 'sertoli-leydig', 'What do Sertoli cells do?', 'Feed and guide developing sperm and make controlling hormones', ['Make testosterone', 'Store sperm', 'Make semen in the majority of normal healthy adults at rest at rest'], { explanation: 'They wrap around many developing sperm.' }),
  mcq('lq1-4-2', 'sertoli-leydig', 'What forms the blood–testis barrier?', 'Tight junctions between Sertoli cells', ['The tunica albuginea in healthy adults', 'The epididymis', 'Leydig cells'], { explanation: 'Slide 18.' }),
  mcq('lq1-4-3', 'sertoli-leydig', 'Why is the barrier important?', 'It protects developing sperm from immune attack', ['It stores sperm', 'It nourishes sperm under normal resting conditions', 'It makes testosterone'], { explanation: 'They carry proteins the immune system has not seen.' }),
  mcq('lq1-4-4', 'sertoli-leydig', 'Where are Leydig cells?', 'In the tissue between the tubules', ['Inside the tubules', 'In the epididymis', 'In the prostate during quiet breathing'], { explanation: 'Interstitial tissue.' }),
  mcq('lq1-4-5', 'sertoli-leydig', 'What do Leydig cells make?', 'Testosterone', ['Sperm at rest', 'Inhibin', 'Semen'], { explanation: 'Slide 20.' }),
  mcq('lq1-4-6', 'sertoli-leydig', 'What stimulates Leydig cells?', 'LH', ['FSH', 'GnRH directly', 'Testosterone'], { explanation: 'They become active at puberty.' }),
  mcq('lq1-4-7', 'sertoli-leydig', 'In which compartment do the earliest germ cells divide?', 'The basal compartment', ['The adluminal compartment', 'The lumen', 'The interstitium'], { explanation: 'Slide 19.' }),
];
