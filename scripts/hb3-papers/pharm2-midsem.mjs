// Recalled second-semester pharmacology mid-semester papers, in their own wording (only plain
// spelling slips are fixed). The recollections repeat one another, so a question is kept once;
// items with no stem or fewer than two options recalled are left out. No printed mark was
// trusted: every answer was worked out, and a doubtful or faulty question says so.
import { ALL, BOTH_EXPLAINS, BOTH_FALSE, BOTH_NOT, CODE, FALSE_TRUE, I_ONLY, III_ONLY, I_II, II_III, note, reason, three, TRUE_FALSE } from './pharm-kit.mjs';

const inf = 'inflammation';
const ste = 'steroids';
const end = 'endocrine';
const cns = 'cns';
const blood = 'blood';
const gi = 'gi';
const lip = 'lipids';
const gen = 'genomics';
const renal = 'renal';
const resp = 'respiratory';
const auta = 'autacoids';

// The papers' codes also ask "(i) and (iii)".
const CODES = [...CODE.slice(0, 2), '(i) and (iii) only are correct', ...CODE.slice(2)];
const I_III = 2;
const statements = (stem, i, ii, iii, a, why, tp) => three(stem, i, ii, iii, a, why, tp, CODES);
const AT = { all: ALL, iII: I_II, iIII: I_III, iiIII: II_III + 1, i: I_ONLY + 1, iii: III_ONLY + 1 };

// Matching lists, asked one item at a time.
const ANTITHYROID = ['Thiourylene', 'Myxoedema coma', 'Barbiturate', 'Anionic inhibitor', 'Iodide'];
const antithyroid = (item, a, why) => [`Agents and adjuncts for antithyroid therapy. Match:\n${item}`, ANTITHYROID, a, why, end];
const CALCIUM = ['Rickets', 'Hypocalcaemia', 'Hypercalcaemia', 'Osteomalacia', 'Hyperthyroidism'];
const calcium = (item, a, why) => [`Disorders of calcium and thyroid. Match:\n${item}`, CALCIUM, a, why, end];
const USES = ['Ghrelin mimetic', 'Ergogenic aid', 'Ecbolic', 'Galactopoietic agent'];
const CLOTTING = ['Von Willebrand factor stimulator', 'Plasma thromboplastin component', 'Factor XII', 'Factor VIII'];
const DIURETICS = ['Bumetanide', 'Bendroflumethiazide', 'Amiloride', 'Mannitol'];
const ANXIETY = ['Post-traumatic stress disorder', 'Phobias', 'Generalised anxiety disorder', 'Panic disorder', 'Agoraphobia'];
const anxiety = (item, a, why) => [`Anxiety disorders. Match:\n${item}`, ANXIETY, a, why, cns];
const INSULIN = ['Lispro', 'NPH (isophane)', 'Ultralente', 'Glargine', 'Regular insulin'];
const insulin = (item, a, why) => [`Insulins. Match:\n${item}`, INSULIN, a, why, end];
const LUNG = ['Bronchiectasis', 'COPD', 'Emphysema', 'Asthma', 'Interstitial lung disease'];
const lung = (item, a, why) => [`Lung diseases. Match:\n${item}`, LUNG, a, why, resp];
const DRUG_KIND = ['Serotonin receptor agonist', 'Serotonin receptor antagonist', 'Antihistamine with calcium channel blocking action', 'Prostaglandin analogue'];
const kind = (item, a, why) => [`Match the drug to what it is:\n${item}`, DRUG_KIND, a, why, auta];

export const PHARM2_MIDSEM_2025 = {
  course: 'hb3pharm2',
  label: 'Mid-semester, 2024/25',
  source: 'recalled second-semester mid-semester 2024/25 (files 133, 145)',
  questions: [
    ['Hydroxychloroquine should be used with caution in G6PD-deficient people because it may cause haemolysis.', ['True', 'False'], 0, 'Hydroxychloroquine is an oxidant stress that can cause haemolysis when G6PD is deficient.', inf],
    ['Which of the following is true about the role of cortisol during inflammation?', ['Cortisol only suppresses the immune response, from the first moment', 'Cortisol only boosts the immune response', 'Cortisol initially boosts, then later suppresses, during an immune response', 'Cortisol has no effect on inflammation'], 2, note('only the answer option was recalled. Early cortisol can prime immune defences, and later and larger amounts switch the response off.'), ste],
    reason('Pasireotide has greater antisecretory effects than octreotide', 'it is selective for SSTR 1, 2, 3 and 5', BOTH_EXPLAINS, 'Pasireotide binds four somatostatin receptor subtypes, so it suppresses more secretion than octreotide, which mainly binds SSTR 2 and 5.', end),
    ['Ezetimibe can be described as:\ni. a triglyceride uptake inhibitor\nii. a fat absorption blocker', ['i only', 'ii only', 'Both i and ii', 'Neither i nor ii'], 3, note('ezetimibe blocks cholesterol absorption through NPC1L1. It does not block triglyceride or general fat absorption.'), lip],
    reason('Mineralocorticoids are being used in brain tumours', 'they have potent anti-inflammatory activity', BOTH_FALSE, 'Brain oedema around tumours is treated with a glucocorticoid with little mineralocorticoid effect, dexamethasone.', ste),
    ['Antihypertensive with a mild uricosuric effect in patients with gout', ['Amlodipine', 'Lisinopril', 'Losartan', 'Propranolol'], 2, 'Losartan blocks urate reabsorption in the proximal tubule, so it lowers uric acid.', inf],
    reason('Fibric acid derivatives are indicated in hypertriglyceridaemia', 'fibric acid derivatives enhance VLDL clearance but not LDL', BOTH_EXPLAINS, 'Fibrates raise lipoprotein lipase activity and clear triglyceride-rich VLDL. Their effect on LDL is small or variable.', lip),
    ['Which of these is true about allopurinol and febuxostat in the treatment of gouty arthritis?', ['Allopurinol has less severe complications', 'Febuxostat gives less uric acid in blood than allopurinol', 'Febuxostat is the first choice of drug for gouty arthritis', 'Allopurinol has less liver side effects because of its high metabolism by the liver'], 1, 'At usual doses febuxostat lowers serum urate more than allopurinol. Allopurinol remains the first choice.', inf],
    reason('Prolactin inhibits the release of the gonadotrophin hormones', 'prolactin is a natural contraceptive', BOTH_EXPLAINS, note('the usual reason given is that prolactin suppresses GnRH, and with it ovulation. The wording of the second statement is loose, as breastfeeding is not a reliable contraceptive.'), end),
    ['Which drug prevents fat flux to the liver from adipocytes?', ['Niacin', 'Gemfibrozil', 'A statin'], 0, 'Niacin inhibits lipolysis in fat cells, so fewer free fatty acids reach the liver.', lip],
    ['Which of the following is the best drug for increasing HDL?', ['Niacin', 'Gemfibrozil', 'A statin'], 0, 'Niacin raises HDL more than fibrates or statins.', lip],
  ],
};

