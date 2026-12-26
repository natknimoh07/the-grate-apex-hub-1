// Biochemistry → Practicals, lessons 2–4 (HB2): the lipid profile, malondialdehyde (lipid peroxidation) and
// vitamin C. Written from the practical decks "Lipid metabolism", "MDA" and "Ascorbic acid" in the owner's
// Telegram downloads (2026-12-26). Turned into lessons by compact.ts.
import type { CLesson } from '@/data/topics/compact';

export const lessons2: CLesson[] = [
  // ───────────────────────── Lesson 2: lipid profile ─────────────────────────
  {
    title: 'The Lipid Profile: Cholesterol, Triglyceride, HDL and LDL',
    description: 'Lipoproteins and what a lipid profile measures, the enzymatic cholesterol and triglyceride methods, the Friedewald calculation, reference ranges and clinical meaning.',
    minutes: 20,
    objectives: [
      'Name the lipoproteins and what each carries',
      'Explain the enzymatic principles of the cholesterol and triglyceride assays',
      'Calculate LDL-C, VLDL-C and the cholesterol ratio',
      'Interpret a lipid profile against the reference ranges',
    ],
    highYield: [
      'A lipid profile is total cholesterol (TC), HDL-C, LDL-C and triglycerides (TG), taken fasting.',
      'Cholesterol: cholesterol esterase, then CHOD makes H2O2; peroxidase makes the red dye (about 500 nm). Triglyceride: lipase, glycerol kinase, G3P oxidase/GPDH, then peroxidase.',
      'Friedewald: LDL = TC − HDL − TG/2.2 (mmol/L); VLDL = TG/2.2 (mmol/L), or TG/5 in mg/dL. Valid only if fasting and TG ≤ 4.5 mmol/L.',
      'Sample result = (A sample ÷ A standard) × 200 mg/dL; × 0.0258 for cholesterol and × 0.0113 for triglyceride gives mmol/L.',
      'High LDL and low HDL raise the risk of atherosclerosis and coronary heart disease.',
    ],
    confusions: [
      { confusion: 'HDL is the “bad” cholesterol.', clarification: 'LDL carries cholesterol to the tissues and deposits it in arteries (“bad”); HDL carries it back to the liver (“good”).' },
      { confusion: 'The Friedewald equation works on any sample.', clarification: 'It needs a fasting sample and triglycerides of 4.5 mmol/L or less; above that, LDL must be measured directly.' },
    ],
    recall: [
      'Describe how you would obtain and interpret a lipid profile.',
      [
        'Take a fasting blood sample and separate the serum.',
        'Measure total cholesterol and triglyceride with the enzymatic colour assays, and HDL-C after removing the other lipoproteins.',
        'Calculate LDL-C with the Friedewald equation and VLDL from the triglyceride.',
        'Compare each result with the reference ranges and judge the cardiovascular risk.',
      ],
    ],
    sections: [
      {
        title: 'Lipoproteins and the lipid profile',
        kind: 'classification',
        facts: [
          'Lipids travel in blood inside lipoproteins: chylomicrons, VLDL, IDL, LDL and HDL.',
          'Chylomicrons carry dietary triglyceride (apo B48); VLDL carries liver triglyceride; LDL carries cholesterol to tissues; HDL returns cholesterol to the liver.',
          'The lipid profile measures total cholesterol, HDL-C, LDL-C and triglycerides.',
          'The sample is taken after fasting (about 9–12 hours).',
        ],
        teach: [
          'Fats do not dissolve in water, so the body packages them with proteins into particles called **lipoproteins**. ==The lipoproteins differ in size and density: **chylomicrons** are the largest and lightest and carry dietary triglyceride from the gut, whereas **HDL** is the smallest and densest.== VLDL takes triglyceride made in the liver to the tissues; as it gives up its fat it becomes IDL and then LDL, which is rich in cholesterol.',
          'A **lipid profile** is the set of four measurements that tells the clinician how much of each kind of fat is in the blood: total cholesterol, HDL cholesterol, LDL cholesterol and triglycerides. The sample is taken after fasting because a meal raises the triglycerides carried in chylomicrons, and that would distort both the triglyceride and the calculated LDL.',
        ],
        terms: [
          ['Lipoprotein', 'A particle of lipid and protein that carries fats in the blood.'],
          ['LDL', 'Low-density lipoprotein, the main carrier of cholesterol to tissues.'],
          ['HDL', 'High-density lipoprotein, which carries cholesterol back to the liver.'],
        ],
        questions: [
          ['Which lipoprotein carries cholesterol back from the tissues to the liver?', 'HDL', ['LDL', 'VLDL', 'Chylomicrons'], 'HDL is “good” cholesterol.'],
          ['Chylomicrons carry mainly', 'Dietary triglyceride from the intestine', ['Cholesterol from the liver to the arteries', 'Fatty acids bound to albumin', 'Bile salts to the liver'], 'They contain apo B48.'],
          ['Why is the blood sample for a lipid profile taken after fasting?', 'A meal raises triglyceride and would distort the results', ['Fasting lowers the amount of cholesterol made by the liver', 'Food in the sample stops the enzymes working in the tube', 'The spectrophotometer is able to read only fasting samples'], 'Chylomicrons from food raise TG.'],
          ['Which set is measured in a lipid profile?', 'Total cholesterol, HDL-C, LDL-C and triglycerides', ['Glucose, urea, creatinine and bilirubin in the serum sample', 'Sodium, potassium, chloride and bicarbonate', 'Albumin, globulin, ALT and AST'], 'These are the four lipid measurements.'],
        ],
      },
      {
        title: 'The cholesterol and triglyceride assays',
        kind: 'pathway',
        facts: [
          'Cholesterol: cholesterol esters → cholesterol (cholesterol esterase); cholesterol + O2 → cholest-4-en-3-one + H2O2 (CHOD); H2O2 + 4-aminophenazone + phenol → red quinonimine (peroxidase), read at about 500 nm.',
          'Triglyceride: lipoprotein lipase → glycerol + fatty acids; glycerol kinase → glycerol-3-phosphate; G3P oxidase (GPO) → H2O2; peroxidase → red dye.',
          'In both assays the colour is proportional to the lipid in the sample.',
          'Procedure: 2 mL working reagent + 20 µL sample; incubate 20 minutes at room temperature; read at 500 nm against a blank.',
        ],
        teach: [
          'Like the glucose assay, both lipid assays end in the same colour reaction. ==For cholesterol, an esterase frees cholesterol from its esters and cholesterol oxidase (CHOD) oxidises it, releasing hydrogen peroxide; peroxidase then uses the peroxide to form the red quinonimine dye.== The depth of colour is proportional to the cholesterol in the sample.',
          'For triglyceride the lipid is first broken into glycerol and fatty acids by lipase. Glycerol kinase turns the glycerol into glycerol-3-phosphate, an oxidase then makes hydrogen peroxide from it, and the same peroxidase step gives the dye. In practice 20 µL of serum is mixed with 2 mL of working reagent, left for exactly 20 minutes at room temperature and read at 500 nm; a standard of 200 mg/dL is run alongside.',
        ],
        terms: [
          ['CHOD', 'Cholesterol oxidase, which oxidises cholesterol and produces hydrogen peroxide.'],
          ['Lipase', 'The enzyme that releases glycerol and fatty acids from triglyceride.'],
          ['Glycerol kinase', 'Adds phosphate to glycerol, giving glycerol-3-phosphate.'],
        ],
        questions: [
          ['In the cholesterol assay, hydrogen peroxide is produced by', 'Cholesterol oxidase acting on cholesterol', ['Peroxidase acting on the red dye that forms', 'Lipase acting on glycerol phosphate in the tube', 'Glycerol kinase acting on ATP in the reagent'], 'CHOD makes H2O2 from cholesterol.'],
          ['What converts glycerol to glycerol-3-phosphate in the triglyceride assay?', 'Glycerol kinase', ['Lipoprotein lipase', 'Cholesterol esterase', 'Peroxidase'], 'It uses ATP.'],
          ['How long are the lipid tubes incubated at room temperature?', '20 minutes', ['2 minutes', '10 minutes', '3 hours'], 'Exactly 20 minutes for both assays.'],
          ['What gives the final colour in both lipid assays?', 'A red quinonimine formed by peroxidase', ['Gluconic acid from glucose oxidase', 'A purple complex with thiobarbituric acid', 'A yellow product of dinitrophenylhydrazine'], 'Peroxidase, 4-aminophenazone and a phenol.'],
        ],
      },
      {
        title: 'Calculations and the Friedewald equation',
        kind: 'mechanism',
        facts: [
          'Concentration (mg/dL) = (A sample ÷ A standard) × 200 mg/dL.',
          'Cholesterol: mg/dL × 0.0258 = mmol/L. Triglyceride: mg/dL × 0.0113 = mmol/L.',
          'Friedewald: LDL-C = TC − HDL-C − (TG ÷ 2.2), in mmol/L.',
          'VLDL-C = TG ÷ 2.2 (mmol/L) or TG ÷ 5 (mg/dL); non-HDL cholesterol = TC − HDL-C; cholesterol ratio = TC ÷ HDL-C.',
          'Valid only for a fasting sample with triglyceride ≤ 4.5 mmol/L.',
        ],
        teach: [
          'The standard has a known concentration, 200 mg/dL, so the unknown is found by proportion: ==the sample’s absorbance divided by the standard’s, multiplied by 200, gives the result in mg/dL.== A cholesterol sample reading 0.40 against a standard of 0.495 is (0.40 ÷ 0.495) × 200 ≈ 162 mg/dL, and multiplying by 0.0258 gives about 4.2 mmol/L. The factor is 1 ÷ 38.67 for cholesterol and 1 ÷ 88.5 for triglyceride because of their different molar masses.',
          'LDL is rarely measured directly. The **Friedewald equation** estimates it: total cholesterol minus HDL minus one fifth of the triglyceride (in mg/dL, or TG ÷ 2.2 in mmol/L), because VLDL carries about that proportion of cholesterol. For example TC 5.6, HDL 1.4 and TG 1.7 mmol/L give LDL = 5.6 − 1.4 − 0.77 ≈ 3.4 mmol/L. The estimate fails if the patient has not fasted or if TG is above 4.5 mmol/L, because chylomicrons then add cholesterol that VLDL does not explain.',
        ],
        terms: [
          ['Friedewald equation', 'An estimate of LDL-C from total cholesterol, HDL-C and triglyceride.'],
          ['Non-HDL cholesterol', 'Total cholesterol minus HDL cholesterol: all the atherogenic particles together.'],
          ['Cholesterol ratio', 'Total cholesterol divided by HDL cholesterol.'],
        ],
        questions: [
          ['TC 5.6, HDL 1.4 and TG 1.7 mmol/L. What is the VLDL-C (TG ÷ 2.2)?', 'About 0.77 mmol/L', ['About 1.7 mmol/L', 'About 3.4 mmol/L', 'About 0.17 mmol/L'], '1.7 ÷ 2.2 ≈ 0.77.'],
          ['With the same values, LDL-C by Friedewald is about', '3.4 mmol/L', ['2.5 mmol/L', '4.2 mmol/L', '1.4 mmol/L'], '5.6 − 1.4 − 0.77 = 3.43.'],
          ['With the same values, non-HDL cholesterol is', '4.2 mmol/L', ['3.4 mmol/L', '7.0 mmol/L', '1.4 mmol/L'], '5.6 − 1.4 = 4.2.'],
          ['With the same values, the cholesterol ratio TC ÷ HDL is', '4.0', ['0.25', '2.4', '7.0'], '5.6 ÷ 1.4 = 4.'],
          ['The Friedewald equation is not valid when', 'The triglyceride is above 4.5 mmol/L', ['The HDL is above 1.5 mmol/L', 'The cholesterol is below 5.2 mmol/L', 'The sample is serum rather than plasma'], 'Chylomicrons upset the estimate.'],
        ],
      },
      {
        title: 'Reference ranges and clinical significance',
        kind: 'clinical',
        facts: [
          'Total cholesterol: below 5.2 mmol/L desirable; 5.2–6.2 borderline high; above 6.2 high.',
          'LDL-C: below 2.6 desirable; 3.4–4.1 borderline high; 4.1–4.9 high.',
          'HDL-C: below 1.0 (men) or 1.3 (women) poor; above 1.5 better.',
          'Triglyceride: below 1.7 desirable; 1.7–2.2 borderline; 2.3–5.6 high.',
          'High LDL and low HDL → atherosclerosis and coronary heart disease; very high TG → pancreatitis; signs: corneal arcus, xanthoma, xanthelasma.',
        ],
        teach: [
          'Each result is read against a reference range. ==High total cholesterol, high LDL and low HDL all raise the risk of **atherosclerosis**, in which cholesterol-laden plaques narrow the arteries and lead to coronary heart disease and stroke.== A high HDL protects, which is why HDL is judged the other way round, with low values being poor: below 1.0 mmol/L for men and 1.3 mmol/L for women.',
          'Lipids can also be seen on the body. Cholesterol deposits around the cornea form a **corneal arcus**, flat yellow plaques on the eyelids are **xanthelasma** and fatty nodules over tendons are **xanthomata**. Triglycerides above about 10 mmol/L are a risk for acute pancreatitis, and abnormal lipids also accompany liver disease. Management is dietary change and exercise first, then drugs such as statins where the risk is high.',
        ],
        terms: [
          ['Atherosclerosis', 'Narrowing of arteries by plaques containing cholesterol.'],
          ['Xanthelasma', 'Yellow cholesterol plaques on the eyelids.'],
          ['Corneal arcus', 'A grey-white ring of lipid at the edge of the cornea.'],
        ],
        questions: [
          ['A total cholesterol of 6.8 mmol/L is classed as', 'High', ['Desirable', 'Borderline high', 'Low'], 'Above 6.2 is high.'],
          ['A man has an HDL-C of 0.9 mmol/L. This is', 'Poor and increases cardiovascular risk', ['Better than the average for men of that age', 'Desirable', 'Too high to be safe for a man of his age'], 'Below 1.0 in men is poor.'],
          ['Flat yellow plaques on the eyelids are called', 'Xanthelasma', ['Corneal arcus', 'Xanthoma', 'Keratomalacia'], 'They contain cholesterol.'],
          ['Very high triglyceride is a risk factor for', 'Acute pancreatitis', ['Scurvy', 'Night blindness', 'Megaloblastic anaemia'], 'Also with coronary disease.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 3: MDA ─────────────────────────
  {
    title: 'Free Radicals, Lipid Peroxidation and Malondialdehyde (TBARS)',
    description: 'What free radicals are, how lipid peroxidation proceeds, why malondialdehyde measures oxidative stress, and the thiobarbituric acid (TBARS) method.',
    minutes: 20,
    objectives: [
      'Define a free radical and name the reactive oxygen species',
      'Describe initiation, propagation and termination of lipid peroxidation',
      'Explain why malondialdehyde is measured and what a raised value means',
      'Carry out and calculate the TBARS assay',
    ],
    highYield: [
      'A free radical has an unpaired electron, so it is highly reactive.',
      'Lipid peroxidation: initiation (radical takes a hydrogen from a fatty acid), propagation (chain reaction through peroxyl radicals and hydroperoxides), termination (two radicals combine or an antioxidant stops the chain).',
      'MDA is a secondary product of lipid hydroperoxides; with thiobarbituric acid (TBA) it gives a red adduct read at 532–535 nm.',
      'Raised MDA means oxidative stress: Alzheimer’s, Parkinson’s, atherosclerosis and cardiovascular disease.',
      'Concentration = A ÷ (ε × l), with ε = 1.56 × 10⁵ L mol⁻¹ cm⁻¹.',
    ],
    confusions: [
      { confusion: 'MDA is a free radical.', clarification: 'MDA is a stable end product of peroxidation, which is why it can be measured; the radicals themselves are too short-lived.' },
      { confusion: 'The TBARS assay is specific for MDA.', clarification: 'Other aldehydes also react with TBA, so the result is reported as thiobarbituric acid reactive substances (TBARS).' },
    ],
    recall: [
      'Explain how MDA is measured and what it tells you.',
      [
        'Lipid peroxidation of membrane fatty acids releases MDA.',
        'Serum is heated with trichloroacetic acid and thiobarbituric acid; MDA and TBA form a red adduct.',
        'The adduct is extracted into n-butanol and read at 535 nm.',
        'A high MDA reflects oxidative stress and is linked to cardiovascular and neurodegenerative disease.',
      ],
    ],
    sections: [
      {
        title: 'Free radicals and reactive oxygen species',
        kind: 'definitions',
        facts: [
          'A free radical is a species with an unpaired electron in its outer shell.',
          'Reactive oxygen species include superoxide (O2•⁻), the hydroxyl radical (•OH), hydrogen peroxide (H2O2) and the peroxyl radical (ROO•).',
          'Sources: the mitochondrial electron transport chain, inflammation, radiation, smoking, pollution and some drugs.',
          'Radicals damage lipids, proteins and DNA and are linked to ageing and many diseases.',
        ],
        teach: [
          'Most molecules have their electrons in pairs. ==A **free radical** has an unpaired electron, which makes it very reactive: it takes an electron from a neighbouring molecule, which is then itself turned into a radical.== Many of the radicals important in medicine contain oxygen, and are grouped as **reactive oxygen species** (ROS); examples are the superoxide anion, the hydroxyl radical and the peroxyl radical.',
          'Some ROS are made all the time, in small amounts, by the mitochondrial electron transport chain and by white cells killing bacteria. Excess comes from smoking, pollution, radiation, inflammation and some drugs. When production exceeds the defences of antioxidants such as vitamins C and E and the enzymes superoxide dismutase and catalase, the result is **oxidative stress**, which damages membranes, proteins and DNA and contributes to cardiovascular disease, cancer, neurodegeneration and ageing.',
        ],
        terms: [
          ['Free radical', 'A molecule with an unpaired electron, which makes it highly reactive.'],
          ['Reactive oxygen species (ROS)', 'Oxygen-containing radicals and related reactive molecules.'],
          ['Oxidative stress', 'A state in which ROS production exceeds the body’s antioxidant defences.'],
        ],
        questions: [
          ['What is the defining feature of a free radical?', 'An unpaired electron', ['A positive charge on the nucleus', 'A double bond between two carbons', 'A missing neutron in the nucleus'], 'This makes it highly reactive.'],
          ['Which of these is a reactive oxygen species?', 'Superoxide anion', ['Glucose', 'Cholesterol', 'Gluconic acid'], 'O2•⁻.'],
          ['Which organelle is a major source of cellular ROS?', 'Mitochondria', ['Golgi apparatus', 'Ribosomes', 'Nucleolus'], 'Electron leakage from the respiratory chain.'],
          ['Oxidative stress occurs when', 'ROS production exceeds antioxidant defences', ['Antioxidants exceed the ROS that are produced', 'Oxygen is absent from the tissues', 'Cells stop dividing for a short time'], 'The balance tips towards damage.'],
        ],
      },
      {
        title: 'Lipid peroxidation: initiation, propagation, termination',
        kind: 'pathway',
        facts: [
          'Initiation: a radical (for example •OH) removes a hydrogen from a polyunsaturated fatty acid, giving a lipid radical (L•).',
          'Propagation: L• + O2 → lipid peroxyl radical (LOO•); LOO• takes a hydrogen from another fatty acid → lipid hydroperoxide (LOOH) and a new L•.',
          'Termination: two radicals combine to give a non-radical product, or a chain-breaking antioxidant (vitamin E) donates a hydrogen.',
          'Breakdown of hydroperoxides gives aldehydes such as malondialdehyde (MDA) and 4-hydroxynonenal (4-HNE).',
        ],
        teach: [
          'Membranes are rich in polyunsaturated fatty acids, whose hydrogens next to a double bond are easily removed. ==In **initiation** a radical such as hydroxyl pulls a hydrogen from the fatty acid, leaving a carbon radical.== In **propagation** this lipid radical reacts with oxygen to give a peroxyl radical, and the peroxyl radical takes a hydrogen from the next fatty acid: this forms a lipid hydroperoxide and a fresh carbon radical, so the reaction repeats as a chain.',
          'The chain stops at **termination**, when two radicals meet and pair their electrons, or when a chain-breaking antioxidant such as vitamin E gives up a hydrogen and becomes a stable radical itself. The lipid hydroperoxides that accumulated are unstable and break down into shorter aldehydes, including malondialdehyde and 4-hydroxynonenal, which damage proteins and DNA and can be measured as markers of how much peroxidation has taken place.',
        ],
        terms: [
          ['Initiation', 'The first step, in which a radical removes a hydrogen from a fatty acid.'],
          ['Propagation', 'The chain reaction in which each new radical makes another.'],
          ['Termination', 'The end of the chain when radicals are removed or combine.'],
        ],
        questions: [
          ['In initiation of lipid peroxidation, the radical', 'Removes a hydrogen atom from a polyunsaturated fatty acid', ['Adds a phosphate group on to the fatty acid chain', 'Breaks a peptide bond in a membrane protein', 'Joins two fatty acids together into a triglyceride'], 'This leaves a lipid radical.'],
          ['What reacts with the lipid radical in propagation?', 'Molecular oxygen', ['Water', 'Carbon dioxide', 'Glucose'], 'L• + O2 → LOO•.'],
          ['Which of these terminates the chain?', 'Vitamin E donating a hydrogen', ['A new hydroxyl radical', 'Extra oxygen in the membrane', 'More polyunsaturated fatty acids'], 'It is a chain-breaking antioxidant.'],
          ['Lipid hydroperoxides break down to give', 'Aldehydes such as MDA and 4-HNE', ['Cholesterol and bile salts', 'Glucose and lactate', 'Amino acids and urea'], 'These are secondary products.'],
          { tf: 'Propagation is called a chain reaction because each reaction produces another radical.', a: true, e: 'The new lipid radical goes on to react with oxygen again.' },
        ],
      },
      {
        title: 'MDA as a marker, and the TBARS reaction',
        kind: 'mechanism',
        facts: [
          'MDA is a stable secondary product of lipid hydroperoxide breakdown.',
          'In hot acid, one MDA reacts with two molecules of thiobarbituric acid (TBA) to give a pink-red adduct.',
          'The adduct absorbs at 532–535 nm; results are called TBARS because other aldehydes also react.',
          'Reference range about 41–261.5 nmol/dL; raised in Alzheimer’s, Parkinson’s, atherosclerosis and cardiovascular disease.',
        ],
        teach: [
          'Radicals themselves are far too short-lived to measure in a blood sample, so oxidative damage is followed through the stable products it leaves behind. ==**Malondialdehyde** (MDA) is one of these: it is formed when lipid hydroperoxides decompose, it persists, and it can be detected with thiobarbituric acid.== When one MDA molecule is heated with two molecules of TBA in acid, they condense to form a pink-red compound that absorbs strongly at about 535 nm.',
          'Because other aldehydes in serum give a similar colour, the product is correctly reported as TBARS, thiobarbituric acid reactive substances, rather than as MDA alone. A raised value signals that more lipid peroxidation has occurred, and it is found in Alzheimer’s and Parkinson’s disease, atherosclerosis and other cardiovascular disease, where oxidised lipids damage the vessel wall. A normal value in this practical is taken as about 41 to 261.5 nmol/dL.',
        ],
        terms: [
          ['Malondialdehyde (MDA)', 'A stable aldehyde formed when lipid hydroperoxides break down.'],
          ['TBARS', 'Thiobarbituric acid reactive substances: everything that gives the red adduct, mainly MDA.'],
          ['Adduct', 'A compound formed by two molecules joining, here MDA with two TBA.'],
        ],
        questions: [
          ['How many molecules of TBA react with one molecule of MDA?', 'Two', ['One', 'Three', 'Four'], 'MDA + 2 TBA → pink adduct.'],
          ['At which wavelength is the MDA–TBA adduct read?', 'About 535 nm', ['About 260 nm', 'About 340 nm', 'About 700 nm'], 'The pink-red adduct.'],
          ['Why is the result called TBARS rather than MDA?', 'Other aldehydes also react with thiobarbituric acid', ['MDA reacts with a second reagent in the tube as well', 'The adduct is formed only in samples of plasma', 'The assay measures free radicals directly in the serum'], 'The assay is not completely specific.'],
          ['A raised serum MDA indicates', 'Increased lipid peroxidation and oxidative stress', ['A deficiency of vitamin A in the diet of the patient', 'Increased glucose in the blood of the patient', 'A fall in the red cell number of the blood'], 'It is a marker of damage.'],
        ],
      },
      {
        title: 'The TBARS procedure and calculations',
        kind: 'pathway',
        facts: [
          'Mix 0.4 mL serum, 2.0 mL of 10% trichloroacetic acid (TCA) and 1.5 mL of 0.67% TBA.',
          'Heat in a boiling water bath (100 °C) for 30 minutes, then cool.',
          'Add 4.0 mL n-butanol, vortex for 30 seconds and centrifuge for 5 minutes.',
          'Read the upper n-butanol (organic) layer at 535 nm.',
          'Concentration (mol/L) = A ÷ (ε × l), with ε = 1.56 × 10⁵ L mol⁻¹ cm⁻¹ and l = 1 cm.',
        ],
        teach: [
          'Each reagent has a job. ==Trichloroacetic acid precipitates the serum proteins and provides the acid conditions in which MDA and TBA react; heating at 100 °C for 30 minutes drives the reaction to give the pink adduct.== After cooling, n-butanol is added and the tube mixed, because the pink adduct dissolves in the organic solvent; on centrifuging it forms a clear upper layer that is free of protein and turbid material, and this is read at 535 nm.',
          'To calculate the result use the Beer–Lambert law, concentration = absorbance ÷ (ε × path length), with ε = 1.56 × 10⁵ L mol⁻¹ cm⁻¹ and a 1 cm cuvette. An absorbance of 0.32 gives 0.32 ÷ 156 000 = 2.05 × 10⁻⁶ mol/L, which is 2.05 µmol/L or 2050 nmol/L in the mixture read. The sample was diluted in the reaction mixture, so this is corrected by the dilution when reporting the serum value, and then compared with the reference range.',
        ],
        terms: [
          ['n-Butanol', 'The organic solvent that takes up the pink adduct and gives a clear layer.'],
          ['Trichloroacetic acid (TCA)', 'An acid that precipitates proteins and sets the conditions for the reaction.'],
          ['Vortex', 'To mix a tube rapidly on a vibrating mixer.'],
        ],
        questions: [
          ['What is the purpose of the trichloroacetic acid?', 'To precipitate proteins and give acid conditions', ['To dissolve the pink adduct in the aqueous layer', 'To supply the free radicals that start the reaction', 'To act as the blank'], 'It also helps the reaction.'],
          ['Why is n-butanol added after cooling?', 'The pink adduct dissolves in it, giving a clear layer to read', ['It stops the reaction by rapidly cooling the tube', 'It supplies the thiobarbituric acid for the reaction', 'It converts the MDA into a free radical again'], 'Extraction of the coloured product.'],
          ['For how long is the mixture heated at 100 °C?', '30 minutes', ['5 minutes', '10 minutes', '3 hours'], 'Then it is cooled.'],
          ['An absorbance of 0.32 with ε = 1.56 × 10⁵ L mol⁻¹ cm⁻¹ and l = 1 cm gives a concentration of about', '2.05 µmol/L', ['0.32 mmol/L', '49 mmol/L', '5 nmol/L'], '0.32 ÷ 156 000 ≈ 2.05 × 10⁻⁶ mol/L.'],
          ['Which layer is read in the spectrophotometer?', 'The upper n-butanol layer', ['The protein precipitate at the bottom', 'The lower aqueous layer', 'The whole tube without centrifuging'], 'It holds the pink adduct.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 4: vitamin C ─────────────────────────
  {
    title: 'Ascorbic Acid (Vitamin C): Properties and the 2,4-DNPH Assay',
    description: 'Vitamin C as an antioxidant, its sources, deficiency and uses, and the 2,4-dinitrophenylhydrazine method for estimating it in serum.',
    minutes: 15,
    objectives: [
      'Describe the structure, properties and functions of vitamin C',
      'Explain why humans need it in the diet and what scurvy is',
      'Describe the 2,4-DNPH assay step by step',
      'Calculate the concentration from an absorbance',
    ],
    highYield: [
      'Vitamin C (L-ascorbic acid) is a water-soluble antioxidant; it is oxidised to dehydroascorbic acid.',
      'Humans cannot make it (no L-gulonolactone oxidase), so it must come from the diet; RDA 90 mg (men), 75 mg (women).',
      'Needed for collagen synthesis (hydroxylation of proline and lysine); deficiency causes scurvy.',
      '2,4-DNPH method: deproteinise with TCA; DNPH reacts with dehydroascorbic acid to give a red osazone read at 520 nm.',
      'Incubate 3 hours at 37 °C, then add ice-cold 65% H2SO4.',
    ],
    confusions: [
      { confusion: 'Most mammals need vitamin C in the diet, like humans.', clarification: 'Most mammals make it from glucose; humans, primates and guinea pigs lack L-gulonolactone oxidase, so they need it in food.' },
    ],
    recall: [
      'Outline the 2,4-DNPH estimation of vitamin C in serum.',
      [
        'Precipitate the proteins with ice-cold 10% TCA and centrifuge.',
        'Mix the supernatant with DNPH reagent and incubate for 3 hours at 37 °C.',
        'Add ice-cold 65% sulphuric acid, leave 10 minutes and read at 520 nm.',
        'Compare against a standard or use the extinction coefficient to calculate the concentration.',
      ],
    ],
    sections: [
      {
        title: 'Vitamin C: properties, functions and sources',
        kind: 'definitions',
        facts: [
          'L-Ascorbic acid: water-soluble, molar mass 176.13 g/mol, melting point 190–192 °C.',
          'It is a reducing agent and antioxidant, oxidised reversibly to dehydroascorbic acid; it regenerates vitamin E.',
          'It takes part in over 300 processes, including collagen synthesis, iron absorption and neurotransmitter synthesis.',
          'Sources: citrus fruits, guava, peppers, tomatoes, leafy vegetables; destroyed by cooking and storage.',
          'RDA: 90 mg/day for men and 75 mg/day for women.',
        ],
        teach: [
          'Vitamin C is a small, water-soluble molecule with a ring and several hydroxyl groups. ==Its main chemical property is that it readily gives up electrons, so it acts as a reducing agent and **antioxidant**, becoming dehydroascorbic acid, which can be reduced back again.== This lets it neutralise free radicals in the watery parts of cells and regenerate vitamin E in the membranes.',
          'Most animals make vitamin C from glucose, but humans lack the last enzyme, **L-gulonolactone oxidase**, so it must come from food. It is needed for the hydroxylation of proline and lysine in collagen, for absorbing non-haem iron, and for making carnitine and some neurotransmitters. Citrus fruit, guava, peppers and fresh vegetables are good sources, but because the vitamin is destroyed by heat and by long storage, overcooked food supplies little. The recommended daily amount is 90 mg for men and 75 mg for women.',
        ],
        terms: [
          ['Ascorbic acid', 'Vitamin C, a water-soluble antioxidant vitamin.'],
          ['Dehydroascorbic acid', 'The oxidised form of vitamin C.'],
          ['L-Gulonolactone oxidase', 'The enzyme humans lack, which makes ascorbic acid in other animals.'],
        ],
        questions: [
          ['Why do humans need vitamin C in the diet?', 'They lack L-gulonolactone oxidase', ['They cannot absorb glucose from the diet properly', 'They break it down too quickly in the liver after absorption', 'It is stored only in the fat tissue of the body'], 'Most animals make their own.'],
          ['Ascorbic acid acts as an antioxidant because it', 'Readily donates electrons and is oxidised to dehydroascorbic acid', ['Binds to the iron that is present in the stomach', 'Dissolves in the lipid layer of the cell membranes', 'Is converted by the liver into vitamin E'], 'It is a reducing agent.'],
          ['The recommended daily allowance for an adult woman is', '75 mg', ['15 mg', '300 mg', '900 mg'], 'It is 90 mg for men.'],
          ['Which of these is a good dietary source of vitamin C?', 'Citrus fruit', ['Liver oil', 'Egg yolk', 'Red meat'], 'Fresh fruit and vegetables.'],
        ],
      },
      {
        title: 'Deficiency and clinical significance',
        kind: 'clinical',
        facts: [
          'Deficiency causes scurvy: bleeding gums, loose teeth, bruising, poor wound healing, anaemia and joint pain.',
          'The cause is defective collagen: proline and lysine are not hydroxylated.',
          'Scurvy appears after weeks without fresh fruit and vegetables; it is cured by vitamin C.',
          'Vitamin C is also used in treating furunculosis (boils) and as a supportive antioxidant.',
        ],
        teach: [
          'Collagen needs hydroxyproline and hydroxylysine to form its stable triple helix, and the hydroxylase enzymes need vitamin C to stay active. ==Without vitamin C the collagen is weak, which explains the signs of **scurvy**: swollen, bleeding gums, loose teeth, easy bruising, poor healing of wounds and painful joints.== Anaemia is also common because bleeding goes on and iron absorption is poor.',
          'Scurvy takes weeks to months to develop and was once common among sailors who had no fresh food. It is cured quickly by giving vitamin C. The practical also mentions furunculosis, a skin infection with recurrent boils in which low vitamin C may play a part, and the use of the vitamin as a supportive treatment. Measuring serum vitamin C shows whether the diet is supplying enough.',
        ],
        terms: [
          ['Scurvy', 'The disease of vitamin C deficiency, with bleeding gums and poor wound healing.'],
          ['Hydroxyproline', 'An amino acid made by hydroxylating proline; it stabilises collagen.'],
          ['Furunculosis', 'Recurrent boils (furuncles) of the skin.'],
        ],
        questions: [
          ['The main cause of the signs of scurvy is', 'Defective collagen because proline and lysine are not hydroxylated', ['Failure to absorb the fat-soluble vitamins from the diet', 'Loss of the visual pigment from the rods of the retina', 'Excess calcium deposited in the walls of the blood vessels'], 'Weak collagen gives fragile vessels and gums.'],
          ['Which of these is a feature of scurvy?', 'Bleeding gums', ['Night blindness', 'Burning feet', 'Bowed legs in children'], 'Also loose teeth and bruising.'],
          ['Scurvy is treated by', 'Giving vitamin C', ['Giving vitamin A', 'Restricting dietary iron', 'Giving calcium and vitamin D'], 'Recovery is rapid.'],
          { tf: 'Scurvy develops within a day of missing fresh fruit.', a: false, e: 'It takes weeks to months, as body stores are used up.' },
        ],
      },
      {
        title: 'The 2,4-DNPH method',
        kind: 'mechanism',
        facts: [
          'Serum proteins are removed with trichloroacetic acid (TCA).',
          'Ascorbic acid is oxidised to dehydroascorbic acid, which reacts with 2,4-dinitrophenylhydrazine (DNPH) in the presence of thiourea.',
          'The product, a bis-2,4-dinitrophenylhydrazone (osazone), is dissolved in strong sulphuric acid and gives a red colour.',
          'The colour is read at 520 nm and is proportional to the vitamin C.',
        ],
        teach: [
          'The assay has three chemical steps. ==First the proteins are precipitated with ice-cold trichloroacetic acid, since they would give a cloudy result and react with the reagent; second, the vitamin C in the clear supernatant is oxidised to dehydroascorbic acid, and this is coupled to 2,4-dinitrophenylhydrazine to form a hydrazone.== Thiourea in the reagent keeps the reaction specific and prevents other substances from oxidising.',
          'The hydrazone is then treated with strong sulphuric acid, which converts it to a red osazone. The red colour is proportional to the amount of vitamin C that was present, and it is read at 520 nm. Cold conditions matter because ascorbic acid is unstable and is lost quickly at room temperature and in the light.',
        ],
        terms: [
          ['2,4-DNPH', '2,4-Dinitrophenylhydrazine, the reagent that couples with dehydroascorbic acid.'],
          ['Thiourea', 'A reagent added to the DNPH mixture to keep the reaction specific.'],
          ['Osazone', 'The red derivative formed after treatment with acid.'],
        ],
        questions: [
          ['Why is trichloroacetic acid added first?', 'To remove serum proteins', ['To oxidise the glucose that is in the serum', 'To make the red colour', 'To stop the spectrophotometer drifting'], 'The supernatant is used.'],
          ['What does DNPH react with in the assay?', 'Dehydroascorbic acid', ['Glucose', 'Retinol', 'Cholesterol'], 'The oxidised form of vitamin C.'],
          ['The final coloured product is read at', '520 nm', ['260 nm', '340 nm', '535 nm'], 'It is red.'],
          ['Why must the sample be kept ice-cold at the start?', 'Ascorbic acid is unstable and is lost quickly when warm', ['Cold increases the absorbance of the red dye', 'Warm serum cannot be centrifuged at that speed', 'DNPH reacts only when it is below 5 °C'], 'Oxidation losses.'],
        ],
      },
      {
        title: 'The procedure and calculation',
        kind: 'pathway',
        facts: [
          '1 mL serum + 1 mL ice-cold 10% TCA; centrifuge at 3500 rpm for 20 minutes.',
          'Take 0.5 mL supernatant + 1 mL DNPH reagent; incubate for 3 hours at 37 °C.',
          'Add 0.75 mL ice-cold 65% H2SO4 and leave for 10 minutes.',
          'Read the absorbance at 520 nm.',
          'Concentration (mol/L) = A ÷ (ε × l), with ε = 4.14 × 10⁴ L mol⁻¹ cm⁻¹; multiply by 176.13 g/mol for g/L.',
        ],
        teach: [
          'The sequence is: ==precipitate the protein (1 mL serum with 1 mL ice-cold 10% TCA) and spin at 3500 rpm for 20 minutes, mix 0.5 mL of the clear supernatant with 1 mL of DNPH reagent, and incubate at 37 °C for 3 hours.== The long incubation allows the oxidation and coupling to go to completion. Then 0.75 mL of ice-cold 65% sulphuric acid is added, the tube is left for 10 minutes for the red colour to develop, and the absorbance is read at 520 nm.',
          'To calculate the concentration, divide the absorbance by the extinction coefficient and the path length: with ε = 4.14 × 10⁴ L mol⁻¹ cm⁻¹ and a 1 cm cuvette, an absorbance of 0.414 gives 10 µmol/L. Multiplying by the molar mass, 176.13 g/mol, gives the answer in g/L (here 1.76 mg/L), and this is compared with what the recommended daily intake would suggest about the person’s vitamin C status. A very low value points to poor diet and a risk of scurvy.',
        ],
        terms: [
          ['Supernatant', 'The clear liquid above the precipitate after centrifuging.'],
          ['Extinction coefficient', 'The same as molar absorptivity (ε), the absorbance of 1 mol/L in a 1 cm path.'],
          ['Incubation', 'Holding the mixture at a set temperature for a set time.'],
        ],
        questions: [
          ['How long is the DNPH mixture incubated at 37 °C?', '3 hours', ['10 minutes', '30 minutes', '20 minutes'], 'Long enough for the reaction to complete.'],
          ['What volume of supernatant is used with 1 mL of DNPH reagent?', '0.5 mL', ['0.75 mL', '1 mL', '2 mL'], '0.5 mL supernatant.'],
          ['An absorbance of 0.414 with ε = 4.14 × 10⁴ L mol⁻¹ cm⁻¹ and l = 1 cm gives', '10 µmol/L', ['1 mmol/L', '100 µmol/L', '0.1 µmol/L'], '0.414 ÷ 41 400 = 1.0 × 10⁻⁵ mol/L.'],
          ['Which solution is added last before reading?', 'Ice-cold 65% sulphuric acid', ['10% trichloroacetic acid', 'The DNPH reagent', 'n-Butanol'], 'It develops the red colour.'],
        ],
      },
    ],
  },
];
