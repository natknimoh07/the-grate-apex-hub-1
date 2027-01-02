// A second-semester pharmacology paper on inflammation, autacoids, steroids, hormones and
// airway drugs: matching lists, multiple completion, assertion and reason, and single answers,
// in its own wording (only plain spelling slips are fixed). Its marks were not trusted: every
// answer was worked out. Items with no options recalled are left out.
import { ALL, BOTH_EXPLAINS, BOTH_FALSE, BOTH_NOT, FALSE_TRUE, I_II, II_III, III_ONLY, note, reason, three, TRUE_FALSE } from './pharm-kit.mjs';

const inf = 'inflammation';
const ste = 'steroids';
const end = 'endocrine';
const resp = 'respiratory';
const auta = 'autacoids';
const gi = 'gi';
const cns = 'cns';

/** One matching list, asked one item at a time. */
const list = (title, options, tp) => (item, a, why) => [`Matching: ${title}.\n${item}`, options, a, why, tp];
const immuno = list('immunosuppressants', ['Cyclophosphamide', 'Azathioprine', 'Methotrexate', 'Cyclosporine', 'FK-506'], inf);
const eicosanoid = list('therapeutic eicosanoids', ['Alprostadil', 'Misoprostol', 'Carboprost', 'Dinoprostone', 'Epoprostenol'], auta);
const calcium = list('regulators of calcium', ['Calcitonin', 'Plicamycin', 'Parathyroid hormone', 'Thyroid hormone', 'Vitamin D'], end);
const hypothalamic = list('hypothalamic factor related drugs and their trophic hormones', ['Gonadotrophin', 'Somatotrophin', 'Thyrotrophin', 'Corticotrophin', 'Somatostatin'], end);
const agent = list('agents with potential anti-inflammatory actions', ['Nimesulide', 'Nabumetone', 'Etanercept', 'Zileuton', 'Piroxicam'], inf);
const chemical = list('chemical classification of NSAIDs', ['Propionic acid derivative', 'Acetic acid derivative', 'A fenamate', 'Aniline derivative', 'A pyrazolone'], inf);
const slow = list('anti-inflammatory agents', ['Hydroxychloroquine', 'Indomethacin', 'Methotrexate', 'Penicillamine', 'Phenacetin'], inf);
const airway = list('respiratory drugs', ['Oxitropium', 'Nedocromil', 'Formoterol', 'Zafirlukast', 'Zileuton'], resp);

