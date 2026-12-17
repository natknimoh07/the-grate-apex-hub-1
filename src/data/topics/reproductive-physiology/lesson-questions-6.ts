// Physiology → Reproductive Physiology: more practice questions for lesson 6 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/reproductive-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions6: Q[] = [
  // ─── S1 The uterine cycle ──────────────────────────────────────────
  mcq('lq6-1-1', 'uterine-cycle', 'What does the menstrual cycle comprise?', 'The ovarian and uterine cycles', ['The ovarian cycle only', 'The uterine cycle only in adults', 'The hormonal cycle only'], { explanation: 'Counted from the first day of bleeding.' }),
  mcq('lq6-1-2', 'uterine-cycle', 'Which endometrial layer stays in place?', 'The stratum basale', ['The stratum functionale', 'The myometrium', 'The perimetrium'], { explanation: 'It regrows the lining.' }),
  mcq('lq6-1-3', 'uterine-cycle', 'Which layer is shed?', 'The stratum functionale', ['The stratum basale', 'The myometrium', 'The serosa in most cases'], { explanation: 'It has spiral arteries.' }),
  mcq('lq6-1-4', 'uterine-cycle', 'What are the days of the menstrual phase?', 'About days 1–5', ['About days 6–14', 'About days 15–28', 'About days 14–19'], { explanation: 'The functional layer is shed.' }),
  mcq('lq6-1-5', 'uterine-cycle', 'What drives the proliferative phase?', 'Rising oestrogen from growing follicles', ['Progesterone under normal resting conditions', 'FSH alone', 'hCG'], { explanation: 'About days 6–14.' }),
  mcq('lq6-1-6', 'uterine-cycle', 'What happens in the secretory phase?', 'Glands enlarge and secrete mucus and glycogen', ['The lining is shed', 'Follicles grow under normal resting conditions', 'The lining thins'], { explanation: 'Under progesterone and oestrogen.' }),
  mcq('lq6-1-7', 'uterine-cycle', 'How long is the secretory phase?', 'About 14 days', ['About 5 days', 'About 28 days', 'About 1 day'], { explanation: 'It matches the corpus luteum’s life.' }),
  mcq('lq6-1-8', 'uterine-cycle', 'What causes menstruation?', 'Falling hormones cause spiral arteries to constrict and the lining to be shed', ['Rising progesterone', 'Rising oestrogen only', 'A rise in LH in the majority of normal healthy adults at rest in healthy adults'], { explanation: 'Mediated by prostaglandins.' }),
  mcq('lq6-1-9', 'uterine-cycle', 'Why does menstrual blood not clot?', 'Breaking-down endometrium releases fibrinolysin', ['It contains heparin under normal resting conditions', 'It lacks platelets', 'It is too diluted'], { explanation: 'Slide 24.' }),
  mcq('lq6-1-10', 'uterine-cycle', 'What blood loss is abnormal?', 'More than 80 mL', ['More than 8 mL', 'More than 800 mL', 'More than 20 mL'], { explanation: 'Slide 24.' }),
  // ─── S2 Changes in other organs ────────────────────────────────────
  mcq('lq6-2-1', 'cyclic-changes', 'What is cervical mucus like before ovulation?', 'Thin, watery and stretchy', ['Thick and sticky', 'Absent during quiet breathing', 'Yellow and dense'], { explanation: 'Like raw egg white; it helps sperm.' }),
  mcq('lq6-2-2', 'cyclic-changes', 'What is cervical mucus like after ovulation?', 'Thick and sticky, a barrier to sperm', ['Thin and watery', 'Absent', 'Stretchy under normal resting conditions'], { explanation: 'Under progesterone.' }),
  mcq('lq6-2-3', 'cyclic-changes', 'What do oestrogen and progesterone do in the breast?', 'Oestrogen grows ducts; progesterone grows lobules and alveoli', ['Both shrink the breast in the majority of normal healthy adults at rest', 'Oestrogen grows alveoli', 'No effect'], { explanation: 'Breasts may swell before a period.' }),
  mcq('lq6-2-4', 'cyclic-changes', 'What does progesterone do to body temperature?', 'Raises it by about 0.5–1 °C', ['Lowers it', 'No effect during quiet breathing', 'Raises it by 5 °C'], { explanation: 'Used to detect ovulation.' }),
  mcq('lq6-2-5', 'cyclic-changes', 'When does basal body temperature rise?', 'After ovulation, until menstruation', ['Before ovulation', 'During menstruation', 'Throughout under normal resting conditions'], { explanation: 'Slide 35.' }),
  mcq('lq6-2-6', 'cyclic-changes', 'Which are premenstrual changes?', 'Oedema, tension and headache', ['Weight loss in healthy adults', 'Hair growth', 'Improved sleep'], { explanation: 'Slide 35.' }),
  // ─── S3 The hypothalamic–pituitary–ovarian axis ────────────────────
  mcq('lq6-3-1', 'hpo-axis', 'How is GnRH released?', 'In pulses', ['Continuously', 'Once a month', 'Only at ovulation'], { explanation: 'It makes the pituitary release FSH and LH.' }),
  mcq('lq6-3-2', 'hpo-axis', 'What does LH stimulate in the follicle?', 'Theca cells to make androgens', ['Granulosa cells to make androgens', 'Granulosa cells to make LH', 'Oocyte division'], { explanation: 'Two cells, two hormones.' }),
  mcq('lq6-3-3', 'hpo-axis', 'What does FSH do in granulosa cells?', 'Switches on aromatase, converting androgens to oestrogen', ['Makes androgens', 'Makes progesterone in the majority of normal healthy adults at rest', 'Makes LH'], { explanation: 'Slide text.' }),
  mcq('lq6-3-4', 'hpo-axis', 'What feedback holds FSH and LH down for most of the cycle?', 'Negative feedback from oestrogen and inhibin', ['Positive feedback', 'No feedback', 'Feedback from progesterone only in most cases'], { explanation: 'Slide 39.' }),
  mcq('lq6-3-5', 'hpo-axis', 'What triggers the LH surge?', 'High oestrogen for a couple of days acting by positive feedback', ['A fall in oestrogen in the majority of normal healthy adults at rest', 'High progesterone', 'High inhibin'], { explanation: 'Slide text.' }),
  mcq('lq6-3-6', 'hpo-axis', 'How long after the LH surge does ovulation occur?', 'About 34–36 hours', ['About 3–6 hours', 'About 3–6 days at rest', 'About 3–6 weeks'], { explanation: 'Slide 39.' }),
  mcq('lq6-3-7', 'hpo-axis', 'What does the corpus luteum do to FSH and LH?', 'Strongly inhibits them, so no new follicles develop', ['Stimulates them', 'No effect', 'Raises FSH only in the majority of normal healthy adults at rest'], { explanation: 'Progesterone and oestrogen.' }),
  mcq('lq6-3-8', 'hpo-axis', 'How long until the corpus luteum fails without pregnancy?', 'About 12–16 days', ['About 2 days at rest', 'About 40 days', 'About 6 months'], { explanation: 'FSH then rises and a new cycle begins.' }),
  mcq('lq6-3-9', 'hpo-axis', 'What keeps the corpus luteum alive in pregnancy?', 'hCG from the embryo', ['FSH', 'Progesterone alone at rest', 'Inhibin'], { explanation: 'Until the placenta takes over.' }),
  mcq('lq6-3-10', 'hpo-axis', 'What can disrupt the cycle by acting on the hypothalamus?', 'Stress, strenuous exercise and low body weight', ['Eating more', 'Sleep', 'Warm weather in the majority of normal healthy adults at rest'], { explanation: 'Slide 44.' }),
];
