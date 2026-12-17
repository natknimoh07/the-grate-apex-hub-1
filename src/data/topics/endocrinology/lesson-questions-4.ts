// Physiology → Endocrinology: more practice questions for lesson 4 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/endocrinology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions4: Q[] = [
  // ─── S1 The hormones ───────────────────────────────────────────────
  mcq('lq4-1-1', 'thyroid-hormones', 'How many iodine atoms does T4 carry?', 'Four', ['Three', 'Two', 'One'], { explanation: 'T3 carries three.' }),
  mcq('lq4-1-2', 'thyroid-hormones', 'What proportion of thyroid output is T4?', 'About 90%', ['About 10%', 'About 50%', 'About 30%'], { explanation: 'About 10% is T3.' }),
  mcq('lq4-1-3', 'thyroid-hormones', 'Which thyroid hormone is more potent?', 'T3', ['T4', 'Both equally', 'Calcitonin'], { explanation: 'It binds its receptor more strongly.' }),
  mcq('lq4-1-4', 'thyroid-hormones', 'How is T4 converted to T3 in the tissues?', 'By deiodinase removing one iodine', ['By adding iodine', 'By TSH under normal resting conditions', 'By glycosylation'], { explanation: 'Each tissue controls its active hormone.' }),
  mcq('lq4-1-5', 'thyroid-hormones', 'Which cells make calcitonin?', 'Parafollicular (C) cells', ['Follicular cells', 'Chief cells', 'Oxyphil cells in most cases'], { explanation: 'It concerns calcium, not metabolism.' }),
  // ─── S2 Iodine and the follicle ────────────────────────────────────
  mcq('lq4-2-1', 'thyroid-hormones', 'What is a thyroid follicle?', 'A hollow ball of epithelial cells filled with colloid', ['A bundle of fibres in the majority of normal healthy adults at rest', 'A blood vessel', 'A gland duct'], { explanation: 'The gland stores hormone in the colloid.' }),
  mcq('lq4-2-2', 'thyroid-hormones', 'How is iodide taken up by follicular cells?', 'By active transport', ['By simple diffusion', 'By osmosis', 'By endocytosis'], { explanation: 'It is concentrated above plasma levels.' }),
  mcq('lq4-2-3', 'thyroid-hormones', 'What is thyroglobulin?', 'A tyrosine-rich protein in the colloid to which iodine is attached', ['A thyroid receptor', 'A carrier in blood in the majority of normal healthy adults at rest', 'A hormone'], { explanation: 'T3 and T4 are formed while still part of it.' }),
  mcq('lq4-2-4', 'thyroid-hormones', 'What happens when TSH signals release?', 'The cells take in colloid, break down thyroglobulin and release T3 and T4', ['The cells make more iodide', 'The colloid is secreted', 'The follicle collapses in the majority of normal healthy adults at rest at rest'], { explanation: 'Slide 5.' }),
  mcq('lq4-2-5', 'thyroid-hormones', 'What happens in iodine deficiency?', 'TSH rises and the gland swells into a goitre', ['TSH falls in the majority of normal healthy adults at rest', 'The gland shrinks', 'T4 rises'], { explanation: 'Constant TSH stimulation.' }),
  mcq('lq4-2-6', 'thyroid-hormones', 'How are overactive thyroids treated with drugs?', 'By blocking the iodine-attaching step', ['By adding iodine', 'By increasing TSH during quiet breathing', 'By removing the colloid'], { explanation: 'Slide text.' }),
  // ─── S3 Metabolic effects ──────────────────────────────────────────
  mcq('lq4-3-1', 'thyroid-metabolic', 'What is the best-known effect of thyroid hormone?', 'Raising the basal metabolic rate', ['Lowering BMR', 'Lowering heart rate', 'Raising cholesterol in most cases'], { explanation: 'By increasing O₂ consumption.' }),
  mcq('lq4-3-2', 'thyroid-metabolic', 'What happens to blood cholesterol with more thyroid hormone?', 'It falls', ['It rises', 'It is unchanged', 'It doubles'], { explanation: 'More LDL receptors.' }),
  mcq('lq4-3-3', 'thyroid-metabolic', 'Why is cholesterol often high in hypothyroidism?', 'Fewer LDL receptors remove cholesterol from the blood', ['More LDL receptors in the majority of normal healthy adults at rest', 'More dietary fat', 'Liver damage'], { explanation: 'Slide text.' }),
  mcq('lq4-3-4', 'thyroid-metabolic', 'Why does an overactive thyroid cause weight loss despite eating?', 'More protein and fat are broken down and metabolism is high', ['Less food is absorbed', 'More fat is stored in the majority of normal healthy adults at rest', 'The appetite falls'], { explanation: 'Nitrogen loss in urine also rises.' }),
  mcq('lq4-3-5', 'thyroid-metabolic', 'Why do hyperthyroid patients feel hot?', 'More metabolism produces more heat', ['Less skin blood flow', 'Fewer sweat glands', 'Cold receptors fail in healthy adults'], { explanation: 'Skin vessels dilate to lose heat.' }),
  mcq('lq4-3-6', 'thyroid-metabolic', 'What does thyroid hormone help convert carotene into?', 'Vitamin A', ['Vitamin D', 'Vitamin K', 'Vitamin C'], { explanation: 'Slide text.' }),
  // ─── S4 Heart, muscle, brain and growth ────────────────────────────
  mcq('lq4-4-1', 'thyroid-systems', 'How does thyroid hormone affect the heart?', 'Increases rate and force, with more β-adrenergic receptors', ['Decreases rate and force in the majority of normal healthy adults at rest', 'No effect', 'Blocks sympathetic input'], { explanation: 'It resembles excess sympathetic activity.' }),
  mcq('lq4-4-2', 'thyroid-systems', 'Which features of hyperthyroidism mimic sympathetic overactivity?', 'Fast heart rate, sweating and tremor', ['Slow heart rate and dry skin', 'Weight gain and cold intolerance at rest', 'Constipation and lethargy'], { explanation: 'More β receptors.' }),
  mcq('lq4-4-3', 'thyroid-systems', 'What is the muscle effect of excess thyroid hormone?', 'Protein breakdown and weakness', ['Hypertrophy', 'Cramps only', 'No effect during quiet breathing'], { explanation: 'Slide text.' }),
  mcq('lq4-4-4', 'thyroid-systems', 'What bedside sign shows hypothyroidism?', 'Slow relaxation of the ankle jerk', ['Brisk ankle jerk in healthy adults', 'Absent knee jerk', 'Clonus'], { explanation: 'Contraction and relaxation slow down.' }),
  mcq('lq4-4-5', 'thyroid-systems', 'Why is thyroid hormone essential in newborns?', 'It is needed for brain development and myelination', ['It regulates glucose', 'It forms bones only under normal resting conditions', 'It controls milk'], { explanation: 'Damage from deficiency is permanent.' }),
  mcq('lq4-4-6', 'thyroid-systems', 'Why are newborns screened for thyroid deficiency?', 'So treatment starts early and prevents intellectual damage', ['To check iodine intake', 'To check growth', 'To check cholesterol in the majority of normal healthy adults at rest'], { explanation: 'Slide text.' }),
  // ─── S5 The thyroid axis ───────────────────────────────────────────
  mcq('lq4-5-1', 'thyroid-control', 'What is the order of the thyroid axis?', 'TRH → TSH → T3/T4', ['TSH → TRH → T3/T4', 'T4 → TSH → TRH', 'CRH → ACTH → T3'], { explanation: 'Hypothalamus, pituitary, thyroid.' }),
  mcq('lq4-5-2', 'thyroid-control', 'What does thyroid hormone do to TSH and TRH?', 'Reduces them by negative feedback', ['Increases them during quiet breathing', 'No effect', 'Converts them'], { explanation: 'Keeps its own level steady.' }),
  mcq('lq4-5-3', 'thyroid-control', 'If the thyroid does not respond to TSH, where is the fault?', 'In the thyroid itself (primary)', ['In the pituitary', 'In the hypothalamus in most cases', 'In the liver'], { explanation: 'Slide 12.' }),
  mcq('lq4-5-4', 'thyroid-control', 'If TSH rises after TRH is given, where is the fault?', 'In the hypothalamus', ['In the pituitary', 'In the thyroid', 'In the liver at rest'], { explanation: 'The pituitary works.' }),
  mcq('lq4-5-5', 'thyroid-control', 'What is TSH in primary hypothyroidism?', 'High', ['Low', 'Normal', 'Zero'], { explanation: 'The brake is removed.' }),
  mcq('lq4-5-6', 'thyroid-control', 'What is TSH in pituitary hypothyroidism?', 'Low or inappropriately normal', ['High under normal resting conditions', 'Very high', 'Zero only'], { explanation: 'The pituitary is at fault.' }),
  // ─── S6 Thyroid disease ────────────────────────────────────────────
  mcq('lq4-6-1', 'thyroid-disorders', 'What are features of hypothyroidism?', 'Cold intolerance, slow thinking and weight gain', ['Heat intolerance and weight loss', 'Tremor and sweating under normal resting conditions', 'Fast heart rate'], { explanation: 'Everything slows down.' }),
  mcq('lq4-6-2', 'thyroid-disorders', 'What is myxoedema?', 'Swelling of skin and tissues from mucus-like material accumulating', ['Eye protrusion', 'A goitre', 'Hair loss only in the majority of normal healthy adults at rest at rest'], { explanation: 'Seen in hypothyroidism.' }),
  mcq('lq4-6-3', 'thyroid-disorders', 'Why can the skin look yellow in hypothyroidism?', 'Carotene builds up as less is converted to vitamin A', ['Bilirubin builds up in the majority of normal healthy adults at rest', 'Haemolysis occurs', 'The liver fails'], { explanation: 'The whites of the eyes stay white.' }),
  mcq('lq4-6-4', 'thyroid-disorders', 'What are features of hyperthyroidism?', 'Heat intolerance, sweating, weight loss and tremor', ['Cold intolerance and weight gain', 'Slow heart rate in the majority of normal healthy adults at rest', 'Dull thinking'], { explanation: 'Everything speeds up.' }),
  mcq('lq4-6-5', 'thyroid-disorders', 'What is the commonest cause of hyperthyroidism?', 'Graves’ disease', ['Hashimoto’s disease', 'Iodine deficiency', 'Cretinism'], { explanation: 'The eyes may protrude.' }),
  mcq('lq4-6-6', 'thyroid-disorders', 'What is cretinism?', 'Thyroid deficiency from birth', ['Excess thyroid hormone', 'A thyroid tumour', 'A thyroid infection in most cases'], { explanation: 'Slide 15.' }),
  mcq('lq4-6-7', 'thyroid-disorders', 'Which are features of cretinism?', 'Short stature, intellectual disability, protruding tongue and belly, jaundice', ['Tall stature and hyperactivity in the majority of normal healthy adults at rest', 'Weight loss and tremor', 'Blindness'], { explanation: 'Early treatment prevents it.' }),
];