export const PHARM2_INFLAMMATION_PAPER = {
  course: 'hb3pharm2',
  label: 'Inflammation, autacoids and hormones paper',
  source: 'second-semester pharmacology paper on inflammation and autacoids (files 178, 179, 180)',
  questions: [
    immuno('Effectiveness is based on selective inhibition of T-helper cell activation and of T-suppressor cell activity.', 3, 'Cyclosporine mainly blocks the activation of T-helper cells.'),
    immuno('Immunosuppressive macrolide that binds to a protein with peptidyl-prolyl isomerase activity.', 4, 'FK-506 (tacrolimus) is a macrolide that binds FKBP.'),
    immuno('Metabolised to the active immunosuppressive thioinosinic acid.', 1, 'Azathioprine becomes 6-mercaptopurine and then thioinosinic acid.'),
    immuno('Activated to a mustard thought to alkylate DNA and mediate immunosuppressive effects.', 0, 'Cyclophosphamide is an alkylating prodrug.'),
    immuno('Metabolite inhibits hypoxanthine-guanine phosphoribosyltransferase, affecting cell proliferation.', 1, note('the paper printed "leading to cell proliferation". The azathioprine metabolites block purine handling, which stops proliferation.')),
    immuno('Binds to a cytosolic protein such as calmodulin.', 3, note('cyclosporine’s binding protein is cyclophilin, and the complex blocks calcineurin. The paper wrote calmodulin.')),
    eicosanoid('PGF2α analogue indicated for induction of labour.', 2, 'Carboprost is a PGF2α analogue that contracts the uterus.'),
    eicosanoid('PGI2 analogue indicated for pulmonary hypertension.', 4, 'Epoprostenol is prostacyclin.'),
    eicosanoid('PGE1 analogue indicated for erectile dysfunction.', 0, 'Alprostadil is PGE1.'),
    eicosanoid('PGE2 analogue used to relax the uterine cervix in preparation for induction.', 3, 'Dinoprostone is PGE2.'),
    eicosanoid('PGE1 analogue indicated for peptic ulcer.', 1, 'Misoprostol protects the stomach lining.'),
    calcium('A non-hormone regulator of calcium homeostasis.', 1, 'Plicamycin is a drug, not a hormone, that lowers blood calcium.'),
    calcium('A hormone regulator of calcium homeostasis that is regulated by the kidney.', 4, 'The kidney makes the last step to active vitamin D.'),
    calcium('A hormone regulator of calcium homeostasis secreted by the thyroid gland.', 0, 'Calcitonin comes from the thyroid.'),
    calcium('A hormone regulator of calcium homeostasis.', 2, note('several of the list are hormones. Parathyroid hormone is the one left for this item.')),
    hypothalamic('Sermorelin', 1, 'Sermorelin is a GHRH analogue that releases growth hormone.'),
    hypothalamic('Corticotrophin-releasing factor (CRF)', 3, 'CRF releases corticotrophin.'),
    hypothalamic('Leuprolide', 0, 'Leuprolide is a GnRH analogue.'),
    hypothalamic('Protirelin', 2, 'Protirelin is synthetic TRH.'),
    agent('Pro-drug converted to the active form in the liver, which may make it less directly irritating to the stomach than other NSAIDs.', 1, 'Nabumetone is activated after absorption.'),
    agent('Competitively inhibits the binding of TNF molecules to the TNF receptor.', 2, 'Etanercept is a soluble TNF receptor.'),
    agent('Not a very good COX inhibitor but a good anti-inflammatory.', 0, 'Nimesulide acts by several routes besides COX.'),
    agent('Weak inhibitor of prostaglandin synthase but a good blocker of leukocyte function.', 0, note('nimesulide is the drug usually described this way.')),
    agent('Useful in patients who are allergic to aspirin or other NSAIDs.', 0, 'Nimesulide is often tolerated by aspirin-sensitive patients.'),
    chemical('Sulindac', 1, 'Sulindac is an acetic acid derivative.'),
    chemical('Phenylbutazone', 4, 'Phenylbutazone is a pyrazolone.'),
    chemical('Acetaminophen', 3, 'Acetaminophen is an aniline derivative.'),
    chemical('Diclofenac', 1, note('the paper’s mark puts diclofenac with the fenamates. It is a phenylacetic acid derivative.')),
    slow('An antimalarial agent with a slow, disease-modifying effect in rheumatoid arthritis.', 0, 'Hydroxychloroquine.'),
    slow('A slow-acting antirheumatic that is cytotoxic and reduces inflammatory cells in joints, also used in leukaemia.', 2, 'Methotrexate.'),
    slow('A drug metabolised to acetaminophen, withdrawn because of a high incidence of renal damage.', 4, 'Phenacetin caused analgesic nephropathy.'),
    airway('A mast cell stabiliser.', 1, 'Nedocromil stops mast cells releasing mediators.'),
    airway('A leukotriene synthesis inhibitor.', 4, 'Zileuton blocks 5-lipoxygenase.'),
    airway('A leukotriene receptor antagonist.', 3, 'Zafirlukast blocks the cysteinyl leukotriene receptor.'),
    airway('An adrenergic agonist bronchodilator.', 2, 'Formoterol is a long-acting beta-2 agonist.'),
    airway('A drug cautioned in glaucoma and more likely to cause dry mouth and constipation.', 0, 'Oxitropium is an antimuscarinic.'),

    three('Molecular mechanism leading to the allergic response:', 'Mast cells express on the surface the high-affinity receptor for immunoglobulin E (FcεRI), which on activation starts a cascade of signalling pathways.', 'The first demonstrable response after activation of FcεRI on mast cells is the rapid phosphorylation of the protein tyrosine kinase Lyn.', 'Activation of the mast cell leads to degranulation.', ALL, 'All three describe the steps from IgE receptor to degranulation.', auta),
    three('Actions of the eicosanoids:', 'PGE2 and PGI2 cause vasodilation of arterioles and venules, increasing blood flow and so erythema.', 'PGE2 and PGF2 stimulate the synthesis of protective mucus in the stomach and small intestine.', 'PGI2 inhibits gastric acid secretion.', ALL, 'All three are established prostaglandin actions.', auta),
    three('Regarding 5-hydroxytryptamine:', '5-HT3 antagonists do not have antiemetic effects.', '5-HT is synthesised from L-tryptophan in the enterochromaffin cells.', 'It is mainly degraded by MAO to 5-hydroxyindoleacetic acid, which is excreted in the urine.', II_III, '5-HT3 antagonists such as ondansetron are powerful antiemetics.', auta),
    three('Signal transduction mechanism involving 5-HT3 receptors:', 'Activate adenylate cyclase.', 'Use inositol triphosphate as an intracellular second messenger.', 'Directly regulate ion channel function.', III_ONLY, 'The 5-HT3 receptor is a ligand-gated ion channel.', auta),
    ['Pharmacological manipulations of the biosynthesis of 5-HT:\n(i) p-Chloroamphetamine irreversibly blocks tryptophan hydroxylase\n(ii) p-Chlorophenylalanine (PCPA) promotes release of 5-HT from platelets and the CNS', ['(i) only is correct', '(ii) only is correct', 'Both are correct', 'Neither is correct'], 3, note('the two actions look swapped. PCPA blocks tryptophan hydroxylase, and p-chloroamphetamine releases 5-HT. The paper printed only two statements.'), auta],
    three('Signal transduction mechanism involving the kinins as pro-inflammatory mediators:', 'The classical bradykinin B2 receptor is a G protein-coupled receptor that activates PLC and PLA2.', 'Kinin-induced PLC activation raises intracellular Ca2+ and activates PKC.', 'Kinin-induced stimulation of PLC liberates arachidonic acid from membrane phospholipids.', I_II, 'Arachidonic acid is released chiefly by phospholipase A2, not PLC.', auta),
    three('Drug interactions and cautions with the use of NSAIDs:', 'Propionic acids (ibuprofen and others) can compete with phenytoin for protein binding, raising the levels of the anticonvulsant.', 'Probenecid increases the plasma concentration of NSAIDs.', 'Use of NSAIDs with lithium can raise plasma lithium, because NSAIDs reduce its clearance.', ALL, 'All three are recognised interactions.', inf),
    three('Bradykinin-induced bronchoconstriction is not antagonised by:', 'COX inhibitors', 'Antihistamines (H1 blockers)', 'Anticholinergics', I_II, 'Anticholinergics can partly block it, as it acts through a nerve reflex.', auta),
    three('Possible therapeutic applications of glucocorticoid antagonists:', 'Acceleration of wound healing', 'Management of Cushing’s syndrome', 'Treatment of adrenal carcinoma', ALL, 'Blocking glucocorticoids helps wherever their excess or their slowing of repair is the problem.', ste),
    three('Regarding alternate day therapy:', 'The regimen minimises problems of feedback suppression of the hypothalamus–pituitary–adrenal axis.', 'The plasma half-life of the steroids used is short, to allow the axis to keep its normal circadian rhythm.', 'Cortisol is not recommended because it is less anti-inflammatory.', I_II, 'Prednisolone or prednisone is used. Cortisol is avoided mainly for its short action and salt retention.', ste),
    three('Regulation of prolactin:', 'Levodopa increases prolactin secretion.', 'Bromocriptine increases prolactin secretion.', 'Phenobarbitone increases prolactin secretion.', III_ONLY, note('levodopa and bromocriptine lower prolactin through dopamine. The third statement is the one left, though it is a weak effect.'), end),
    three('Gonadotrophin preparations are given by injection. They are used to:', 'Treat infertility caused by lack of ovulation as a result of hypogonadism', 'Treat infertility caused by lack of ovulation as a result of hypopituitarism', 'Induce ovulation so that eggs can be collected for in vitro fertilisation and implantation', II_III, note('(i) is true only when the hypogonadism comes from low gonadotrophins. With failed ovaries the injections do not work.'), end),
    three('Inhibition of histamine H1 receptors by tricyclic antidepressants results in:', 'Haemorrhage', 'Sedation', 'Increased appetite', II_III, 'Blocking H1 receptors causes drowsiness and weight gain.', cns),
    three('More serious adverse effects of inhibiting prostaglandin synthesis in the mucosa:', 'Nausea', 'Gastrointestinal bleeding', 'Gastrointestinal perforation', II_III, 'Bleeding and perforation are the dangerous ones.', inf),
    three('Glucocorticoids may exert the following effects:', 'Inhibit protein synthesis', 'Accelerate protein breakdown', 'Decrease gluconeogenesis', I_II, 'Glucocorticoids increase gluconeogenesis.', ste),
    three('Theophylline:', 'Half-life is increased by oral contraceptives.', 'Half-life is decreased by carbamazepine.', 'Is a phosphodiesterase inhibitor.', ALL, 'Oral contraceptives slow its breakdown and carbamazepine speeds it up.', resp),
    three('Zafirlukast:', 'Blocks the effects of cysteinyl leukotrienes in the airways.', 'Is effective in asthma when used alone or with an inhaled corticosteroid.', 'Is a pro-inflammatory agent.', I_II, 'Zafirlukast reduces inflammation.', resp),

    ['A 24-year-old truck driver has seasonal allergic rhinitis. A nurse might recommend loratadine rather than diphenhydramine because loratadine is:', ['More likely to make him drowsy', 'More likely to prevent motion sickness', 'Less likely to make him drowsy'], 2, 'Loratadine hardly enters the brain, which matters for a driver.', auta],
    ['Side effects of glucocorticoids may include all of the following EXCEPT', ['Allergic reactions', 'Hypertension', 'Osteoporosis', 'Ulcer'], 0, 'Glucocorticoids treat allergic reactions.', ste],
    ['Glucocorticoids may exert the following effects EXCEPT', ['Accelerate protein breakdown', 'Decrease gluconeogenesis', 'Inactivate lymphoid tissues', 'Inhibit protein synthesis'], 1, 'They increase gluconeogenesis.', ste],
    ['Indicated for moderately to severely active rheumatoid arthritis in patients with an inadequate response to one or more DMARDs', ['Infliximab', 'Etanercept', 'Sulfasalazine', 'Gold (auranofin)'], 1, note('both TNF blockers are used here. This wording is etanercept’s, and infliximab is licensed with methotrexate.'), inf, [1, 0]],
    ['Which drug is associated with weight gain, teratogenicity, alopecia and indigestion?', ['Phenobarbitone', 'Insulin', 'Valproate', 'Phenytoin'], 2, 'Valproate causes all four.', cns],
    ['An adverse effect of prostaglandin synthesis inhibition in the gastrointestinal mucosa', ['Constipation', 'Vomiting', 'Nausea', 'Gastrointestinal ulceration'], 3, 'Prostaglandins protect the mucosa.', inf],
    ['A narcotic analgesic that increases the force of oxytocin-induced contractions of the uterus', ['Morphine', 'Pethidine', 'Codeine', 'Fentanyl'], 1, 'Pethidine does not slow labour and can strengthen oxytocin’s contractions.', cns],
    ['A non-narcotic analgesic with a long half-life that needs a single daily dose', ['Piroxicam', 'Indomethacin', 'Azapropazone', 'Diclofenac'], 0, 'Piroxicam lasts about two days.', inf],
    ['A COX-2 selective inhibitor', ['Ketoprofen', 'Celecoxib', 'Naproxen', 'Acetaminophen'], 1, 'Celecoxib.', inf],
    ['Glucocorticoids act in part by binding to DNA sequences in the nucleus to enhance the expression of specific genes. This process is called:', ['Downregulation', 'Transrepression', 'Transactivation', 'Upregulation'], 2, 'Switching genes on through the receptor is transactivation.', ste],
    ['A “true” antagonist at the glucocorticoid receptor level', ['Metyrapone', 'Mitotane', 'Aminoglutethimide', 'Mifepristone'], 3, 'The others block the making of cortisol.', ste],
    ['Which sequence most correctly describes the molecular mechanism of action of a glucocorticoid (GC)?', ['GC binds to a membrane receptor; the complex is internalised; heat shock proteins dissociate; it moves to the nucleus and regulates genes', 'GC enters the cytoplasm and binds its cytoplasmic receptor; heat shock proteins dissociate; the complex moves to the nucleus and regulates genes', 'GC enters the cytoplasm and binds its cytoplasmic receptor; heat shock proteins associate; the complex with them moves to the nucleus and regulates genes', 'GC enters the cytoplasm, then the nucleus, and binds a nuclear receptor; heat shock proteins dissociate; the complex regulates genes'], 1, 'The receptor waits in the cytoplasm with heat shock proteins, which leave when the steroid binds.', ste],
    ['Cimetidine can markedly reduce the gastric acid secretion produced by vagal stimulation. The explanation is that:', ['Cimetidine, like first-generation H1 blockers, has a strong antimuscarinic action', 'The stimulant activity of histamine is linked with vagal activity and with gastrin in a mutually supportive way', 'Histamine is a co-transmitter with acetylcholine in the vagal fibres of the gut', 'Vagal activation inhibits gastrin, which increases histamine release from mast cells'], 1, 'Histamine, acetylcholine and gastrin potentiate one another at the parietal cell.', gi],

    reason('All non-narcotic analgesics have potent anti-inflammatory activity', 'all narcotic analgesics are COX-2 selective inhibitors', BOTH_FALSE, 'Paracetamol is hardly anti-inflammatory, and narcotics act on opioid receptors.', inf),
    reason('NSAIDs may cause gastrointestinal bleeding', 'aspirin lowers prostaglandin levels in the brain', BOTH_NOT, 'Bleeding comes from loss of protective prostaglandins in the gut and of platelet thromboxane.', inf),
    reason('Acetylsalicylic acid is contraindicated in the treatment of rheumatoid arthritis', 'acetylsalicylic acid may precipitate Reye’s syndrome in all patients with a febrile viral illness', BOTH_FALSE, 'Aspirin has been used in rheumatoid arthritis, and Reye’s syndrome is a risk in children.', inf),
    reason('Thyrotrophin-releasing hormone (TRH) is released from the hypothalamus', 'TRH stimulates thyrotropic cells in the adenohypophysis to produce TSH', BOTH_NOT, 'The second says what TRH does, not why the hypothalamus releases it.', end),
    reason('Sodium pertechnetate inhibits the thyroid uptake of iodide', 'pertechnetate competes with iodide at the active iodide trap', BOTH_EXPLAINS, 'It is carried by the same transporter.', end),
    reason('In radioactive iodine therapy some patients develop goitre', 'radioactive iodine causes proliferation of follicle cells', TRUE_FALSE, note('radiation destroys follicle cells. Swelling or goitre after it is uncommon.'), end),
    reason('Carbimazole and methimazole are used in Graves’ disease', 'carbimazole and methimazole have immunosuppressive actions', BOTH_NOT, 'They are used because they block hormone synthesis. The immune effect is an added benefit.', end),
    reason('Leuprolide acetate and histrelin are synthetic 9-amino acid GnIH analogues with increased potency', 'leuprolide acetate and histrelin may be used to treat endometriosis and to inhibit pituitary function in advanced prostate cancer', FALSE_TRUE, 'They are GnRH analogues.', end),
    reason('Pulsatile gonadorelin can be used to treat primary hypothalamic amenorrhoea', 'pulsatile gonadorelin inhibits ovulation in women', TRUE_FALSE, 'Given in pulses it restores ovulation.', end),
    reason('Clofibrate can be used to treat mild forms of diabetes insipidus', 'clofibrate decreases the secretion of ADH from the pituitary', TRUE_FALSE, 'Clofibrate increases ADH release.', end),
    reason('Oxytocin stimulates relaxation of uterine smooth muscle', 'oxytocin is a peptide synthesised in the posterior pituitary', BOTH_FALSE, 'Oxytocin contracts the uterus. It is made in the hypothalamus and stored in the posterior pituitary.', end),
    reason('Methysergide is used for the prophylaxis of migraine', 'methysergide is a selective agonist at the 5-HT1B receptor', TRUE_FALSE, 'Methysergide works mainly as a 5-HT2 antagonist.', auta),
    reason('Bradykinin can produce many of the features of the inflammatory reaction', 'bradykinin is formed by enzymes acting on protein substrates called kininogens', BOTH_NOT, 'How it is made does not explain what it does.', auta),
    reason('Neurogenic inflammation may be caused by members of the bradykinin family', 'neurogenic inflammation is implicated in the pathogenesis of severe inflammatory conditions', FALSE_TRUE, 'Neurogenic inflammation comes mainly from substance P and CGRP released by nerves.', auta),
    reason('NSAIDs should be given with caution to patients with cardiovascular disease', 'decreased synthesis of prostaglandins can cause retention of sodium and water during NSAID treatment', BOTH_EXPLAINS, 'Fluid retention raises blood pressure and loads the heart.', inf),
    reason('Celecoxib is useful in rheumatoid arthritis and osteoarthritis and causes significantly less gastrointestinal damage', 'celecoxib is a COX-2 selective inhibitor', BOTH_EXPLAINS, 'It spares the COX-1 that protects the stomach.', inf),
    reason('Tacrolimus inhibits T cell proliferation by reducing NF-AT transcriptional activity', 'tacrolimus induces the calcium-dependent phosphatase calcineurin', TRUE_FALSE, 'Tacrolimus inhibits calcineurin.', inf),
    reason('The eicosanoid latanoprost is contraindicated in glaucoma', 'latanoprost is an analogue of PGF2α', FALSE_TRUE, 'Latanoprost is used to treat glaucoma.', auta),
    reason('The kinins have been implicated in allergic airway disorders such as asthma and rhinitis', 'kinins cause bronchospasm in asthmatic patients more than in normal people on inhalation or injection', BOTH_EXPLAINS, 'The greater sensitivity of asthmatic airways is the evidence for their part.', auta),
    reason('Aprotinin mediates many of the inflammatory responses', 'aprotinin stimulates the proteases that release bradykinin and kallidin', BOTH_FALSE, 'Aprotinin inhibits kallikrein.', auta),
    reason('Aspirin is contraindicated in children under 15 years of age', 'aspirin may precipitate Reye’s syndrome in children with a febrile viral illness', BOTH_EXPLAINS, 'Reye’s syndrome is the reason.', inf),
    reason('All non-narcotic analgesics are potent anti-inflammatory agents', 'non-narcotic analgesics are COX-1 and COX-2 inhibitors', FALSE_TRUE, note('paracetamol is not anti-inflammatory. The second statement is true of most, though some block COX-2 selectively.'), inf),
  ],
};