export const PHARM2_MIDSEM_RX27 = {
  course: 'hb3pharm2',
  label: 'Systems Pharmacology II mid-semester',
  source: 'recalled Systems Pharmacology II mid-semester, RX27 class (files 133, 193)',
  questions: [
    reason('Hypnotics are able to treat anxiety at low doses', 'hypnotics cause sleep at therapeutic doses', BOTH_NOT, 'Both are true, but sleep at full doses is not why low doses relieve anxiety. The dose decides how deep the depression of the brain is.', cns),
    reason('GABA is the main inhibitory neurotransmitter in the brain', 'GABA is present at very low levels in peripheral tissues', BOTH_NOT, 'GABA is the main inhibitory transmitter because of its widespread receptors in the brain, not because it is scarce elsewhere.', cns),
    ['The most abundant excitatory neurotransmitter is able to act through how many ionotropic receptors?', ['2', '3', '4', '8'], 1, 'Glutamate has three ionotropic receptors: NMDA, AMPA and kainate.', cns],
    ['Which of the following is a symptom of hypothyroidism?', ['Nervousness', 'Tachycardia', 'Lethargy'], 2, 'Too little thyroid hormone slows the body. Nervousness and a fast pulse belong to hyperthyroidism.', end],
    reason('Parathyroid hormone is released when calcium levels are low', 'parathyroid hormone is inhibited when calcium levels are restored', BOTH_NOT, 'Both are true. The second is the feedback that stops the release, not the reason it starts.', end),
    statements('Which of the following can be used in dwarfism?', 'Sermorelin', 'Somatropin', 'Mecasermin', AT.all, 'Somatropin is growth hormone, sermorelin releases it from a working pituitary, and mecasermin is IGF-1 for growth hormone insensitivity.', end),
    reason('Anxiety can be managed with psychological therapy', 'there is greater response to psychological therapy than to drug therapy', TRUE_FALSE, 'Talking therapy works well, but it is not in general more effective than drugs.', cns),
    ['Which of the following is an amino acid transmitter?', ['GABA', 'Glycine', 'Aspartate'], 0, 'GABA, glycine and aspartate are all amino acid transmitters.', cns, [0, 1, 2]],
    reason('Ulipristal is an emergency contraceptive', 'ulipristal suppresses the LH surge to inhibit ovulation', BOTH_EXPLAINS, 'Ulipristal modulates the progesterone receptor, which delays or stops the LH surge and so ovulation.', end),
    ['Levonorgestrel is a:', ['Gonane analogue', 'Estrane', 'Progestin'], 0, note('levonorgestrel is both a progestin and a gonane, so more than one option fits. All true answers are accepted.'), end, [0, 2]],
    reason('Progesterone inhibits carbohydrate metabolism', 'progesterone decreases insulin sensitivity and increases glucose production in the liver', BOTH_EXPLAINS, 'Progesterone makes tissues less sensitive to insulin, which raises blood glucose.', end),
    ['Adverse effects of oestrogen include the following EXCEPT', ['Hypotension', 'Deep vein thrombosis', 'Increased risk of endometriosis', 'Endometrial carcinoma'], 0, 'Oestrogens raise, not lower, blood pressure.', end],
    statements('All these are functions of the thyroid EXCEPT', 'Heat regulation', 'Glucose oxidation', 'Decrease in metabolic rate', AT.iii, 'Thyroid hormones raise the metabolic rate. They do not lower it.', end),
    ['Thyroxine (T4) 100 µg is normally taken:', ['At most 3 weeks', 'Six months', 'Throughout one’s life', 'At least 3 weeks'], 2, 'Replacement for a gland that cannot make hormone is lifelong.', end],
    reason('Beta blockers are used as adjuncts', 'the symptoms of hyperthyroidism are associated with sympathoadrenergic stimulation', BOTH_EXPLAINS, 'Beta blockers relieve tremor, palpitations and sweating while antithyroid treatment takes effect.', end),
    ['Thiourylenes include the following EXCEPT', ['Levocabastine', 'Methimazole', 'Propylthiouracil', 'Carbimazole'], 0, 'Levocabastine is an antihistamine.', end],
    ['Which of the following is not an effect of the thyroid gland?', ['Heat production', 'Glucose oxidation', 'Increases metabolism', 'Decreases metabolism'], 3, 'Thyroid hormones speed metabolism up.', end],
    ['The mini pill contains only progestins and not the oestrogen–progestin combination because:', ['The progestin is more effective than the combination', 'The progestin is less likely to cause cardiovascular problems'], 1, 'The progestin-only pill avoids the clotting and blood pressure risk of oestrogen.', end],
    ['A hormone produced by the thyroid gland for calcium homeostasis', ['Calcium gluconate', 'Cytokine', 'Calcitonin'], 2, 'Calcitonin, from the parafollicular cells, lowers blood calcium.', end],
    ['Which of these are associated with impulse control disorders, including pathological gambling, binge eating and hypersexuality?', ['Ghrelin', 'Cabergoline', 'Somatotropin', 'Oxytocin'], 1, 'Dopamine agonists such as cabergoline can cause impulse control disorders.', end],
    ['Drug of choice for hypothyroid coma', ['Levothyroxine sodium', 'Liothyronine sodium', 'Hydrocortisone'], 1, note('liothyronine acts faster and is the classic answer here. Many guidelines give intravenous levothyroxine, with hydrocortisone first.'), end],
    ['Which of the following is not an adverse effect of ethinylestradiol?', ['Pulmonary fibrosis', 'Deep vein thrombosis', 'Hypertension'], 0, 'Clots and raised blood pressure are oestrogen effects. Lung fibrosis is not.', end],
    statements('The principal regulators of calcium homeostasis are', 'Vitamin D', 'Parathyroid hormone', 'Calcitonin', AT.iII, note('vitamin D and parathyroid hormone are the principal regulators. Calcitonin plays a minor part in adults, so an answer of all three is also argued.'), end),
    ['Calcitonin is secreted by:', ['Follicular cells', 'Chief cells', 'Parafollicular cells'], 2, 'The parafollicular (C) cells of the thyroid make calcitonin.', end],
    statements('Mifepristone:', 'Stimulates progesterone support to the endometrium, leading to contractions and induction of menstruation', 'Is used as a post-coital (emergency) contraceptive', 'Can be used to induce labour', AT.iiIII, 'Mifepristone blocks progesterone. It does not support the endometrium.', end),
    statements('A SERM acts by:', 'Oestrogenic and anti-oestrogenic effects in a tissue-specific manner', 'Protection against tumours', 'Neurogenesis and neuroprotection', AT.all, note('the first statement is the mechanism. The other two are effects reported for some of these drugs.'), end),
    statements('Indicate the mechanism of hypnotic benzodiazepine action', 'Increasing the duration of GABA-gated chloride channel openings', 'Directly activating chloride channels', 'Increasing the frequency of chloride channel opening', AT.iii, 'Benzodiazepines make GABA-A channels open more often. Barbiturates lengthen the opening and can open the channel directly.', cns),
    statements('Which of the following facilitates GABA-mediated neuronal inhibition with fewer side effects than benzodiazepines?', 'Zopiclone', 'Clomethiazole', 'Thiopental', AT.i, 'Zopiclone, a Z-drug, acts at the benzodiazepine site and causes less hangover. Clomethiazole and thiopental are less safe.', cns),
    reason('Chronic administration of benzodiazepines may lead to development of tolerance', 'chronic administration of benzodiazepines induces microsomal enzymes', TRUE_FALSE, 'Tolerance comes mainly from changes in the GABA-A receptor. Benzodiazepines are not notable enzyme inducers.', cns),
    statements('Which of the following are termed thyroid hormones?', 'Thyroxine', 'Triiodothyronine', 'Calcitonin', AT.iII, 'T4 and T3 are the thyroid hormones. Calcitonin comes from the thyroid but is not called one.', end),
    ['Which of the following is less likely to cause cumulative and residual effects with multiple doses?', ['Clorazepate', 'Quazepam', 'Lorazepam', 'Prazepam'], 2, 'Lorazepam has no long-acting active metabolite. The others do.', cns],
    reason('Pasireotide has a better antisecretory effect in acromegaly than octreotide', 'pasireotide has a high affinity for receptor subtypes 1, 2, 3 and 5', BOTH_EXPLAINS, 'Binding more somatostatin receptor subtypes gives a stronger effect.', end),
    ['Which of the following is not a step in the synthesis of thyroid hormone?', ['Uptake of plasma iodide', 'Oxidation of iodides', 'Iodination of tyrosine residues', 'Decoupling of iodinated tyrosine'], 3, 'Iodinated tyrosines are coupled together to make T3 and T4.', end],
    reason('Pasireotide has high rates of hyperglycaemia compared with octreotide', 'octreotide has high affinity for receptor types 2, 3, 1 and 5', TRUE_FALSE, 'Octreotide binds mainly SSTR 2, then 5. Pasireotide causes more hyperglycaemia because it suppresses insulin and incretins through SSTR 5.', end),
    antithyroid("Lugol's iodine", 4, "Lugol's solution supplies iodide, which blocks hormone release."),
    antithyroid('Phenobarbitone', 2, 'Phenobarbitone is a barbiturate that speeds the breakdown of thyroid hormones.'),
    antithyroid('Propylthiouracil', 0, 'Propylthiouracil is a thiourylene that blocks hormone synthesis.'),
    antithyroid('Thiocyanate', 3, 'Thiocyanate is an anion that blocks iodide uptake.'),
    antithyroid('Liothyronine', 1, 'Liothyronine (T3) is used in myxoedema coma.'),
    calcium('Corneal calcification', 2, 'High blood calcium deposits in the cornea.'),
    calcium('Knock knees and bow legs', 0, 'Rickets deforms the growing bones of children.'),
    calcium('Bone pain and fracture', 3, 'Osteomalacia softens adult bone.'),
    calcium('Numbness of hands and feet', 1, 'Low calcium makes nerves over-excitable and causes tingling.'),
    ['Matching:\nOrexigenic effects', USES, 0, 'A ghrelin mimetic increases appetite.', end],
    ['Matching:\nPerformance enhancer', USES, 1, note('the list printed "ergonic acid", which is taken to mean an ergogenic aid.'), end],
    ['Matching:\nLactation insufficiency', USES, 3, 'A galactopoietic agent increases milk production.', end],
    ['Matching:\nSelective progesterone receptor downregulator', ['Ethinylestradiol', 'Exemestane', 'Fulvestrant'], 2, note('fulvestrant is a selective oestrogen receptor downregulator. None of the three is a progesterone receptor downregulator, but the paper intends fulvestrant.'), end],
    ['Matching:\nOestrogen', ['Ethinylestradiol', 'Exemestane', 'Fulvestrant'], 0, 'Ethinylestradiol is a synthetic oestrogen.', end],
    ['Matching:\nAromatase inhibitor', ['Ethinylestradiol', 'Exemestane', 'Fulvestrant'], 1, 'Exemestane blocks aromatase, so androgens are not turned into oestrogens.', end],
  ],
};

