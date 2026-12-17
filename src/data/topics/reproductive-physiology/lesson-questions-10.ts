// Physiology → Reproductive Physiology: more practice questions for lesson 10 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/reproductive-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions10: Q[] = [
  // ─── S1 Endocrine factors in labour ────────────────────────────────
  mcq('lq10-1-1', 'parturition-hormones', 'What is parturition?', 'Delivery of the baby and placenta', ['Fertilisation', 'Implantation during quiet breathing', 'Lactation'], { explanation: 'After about 38 weeks of development.' }),
  mcq('lq10-1-2', 'parturition-hormones', 'What keeps the uterus quiet in pregnancy?', 'Progesterone', ['Oestrogen', 'Oxytocin', 'Prostaglandins'], { explanation: 'Oestrogen makes it more excitable.' }),
  mcq('lq10-1-3', 'parturition-hormones', 'What tips near term?', 'The balance towards oestrogen', ['The balance towards progesterone', 'Prolactin', 'Relaxin'], { explanation: 'Slide 65.' }),
  mcq('lq10-1-4', 'parturition-hormones', 'What does oestrogen increase in the uterus near term?', 'Oxytocin receptors and gap junctions', ['Progesterone receptors', 'Relaxin', 'Prolactin under normal resting conditions'], { explanation: 'It also promotes prostaglandins.' }),
  mcq('lq10-1-5', 'parturition-hormones', 'How does the fetus help start labour?', 'Placental CRH drives fetal cortisol and DHEAS, giving more oestrogen', ['The fetus releases oxytocin in the majority of normal healthy adults at rest', 'The fetus stops progesterone', 'The fetus releases prolactin'], { explanation: 'Fetal cortisol also matures the lungs.' }),
  mcq('lq10-1-6', 'parturition-hormones', 'What does PGF2α do?', 'Is essential for labour to progress', ['Ripens the cervix', 'Relaxes the uterus in healthy adults', 'Makes milk'], { explanation: 'PGE2 ripens the cervix.' }),
  mcq('lq10-1-7', 'parturition-hormones', 'What does PGE2 do?', 'Helps soften (ripen) the cervix', ['Contracts the uterus', 'Makes milk', 'Blocks oxytocin in healthy adults'], { explanation: 'Slide text.' }),
  // ─── S2 Mechanical factors and delivery ────────────────────────────
  mcq('lq10-2-1', 'parturition-mechanics', 'What drives labour mechanically?', 'Positive feedback of cervical stretch and oxytocin', ['Negative feedback in the majority of normal healthy adults at rest', 'Progesterone', 'Relaxin'], { explanation: 'Stronger contractions push the head harder.' }),
  mcq('lq10-2-2', 'parturition-mechanics', 'What is the sequence in the loop?', 'Stretch → hypothalamus → oxytocin → stronger contractions', ['Oxytocin → stretch → hypothalamus', 'Contractions → progesterone → stretch during quiet breathing', 'Relaxin → contractions'], { explanation: 'It builds to a climax.' }),
  mcq('lq10-2-3', 'parturition-mechanics', 'When does the loop stop?', 'When the baby is delivered', ['After one contraction', 'When oxytocin is used up', 'When the cervix closes at rest'], { explanation: 'Slide text.' }),
  mcq('lq10-2-4', 'parturition-mechanics', 'Why do twins tend to be born earlier?', 'Greater uterine stretch triggers labour sooner', ['They need less time under normal resting conditions', 'Progesterone is lower', 'Oxytocin is higher'], { explanation: 'Slide 75.' }),
  mcq('lq10-2-5', 'parturition-mechanics', 'What helps expel the baby in the final stage?', 'Abdominal muscle force from bearing down', ['Relaxin', 'Prolactin under normal resting conditions', 'Progesterone'], { explanation: 'Slide text.' }),
  mcq('lq10-2-6', 'parturition-mechanics', 'What happens to the placenta?', 'Further contractions separate and expel it', ['It dissolves', 'It is absorbed', 'It stays in the majority of normal healthy adults at rest'], { explanation: 'Within minutes to an hour.' }),
  // ─── S3 Lactogenesis ───────────────────────────────────────────────
  mcq('lq10-3-1', 'lactation', 'What is lactogenesis?', 'Milk production', ['Milk ejection', 'Egg production', 'Sperm production'], { explanation: 'Prepared in pregnancy, switched on after birth.' }),
  mcq('lq10-3-2', 'lactation', 'Why is milk not made in large amounts before birth?', 'High oestrogen and progesterone block prolactin’s action', ['Prolactin is absent in the majority of normal healthy adults at rest', 'The breast is not formed', 'Oxytocin is high'], { explanation: 'Slide 80.' }),
  mcq('lq10-3-3', 'lactation', 'What begins copious milk secretion?', 'Delivery of the placenta and the fall in oestrogen and progesterone', ['A rise in progesterone', 'A rise in oestrogen in the majority of normal healthy adults at rest', 'A fall in prolactin'], { explanation: 'Usually about 40 hours after birth.' }),
  mcq('lq10-3-4', 'lactation', 'What is the third stage controlled by?', 'How much milk is removed', ['Prolactin only', 'Oxytocin only', 'Oestrogen in healthy adults'], { explanation: 'Local control.' }),
  mcq('lq10-3-5', 'lactation', 'What is the feedback inhibitor of lactation?', 'A substance in retained milk that slows production', ['A hormone from the placenta under normal resting conditions', 'Prolactin', 'Oxytocin'], { explanation: 'More removal means more milk.' }),
  mcq('lq10-3-6', 'lactation', 'Which hormones are needed for long-term lactation?', 'Prolactin to make milk and oxytocin to let it out', ['Oestrogen and progesterone', 'FSH and LH in the majority of normal healthy adults at rest', 'Insulin and glucagon'], { explanation: 'Slide 82.' }),
  // ─── S4 The milk ejection reflex ───────────────────────────────────
  mcq('lq10-4-1', 'lactation', 'What starts the let-down reflex?', 'Suckling stimulating touch receptors around the nipple', ['A full breast alone', 'A rise in prolactin', 'A fall in oxytocin in the majority of normal healthy adults at rest'], { explanation: 'Signals go to the hypothalamus.' }),
  mcq('lq10-4-2', 'lactation', 'Which nuclei release oxytocin for let-down?', 'Paraventricular and supraoptic nuclei', ['Arcuate nucleus during quiet breathing', 'Ventromedial nucleus', 'Suprachiasmatic nucleus'], { explanation: 'Via the posterior pituitary.' }),
  mcq('lq10-4-3', 'lactation', 'What does oxytocin do to the breast?', 'Contracts myoepithelial cells, squeezing milk into the ducts', ['Makes milk', 'Grows alveoli in the majority of normal healthy adults at rest', 'Blocks milk flow'], { explanation: 'Slide text.' }),
  mcq('lq10-4-4', 'lactation', 'Why can the reflex be triggered by a baby’s cry?', 'It runs through the brain and can be conditioned', ['It is a spinal reflex', 'Prolactin is released', 'The breast senses sound under normal resting conditions'], { explanation: 'Slides 84–85.' }),
  mcq('lq10-4-5', 'lactation', 'What can inhibit the reflex?', 'Pain, anxiety or emotional distress', ['Relaxation under normal resting conditions', 'Warmth', 'A baby’s cry'], { explanation: 'Via higher centres.' }),
  // ─── S5 Milk and lactational amenorrhoea ───────────────────────────
  mcq('lq10-5-1', 'milk-amenorrhoea', 'What is lactational amenorrhoea?', 'No ovulation or periods during full breastfeeding', ['Heavy periods', 'Painful periods in the majority of normal healthy adults at rest', 'Early periods'], { explanation: 'Nature’s spacing of pregnancies.' }),
  mcq('lq10-5-2', 'milk-amenorrhoea', 'What does suckling release in the hypothalamus?', 'β-endorphin', ['Oxytocin only', 'Dopamine', 'Kisspeptin'], { explanation: 'It inhibits GnRH.' }),
  mcq('lq10-5-3', 'milk-amenorrhoea', 'What does β-endorphin do?', 'Inhibits GnRH pulses and suppresses dopamine', ['Raises GnRH', 'Raises dopamine', 'Lowers prolactin under normal resting conditions'], { explanation: 'Slide text.' }),
  mcq('lq10-5-4', 'milk-amenorrhoea', 'What is colostrum?', 'The first milk, rich in protein and antibodies', ['Mature milk in the majority of normal healthy adults at rest', 'Milk with more fat', 'Milk with more lactose'], { explanation: 'It has IgA and lactoferrin.' }),
  mcq('lq10-5-5', 'milk-amenorrhoea', 'Which antibody is mainly in colostrum?', 'IgA', ['IgG', 'IgE', 'IgM'], { explanation: 'It protects the newborn’s gut.' }),
  mcq('lq10-5-6', 'milk-amenorrhoea', 'How does mature milk differ from colostrum?', 'More lactose and fat, less protein and antibody', ['More protein and antibody', 'Less fat in the majority of normal healthy adults at rest', 'Less lactose'], { explanation: 'It provides more energy.' }),
  mcq('lq10-5-7', 'milk-amenorrhoea', 'What feeding pattern usually stops cycles?', 'Every 4 hours by day and 6 hours at night, with little supplement', ['Once a day', 'Every 12 hours', 'Occasional feeds in the majority of normal healthy adults at rest at rest'], { explanation: 'Slide 87.' }),
];
