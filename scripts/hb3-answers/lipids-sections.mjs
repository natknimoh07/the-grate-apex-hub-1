// Sections B, C, D and G of "LIPID LOWERING DRUGS EXAMINATION BY SAGESSE.pdf"
// (questions 41–85 and 96–100), typed as printed. Their layouts (true/false groups,
// answer codes, assertion and reason, matching) are not ones the importer can read.
// Sections A and E are read from the file itself. The answers are the paper's printed
// key; where the key does not hold, the explanation starts "Note on this question:".
const note = (text) => `Note on this question: ${text}`;

// Section B: one question for each printed group, choosing every true statement.
const group = (lead, statements, as, e) => ({
  q: `${lead}\n\nSelect all that are true.`, o: statements, a: as[0], as, e,
});

// Section C: the paper's codes over statements I to IV.
const CODES = ['I, II, III', 'I and III', 'II and IV', 'I, II, III, IV', 'None'];
const FIRST_THREE = 0;
const ALL = 3;
const combined = (lead, i, ii, iii, iv, a, e) => ({ q: `${lead}:\nI. ${i}\nII. ${ii}\nIII. ${iii}\nIV. ${iv}`, o: CODES, a, e });

// Section D.
const AR = [
  'Both true and Reason explains Assertion',
  'Both true but Reason does not explain Assertion',
  'Assertion true, Reason false',
  'Assertion false, Reason true',
];
const reason = (assertion, because, a, e, o = AR) => ({ q: `Assertion: ${assertion}\nReason: ${because}`, o, a, e });

// Section G: five items sharing one list of drugs.
const DRUGS = ['Ezetimibe', 'Niacin', 'Fibrate', 'PCSK9 inhibitor', 'Orlistat'];
const match = (item, a, e) => ({ q: item, o: DRUGS, a, e });