export const PHARM2_MIDSEM_RX26 = {
  course: 'hb3pharm2',
  label: 'Systems Pharmacology 2 mid-semester',
  source: 'recalled Systems Pharmacology 2 mid-semester, RX26 class (file 194)',
  questions: [
    ['Of the following, which is not associated with the anabolic use of steroids?', ['Fluid retention', 'Feminisation in males', 'Decreased spermatogenesis', 'Anorexia'], 3, 'Anabolic steroids usually increase appetite.', end],
    reason('Hypoparathyroidism, as a result of deficiency of parathyroid hormone, causes hypocalcaemia', 'hypoparathyroidism is a result of surgery on the parathyroid gland or congenital absence', BOTH_NOT, 'Both are true. The second says how the deficiency arises, not why calcium falls.', end),
    reason('Beano causes bloating and flatulence', 'Beano is an alpha glucosidase inhibitor', BOTH_FALSE, 'Beano is an alpha-galactosidase supplement that digests the sugars in beans, so it reduces gas.', gi),
    reason('Metformin has orexigenic effects', 'metformin is associated with weight reduction', FALSE_TRUE, 'Metformin reduces appetite and may help weight loss.', end),
    reason('The Somogyi effect is best managed by reducing the dose of insulin', 'the Somogyi effect is hyperglycaemia secondary to asymptomatic nocturnal hypoglycaemia', BOTH_EXPLAINS, 'A night-time low triggers a rebound high, so the fix is less insulin, not more.', end),
    reason('Amylin is contraindicated in gastroparesis', 'amylin slows gastric emptying', BOTH_EXPLAINS, 'A drug that slows the stomach further worsens gastroparesis.', end),
    ['A single point mutation may be which of the following?', ['Nonsense or missense', 'Frameshift, nonsense or missense', 'Copy number polymorphism or frameshift'], 1, note('a single base change can be nonsense or missense, and a single base inserted or deleted shifts the reading frame.'), gen],
    ['This involves determining the precise order of nucleotides (A, T, C, G) in the coding regions of DNA', ['High-throughput screening', 'Genotyping', 'Whole genome sequencing', 'Whole exome sequencing'], 3, 'The exome is the coding part of the genome.', gen],
    ['Pioglitazone causes the flux of subcutaneous fat to visceral adipose tissue.', ['True', 'False'], 1, note('this was a BECAUSE question and the reason was not recalled. Pioglitazone moves fat from visceral to subcutaneous stores, not the other way round.'), end],
    ['Bromocriptine can be used in the treatment of amenorrhoea because bromocriptine:', ['Stimulates the ovaries directly', 'Inhibits prolactin release', 'Is an oestrogen antagonist and stimulates gonadotrophin release'], 1, 'High prolactin stops ovulation. Bromocriptine, a dopamine agonist, lowers it.', end],
    statements('Consequences of a valid clinical trial include', 'No therapeutic activity', 'Potentially life-threatening adverse drug reactions', 'Safe medication in most individuals', AT.all, 'A trial can show that a drug does not work, harms, or is safe for most people.', gen),
    ['A clinical trial does not take into consideration:', ['Body weight', 'Genome', 'Age'], 1, note('trials record weight and age but have rarely allowed for the genome.'), gen],
    ['Which of the following warrants genetic testing?', ['Warfarin', 'Atomoxetine', 'Abacavir', 'Endoxifen'], 2, note('HLA-B*5701 testing is required before abacavir. Testing is also used for warfarin, but it is not required.'), gen],
    ['Excessive anticoagulant effects of warfarin are seen in:', ['Extensive and poor metabolisers', 'Extensive and ultrarapid metabolisers', 'Intermediate and poor metabolisers'], 2, note('the recall wrote "extreme" and "ultrasound". Slow metabolisers of CYP2C9 keep more warfarin and bleed.'), gen],
    statements('Beta blockers are used in adjunct therapy EXCEPT', 'Propranolol', 'Diltiazem', 'Lisinopril', AT.iiIII, 'Diltiazem is a calcium channel blocker and lisinopril an ACE inhibitor. Only propranolol is a beta blocker.', end),
    ['Single point mutations in mRNA include:', ['Missense, nonsense and silent', 'Frameshift, silent and copy number polymorphisms', 'SNPs, silent and deletion'], 0, 'Missense, nonsense and silent changes are the three results of swapping one base.', gen],
    statements('The side effects of dapagliflozin include', 'Increased risk of lower limb amputation', 'Genital infections', 'Risk of diabetic ketoacidosis', AT.all, note('amputation was flagged mainly for canagliflozin, but the class carries the warning. Ketoacidosis and genital infections are well established.'), end),
    statements('Which of the following is true about incretin mimetics?', 'They delay stomach emptying', 'They cause weight gain because they stimulate insulin release', 'They are potent oral, long-acting drugs', AT.i, 'Incretin mimetics slow the stomach and tend to cause weight loss. Most are injected.', end),
    insulin('It is given to patients in hospital.', 4, 'Regular insulin can be given intravenously.'),
    insulin('It has protamine as its complexing agent.', 1, 'NPH insulin is complexed with protamine.'),
    insulin('Shows less nocturnal hypoglycaemia.', 3, 'Glargine has a flat, peakless profile.'),
    statements('The following are adverse effects of SGLT2 inhibitors:', 'Are likely to cause diabetic ketoacidosis', 'Are likely to cause amputation of extremities', 'Are likely to cause genital infections', AT.all, note('amputation is a warning mainly for canagliflozin.'), end),
    reason('In boys, androgen deficiency diminishes the pubertal growth spurt and delays skeletal maturation', 'androgen deficiency causes epiphyseal closure so that linear growth continues in adulthood', TRUE_FALSE, 'Without androgens the growth plates stay open. Closed plates would stop growth.', end),
    ['Danazol is given to elderly women. Which of the following is a side effect?', ['Thrombocytopenia', 'Weight loss', 'Heavy menses'], 0, note('danazol causes weight gain and reduces menses. Low platelets are a listed rare effect.'), end],
    reason('Deletion of the CYP2D6 gene results in the accumulation of high levels of morphine', '2D6 is responsible for the conversion of codeine to the active morphine', FALSE_TRUE, 'Without CYP2D6, codeine is not turned into morphine, so morphine levels are low.', gen),
    ['Short-acting insulin with an amino acid sequence similar to nascent IGF-1', ['Lispro', 'Glargine', 'Isophane insulin', 'Ultralente', 'Regular insulin'], 0, 'Lispro swaps proline and lysine at B28 and B29, the order found in IGF-1.', end],
    reason('Inhibin B is secreted by Sertoli cells', 'inhibin B inhibits LH and FSH secretion from the pituitary gland', TRUE_FALSE, 'Inhibin B mainly suppresses FSH, not LH.', end),
    ['This is not a thiourylene used as an antithyroid agent:', ['Methimazole', 'Levocabastine', 'Propylthiouracil', 'Carbimazole'], 1, 'Levocabastine is an antihistamine.', end],
    reason('Canagliflozin reduces the diuretic effect of furosemide', 'canagliflozin is a reversible SGLT2 inhibitor', FALSE_TRUE, 'Canagliflozin loses glucose and water in the urine, so it adds to a diuretic.', end),
    reason('Sex hormones mediate their effects by fast genomic mechanisms through nuclear receptors', 'sex hormones are themselves inhibited by slow non-genomic mechanisms', BOTH_FALSE, 'Genomic actions through nuclear receptors are slow. The non-genomic ones are fast.', end),
  ],
};

