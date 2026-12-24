// Basic Medical Chemistry → Alcohols. The "Alcohols" lecture listed in "BMC2026 (1).pptx"
// (Prof. Abena Brobbey) is not in that file, so this lesson is built from the alcohol part
// of the course's original lesson (database lesson bmc-02, "Alkyl Halides & Alcohols"),
// plus the alcohols-and-phenols slides of "SMS 151 2025.pdf". Practises the bank's alcohol
// questions (Quiz 2's "ROH" topics) and the past questions on alcohols, phenols and ethers.
// Explanations are in our own words; facts are the course's.
import type { Hb1Lesson } from '@/data/hb1-lessons';

export const bmcAlcohols: Hb1Lesson = {
  id: 'bmc-alcohols',
  order: 6,
  title: 'Alcohols',
  summary: 'SMS 151 · Classifying and naming alcohols, hydrogen bonding and its effects, five ways to make them, acidity, oxidation, dehydration, and alcohols in medicine',
  minutes: 16,
  source: 'Original course lesson bmc-02 (Alkyl Halides & Alcohols); SMS 151 2025.pdf, alcohols and phenols',
  quizId: 'roh',
  quizName: 'Quiz · Alcohols (lesson)',
  bankTopics: ['ROH Classification & Naming', 'ROH Properties & Synthesis', 'ROH Reactions & Significance', 'ROH Commercial & Pharmaceutical Significance'],
  pastTopics: ['alcohols-phenols-ethers'],
  sections: [
    {
      id: 'roh-classes',
      title: 'What alcohols are, and their names',
      kicker: 'R–OH',
      blocks: [
        { k: 'p', x: 'An <b>alcohol</b> has a <b>hydroxyl group (–OH)</b> on an alkyl carbon: R–OH. On a benzene ring the same group makes a <b>phenol</b>. <mark>Like alkyl halides, alcohols are <b>primary, secondary or tertiary</b> according to the carbon carrying the –OH.</mark>', lede: 1 },
        { k: 'table', head: ['Alcohol (all C<sub>4</sub>H<sub>9</sub>OH)', 'Class'], rows: [
          { c: ['CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>2</sub>OH — 1-butanol', '1°'] },
          { c: ['CH<sub>3</sub>CH(OH)CH<sub>2</sub>CH<sub>3</sub> — 2-butanol (sec-butyl alcohol)', '2°'] },
          { c: ['(CH<sub>3</sub>)<sub>3</sub>COH — 2-methyl-2-propanol (tert-butyl alcohol)', '3°'] },
        ] },
        { k: 'p', x: 'Same <b>formula</b>, three classes: classification depends on how the atoms are connected, not on the formula.' },
        { k: 'h', x: 'Naming', l: 3 },
        { k: 'ul', items: [
          '<b>IUPAC:</b> the parent is the longest chain containing the –OH; replace the final -e with <b>-ol</b>; number to give the –OH the lowest number; two –OH groups make a <b>-diol</b>; other substituents go in alphabetical order. 1-pentanol, 5-chloro-2-methyl-2-pentanol, 7-methyl-3,5-octanediol, 4,4-dimethyl-1-cyclohexanol. CH<sub>3</sub>CH<sub>2</sub>OH is <b>ethanol</b>.',
          '<b>Common names:</b> the alkyl group, then “alcohol” — n-propyl (1°), isopropyl (2°), sec-butyl (2°), isobutyl (1°), t-butyl (3°), neopentyl (1°) and benzyl alcohol (1°).',
        ] },
      ],
    },
    {
      id: 'roh-properties',
      title: 'Hydrogen bonding and physical properties',
      kicker: 'Why alcohols boil high',
      blocks: [
        { k: 'p', x: '<mark>The O–H bond lets alcohol molecules <b>hydrogen-bond</b> to each other and to water.</mark> That single fact explains their physical properties.', lede: 1 },
        { k: 'table', head: ['Property', 'Explanation'], rows: [
          { c: ['Boiling point', '<b>Much higher</b> than alkanes or alkyl halides of similar mass: hydrogen bonds must be broken to boil them'] },
          { c: ['Solubility', 'Under about 4 carbons: soluble in water (they hydrogen-bond with it); over 4: insoluble, as the chain behaves like a hydrocarbon. Branched chains are more soluble (tert-butyl &gt; n-butyl alcohol)'] },
          { c: ['Density', 'Liquid alcohols are about <b>0.8 g/mL</b> — lighter than water'] },
        ] },
        { k: 'p', x: 'So propanol boils higher than propane and dissolves in <b>water</b>, but n-hexanol does <i>not</i> dissolve: as R grows, ROH behaves more like the hydrocarbon.' },
      ],
    },
    {
      id: 'roh-synthesis',
      title: 'Making alcohols',
      kicker: 'Five routes',
      blocks: [
        { k: 'ul', ol: 1, items: [
          '<b>Hydration</b> of an alkene: water adds across the double bond (Markovnikov or anti-Markovnikov).',
          '<b>Reducing an aldehyde or ketone</b>: H<sub>2</sub> with Pt, Pd, Ni or Ru, or LiAlH<sub>4</sub> / NaBH<sub>4</sub>.',
          '<b>Reducing a carboxylic acid</b> to a primary alcohol — needs the strong reducer LiAlH<sub>4</sub>.',
          '<b>Reducing an ester</b> with LiAlH<sub>4</sub>, giving two alcohols (methyl benzoate → benzyl alcohol + methanol).',
          '<b>Grignard reaction</b> (RMgX): with formaldehyde → <b>1°</b>; with another aldehyde → <b>2°</b>; with a ketone → <b>3°</b> alcohol.',
        ] },
        { k: 'p', x: '<mark><b>LiAlH<sub>4</sub></b> is a very strong reducing agent that reduces many groups; <b>NaBH<sub>4</sub></b> is much milder and reduces essentially only aldehydes and ketones.</mark>' },
      ],
    },
    {
      id: 'roh-reactions',
      title: 'Reactions of alcohols',
      kicker: 'At the O–H and the C–O bond',
      blocks: [
        { k: 'p', x: 'Oxygen polarises both of its bonds. <mark>At the <b>O–H</b> bond the hydrogen is slightly positive, so alcohols are <b>weak acids</b>: methyl &gt; 1° &gt; 2° &gt; 3°.</mark> At the <b>C–O</b> bond, OH<sup>−</sup> is a strong base and therefore a <b>very poor leaving group</b>.', lede: 1 },
        { k: 'cards', items: [
          { title: 'With metals: alkoxides and ethers', blocks: [{ k: 'p', x: '2 C<sub>2</sub>H<sub>5</sub>OH + 2 Na → 2 C<sub>2</sub>H<sub>5</sub>O<sup>−</sup>Na<sup>+</sup> + H<sub>2</sub>. The <b>alkoxide</b> then reacts with a primary alkyl halide to make an ether — the <b>Williamson ether synthesis</b> (C<sub>2</sub>H<sub>5</sub>O<sup>−</sup>Na<sup>+</sup> + CH<sub>3</sub>Cl → C<sub>2</sub>H<sub>5</sub>OCH<sub>3</sub> + NaCl).' }] },
          { title: 'Dehydration to alkenes', blocks: [{ k: 'p', x: 'Hot strong acid removes H and OH from adjacent carbons. <b>Tertiary</b> alcohols dehydrate under very mild conditions, <b>secondary</b> under milder ones, <b>primary</b> with most difficulty — following carbocation stability, as in E1.' }] },
          { title: 'Esters and alkyl halides', blocks: [{ k: 'p', x: 'With carboxylic acids, anhydrides or acid chlorides, alcohols form <b>esters</b>. With HX (or PCl<sub>3</sub>, PCl<sub>5</sub>) they give alkyl halides: R–OH + HX → R–X + H<sub>2</sub>O.' }] },
        ] },
        { k: 'h', x: 'Oxidation', l: 3 },
        { k: 'table', head: ['Alcohol', 'Product', 'Reagents'], rows: [
          { c: ['Primary', 'Aldehyde, then carboxylic acid', '<b>PCC</b> or PDC (in CH<sub>2</sub>Cl<sub>2</sub>) stops at the aldehyde; KMnO<sub>4</sub> or H<sub>2</sub>CrO<sub>4</sub> go on to the acid'] },
          { c: ['Secondary', 'Ketone (stops there)', 'Collins reagent, Jones reagent (chromic acid in acetone), KMnO<sub>4</sub>'] },
          { c: ['Tertiary', '<b>No reaction</b>', 'There is no H on the carbon bearing the –OH'] },
        ] },
      ],
    },
    {
      id: 'roh-uses',
      title: 'Alcohols in medicine and the laboratory',
      kicker: 'Solvents, disinfectants and beverages',
      blocks: [
        { k: 'table', head: ['Preparation', 'Composition'], rows: [
          { c: ['Absolute alcohol', '100% ethanol, no water'] },
          { c: ['Rectified spirit', '95.5% ethanol, 4.5% water'] },
          { c: ['Methylated spirit (denatured alcohol)', 'Rectified spirit made poisonous with 4–10% methanol, traces of pyridine and copper sulphate'] },
          { c: ['Alcoholic beverages', '2–50% ethanol by volume'] },
        ] },
        { k: 'p', x: '<mark><b>Alcohol disinfectants</b> (ethanol, isopropyl alcohol) evaporate quickly, dissolve lipids and <b>denature the proteins</b> of infecting organisms.</mark> Isopropyl alcohol, butanol and methanol are common laboratory solvents.', lede: 1 },
      ],
    },
    {
      id: 'roh-more',
      title: 'Ethers, sulfur analogues, polyols and inorganic esters',
      kicker: 'Related compounds that questions ask about',
      blocks: [
        { k: 'p', x: '<mark>Replacing the oxygen of an alcohol or ether by <b>sulfur</b> gives the sulfur analogues: a <b>thiol</b> (R–SH), a <b>thioether</b> (R–S–R′) and a <b>disulfide</b> (R–S–S–R).</mark> The –SH group is called the <b>sulfhydryl group</b>.', lede: 1 },
        { k: 'table', head: ['Class', 'Example', 'Note'], rows: [
          { c: ['Alcohol', 'CH<sub>3</sub>CH<sub>2</sub>OH', 'R–OH'] },
          { c: ['Ether', 'CH<sub>3</sub>CH<sub>2</sub>–O–CH<sub>2</sub>CH<sub>3</sub>, ethoxyethane (diethyl ether)', 'R–O–R′'] },
          { c: ['Thiol', 'CH<sub>3</sub>CH<sub>2</sub>SH, ethanethiol', 'Extremely strong, unpleasant odours'] },
          { c: ['Thioether', 'CH<sub>3</sub>–S–CH<sub>3</sub> and CH<sub>3</sub>CH<sub>2</sub>–S–CH<sub>3</sub>', 'R–S–R′'] },
          { c: ['Disulfide', 'CH<sub>3</sub>–S–S–CH<sub>3</sub>', 'Two thiols oxidised together (the link between cysteines in proteins)'] },
        ] },
        { k: 'h', x: 'Alcohols and ethers are isomers', l: 3 },
        { k: 'p', x: 'C<sub>4</sub>H<sub>10</sub>O can be a butanol or an ether such as ethoxyethane, so <b>isobutyl alcohol and diethyl ether</b> are constitutional isomers. An ether is named as an alkoxy-alkane: ethyl isopropyl ether is <b>2-ethoxypropane</b>.' },
        { k: 'h', x: 'Polyols and everyday alcohols', l: 3 },
        { k: 'ul', items: [
          '<b>Glycerol</b> (glycerin, 1,2,3-propanetriol) has <b>3 carbons and 3 –OH groups</b>; <b>propylene glycol</b> (1,2-propanediol) and ethylene glycol have two. 1,3-Butanediol is C<sub>4</sub>H<sub>10</sub>O<sub>2</sub>.',
          'Number a diol from the end that gives the <b>lowest set</b> of numbers: a chain called “2,6-hexanediol” is really <b>1,5-hexanediol</b>.',
          '<b>Rubbing alcohol</b> is isopropyl alcohol (2-propanol); <b>drinking alcohol</b> is ethanol, a 2-carbon alcohol made by <b>fermenting grain</b> or sugar.',
          'Liquid alcohols are about <b>0.8 g/mL</b>, less dense than water. <b>tert-Butyl alcohol</b> dissolves better than n-butyl alcohol because branching shrinks the non-polar surface.',
        ] },
        { k: 'h', x: 'Esters of inorganic acids', l: 3 },
        { k: 'p', x: 'An alcohol and an inorganic acid join with the loss of water, like an acid and alcohol forming an ester.' },
        { k: 'ul', items: [
          '<b>Nitrate ester:</b> alcohol + nitric acid, losing 1 water. <b>Sulfate ester:</b> alcohol + sulfuric acid, losing 1 water.',
          '<b>Phosphate esters:</b> phosphoric acid + 1, 2 or 3 alcohols (losing 1, 2 or 3 waters) gives a mono-, di- or triester. Phosphate esters carry ATP and DNA.',
          '<b>Nitroglycerin</b> (glyceryl trinitrate) is glycerol + <b>3 nitric acid</b> units, losing 3 waters. It is an explosive that is also used as a vasodilator in angina.',
        ] },
        { k: 'h', x: 'Reactivity reminders', l: 3 },
        { k: 'ul', items: [
          '<b>Tertiary alcohols resist oxidation</b> because the carbon bearing the –OH (the carbinol carbon) has no hydrogen to lose.',
          'Oxidising a primary alcohol such as isobutyl alcohol (2-methyl-1-propanol) with KMnO<sub>4</sub> gives the carboxylic acid, <b>isobutyric acid</b>. <b>PCC and PDC</b>, used under anhydrous conditions, stop cleanly at the aldehyde.',
          'In dehydration, <b>tertiary alcohols go easiest, under the mildest conditions, and primary alcohols are hardest</b>.',
        ] },
        { k: 'h', x: 'How to answer “how are these two compounds related?”', l: 3 },
        { k: 'p', x: 'Past papers give two names and ask what they share. Do not guess from the names: write the formula of each one, then compare carbon, then oxygen, then the whole formula.' },
        { k: 'table', head: ['Pair', 'Formulas', 'Answer'], rows: [
          { c: ['Propyl alcohol and methoxyethane', 'C<sub>3</sub>H<sub>8</sub>O and C<sub>3</sub>H<sub>8</sub>O', 'Constitutional isomers'] },
          { c: ['1,3-Butanediol and methyl isopropyl ether', 'C<sub>4</sub>H<sub>10</sub>O<sub>2</sub> and C<sub>4</sub>H<sub>10</sub>O', 'Same carbons, different oxygens'] },
          { c: ['3-Chlorophenol and <i>o</i>-cresol', 'C<sub>6</sub>H<sub>5</sub>ClO and C<sub>7</sub>H<sub>8</sub>O', 'Same oxygens, different carbons'] },
        ] },
        { k: 'box', title: 'Mistakes the papers rely on', tone: 'trap', blocks: [{ k: 'ul', items: [
          'Glycerin is a <b>triol</b> (three –OH groups), not a diol.',
          'Oxidising two thiols gives a <b>disulfide</b>; oxidising an alcohol gives an aldehyde or ketone.',
          'Zaitsev’s rule is about dehydration <b>within</b> one molecule (to an alkene). Dehydration <b>between</b> two alcohol molecules gives an ether.',
          'Denatured alcohol is ethanol made undrinkable by additives.',
        ] }] },
      ],
    },
  ],
  extras: {
    facts: [
      { h: 'Key points to remember', lines: [
        'R–OH; 1°, 2°, 3° by the carbon bearing –OH. Names end in -ol; two –OH = -diol.',
        'Hydrogen bonding: high boiling points; soluble below about 4 carbons; density about 0.8 g/mL.',
        'Grignard + HCHO → 1°; + RCHO → 2°; + ketone → 3°. LiAlH₄ strong, NaBH₄ mild.',
        'Weak acids (methyl > 1° > 2° > 3°); OH⁻ is a poor leaving group. Na → alkoxide → Williamson ether.',
        'Oxidation: 1° → aldehyde (PCC) → acid; 2° → ketone; 3° → none. Dehydration easiest for 3°.',
        'Absolute 100%; rectified 95.5%; methylated spirit = rectified + methanol, pyridine, CuSO₄.',
      ] },
    ],
  },
  quiz: [
    ['2-Methyl-2-propanol (tert-butyl alcohol) is a', 'Tertiary alcohol', ['Primary alcohol', 'Secondary alcohol', 'Phenol'], 'The –OH carbon is bonded to three other carbons.', 'Classification'],
    ['Why do alcohols boil much higher than alkanes of similar mass?', 'Their molecules hydrogen-bond to each other', ['They are much heavier than the alkanes of the same size', 'They are ionic compounds in the liquid', 'They have no dipole at all'], 'Original lesson, physical properties.', 'Properties'],
    ['Above about how many carbons do alcohols become insoluble in water?', 'About 4', ['About 1', 'About 12', 'About 40'], 'As R grows, ROH behaves more like the hydrocarbon.', 'Properties'],
    ['A Grignard reagent reacting with a ketone gives', 'A tertiary alcohol', ['A primary alcohol', 'A secondary alcohol', 'A carboxylic acid'], 'Formaldehyde gives 1°, other aldehydes 2°, ketones 3°.', 'Synthesis'],
    ['Which reducing agent reduces essentially only aldehydes and ketones?', 'NaBH₄', ['LiAlH₄', 'KMnO₄', 'H₂CrO₄'], 'NaBH₄ is mild; LiAlH₄ is very strong.', 'Synthesis'],
    ['Reducing a carboxylic acid to a primary alcohol needs', 'LiAlH₄', ['NaBH₄', 'PCC', 'Dilute HCl'], 'A strong reducing agent is required.', 'Synthesis'],
    ['Which shows the acid strength of alcohols correctly?', 'Methyl > 1° > 2° > 3°', ['3° > 2° > 1° > methyl', '2° > 3° > methyl > 1°', 'All are equally acidic'], 'Original lesson, acidity of alcohols.', 'Reactions'],
    ['Why is the –OH group a poor leaving group?', 'Hydroxide is a strong base', ['Hydroxide is a very weak base', 'The C–O bond is not polarised', 'Oxygen has no lone pairs'], 'Original lesson.', 'Reactions'],
    ['An alkoxide reacting with a primary alkyl halide gives', 'An ether (Williamson synthesis)', ['An ester (Fischer synthesis)', 'An alkene (dehydration)', 'A ketone (oxidation)'], 'C₂H₅O⁻Na⁺ + CH₃Cl → C₂H₅OCH₃ + NaCl.', 'Reactions'],
    ['Which reagent oxidises a primary alcohol and stops at the aldehyde?', 'PCC', ['KMnO₄', 'H₂CrO₄', 'Jones reagent'], 'PCC or PDC in CH₂Cl₂.', 'Oxidation'],
    ['Why is a tertiary alcohol not oxidised?', 'Its –OH carbon has no hydrogen', ['It has no oxygen atom', 'It is too soluble in water', 'It is already a ketone'], 'Original lesson, oxidation table.', 'Oxidation'],
    ['Which alcohols are hardest to dehydrate?', 'Primary', ['Secondary', 'Tertiary', 'All equally'], 'Ease of dehydration follows carbocation stability.', 'Reactions'],
    ['Rectified spirit is', '95.5% ethanol and 4.5% water', ['100% ethanol with no water', 'Ethanol made poisonous with methanol', '50% ethanol and 50% water'], 'Original lesson, alcoholic solvents.', 'Uses'],
    ['How do alcohol disinfectants kill organisms?', 'They dissolve lipids and denature proteins', ['They oxidise DNA into carboxylic acids', 'They block the organisms’ ribosomes only', 'They starve organisms of glucose'], 'Original lesson.', 'Uses'],
    ['A characteristic property of thiols is', 'Extremely strong, often unpleasant, odours', ['A sweet smell like that of fruit', 'No smell at all, since they are non-volatile', 'A smell identical to that of alcohols'], 'Thiols contain the sulfhydryl (–SH) group.', 'Sulfur analogues'],
    ['The sulfhydryl (–SH) group is found in which class?', 'Thiols', ['Ethers', 'Thioethers', 'Alcohols'], 'R–SH.', 'Sulfur analogues'],
    ['Which class does CH₃–S–S–CH₃ belong to?', 'Disulfide', ['Thiol', 'Thioether', 'Sulfate ester'], 'Two sulfurs joined together.', 'Sulfur analogues'],
    ['Which class does CH₃CH₂–S–CH₃ belong to?', 'Thioether', ['Thiol', 'Disulfide', 'Ether'], 'R–S–R′.', 'Sulfur analogues'],
    ['Which has the molecular formula C₄H₁₀O?', 'Ethoxyethane', ['1,3-Butanediol', 'Glycerol', 'Ethanethiol'], 'Diethyl ether is an isomer of the butanols.', 'Ethers'],
    ['Which pair are constitutional isomers?', 'Isobutyl alcohol and diethyl ether', ['Ethanol and ethanethiol', 'Methanol and glycerol', 'Propanol and propanal'], 'Both are C₄H₁₀O.', 'Ethers'],
    ['Ethyl isopropyl ether has the same name as', '2-Ethoxypropane', ['2-Isopropoxyethane', '1-Ethoxypropane', 'Ethyl 2-propanol'], 'Alkoxy group plus the longest alkane.', 'Ethers'],
    ['Which substance contains three hydroxyl groups?', 'Glycerin (glycerol)', ['Propylene glycol', 'Ethylene glycol', 'Isopropyl alcohol'], '1,2,3-Propanetriol.', 'Polyols'],
    ['Which compound has the formula C₄H₁₀O₂?', '1,3-Butanediol', ['Ethoxyethane', '2-Butanol', 'Glycerol'], 'A four-carbon diol.', 'Polyols'],
    ['A compound drawn as ‘2,6-hexanediol’ is correctly named', '1,5-Hexanediol', ['2,5-Hexanediol', '1,6-Hexanediol', '3,4-Hexanediol'], 'Number from the end giving the lowest set of numbers.', 'Polyols'],
    ['Which substance is produced by fermenting grain?', 'Drinking alcohol (ethanol)', ['Rubbing alcohol (isopropanol)', 'Wood alcohol (methanol)', 'Antifreeze (ethylene glycol)'], 'Ethanol is made by fermentation.', 'Everyday alcohols'],
    ['Nitroglycerin is made from', 'Glycerol and 3 nitric acid units, losing 3 waters', ['Glycerol and 3 sulfuric acid units, losing 3 waters', 'Ethanol and 1 nitric acid unit, losing 1 water', 'Glycerol and 1 phosphoric acid, losing 1 water'], 'A tri-nitrate ester.', 'Inorganic esters'],
    ['A phosphate diester is made from', 'Phosphoric acid and 2 alcohols, losing 2 waters', ['Phosphoric acid and 1 alcohol, losing 1 water', 'Sulfuric acid and 2 alcohols, losing 2 waters', 'Phosphoric acid and 3 alcohols, losing 3 waters'], 'Mono = 1, di = 2, tri = 3.', 'Inorganic esters'],
    ['Tertiary alcohols resist oxidation because they', 'Lack a hydrogen on the carbon carrying the –OH', ['Have no oxygen atom in the molecule', 'Are too soluble in water to react at all', 'Hold an extra hydroxyl group on the same carbon'], 'No carbinol hydrogen to remove.', 'Reactions'],
    ['Oxidising isobutyl alcohol with KMnO₄ gives', 'Isobutyric acid', ['Isobutyraldehyde only', 'Acetone', 'tert-Butyl alcohol'], 'A primary alcohol goes on to the carboxylic acid.', 'Reactions'],
  ],
};
