// Physiology → Endocrinology: more practice questions for lesson 2 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/endocrinology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions2: Q[] = [
  // ─── S1 The hypothalamus ───────────────────────────────────────────
  mcq('lq2-1-1', 'hypothalamus', 'Which nuclei make ADH and oxytocin?', 'Supraoptic and paraventricular nuclei', ['Arcuate and ventromedial nuclei', 'Caudate and putamen during quiet breathing', 'Red and dentate nuclei'], { explanation: 'In the hypothalamus.' }),
  mcq('lq2-1-2', 'hypothalamus', 'Where do ADH and oxytocin go from the hypothalamus?', 'Down axons into the posterior pituitary', ['Through the portal system to the anterior pituitary', 'Into the cerebellum', 'Into the thalamus'], { explanation: 'Slide 10.' }),
  mcq('lq2-1-3', 'hypothalamus', 'How do the releasing hormones reach the anterior pituitary?', 'Through the hypothalamo-pituitary portal system', ['Through the systemic circulation', 'Through nerve axons', 'Through CSF in the majority of normal healthy adults at rest'], { explanation: 'Slide 19.' }),
  mcq('lq2-1-4', 'hypothalamus', 'Why is a portal system useful here?', 'Tiny amounts can act at high concentration', ['It slows the hormones during quiet breathing', 'It stores them', 'It avoids the pituitary'], { explanation: 'Without entering the general circulation.' }),
  mcq('lq2-1-5', 'hypothalamus', 'What does GnRH stimulate?', 'FSH and LH', ['TSH', 'ACTH', 'Growth hormone'], { explanation: 'Gonadotropins.' }),
  mcq('lq2-1-6', 'hypothalamus', 'What does TRH stimulate?', 'TSH', ['ACTH', 'FSH', 'Prolactin only'], { explanation: 'Thyroid-stimulating hormone.' }),
  mcq('lq2-1-7', 'hypothalamus', 'What does CRH stimulate?', 'ACTH', ['TSH', 'LH at rest', 'GH'], { explanation: 'Adrenocorticotropic hormone.' }),
  mcq('lq2-1-8', 'hypothalamus', 'What does somatostatin do?', 'Inhibits growth hormone release', ['Stimulates growth hormone', 'Stimulates TSH', 'Inhibits LH during quiet breathing'], { explanation: 'GHRH stimulates it.' }),
  // ─── S2 The posterior pituitary ────────────────────────────────────
  mcq('lq2-2-1', 'posterior-pituitary', 'What is the posterior pituitary also called?', 'The neurohypophysis', ['The adenohypophysis', 'The hypothalamus', 'The infundibulum'], { explanation: 'An extension of the brain.' }),
  mcq('lq2-2-2', 'posterior-pituitary', 'What is the anterior pituitary also called?', 'The adenohypophysis', ['The neurohypophysis', 'The pineal gland', 'The hypothalamus'], { explanation: 'True glandular tissue.' }),
  mcq('lq2-2-3', 'posterior-pituitary', 'Does the posterior pituitary make hormones?', 'No, it only stores and releases hypothalamic hormones', ['Yes, ADH and oxytocin in the majority of normal healthy adults at rest', 'Yes, GH and prolactin', 'Yes, TSH'], { explanation: 'It is made of nerve endings.' }),
  mcq('lq2-2-4', 'posterior-pituitary', 'What carries ADH and oxytocin down the axons?', 'Neurophysins', ['Albumin', 'Globulins at rest', 'Transferrin'], { explanation: 'Carrier proteins.' }),
  mcq('lq2-2-5', 'posterior-pituitary', 'How are posterior pituitary hormones released?', 'When hypothalamic neurons fire, as at a synapse but into the blood', ['By trophic hormones', 'By portal vessels', 'By blood glucose in the majority of normal healthy adults at rest at rest'], { explanation: 'A direct nerve-to-hormone link.' }),
  // ─── S3 Oxytocin ───────────────────────────────────────────────────
  mcq('lq2-3-1', 'oxytocin', 'What are the two main actions of oxytocin?', 'Uterine contraction and milk ejection', ['Milk production and ovulation', 'Water retention and uterine relaxation', 'Growth and metabolism'], { explanation: 'Both involve smooth muscle contraction.' }),
  mcq('lq2-3-2', 'oxytocin', 'What triggers more oxytocin release in labour?', 'Stretching of the cervix by the baby’s head', ['A fall in progesterone during quiet breathing', 'A rise in glucose', 'Low calcium'], { explanation: 'Afferent impulses to the hypothalamus.' }),
  mcq('lq2-3-3', 'oxytocin', 'What type of feedback builds labour contractions?', 'Positive feedback', ['Negative feedback', 'No feedback', 'Long-loop feedback'], { explanation: 'Until the baby is born.' }),
  mcq('lq2-3-4', 'oxytocin', 'Why is the uterus especially sensitive near term?', 'Stretching and oestrogen increase oxytocin receptors', ['Progesterone rises', 'Oxytocin is stored in it under normal resting conditions', 'The cervix shrinks'], { explanation: 'Slide 12.' }),
  mcq('lq2-3-5', 'oxytocin', 'What does oxytocin do to the breast?', 'Contracts myoepithelial cells to eject milk into the ducts', ['Makes milk', 'Grows alveoli', 'Stops milk flow in the majority of normal healthy adults at rest'], { explanation: 'The let-down reflex.' }),
  mcq('lq2-3-6', 'oxytocin', 'What starts the let-down reflex?', 'The baby suckling, via nipple touch receptors', ['Rising prolactin alone under normal resting conditions', 'Falling oestrogen', 'A full breast'], { explanation: 'Signals go to the hypothalamus.' }),
  mcq('lq2-3-7', 'oxytocin', 'What can block the let-down reflex?', 'Stress', ['Sleep', 'Warmth', 'A baby’s cry'], { explanation: 'It runs through the brain; a cry can trigger it.' }),
  // ─── S4 ADH ────────────────────────────────────────────────────────
  mcq('lq2-4-1', 'adh', 'What does ADH do?', 'Makes the collecting ducts permeable to water', ['Makes them impermeable to water', 'Increases sodium excretion during quiet breathing', 'Dilates arterioles only'], { explanation: 'More water returns to the blood.' }),
  mcq('lq2-4-2', 'adh', 'What is the most sensitive trigger of ADH release?', 'A rise in blood osmolarity', ['A fall in osmolarity', 'A rise in blood volume', 'A rise in temperature at rest'], { explanation: 'Detected by osmoreceptors.' }),
  mcq('lq2-4-3', 'adh', 'Where are the osmoreceptors?', 'In the hypothalamus', ['In the kidney', 'In the atria', 'In the carotid body'], { explanation: 'They shrink when blood is concentrated.' }),
  mcq('lq2-4-4', 'adh', 'What does a fall in blood volume do to ADH?', 'Raises it', ['Lowers it', 'No effect', 'Abolishes it'], { explanation: 'Sensed by stretch receptors in atria and vessels.' }),
  mcq('lq2-4-5', 'adh', 'Which also increases ADH?', 'Stress, pain and fear', ['Alcohol', 'Drinking large volumes of water', 'Rest'], { explanation: 'Patients after surgery hold on to water.' }),
  mcq('lq2-4-6', 'adh', 'What does alcohol do to ADH?', 'Inhibits it', ['Stimulates it', 'No effect', 'Converts it'], { explanation: 'Causing a large output of dilute urine.' }),
  // ─── S5 Too little or too much ADH ─────────────────────────────────
  mcq('lq2-5-1', 'adh-disorders', 'What causes central diabetes insipidus?', 'Failure of the hypothalamus and posterior pituitary to secrete ADH', ['Kidney receptors not responding in the majority of normal healthy adults at rest', 'Excess ADH', 'High blood glucose'], { explanation: 'Slide 17.' }),
  mcq('lq2-5-2', 'adh-disorders', 'What causes nephrogenic diabetes insipidus?', 'The kidney does not respond to ADH', ['No ADH is made', 'Excess ADH under normal resting conditions', 'A pituitary tumour'], { explanation: 'ADH is present but ineffective.' }),
  mcq('lq2-5-3', 'adh-disorders', 'What is the urine like in diabetes insipidus?', 'Large volume and dilute, with low specific gravity', ['Small volume and concentrated', 'Sweet', 'Bloody in the majority of normal healthy adults at rest'], { explanation: 'The kidney cannot concentrate urine.' }),
  mcq('lq2-5-4', 'adh-disorders', 'What are the symptoms of diabetes insipidus?', 'Dehydration and constant thirst', ['Swelling and weight gain at rest', 'Cold intolerance', 'Hair loss'], { explanation: 'Slide text.' }),
  mcq('lq2-5-5', 'adh-disorders', 'What is SIADH?', 'ADH released when it is not needed', ['A lack of ADH', 'Kidney resistance to ADH in most cases', 'Excess oxytocin'], { explanation: 'E.g. by some tumours.' }),
  mcq('lq2-5-6', 'adh-disorders', 'What is the urine like in SIADH?', 'Small in volume and concentrated', ['Large and dilute', 'Sweet', 'Normal under normal resting conditions'], { explanation: 'The kidneys keep too much water.' }),
  mcq('lq2-5-7', 'adh-disorders', 'Why is blood sodium low in SIADH?', 'Excess water dilutes it; sodium is not lost', ['Sodium is lost in the urine in healthy adults', 'Sodium is absorbed less', 'Sodium is excreted by the gut'], { explanation: 'Slide 18.' }),
];