export const PHARM2_MIDSEM_TRIAL_RX25 = {
  course: 'hb3pharm2',
  label: 'Rx 25 mid-semester trial',
  source: 'Rx 25 mid-semester trial questions, 2022/23 (file 134)',
  trial: true,
  questions: [
    reason('All oestrogen is synthesised from androgen precursors via aromatase', 'androgen is the only precursor for oestrogen synthesis', BOTH_EXPLAINS, 'Aromatase turns androgens into oestrogens, and that is the only route.', end),
    reason('Barbiturates are used in the emergency treatment of status epilepticus in infants and children', 'barbiturates do not have an effect on sleep architecture', TRUE_FALSE, 'Phenobarbital is used for status epilepticus, and barbiturates do disturb sleep architecture.', cns),
    reason('Excitotoxicity is implicated in neurodegenerative disease', 'excitotoxicity releases high glutamate, causing neuronal death', BOTH_EXPLAINS, 'Too much glutamate lets calcium flood neurons and kills them.', cns),
    reason('Chronic administration of benzodiazepines may lead to tolerance', 'benzodiazepines may induce microsomal enzymes', TRUE_FALSE, 'Tolerance is mainly a change at the receptor, not enzyme induction.', cns),
    reason('Natural sex hormones are produced by the gonads and adrenal glands', 'other tissues do not contain the required steroids for synthesis', TRUE_FALSE, 'Other tissues, such as fat, also convert precursors into sex steroids.', end),
    reason('SSRIs increase suicidal ideation in children, adolescents and young adults', 'SSRIs can cause sexual dysfunction leading to non-compliance', BOTH_NOT, 'Both are true, but sexual side effects are not why suicidal thoughts rise early in treatment.', cns),
    ['A 40-year-old nulliparous woman having difficulty getting pregnant is given clomiphene. Classify clomiphene as:', ['Oestrogen', 'Antioestrogen', 'Progestin', 'Antiprogestin'], 1, 'Clomiphene blocks oestrogen receptors in the hypothalamus, which raises gonadotrophins and triggers ovulation.', end],
    ['Which of the following benzodiazepines will cause “hangover” symptoms such as drowsiness, blurred vision and mental or motor depression?', ['Oxazepam', 'Triazolam', 'Clorazepate', 'Lorazepam'], 2, 'Clorazepate makes the long-lived metabolite desmethyldiazepam.', cns],
    ['A woman with a history of fibromyalgia and depression presents for treatment, feeling sad and worthless with multiple somatic complaints. Which is the best treatment for her?', ['Duloxetine', 'Fluoxetine', 'Sertraline', 'Citalopram'], 0, 'Duloxetine, an SNRI, treats both depression and fibromyalgia pain.', cns],
    ['The side effects polyuria, fine tremor and loose stools are characteristically associated with which psychotropic drug?', ['Amitriptyline', 'Lithium carbonate', 'Fluoxetine', 'Buspirone'], 1, 'These are the typical effects of lithium.', cns],
    ['A man was brought into the emergency room for acting crazy in a mall after smoking “angel dust” (phencyclidine). Which of the following does this drug mainly affect?', ['Acetylcholine', 'Glycine', 'GABA', 'Glutamate'], 3, 'Phencyclidine blocks the NMDA glutamate receptor.', cns],
    ['Manifestations of hypothyroidism include', ['Tachycardia', 'Lethargy', 'Nervousness', 'Hyperactivity'], 1, 'Too little thyroid hormone slows the body down.', end],
    ['Effects of lithium toxicity include', ['Hyperthyroidism', 'Weight loss', 'Coarse or fine tremor', 'Urinary retention'], 2, note('the paper printed "fine tremors". Toxicity typically gives coarse tremor. Lithium causes hypothyroidism and polyuria.'), cns],
    ['Calcitonin is released by', ['Follicular cells', 'Acinus', 'Parathyroid gland', 'Parafollicular cells'], 3, 'The parafollicular (C) cells of the thyroid.', end],
    statements('Reduction of the benzodiazepine dose is recommended in:', 'Patients taking cimetidine', 'Patients with hepatic dysfunction', 'Elderly patients', AT.all, 'Cimetidine, liver disease and age all slow benzodiazepine breakdown.', cns),
    statements('Select the TRP or TRPV1 agonists', 'Anandamide', 'Resiniferatoxin', 'Ruthenium red', AT.iII, 'Ruthenium red is a TRPV1 blocker.', cns),
    statements('The following can cause lithium toxicity', 'Thiazide diuretic', 'Loop diuretic', 'Indomethacin', AT.all, 'All three raise lithium levels: diuretics through sodium loss, and NSAIDs through reduced kidney clearance. Loop diuretics are the weakest of the three.', cns),
    statements('The most common first-line antidepressants also used for anxiety disorders', 'SSRIs', 'TCAs', 'MAO inhibitors', AT.i, 'SSRIs are first line. TCAs and MAO inhibitors are not.', cns),
    ['The hormone secreted by the thyroid gland in regulation of calcium is:', ['Gluconate', 'Calcitonin'], 1, 'Calcitonin is the calcium hormone of the thyroid.', end],
    statements('Thyrotoxicosis:', 'Is associated with increased appetite with weight loss', 'Symptoms can be reversed with exogenous thyroxine', 'Is associated with underproduction of thyroid hormone', AT.i, 'Thyrotoxicosis is too much hormone. Giving more thyroxine would worsen it.', end),
    anxiety('Ongoing state of anxiety lacking reason or focus', 2, 'Generalised anxiety disorder has no single trigger.'),
    anxiety('Frequent attacks of overwhelming fear with an attendant somatic response, such as sweating', 3, 'Repeated sudden attacks are panic disorder.'),
    anxiety('Strong fear of specific things or situations', 1, 'A focused fear is a phobia.'),
    anxiety('Triggered by recall of past stressful experience', 0, 'This is post-traumatic stress disorder.'),
    anxiety('Fear of large open spaces', 4, 'Agoraphobia is fear of places where escape is hard, including open spaces.'),
  ],
};

