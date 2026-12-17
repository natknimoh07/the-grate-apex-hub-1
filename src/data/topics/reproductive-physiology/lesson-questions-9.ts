// Physiology → Reproductive Physiology: more practice questions for lesson 9 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/reproductive-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions9: Q[] = [
  // ─── S1 Fertilisation ──────────────────────────────────────────────
  mcq('lq9-1-1', 'fertilisation', 'Where does fertilisation usually occur?', 'The ampulla of the uterine tube', ['The uterus', 'The vagina during quiet breathing', 'The ovary'], { explanation: 'The widest part of the tube.' }),
  mcq('lq9-1-2', 'fertilisation', 'What fraction of sperm reach the tube?', 'About 1%', ['About 50%', 'About 10%', 'About 0.0001%'], { explanation: 'Over 99% never enter the cervix.' }),
  mcq('lq9-1-3', 'fertilisation', 'Which molecule on the zona pellucida binds the sperm?', 'ZP3', ['ZP1', 'Zonulin', 'Integrin'], { explanation: 'Species-specific.' }),
  mcq('lq9-1-4', 'fertilisation', 'What does ZP3 binding trigger?', 'The acrosome reaction', ['Meiosis I', 'Capacitation', 'Cleavage in most cases'], { explanation: 'Enzymes digest a path through the zona.' }),
  mcq('lq9-1-5', 'fertilisation', 'What does the calcium wave in the egg do?', 'Completes meiosis II and triggers the cortical reaction', ['Starts meiosis I in the majority of normal healthy adults at rest', 'Kills the sperm', 'Opens the zona'], { explanation: 'Slide text.' }),
  mcq('lq9-1-6', 'fertilisation', 'What does the cortical reaction do?', 'Hardens the zona and blocks other sperm', ['Opens the zona', 'Releases more sperm during quiet breathing', 'Makes the egg bigger'], { explanation: 'Block to polyspermy.' }),
  mcq('lq9-1-7', 'fertilisation', 'What are pronuclei?', 'The sperm and egg nuclei before they combine', ['Polar bodies', 'The zona', 'The acrosome in the majority of normal healthy adults at rest'], { explanation: 'They give a zygote with a full set of chromosomes.' }),
  // ─── S2 Implantation ───────────────────────────────────────────────
  mcq('lq9-2-1', 'implantation', 'What is the morula?', 'A solid ball of cells', ['A hollow ball in adults', 'A single cell', 'A fluid-filled sac'], { explanation: 'It reaches the uterus about 4 days after fertilisation.' }),
  mcq('lq9-2-2', 'implantation', 'What is the blastocyst?', 'A hollow ball with an inner cell mass and trophoblast', ['A solid ball', 'A single cell in the majority of normal healthy adults at rest', 'A follicle'], { explanation: 'Slide text.' }),
  mcq('lq9-2-3', 'implantation', 'What will the inner cell mass become?', 'The embryo', ['The placenta', 'The membranes', 'The yolk sac only'], { explanation: 'Slide text.' }),
  mcq('lq9-2-4', 'implantation', 'What will the trophoblast form?', 'Part of the placenta', ['The embryo', 'The heart', 'The brain in most cases'], { explanation: 'Slide text.' }),
  mcq('lq9-2-5', 'implantation', 'About when does implantation occur?', 'About a week after fertilisation', ['Immediately during quiet breathing', 'After a month', 'After 3 months'], { explanation: 'Slide text.' }),
  mcq('lq9-2-6', 'implantation', 'What does the syncytiotrophoblast do?', 'Digests the lining so the blastocyst sinks in', ['Forms the embryo', 'Produces eggs in the majority of normal healthy adults at rest', 'Makes milk'], { explanation: 'Its cell boundaries have broken down.' }),
  mcq('lq9-2-7', 'implantation', 'Which hormone keeps the corpus luteum alive?', 'hCG', ['FSH', 'LH only', 'Inhibin'], { explanation: 'Also the hormone detected by pregnancy tests.' }),
  mcq('lq9-2-8', 'implantation', 'When is the placenta fully formed?', 'By the third to fourth month', ['By the first week', 'By the first month', 'At birth during quiet breathing'], { explanation: 'Slide text.' }),
  // ─── S3 Functions of the placenta ──────────────────────────────────
  mcq('lq9-3-1', 'placenta', 'What passes from mother to fetus?', 'Oxygen, nutrients and some antibodies', ['Carbon dioxide under normal resting conditions', 'Urea', 'Red cells'], { explanation: 'CO₂ and wastes pass back.' }),
  mcq('lq9-3-2', 'placenta', 'What does the transfer of antibodies give the baby?', 'Passive immunity for its first months', ['Active immunity', 'Lifelong immunity during quiet breathing', 'No immunity'], { explanation: 'Slide text.' }),
  mcq('lq9-3-3', 'placenta', 'What does the placenta do to the mother’s immune system?', 'Damps it so it does not reject the fetus', ['Stimulates it', 'No effect', 'Destroys it under normal resting conditions'], { explanation: 'The fetus is half foreign.' }),
  mcq('lq9-3-4', 'placenta', 'Which placental layer makes hCG?', 'The syncytiotrophoblast', ['The cytotrophoblast at rest', 'The decidua', 'The amnion'], { explanation: 'It also makes oestrogen and progesterone.' }),
  mcq('lq9-3-5', 'placenta', 'What does placental lactogen do?', 'Prepares the breast and adjusts maternal metabolism to supply glucose', ['Raises temperature', 'Stimulates labour in the majority of normal healthy adults at rest at rest', 'Closes the cervix'], { explanation: 'Also called human chorionic somatomammotropin.' }),
  mcq('lq9-3-6', 'placenta', 'What does the early placenta make as a feed for the embryo?', 'Glycogen, cholesterol and fatty acids', ['Insulin', 'Milk', 'Bile in the majority of normal healthy adults at rest'], { explanation: 'Before the fetal liver works.' }),
  // ─── S4 Changes of pregnancy ───────────────────────────────────────
  mcq('lq9-4-1', 'pregnancy-changes', 'Why does ovulation stop in pregnancy?', 'High oestrogen and progesterone suppress FSH and LH', ['Prolactin is high in the majority of normal healthy adults at rest', 'The ovaries are removed', 'hCG blocks it'], { explanation: 'No new follicles develop.' }),
  mcq('lq9-4-2', 'pregnancy-changes', 'What does oestrogen do to the thyroid in pregnancy?', 'Stimulates it, so it may enlarge', ['Shrinks it', 'No effect under normal resting conditions', 'Destroys it'], { explanation: 'Slide text.' }),
  mcq('lq9-4-3', 'pregnancy-changes', 'Why does the mother retain salt and water?', 'Increased aldosterone and cortisol', ['Reduced ADH', 'Reduced renin', 'Increased ANP during quiet breathing'], { explanation: 'It expands the blood volume.' }),
  mcq('lq9-4-4', 'pregnancy-changes', 'What happens to insulin sensitivity in late pregnancy?', 'It falls, leaving more glucose for the fetus', ['It rises in the majority of normal healthy adults at rest', 'No change', 'It is abolished'], { explanation: 'Placental hormones.' }),
  mcq('lq9-4-5', 'pregnancy-changes', 'What is gestational diabetes?', 'Diabetes when the pancreas cannot keep up with insulin demand in pregnancy', ['Diabetes before pregnancy', 'Diabetes in the baby in the majority of normal healthy adults at rest at rest', 'Low blood sugar'], { explanation: 'Slide text.' }),
  mcq('lq9-4-6', 'pregnancy-changes', 'What do enlarged parathyroids do in pregnancy?', 'Release more PTH, supplying calcium for fetal bones', ['Release less PTH', 'Release calcitonin only', 'Release no hormone in the majority of normal healthy adults at rest'], { explanation: 'Slide text.' }),
];
