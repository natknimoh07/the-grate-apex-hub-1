// Physiology → Reproductive Physiology: more practice questions for lesson 7 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/reproductive-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions7: Q[] = [
  // ─── S1 Anovulatory cycles ─────────────────────────────────────────
  mcq('lq7-1-1', 'menstrual-disorders', 'What is an anovulatory cycle?', 'A cycle in which no egg is released', ['A cycle with no bleeding', 'A cycle with two eggs in healthy adults', 'A short cycle'], { explanation: 'Slide 45.' }),
  mcq('lq7-1-2', 'menstrual-disorders', 'Why may intense exercise stop ovulation?', 'The hypothalamus stops releasing GnRH', ['The ovary is damaged', 'FSH is excessive', 'Prolactin falls during quiet breathing'], { explanation: 'The brain treats it as unsafe for pregnancy.' }),
  mcq('lq7-1-3', 'menstrual-disorders', 'How does high prolactin stop ovulation?', 'It suppresses GnRH', ['It destroys follicles', 'It raises LH', 'It raises FSH'], { explanation: 'Same mechanism as in breastfeeding.' }),
  mcq('lq7-1-4', 'menstrual-disorders', 'What is polycystic ovary syndrome?', 'Hormone imbalance leaving many small follicles that never mature', ['A single large cyst in the majority of normal healthy adults at rest', 'An ovarian tumour', 'Absence of ovaries'], { explanation: 'Slide 46.' }),
  mcq('lq7-1-5', 'menstrual-disorders', 'What is missing in an anovulatory cycle?', 'A corpus luteum and progesterone', ['Oestrogen', 'FSH under normal resting conditions', 'The endometrium'], { explanation: 'So periods become irregular.' }),
  // ─── S2 Amenorrhoea and abnormal bleeding ──────────────────────────
  mcq('lq7-2-1', 'menstrual-disorders', 'What is primary amenorrhoea?', 'Periods never started by age 15', ['Periods stopped for three months', 'Heavy periods', 'Painful periods'], { explanation: 'Slide text.' }),
  mcq('lq7-2-2', 'menstrual-disorders', 'What is secondary amenorrhoea?', 'Periods stop for three months or more after starting', ['Periods never started', 'Infrequent periods', 'Heavy periods in the majority of normal healthy adults at rest'], { explanation: 'Slide text.' }),
  mcq('lq7-2-3', 'menstrual-disorders', 'What is the commonest cause of secondary amenorrhoea?', 'Pregnancy', ['Stress', 'Exercise', 'Weight loss'], { explanation: 'Then breastfeeding.' }),
  mcq('lq7-2-4', 'menstrual-disorders', 'What is oligomenorrhoea?', 'Infrequent periods with gaps over 36 days', ['Frequent periods under 21 days in most cases', 'Heavy periods', 'Painful periods'], { explanation: 'Slide text.' }),
  mcq('lq7-2-5', 'menstrual-disorders', 'What is polymenorrhoea?', 'Cycles shorter than 21 days', ['Cycles longer than 36 days', 'Heavy bleeding in most cases', 'No periods'], { explanation: 'Often with irregular ovulation.' }),
  mcq('lq7-2-6', 'menstrual-disorders', 'What is menorrhagia?', 'Heavy menstrual bleeding', ['Painful periods', 'Absent periods', 'Infrequent periods at rest'], { explanation: 'Hormones, fibroids or polyps.' }),
  mcq('lq7-2-7', 'menstrual-disorders', 'What mainly causes dysmenorrhoea?', 'Prostaglandins making the uterus contract', ['Oestrogen in the majority of normal healthy adults at rest', 'Fibrinolysin', 'Progesterone'], { explanation: 'Anti-inflammatory drugs relieve it.' }),
  // ─── S3 Estrogens ──────────────────────────────────────────────────
  mcq('lq7-3-1', 'estrogens', 'Which is the most potent oestrogen?', '17β-estradiol', ['Estrone', 'Estriol at rest', 'Progesterone'], { explanation: 'The others are weaker.' }),
  mcq('lq7-3-2', 'estrogens', 'What enzyme makes oestrogen from androgens?', 'Aromatase', ['5α-reductase', 'Amylase', 'Lipase'], { explanation: 'Fat tissue contains it.' }),
  mcq('lq7-3-3', 'estrogens', 'How is oestrogen carried in blood?', '60% albumin, 38% SHBG, 2% free', ['All free', '98% free', 'All on SHBG during quiet breathing'], { explanation: 'Slide 53.' }),
  mcq('lq7-3-4', 'estrogens', 'What do oestrogens do at puberty?', 'Produce female secondary sexual characteristics and close the growth plates', ['Cause facial hair in the majority of normal healthy adults at rest in adults', 'Deepen the voice', 'Stop breast growth'], { explanation: 'Slide text.' }),
  mcq('lq7-3-5', 'estrogens', 'What do oestrogens do to bone?', 'Protect it by reducing breakdown', ['Weaken it', 'No effect under normal resting conditions', 'Increase breakdown'], { explanation: 'Loss at menopause raises osteoporosis risk.' }),
  mcq('lq7-3-6', 'estrogens', 'What do oestrogens do to blood cholesterol?', 'Lower it', ['Raise it', 'No effect', 'Double it'], { explanation: 'Slide text.' }),
  mcq('lq7-3-7', 'estrogens', 'Which are the main sources of oestrogen?', 'Follicles, corpus luteum and the placenta in pregnancy', ['Pituitary', 'Thyroid', 'Pancreas in the majority of normal healthy adults at rest'], { explanation: 'Small amounts from adrenals, brain and fat.' }),
  // ─── S4 Progestins ─────────────────────────────────────────────────
  mcq('lq7-4-1', 'progestins', 'Which is the most important progestin?', 'Progesterone', ['Oestradiol', 'Testosterone', 'Relaxin'], { explanation: 'The hormone of pregnancy.' }),
  mcq('lq7-4-2', 'progestins', 'Where is progesterone mainly made after ovulation?', 'The corpus luteum', ['The pituitary at rest', 'The adrenal', 'The thyroid'], { explanation: 'Placenta in pregnancy.' }),
  mcq('lq7-4-3', 'progestins', 'What does progesterone do to the endometrium?', 'Makes it secretory', ['Makes it proliferative', 'Sheds it', 'Thins it'], { explanation: 'It feeds an embryo.' }),
  mcq('lq7-4-4', 'progestins', 'What does progesterone do to the uterine muscle?', 'Makes it less excitable', ['More excitable', 'No effect in healthy adults', 'Stronger'], { explanation: 'It prevents expulsion of an embryo.' }),
  mcq('lq7-4-5', 'progestins', 'What does progesterone do to the respiratory centre?', 'Increases its sensitivity to CO₂', ['Decreases it', 'No effect', 'Stops it under normal resting conditions'], { explanation: 'Deeper breathing in the luteal phase and pregnancy.' }),
  mcq('lq7-4-6', 'progestins', 'How is progesterone carried in blood?', '80% albumin, 18% binding globulin, 2% free', ['All free in the majority of normal healthy adults at rest', '98% free', 'All on SHBG'], { explanation: 'Slide 58.' }),
  // ─── S5 Relaxin and inhibin ────────────────────────────────────────
  mcq('lq7-5-1', 'relaxin-inhibin', 'What does relaxin do in pregnancy?', 'Reduces uterine contractions and later loosens pelvic joints and softens the cervix', ['Increases contractions', 'Makes milk in the majority of normal healthy adults at rest under normal resting conditions', 'Raises temperature'], { explanation: 'Slide text.' }),
  mcq('lq7-5-2', 'relaxin-inhibin', 'Where is relaxin made?', 'Corpus luteum, placenta and the pregnant uterine lining', ['The pituitary', 'The adrenal', 'The thyroid in the majority of normal healthy adults at rest'], { explanation: 'Under hCG influence.' }),
  mcq('lq7-5-3', 'relaxin-inhibin', 'Where is inhibin made?', 'By granulosa cells', ['By theca cells at rest', 'By the pituitary', 'By the uterus'], { explanation: 'Slide text.' }),
  mcq('lq7-5-4', 'relaxin-inhibin', 'What does inhibin do?', 'Reduces FSH release', ['Increases FSH', 'Reduces LH in adults', 'Increases LH'], { explanation: 'It helps ensure one dominant follicle.' }),
  mcq('lq7-5-5', 'relaxin-inhibin', 'What does inhibin do locally in the ovary?', 'Increases androgen production', ['Decreases androgen', 'Makes oestrogen', 'Makes progesterone in most cases'], { explanation: 'Androgens in turn stimulate more inhibin.' }),
];