export const LIPID_SECTIONS = [
  group('Cholesterol biosynthesis',
    ['Begins with acetyl CoA', 'HMG CoA reductase catalyses a committed step', 'Mevalonate is an intermediate', 'Squalene is formed before lanosterol'],
    [0, 1, 2, 3], 'The path runs acetyl CoA → HMG CoA → mevalonate → squalene → lanosterol → cholesterol, and HMG CoA reductase controls its committed step.'),
  group('HDL',
    ['Participates in reverse cholesterol transport', 'Is regarded as good cholesterol', 'Transfers cholesterol from tissues to liver', 'Is the major carrier of plasma cholesterol'],
    [0, 1, 2], 'HDL takes cholesterol from the tissues back to the liver. LDL, not HDL, carries most of the cholesterol in plasma.'),
  group('Statins',
    ['Inhibit HMG CoA reductase', 'Increase LDL receptor expression', 'Commonly cause severe bone marrow suppression', 'May cause rhabdomyolysis'],
    [0, 1, 3], 'Statins block HMG CoA reductase, so the liver makes more LDL receptors. Their serious harm is to muscle, not bone marrow.'),
  group('Fibrates',
    ['Activate PPARα', 'Increase lipoprotein lipase expression', 'Are preferred in hypertriglyceridaemia', 'Commonly increase LDL by 50%'],
    [0, 1, 2], 'Through PPARα, fibrates raise lipoprotein lipase and clear triglycerides. They do not commonly raise LDL by half.'),
  group('Niacin',
    ['Increases HDL concentration', 'May cause flushing', 'Improves insulin sensitivity in all patients', 'May worsen gout'],
    [0, 1, 3], 'Niacin raises HDL, causes flushing and can raise uric acid. It tends to worsen, not improve, insulin sensitivity.'),

  combined('Ezetimibe', 'Blocks NPC1L1', 'Reduces cholesterol absorption', 'Lowers LDL', 'Is a bile acid resin', FIRST_THREE,
    'Ezetimibe blocks the NPC1L1 transporter, so less cholesterol is absorbed and LDL falls. It is not a resin.'),
  combined('LDL', 'Delivers cholesterol to tissues', 'Is atherogenic after oxidation', 'Is derived from VLDL metabolism', 'Is protective against atherosclerosis', FIRST_THREE,
    'LDL comes from VLDL, carries cholesterol to the tissues and, once oxidised, drives atherosclerosis. HDL is the protective one.'),
  combined('Fibrates', 'Activate PPARα', 'Increase apoA1 expression', 'Increase lipoprotein lipase activity', 'Promote fatty acid oxidation', ALL,
    'All four follow from turning on PPARα.'),
  combined('Statins', 'Lower LDL', 'Reduce cholesterol synthesis', 'Increase hepatic LDL receptors', 'Prevent all cardiovascular disease', FIRST_THREE,
    'Statins lower the risk of cardiovascular disease but cannot prevent all of it.'),
  combined('Niacin', 'Lowers triglycerides', 'Raises HDL', 'Reduces VLDL secretion', 'Activates HM74A', ALL,
    'Niacin acts on the HM74A receptor, lowers VLDL output and triglycerides, and raises HDL.'),
  combined('Bile acid sequestrants', 'Bind bile acids in the intestine', 'Increase bile acid excretion', 'Increase LDL receptor expression', 'Directly inhibit HMG CoA reductase', FIRST_THREE,
    'The resins trap bile acids in the gut, so the liver uses cholesterol to make more and takes in more LDL. They do not act on HMG CoA reductase.'),
  combined('Secondary dyslipidaemia may result from', 'Diabetes mellitus', 'Alcohol excess', 'Chronic kidney disease', 'Menopause', ALL,
    'All four disturb blood lipids without any inherited fault in lipid handling.'),
  combined('HDL', 'Contains cholesterol esters', 'Participates in reverse transport', 'Is associated with reduced CV risk', 'Uses ABCA1 mediated pathways', ALL,
    'HDL picks up cholesterol through ABCA1, stores it as esters and returns it to the liver, which goes with a lower risk.'),
  combined('PCSK9 inhibitors', 'Increase LDL receptors', 'Increase LDL clearance', 'Include alirocumab', 'Include evolocumab', ALL,
    'PCSK9 marks LDL receptors for destruction. Alirocumab and evolocumab block it, so more receptors survive to clear LDL.'),
  combined('Statin toxicity', 'Myositis may occur', 'Hepatotoxicity may occur', 'Risk increases with fibrates', 'Risk may increase with grapefruit juice', ALL,
    'Muscle and liver are the main sites. Fibrates add to the muscle risk, and grapefruit juice raises the level of statins broken down by CYP3A4.'),
  combined('Chylomicrons', 'Carry dietary triglycerides', 'Contain dietary cholesterol', 'Are hydrolysed by LPL', 'Form remnants taken up by liver', ALL,
    'Chylomicrons carry dietary fat from the gut, lose triglyceride through lipoprotein lipase and leave remnants for the liver.'),
  combined('Familial hypercholesterolaemia', 'May involve LDL receptor defects', 'Causes elevated LDL', 'Usually presents with normal triglycerides', 'Involves reduced LDL clearance', ALL,
    'With faulty LDL receptors, LDL is cleared slowly and builds up while triglycerides are usually normal.'),
  combined('Omega 3 fatty acids', 'Include EPA', 'Include DHA', 'Reduce triglycerides', 'Are derived from fish oils', ALL,
    'EPA and DHA are the omega 3 fatty acids of fish oil, used to lower triglycerides.'),
  combined('Orlistat', 'Inhibits lipases', 'Reduces fat absorption', 'Is used in obesity', 'Prevents triglyceride hydrolysis', ALL,
    'Orlistat blocks gastric and pancreatic lipases, so triglycerides are not split and less fat is absorbed.'),
  combined('Cholesterol', 'Is a membrane constituent', 'Is a steroid precursor', 'Can be synthesised in liver', 'Can be converted to bile acids', ALL,
    'All four are normal roles and fates of cholesterol.'),

  reason('Statins lower LDL concentrations.', 'They increase hepatic LDL receptor expression.', 0,
    'Less cholesterol is made in the liver, so it puts out more LDL receptors and pulls LDL from the blood.'),
  reason('Ezetimibe reduces cholesterol absorption.', 'It blocks NPC1L1 transporters.', 0,
    'NPC1L1 is the carrier that takes cholesterol into the gut cell.'),
  reason('Fibrates are useful in hypertriglyceridaemia.', 'They increase lipoprotein lipase expression.', 0,
    'More lipoprotein lipase clears triglycerides from the blood.'),
  reason('Niacin commonly causes flushing.', 'Flushing is mediated by prostaglandin release.', 0,
    'Niacin releases prostaglandins D<sub>2</sub> and E<sub>2</sub> in the skin, which widen its vessels.'),
  reason('HDL is considered good cholesterol.', 'It promotes reverse cholesterol transport.', 0,
    'Carrying cholesterol away from the tissues is why HDL protects.'),
  reason('Bile acid sequestrants reduce LDL.', 'They directly inhibit cholesterol synthesis.', 2,
    'They lower LDL by trapping bile acids. They do not block cholesterol synthesis, which in fact rises.'),
  reason('PCSK9 inhibitors lower LDL.', 'They increase availability of LDL receptors.', 0,
    'Blocking PCSK9 keeps LDL receptors from being destroyed.'),
  reason('Oxidised LDL contributes to atherosclerosis.', 'Oxidised LDL is readily taken up in plaques.', 0,
    'Macrophages take up oxidised LDL and become the foam cells of the plaque.'),
  reason('Fibrates should be used freely with statins in all patients.', 'Combination therapy eliminates myopathy risk.', 4,
    note('the paper keys “Assertion false, Reason true”, but both statements are false: the combination raises the risk of myopathy, it does not remove it. “Both are false” has been added.'),
    [...AR, 'Both are false']),
  reason('Orlistat reduces dietary fat absorption.', 'It inhibits pancreatic lipase.', 0,
    'Without pancreatic lipase, dietary triglyceride cannot be split and absorbed.'),

  match('Blocks NPC1L1 transporter', 0, 'Ezetimibe blocks cholesterol uptake at NPC1L1 in the small intestine.'),
  match('Activates HM74A receptor', 1, 'Niacin acts on HM74A in fat cells and lowers the release of fatty acids.'),
  match('Activates PPARα', 2, 'Fibrates are PPARα agonists.'),
  match('Inhibits proprotein convertase subtilisin/kexin type 9', 3, 'That long name is PCSK9.'),
  match('Inhibits pancreatic lipase', 4, 'Orlistat blocks the lipases that digest dietary fat.'),
];
