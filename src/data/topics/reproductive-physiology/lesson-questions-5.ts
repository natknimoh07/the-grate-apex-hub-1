// Physiology → Reproductive Physiology: more practice questions for lesson 5 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/reproductive-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions5: Q[] = [
  // ─── S1 The female reproductive system ─────────────────────────────
  mcq('lq5-1-1', 'female-organs', 'What are the primary female organs?', 'The ovaries', ['The uterus', 'The vagina at rest', 'The tubes'], { explanation: 'They release eggs and make oestrogen and progesterone.' }),
  mcq('lq5-1-2', 'female-organs', 'Where does fertilisation usually occur?', 'In the uterine tube', ['In the uterus', 'In the vagina', 'In the ovary at rest'], { explanation: 'The tube catches the egg at ovulation.' }),
  mcq('lq5-1-3', 'female-organs', 'What is the uterus?', 'A thick-walled muscular organ where the embryo implants and develops', ['A duct for eggs in the majority of normal healthy adults at rest at rest', 'A gland', 'The birth canal'], { explanation: 'Slide text.' }),
  mcq('lq5-1-4', 'female-organs', 'What are the roles of the vagina?', 'Receives the penis, lets menstrual fluid out and forms the birth canal', ['Makes eggs', 'Makes hormones in the majority of normal healthy adults at rest at rest', 'Carries the egg'], { explanation: 'Slide text.' }),
  mcq('lq5-1-5', 'female-organs', 'What is the vulva?', 'The external genitalia', ['The internal genitalia', 'The ovary', 'The breast'], { explanation: 'Mons, labia, clitoris and vestibular glands.' }),
  mcq('lq5-1-6', 'female-organs', 'What do the greater vestibular glands do?', 'Secrete lubricating fluid', ['Make eggs', 'Make milk', 'Make hormones in most cases'], { explanation: 'Slide text.' }),
  // ─── S2 The ovary ──────────────────────────────────────────────────
  mcq('lq5-2-1', 'ovary', 'What covers the ovary?', 'Germinal epithelium (simple cuboidal)', ['Squamous epithelium during quiet breathing', 'Mesothelium only', 'Columnar epithelium'], { explanation: 'Over the tunica albuginea.' }),
  mcq('lq5-2-2', 'ovary', 'Where do eggs develop?', 'In the ovarian cortex', ['In the medulla', 'In the tunica albuginea', 'In the tube'], { explanation: 'In follicles.' }),
  mcq('lq5-2-3', 'ovary', 'What does the ovarian medulla contain?', 'Loose connective tissue with vessels, lymphatics and nerves', ['Follicles', 'Oocytes in the majority of normal healthy adults at rest at rest', 'The corpus luteum only'], { explanation: 'Slide 6.' }),
  mcq('lq5-2-4', 'ovary', 'What is a follicle?', 'An oocyte with supporting cells that is also a hormone factory', ['A duct', 'A muscle', 'A gland duct in the majority of normal healthy adults at rest at rest'], { explanation: 'Like a seminiferous tubule.' }),
  mcq('lq5-2-5', 'ovary', 'What shape are the ovaries?', 'Almond-shaped', ['Round in adults', 'Bean-shaped', 'Flat'], { explanation: 'One on each side of the uterus.' }),
  // ─── S3 Oogenesis ──────────────────────────────────────────────────
  mcq('lq5-3-1', 'oogenesis', 'When does oogenesis begin?', 'Before birth', ['At puberty', 'At ovulation', 'At fertilisation'], { explanation: 'In the fetal ovary.' }),
  mcq('lq5-3-2', 'oogenesis', 'At what stage do primary oocytes arrest?', 'Partway through the first meiotic division', ['After the second division', 'Before any division under normal resting conditions', 'At metaphase II'], { explanation: 'For years.' }),
  mcq('lq5-3-3', 'oogenesis', 'How long can a primary oocyte wait?', 'Up to nearly 50 years', ['A few weeks', 'About 1 year', 'About 5 years in adults'], { explanation: 'Until menopause in some cases.' }),
  mcq('lq5-3-4', 'oogenesis', 'About how many oocytes are there at birth?', 'About 2 million', ['About 400', 'About 400,000', 'About 40 million'], { explanation: 'About 400,000 at puberty.' }),
  mcq('lq5-3-5', 'oogenesis', 'How many eggs are ever ovulated?', 'About 400–500', ['About 4–5', 'About 40,000', 'About 2 million'], { explanation: 'Most are lost.' }),
  mcq('lq5-3-6', 'oogenesis', 'What does the first meiotic division produce?', 'A secondary oocyte and a polar body', ['Two equal oocytes during quiet breathing', 'Four oocytes', 'Two sperm'], { explanation: 'Unequal division.' }),
  mcq('lq5-3-7', 'oogenesis', 'When is the second meiotic division completed?', 'Only if a sperm enters', ['At ovulation', 'At puberty in most cases', 'At birth'], { explanation: 'Slide text.' }),
  mcq('lq5-3-8', 'oogenesis', 'How does oogenesis differ from spermatogenesis?', 'One cell gives one egg rather than four sperm', ['One cell gives four eggs', 'It is continuous in adults', 'It starts at puberty under normal resting conditions'], { explanation: 'All resources are concentrated in one egg.' }),
  // ─── S4 The follicular phase ───────────────────────────────────────
  mcq('lq5-4-1', 'ovarian-cycle', 'How long is the luteal phase?', '13–14 days, almost always', ['About 7 days in most cases', 'About 28 days', 'About 1 day'], { explanation: 'The follicular phase varies.' }),
  mcq('lq5-4-2', 'ovarian-cycle', 'What is a primordial follicle?', 'A resting oocyte with a layer of flat granulosa cells', ['A mature follicle', 'A follicle with an antrum under normal resting conditions', 'A corpus luteum'], { explanation: 'Slide 13.' }),
  mcq('lq5-4-3', 'ovarian-cycle', 'What is the zona pellucida?', 'A glycoprotein coat around the oocyte', ['A fluid cavity', 'A layer of theca', 'A muscle under normal resting conditions'], { explanation: 'Laid down in the primary follicle.' }),
  mcq('lq5-4-4', 'ovarian-cycle', 'What does the theca interna do?', 'Makes hormones', ['Makes eggs', 'Stores fluid', 'Protects the oocyte'], { explanation: 'It is glandular.' }),
  mcq('lq5-4-5', 'ovarian-cycle', 'What is the antrum?', 'A fluid-filled cavity in the follicle', ['A layer of cells during quiet breathing', 'A stalk', 'A coat'], { explanation: 'It forms from merged spaces.' }),
  mcq('lq5-4-6', 'ovarian-cycle', 'What is the Graafian follicle?', 'The mature follicle, up to about 2 cm across', ['A primary follicle', 'The corpus luteum under normal resting conditions', 'A resting follicle'], { explanation: 'The oocyte sits on the cumulus oophorus.' }),
  mcq('lq5-4-7', 'ovarian-cycle', 'What is the cumulus oophorus?', 'A stalk of granulosa cells carrying the oocyte', ['The zona pellucida', 'The antrum', 'The theca in the majority of normal healthy adults at rest'], { explanation: 'Slide 14.' }),
  // ─── S5 Ovulation and the luteal phase ─────────────────────────────
  mcq('lq5-5-1', 'ovarian-cycle', 'What triggers ovulation?', 'The LH surge', ['The FSH surge', 'A fall in oestrogen', 'A rise in prolactin'], { explanation: 'About day 14.' }),
  mcq('lq5-5-2', 'ovarian-cycle', 'How long can the egg be fertilised?', 'About a day', ['About a week', 'About an hour', 'About a month'], { explanation: 'In the uterine tube.' }),
  mcq('lq5-5-3', 'ovarian-cycle', 'What is the corpus haemorrhagicum?', 'The empty follicle filled with blood and lymph', ['A mature follicle under normal resting conditions', 'A scar', 'A yellow gland'], { explanation: 'It becomes the corpus luteum.' }),
  mcq('lq5-5-4', 'ovarian-cycle', 'What does the corpus luteum secrete?', 'Large amounts of progesterone and some oestrogen', ['FSH', 'LH in the majority of normal healthy adults at rest', 'hCG'], { explanation: 'It prepares the uterus.' }),
  mcq('lq5-5-5', 'ovarian-cycle', 'How long does the corpus luteum live without pregnancy?', 'About 14 days', ['About 14 hours', 'About 14 weeks', 'About 14 months'], { explanation: 'It then becomes the corpus albicans.' }),
  mcq('lq5-5-6', 'ovarian-cycle', 'What is the corpus albicans?', 'A white scar left by the degenerated corpus luteum', ['A mature follicle', 'A yellow body', 'A new follicle in the majority of normal healthy adults at rest'], { explanation: 'Slide text.' }),
  mcq('lq5-5-7', 'ovarian-cycle', 'What keeps the corpus luteum alive in pregnancy?', 'hCG from the embryo', ['FSH in healthy adults', 'Prolactin', 'Oxytocin'], { explanation: 'Slide text.' }),
];