export const PHARM2_MIDSEM_RX26_SYSTEMS_1 = {
  course: 'hb3pharm2',
  label: 'Systems Pharmacology mid-semester (autacoids, diuretics, lungs, blood, lipids)',
  source: 'recalled Systems Pharmacology mid-semester (files 185, 191, 192, 197)',
  questions: [
    reason('Bradykinin, as a paracrine hormone, causes natriuresis', 'it inhibits sodium reabsorption in the pars recta of the proximal tubule', TRUE_FALSE, 'Bradykinin causes salt loss mainly by acting on the collecting duct, not the pars recta.', auta),
    reason('Histamine is inactivated by enzymatic metabolism in the body', 'histamine produces metabolites with little or no histamine-like activity', BOTH_NOT, 'Both are true. The second describes the products, not why metabolism happens.', auta),
    reason('Prostaglandin inhibition causes decrease in heat loss', 'prostaglandin inhibition causes vasoconstriction', BOTH_FALSE, 'Blocking prostaglandins resets the thermostat in fever, so heat loss rises through vasodilation and sweating.', auta),
    reason('Fibrates are indicated in hypertriglyceridaemia', 'fibrates decrease the levels of VLDL with no effect on LDL', TRUE_FALSE, 'Fibrates lower VLDL and can also change LDL, which may rise or fall.', lip),
    reason('Statins are routinely co-administered with niacin in hypercholesterolaemia', 'statin co-administration with niacin significantly increases its lowering effect', FALSE_TRUE, note('the combination adds LDL lowering but is not routine, as it has not shown fewer heart events and raises the risk of muscle damage.'), lip),
    reason('Dicoumarol may cause hypoglycaemia', 'dicoumarol inhibits the metabolism of hypoglycaemic sulphonylureas when they are taken together', BOTH_EXPLAINS, 'Slower sulphonylurea breakdown raises its level and drops blood sugar.', blood),
    reason('NSAIDs can cause addiction', 'NSAIDs do not cause sensory perception except for cutaneous perception', BOTH_FALSE, 'NSAIDs are not addictive, and they act on pain from many tissues.', inf),
    reason('Cyclooxygenase inhibitors prevent the production of prostaglandins', 'cyclooxygenase inhibitors bind and block the action of lipoxygenase receptors', TRUE_FALSE, 'They block the cyclooxygenase enzyme, not lipoxygenase.', inf),
    reason('Oral contraceptives increase blood coagulability', 'oral contraceptives increase the requirement for vitamin K antagonists', BOTH_NOT, 'Both are true. Oestrogen raises clotting factors, which is why more antagonist is needed. The need is a result, not the cause.', blood),
    statements('PLA2 is seen in the formation of', 'Leukotrienes', 'Prostaglandins', 'PAF', AT.all, 'Phospholipase A2 releases arachidonic acid and the precursor of PAF.', auta),
    statements('Vitamin K antagonists:', 'Have difficulty crossing the placental barrier', 'Are contraindicated in late pregnancy', 'May cause haemorrhagic disease of the newborn', AT.iiIII, 'Warfarin crosses the placenta easily.', blood),
    statements('Which of the following is true about niacin as a lipid-lowering drug?', 'Should be used with caution in patients with gout', 'Combination with statins worsens myopathy', 'Is contraindicated in peptic ulcer', AT.all, 'Niacin raises uric acid, adds to statin muscle damage and irritates the stomach.', lip),
    statements('All the following are classical anti-asthma drugs', 'Bronchodilators', 'Corticosteroids', 'Normal saline', AT.iII, 'Saline is not an asthma drug.', resp),
    statements('Ezetimibe is described as:', 'The most commonly used drug to treat raised cholesterol', 'An intestinal triglyceride inhibitor', 'An NPC1L1 blocker', AT.iii, 'Statins are the commonest. Ezetimibe blocks cholesterol uptake by NPC1L1.', lip),
    kind('Prucalopride', 0, 'Prucalopride is a 5-HT4 agonist that moves the gut.'),
    kind('Methysergide', 1, 'Methysergide blocks serotonin receptors and was used to prevent migraine.'),
    kind('Cyproheptadine', 2, 'Cyproheptadine blocks histamine and serotonin receptors and has calcium channel blocking action.'),
    kind('Alprostadil', 3, 'Alprostadil is a PGE1 analogue.'),
    statements('Heparin:', 'Is a natural procoagulant', 'Is stored in mast cells and basophils', 'Prevents extension of existing clots', AT.iiIII, 'Heparin is a natural anticoagulant.', blood),
    statements('Inhibition of proprotein convertase subtilisin/kexin type 9 (PCSK9):', 'Increases LDL receptors', 'Increases hepatic uptake of cholesterol', 'Increases clearance of LDL cholesterol', AT.all, 'Without PCSK9, LDL receptors are recycled rather than destroyed.', lip),
    statements('Warfarin:', 'Can be administered orally', 'Can be administered parenterally', 'Is the most reliable and cheapest vitamin K antagonist', AT.all, note('warfarin is normally given by mouth. An injectable form has existed, which is why this is accepted.'), blood),
    statements('Anorexigenic effects of serotonin act through', '5-HT2A', '5-HT2B', '5-HT2C', AT.iii, 'The appetite-suppressing action is mainly through 5-HT2C receptors.', auta),
    ['Inflammation is caused by the action of:', ['COX-1', 'COX-2'], 1, note('a third item was not recalled. COX-2 is the form made at sites of inflammation, and COX-1 is mainly protective.'), inf],
    statements('Receptors for prokinetic agents', '5-HT2', '5-HT3', '5-HT4', AT.iiIII, note('5-HT4 agonists are the classic prokinetics, and 5-HT3 action also contributes.'), auta),
    statements('A 17-year-old boy wheezes and has severe symptoms after taking aspirin for a headache. Which of the following could have caused it, in part, owing to hypersensitivity to aspirin?', 'Leukotriene C4', 'Prostaglandin E2', 'Prostacyclin', AT.i, 'Aspirin shifts arachidonic acid into the leukotriene pathway, which tightens airways.', inf),
    statements('The major storage site for histamine in the blood', 'Basophil', 'Eosinophil', 'Macrophage', AT.i, 'Basophils hold most of the histamine in blood.', auta),
    ['Increased prostaglandin synthesis results in:', ['Decreased capillary permeability', 'Increased sensitivity of pain receptors', 'Decreased platelet aggregation', 'Decreased body temperature'], 1, note('some prostaglandins, such as prostacyclin, also reduce platelet clumping. Sensitising pain receptors is the intended answer.'), auta],
    ['Prucalopride is a:', ['Serotonin receptor agonist', 'Serotonin receptor antagonist'], 0, 'Prucalopride is a selective 5-HT4 agonist.', auta],
    statements('The following are bronchodilators', 'Beta-2 agonists', 'Methylxanthines', 'Corticosteroids', AT.iII, 'Corticosteroids treat inflammation. They do not directly widen the airways.', resp),
    statements('Which of the following are effects of prostaglandins on the eye?', 'Miosis', 'Changes in intraocular pressure', 'Conjunctival hyperaemia', AT.all, note('prostaglandin analogues lower eye pressure and redden the eye, and some prostaglandins constrict the pupil.'), auta),
    ['Which of the following antihistamines block potassium channels?', ['Ebastine', 'Terfenadine', 'Cyproheptadine', 'Meclizine'], 1, 'Terfenadine blocks cardiac potassium channels and can prolong the QT interval. It was withdrawn for this.', auta],
    ['An advantage of second-generation antihistamines over first-generation ones includes the following EXCEPT', ['Loss of adrenergic action', 'Absence of cardiac toxicity', 'Decrease in CNS penetration'], 1, 'Some second-generation drugs prolonged the QT interval, so absence of cardiac toxicity is not a class advantage.', auta],
    ['Prostaglandin-mediated skin flushing and irritation is an adverse reaction of which lipid-lowering drug?', ['Fluvastatin', 'Niacin', 'Gemfibrozil', 'Ezetimibe'], 1, 'Niacin releases prostaglandins in the skin, and aspirin reduces the flush.', lip],
    ['An ApoB-100 defect raises a particular lipoprotein. What is the lipoprotein and which drug is best to lower it?', ['Chylomicrons: niacin', 'LDL: statins', 'VLDL: fibrates', 'VLDL: bile acid resins'], 1, 'LDL cannot bind its receptor well. Statins raise the receptor number and are still the first choice.', lip],
    ['A 74-year-old woman with severe arthritis has been managed with an NSAID for 6 months. She complains of heartburn and indigestion and is given another drug to take with it. Two days later she has severe diarrhoea. What is the likely drug responsible?', ['Corticosteroid', 'Leukotriene B4', 'Zileuton', 'Misoprostol'], 3, 'Misoprostol protects the stomach but commonly causes diarrhoea.', inf],
    ['Fibrinolysin is also called', ['Plasmin', 'Prostacyclin', 'Thromboxane A2'], 0, 'Plasmin breaks down fibrin.', blood],
    ['Drugs that stimulate the production of blood cells are', ['Haematopoietic growth factors', 'Erythropoietin growth factor', 'Colony-stimulating factors'], 0, note('erythropoietin and colony-stimulating factors are both haematopoietic growth factors, which is why the broad term is the answer.'), blood],
    statements('Which drug may be chosen for a patient taking other medicines metabolised by CYP450?', 'Pravastatin', 'Fluvastatin', 'Simvastatin', AT.i, 'Pravastatin is hardly metabolised by CYP450. Fluvastatin uses CYP2C9 and simvastatin CYP3A4.', lip),
    ['Grapefruit is a CYP450 inhibitor. This interaction has the least effect on which statin?', ['Pravastatin', 'Atorvastatin', 'Simvastatin'], 0, 'Pravastatin does not rely on CYP3A4.', lip],
    ['Delays blood clotting by directly inhibiting the enzyme thrombin', ['Hirudin', 'Heparin', 'Urokinase', 'Alteplase'], 0, 'Hirudin binds thrombin directly. Heparin works through antithrombin.', blood],
    reason('The lipid-lowering effect of statins is impaired by LDL receptor defect', 'the lipid-lowering effect of statins depends on LDL receptor-mediated cholesterol clearance', BOTH_EXPLAINS, 'Statins lower LDL mainly by raising receptor numbers, which is no use if the receptors do not work.', lip),
    reason('Dorzolamide is used in the treatment of intraocular pressure', 'it inhibits the proximal tubule carbonic anhydrase', TRUE_FALSE, 'Eye drops work on the carbonic anhydrase of the ciliary body, not on the kidney’s.', renal),
    reason('Nephrotic syndrome increases the inhibitory effect of diuretics on sodium transport', 'nephrotic syndrome makes proteins escape from the glomerulus into the tubules and bind to the diuretic in the lumen', FALSE_TRUE, 'Binding to urinary protein reduces the free drug, so diuretics work less well.', renal),
    reason('Salmeterol is not appropriate to relieve acute asthma attacks', 'salmeterol is a beta bronchodilator', BOTH_NOT, 'Both are true. It is unsuitable because it acts slowly.', resp),
    reason('Salbutamol has a short onset of action and short duration', 'salbutamol is highly lipophilic', TRUE_FALSE, 'Salbutamol is water-soluble, which is why it starts quickly and wears off soon.', resp),
    statements('Clinical uses of osmotic diuretics', 'Increase urine volume', 'Decrease intracranial pressure', 'Hypertension', AT.iII, 'Mannitol is not used for blood pressure.', renal),
    statements('Furosemide will increase excretion of', 'Potassium ions', 'Magnesium ions', 'Uric acid', AT.iII, 'Loop diuretics waste potassium and magnesium but tend to keep uric acid.', renal),
    ['Comparing chlorothiazide with metolazone:', ['Metolazone causes more hypokalaemia than chlorothiazide', 'Chlorothiazide is more bound to plasma protein than metolazone', 'Chlorothiazide has appreciable carbonic anhydrase inhibitor activity compared with metolazone'], 2, note('the recall gave the options out of order. Chlorothiazide has some carbonic anhydrase inhibitor action.'), renal],
    ['This drug would increase urine volume, increase urine calcium, increase plasma pH and decrease serum potassium.', ['Amiloride', 'Methazolamide', 'Metolazone', 'Torsemide'], 3, 'A loop diuretic wastes calcium and potassium and causes alkalosis. Thiazides keep calcium.', renal],
    ['The following can be used in renal failure, with a GFR below 30 mL/min:', ['Furosemide', 'Hydrochlorothiazide', 'Metolazone', 'Torsemide'], 0, note('loop diuretics and metolazone still work at low GFR. Hydrochlorothiazide does not.'), renal, [0, 2, 3]],
    statements('Clinical applications of carbonic anhydrase inhibitors', 'Metabolic acidosis', 'Urinary alkalinisation', 'Acute mountain sickness', AT.iiIII, 'They cause acidosis, so they are not used to treat it.', renal),
    statements('Characteristics of Bartter syndrome', 'Hypercalciuria', 'Hypotension', 'Metabolic acidosis', AT.iII, 'Bartter syndrome gives a metabolic alkalosis, high urine calcium and low or normal blood pressure.', renal),
    statements('Systemic corticosteroids for use in pregnancy for asthma', 'Dexamethasone', 'Omalizumab', 'Prednisone', AT.iii, 'Prednisone or prednisolone is preferred as the placenta breaks much of it down. Omalizumab is not a steroid.', resp),
    ['A patient has mild persistent asthma. The standard treatment regimen is:', ['Theophylline and exercise', 'An inhaled beta-adrenoceptor agonist only', 'A combination of an inhaled bronchodilator and an inhaled corticosteroid', 'An inhaled corticosteroid only'], 2, note('a daily inhaled corticosteroid with a bronchodilator for relief is the usual plan.'), resp],
    statements('Drugs which must be given by slow infusion', 'Terbutaline', 'Magnesium sulphate', 'Aminophylline', AT.all, 'All three can be harmful if pushed quickly into a vein.', resp),
    ['Which of these interact with vitamin K?', ['Cholestyramine', 'Androgens'], 0, note('a third item was only partly recalled. Cholestyramine reduces vitamin K absorption, and androgens increase the effect of anticoagulants.'), blood, [0, 1]],
    reason('A very high level of glucose can act as a diuretic', 'a very high level of glucose can impair water reabsorption in the loop of Henle', BOTH_NOT, 'Glucose left in the tubule holds water mainly in the proximal tubule. The second statement is not the chief reason.', renal),
    reason('Anti-haemophilic coagulation factor accounts for most heritable coagulation defects', 'anti-haemophilic factor is only treated with replacement therapy', BOTH_NOT, note('von Willebrand disease is the commonest inherited bleeding disorder, but factor VIII defects are the usual answer to the first statement. Desmopressin can treat mild cases.'), blood),
    ['Hageman factor is', ['Factor IX', 'Factor X', 'Factor XI', 'Factor XII'], 3, 'Hageman factor is factor XII.', blood],
    ['Matching:\nDesmopressin', CLOTTING, 0, 'Desmopressin releases von Willebrand factor from the vessel wall.', blood],
    ['Matching:\nFactor IX', CLOTTING, 1, 'Factor IX is Christmas factor, the plasma thromboplastin component.', blood],
    ['Matching:\nHageman factor', CLOTTING, 2, 'Hageman factor is factor XII.', blood],
    ['Matching:\nClassical haemophilia', CLOTTING, 3, 'Haemophilia A is a lack of factor VIII.', blood],
    statements('Heparin activity:', 'Binds to antithrombin III', 'Forms stable complexes with clotting factors', 'Acts on plasma calcium ions', AT.iII, 'Heparin works through antithrombin, which locks onto the active clotting factors. It does not act on calcium.', blood),
    statements('In patients with left-sided heart failure showing signs of acute pulmonary oedema:', 'Loop diuretics are used', 'Use of an oral or less potent diuretic will be inappropriate', 'The response to diuretics is disappointing', AT.iII, note('the first statement was only partly recalled. Intravenous loop diuretics usually work well here.'), renal),
    ['The major site of histamine storage in blood', ['Basophils', 'Neutrophils', 'Plasma', 'Mast cells'], 0, note('mast cells hold most histamine in tissues, but in blood the store is the basophil.'), auta],
    ['Matching diuretics:\nAcute heart failure', DIURETICS, 0, 'A loop diuretic removes fluid quickly.', renal],
    ['Matching diuretics:\nDent disease', DIURETICS, 1, 'A thiazide lowers urine calcium in Dent disease.', renal],
    ['Matching diuretics:\nLiddle syndrome', DIURETICS, 2, 'Amiloride blocks the overactive sodium channel.', renal],
    ['Matching diuretics:\nCerebral oedema', DIURETICS, 3, 'Mannitol draws water out of the brain.', renal],
    lung('Loss of airway elasticity', 2, 'Emphysema destroys the elastic walls of the alveoli.'),
    lung('Build-up of excess mucus that leads to airway infection', 0, 'Bronchiectasis widens the airways so mucus pools.'),
    lung('A reversible airway obstruction', 3, 'Asthma narrowing reverses.'),
    lung('It affects the interstitium, the tissue around the air sacs', 4, 'Interstitial lung disease scars the interstitium.'),
    lung('It causes airflow blockage and breathing-related problems', 1, 'Chronic obstructive pulmonary disease blocks airflow.'),
  ],
};
