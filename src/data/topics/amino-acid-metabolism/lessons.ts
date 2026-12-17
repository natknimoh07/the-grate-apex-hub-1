// Biochemistry → Amino Acid Metabolism — the nine lessons (reading layer).
// Sources: the four decks by Dr Annani-Akollor (a1–a4). References:
// "AA1 slide 22", "AA3 slide 15".
import type { LessonDraft } from '@/data/topics/build';
import { a1, a2, a3, a4, a4new, type ConceptId } from '@/data/topics/amino-acid-metabolism/sources';
import { interactive, readingExtras } from '@/data/topics/amino-acid-metabolism/interactive';

type Draft = LessonDraft<ConceptId>;

const lesson1: Draft = {
  id: 'amino-acid-metabolism-1',
  title: 'Amino Acids: Structure and Properties',
  description: 'The α-amino acid, its charge at different pH values, how amino acids build the four levels of protein structure, and what they do in the body.',
  xp: 25,
  sourceRefs: a1([4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 46, 50, 51]),
  objectives: [
    'Describe the basic structure of an α-amino acid',
    'Explain zwitterions and the isoelectric point',
    'Describe primary, secondary, tertiary and quaternary structure',
    'List the functions of amino acids in the body',
  ],
  chunks: [
    {
      title: 'The α-amino acid',
      kind: 'structure',
      paragraphs: [
        'Amino acids are the building blocks of proteins. Each has a central, tetrahedral α-carbon bonded to an amino group (NH₂), a carboxyl group (COOH), a hydrogen and a variable side chain (R). All share this core; they differ in R (AA1 slides 5–6).',
        'The α-carbon is chiral in every **amino acid** except glycine, whose R group is hydrogen. Proteins contain *only* **L-isoforms**; under the newer IUPAC nomenclature the L/D forms are replaced by the (S)/(R) system (AA1 slides 6, 25).',
        'Hundreds of amino acids exist in nature; *only* 22 α-amino acids appear in the genetic code, and twenty are common in proteins (AA1 slide 19).',
      ],
      keyPoints: [
        'Slide 4 (“Interplay of macromolecules”) shows where protein sits in metabolism: amino acids feed a **nitrogen pool** and tissue protein; their NH₃ goes to the **urea cycle** and out as **urea**, while their **carbon skeletons** join glucose-6-phosphate, pyruvate and acetyl-CoA, the citric acid cycle and the electron transport chain (O₂ → H₂O, ATP). Carbohydrates and fatty acids (with lipogenesis) join at the same points.',
        'The labelled structure on slide 7 names the α-carbon, α-hydrogen, α-amino group, carboxyl group and R group (side chain). In a **basic** environment the amino acid loses a proton from –COOH to form –COO⁻, and the basic surroundings protect –NH₂ from dissociating. Slide 10 draws the **peptide bond** between two glycines: a molecule of **water** (OH from one, H from the other) is removed.',
      ],
      notes: [{ kind: 'annotation', text: 'Speaker notes on AA1 slide 19 (how the L/D and R/S conventions are derived) were added to the deck and are not quizzed.' }],
      sourceRefs: a1([4, 5, 6, 7, 10, 19, 25]),
    },
    {
      title: 'Charge and the isoelectric point',
      kind: 'mechanism',
      paragraphs: [
        'Amino acids are amphoteric (ampholytes): –COOH makes them acidic and –NH₂ basic. In an acidic environment the amino group accepts a proton (–NH₃⁺); in a basic environment the carboxyl group gives one up (–COO⁻) (AA1 slides 6, 7, 9).',
        'The **pKa** of the α-COOH is about **2** and of the α-NH₂ about **9**, so at **physiological pH** most amino acids exist as **zwitterions** (AA1 slide 9).',
        'The isoelectric point (pI) is the pH at which an amino acid carries **no net charge** and so does *not* move in an electric field. Below the pI it is a **cation** (+); above it, an **anion** (−) (AA1 slides 22–24).',
      ],
      terms: [
        { term: 'Zwitterion', meaning: 'A form carrying both a positive and a negative charge, with no net charge.' },
        { term: 'Isoelectric point (pI)', meaning: 'The pH at which an amino acid bears no net charge.' },
      ],
      keyPoints: [
        'The **glycine** titration curve (slide 23): pK₁ = **2.34** (–COOH), pK₂ = **9.60** (–NH₃⁺) and a pI of **5.97**, the midpoint where the zwitterion dominates. pI = (pK₁ + pK₂) ÷ 2, so (2.34 + 9.60) ÷ 2 = 5.97. Below it glycine is the cation R–CH(NH₃⁺)–COOH, at the pI the zwitterion R–CH(NH₃⁺)–COO⁻, and above it the anion R–CH(NH₂)–COO⁻.',
      ],
      sourceRefs: a1([6, 7, 9, 22, 23, 24]),
    },
    {
      title: 'From amino acids to proteins',
      kind: 'structure',
      paragraphs: [
        'A **condensation** reaction between the carboxyl of one amino acid and the **amino group** of another forms a **peptide bond**. Oligopeptides have 2–10 residues, polypeptides 11–100, and proteins more than 100 (AA1 slide 51).',
      ],
      table: {
        columns: ['Level', 'What it is', 'Held by'],
        rows: [
          ['Primary', 'The linear sequence of amino acids', 'Peptide bonds'],
          ['Secondary', 'Local conformation: α-helix (side chains project outward) and β-pleated sheet', 'Hydrogen bonds'],
          ['Tertiary', 'Overall fold; contains α-helices and β-sheets', 'Non-covalent bonds between side chains: van der Waals, hydrogen, ionic'],
          ['Quaternary', 'Two or more subunits, e.g. haemoglobin’s four globin chains', 'Mostly non-covalent bonds; sometimes disulfide bonds'],
        ],
      },
      keyPoints: [
        'Slide 11 labels the peptide bond on a backbone drawing: N–Cα–C repeating, with the R groups projecting from each Cα. Slide 15 shows a **tertiary structure** as ribbons — α-helices (coils) and β-sheets (arrows) joined by loops.',
        'Slide 21 shows crystals of arginine, valine, **alanine** and lysine under polarised light, illustrating that amino acids are crystalline solids.',
      ],
      sourceRefs: a1([8, 10, 11, 12, 13, 14, 15, 16, 17, 21, 51]),
    },
    {
      title: 'What amino acids do',
      kind: 'overview',
      paragraphs: [
        'Besides building proteins, amino acids are precursors of **glucose** (gluconeogenesis), **purines** and **pyrimidines**, and haem; some non-protein amino acids are intermediates of the urea cycle; serine forms part of phospholipids and glycine part of bile salts; and some are neurotransmitters, mediators or hormones, or their precursors (AA1 slide 18).',
        'They are colourless, **non-volatile** crystalline solids that decompose above **200 °C** (AA1 slide 20). Unusual amino acids such as hydroxyproline, ornithine and norleucine arise by **modification** of the common ones (AA1 slide 50).',
      ],
      keyPoints: [
        'The roles diagram (slide 26) shows one L-**amino acid** at the centre. It is a component of peptides, proteins and phospholipids; a **precursor** of keto acids, biogenic amines, glucose, nucleotides, haem and creatine; the source of neurotransmitters (**glutamate**, aspartate, glycine); and a **transport molecule** for NH₂ groups.',
        'Slide 46 lists the **twenty-one proteinogenic** α-amino acids in four groups, with their one- and three-letter codes and pKa values at pH 7.4: charged side chains (positive: Arg, His, Lys; negative: Asp, Glu); polar uncharged (Ser, Thr, Asn, Gln); special cases (Cys, selenocysteine, Gly, Pro); and hydrophobic (Ala, Val, Ile, Leu, Met, Phe, Tyr, Trp). **Selenocysteine** (Sec, U) is the 21st, with **selenium** in place of sulfur.',
      ],
      sourceRefs: a1([18, 20, 26, 27, 46, 50]),
    },
  ],
  summary: [
    'α-Carbon carries NH₂, COOH, H and R; chiral except glycine; proteins use L-forms.',
    'pKa ≈ 2 (COOH) and ≈ 9 (NH₂): zwitterions at physiological pH. pI = no net charge.',
    'Peptide bond by condensation. Primary → secondary (H bonds) → tertiary → quaternary.',
  ],
};

const lesson2: Draft = {
  id: 'amino-acid-metabolism-2',
  title: 'Classifying Amino Acids',
  description: 'The five R-group classes, which amino acids we must eat, and which feed glucose or ketone production.',
  xp: 25,
  sourceRefs: [...a1([31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49]), ...a2([10])],
  objectives: [
    'Classify the 20 amino acids by R group',
    'Distinguish essential, non-essential and conditionally essential amino acids',
    'Distinguish glucogenic and ketogenic amino acids by their end products',
  ],
  chunks: [
    {
      title: 'Five classes by R group',
      kind: 'classification',
      paragraphs: ['The **R group** differs in structure, size and charge, and determines **solubility** in water. The common amino acids fall into five classes by R-group reactivity (AA1 slides 31, 33).'],
      table: {
        columns: ['Class', 'Members', 'Notes'],
        rows: [
          ['Aliphatic non-polar', 'Gly, Ala, Val, Leu, Ile, Pro, Met', 'Leu, Ile and Val are the branched-chain amino acids'],
          ['Aromatic', 'Phe, Tyr, Trp', 'Very hydrophobic; absorb UV at 280 nm; Trp has an indole ring'],
          ['Polar uncharged', 'Ser, Thr, Asn, Gln', 'Hydrophilic, form hydrogen bonds; Asn and Gln are amides of Asp and Glu'],
          ['Polar negatively charged', 'Asp, Glu', 'Negative at physiological pH, hence “-ate”'],
          ['Polar positively charged', 'Lys, Arg, His', 'Arg has a guanidino group; His an imidazole ring'],
        ],
      },
      keyPoints: [
        '**Sulfur-containing**: cysteine (sulfhydryl) and methionine (thioether); cystine forms from two cysteines. Hydroxyl-containing: serine, threonine and tyrosine (AA1 slide 45).',
        'The positively charged R groups drawn on slide 38: the **lysine** side chain ends in a primary amino group (–CH₂)₄–NH₃⁺; **arginine** in a guanidinium group; **histidine** in an imidazole ring.',
      ],
      sourceRefs: a1([31, 33, 34, 35, 36, 37, 38, 45, 46]),
    },
    {
      title: 'Essential and non-essential',
      kind: 'classification',
      paragraphs: [
        'Plants and bacteria make all twenty amino acids, *but* animals lack many of the enzymes. Humans need ten of the twenty in the diet — the **essential amino acids**; the other ten, which the body can make, are non-essential (AA1 slides 39–40).',
      ],
      table: {
        columns: ['Conditionally essential', 'Why'],
        rows: [
          ['Arginine', 'Made, but not in sufficient amounts'],
          ['Histidine', 'Controversial; essential for growth in children'],
          ['Tyrosine', 'Made from phenylalanine — essential when that enzyme is missing (PKU)'],
          ['Cysteine', 'Made from methionine — essential if methionine is not converted'],
        ],
      },
      keyPoints: [
        'The “Essential amino acids” pictures (slides 41–42): they are *not* synthesised by the body, so must be supplied from outside; they may be lacking in a normal person’s diet, especially in disease; all of them must be supplied **together**, because the absence of even one, even temporarily, may stop **protein synthesis**. The slide names ten: isoleucine, leucine, lysine, methionine, phenylalanine, threonine, tryptophan, valine, histidine and arginine.',
        'The table on slide 43 sets out the non-essential amino acids (Ala, Arg, Asn, Asp, Cys, Glu, Gln, Gly, Pro, Ser, Tyr) against the essential ones (His, Ile, Leu, Lys, Met, Phe, Thr, Trp, Val).',
      ],
      notes: [{ kind: 'check', text: 'Slide 42 counts arginine among the ten essential amino acids, but the table on slide 43 lists it as non-essential (nine essential). The lesson treats arginine as conditionally essential, which reconciles the two; confirm with your lecturer which count to give in an exam.' }],
      sourceRefs: a1([39, 40, 41, 42, 43, 44]),
    },
    {
      title: 'Glucogenic and ketogenic',
      kind: 'classification',
      paragraphs: [
        'Glucogenic amino acids are catabolised to pyruvate, succinyl-CoA, α-ketoglutarate, fumarate or oxaloacetate — e.g. **alanine**, asparagine, aspartate, arginine, cysteine, **glutamine**, histidine, methionine, proline, threonine and valine (AA1 slide 47).',
        'Ketogenic amino acids give acetyl-CoA or acetoacetyl-CoA. Leucine and lysine are purely ketogenic; isoleucine, **phenylalanine**, tryptophan and **tyrosine** are both (AA1 slide 48; AA2 slide 10).',
      ],
      keyPoints: [
        'The cycle drawing on slide 49 shows where each group enters: pyruvate (Ala, Cys, Gly, Ser, Thr, Trp), oxaloacetate (Asn, Asp), fumarate (Asp, Phe, Tyr), succinyl-CoA (Ile, Met, Thr, Val), α-ketoglutarate (Arg, Glu, Gln, His, Pro), and acetyl-CoA or acetoacetyl-CoA (Ile, Leu, Trp; Leu, Lys, Phe, Trp, Tyr). Stars mark amino acids that are both glucogenic and ketogenic. Glucose is made from the intermediates through **phosphoenolpyruvate**.',
      ],
      notes: [{ kind: 'check', text: 'In the slide 49 drawing leucine appears in both ketone boxes and tryptophan in two places; the lesson text (and AA2 slide 10) call leucine and lysine purely ketogenic and Ile, Phe, Trp and Tyr both.' }],
      sourceRefs: [...a1([47, 48, 49]), ...a2([10])],
    },
  ],
  summary: [
    'Five R-group classes: aliphatic non-polar, aromatic, polar uncharged, negative (Asp, Glu), positive (Lys, Arg, His).',
    'Ten essential; Arg, His, Tyr and Cys conditionally essential.',
    'Purely ketogenic: Leu, Lys. Both: Ile, Phe, Trp, Tyr.',
  ],
};

const lesson3: Draft = {
  id: 'amino-acid-metabolism-3',
  title: 'General Reactions of Amino Acids',
  description: 'Digestion to the amino acid pool, then the reactions every amino acid can undergo: decarboxylation, transamination, oxidative deamination and transdeamination.',
  xp: 25,
  sourceRefs: [...a1([28, 29, 30, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63]), ...a3([7])],
  objectives: [
    'Outline protein digestion and the amino acid pool',
    'Give examples of decarboxylation to physiologically important amines',
    'Explain transamination and the role of PLP',
    'Describe glutamate dehydrogenase, its regulation and transdeamination',
  ],
  chunks: [
    {
      title: 'Digestion and the amino acid pool',
      kind: 'pathway',
      paragraphs: [
        'Dietary proteins are digested — mostly in the small intestine — absorbed into the blood and join the **amino acid** pool, used for protein synthesis or metabolites. Body proteins are degraded in proteasomes after tagging with ubiquitin (AA1 slide 28).',
        'In the stomach pepsinogen becomes pepsin (maximum activity at **pH 2**). In the small intestine enteropeptidase activates trypsinogen to trypsin, which activates chymotrypsinogen, proelastase and procarboxypeptidase; **aminopeptidases** come from the intestinal epithelium (AA1 slide 30).',
      ],
      keyPoints: ['The “Metabolism of α-amino acids” picture (slide 29): food protein and amino acid supplements are digested into the amino acid pool, which is compounded into **body protein** (muscle and so on); body protein is decomposed back into the pool; amino acids are also broken down for energy, fatty acids and sugars (giving CO₂ and water), and their **ammonia** becomes **urea** for excretion.'],
      notes: [{ kind: 'annotation', text: 'The speaker note on AA1 slide 30 (enteropeptidase is also called enterokinase) was added to the deck and is not quizzed.' }],
      sourceRefs: a1([28, 29, 30]),
    },
    {
      title: 'Decarboxylation',
      kind: 'mechanism',
      paragraphs: [
        'Amino acids are **decarboxylated** to amines, some with important roles (AA1 slides 52–55).',
        'The lecture also lists **GABA** as a derivative of **glutamate** (AA3 slide 37). Glutamate loses its carboxyl group to form GABA, an inhibitory neurotransmitter.',
      ],
      table: {
        columns: ['Amine', 'From', 'Role'],
        rows: [
          ['Histamine', 'Histidine', 'Stimulates gastric secretion; immune response (itching)'],
          ['GABA (γ-aminobutyric acid)', 'Glutamate', 'Inhibitory neurotransmitter (AA3 slide 37)'],
          ['Dopamine', 'DOPA', 'Intermediate to adrenaline; the “feel good” neurotransmitter'],
          ['Serotonin (5-hydroxytryptamine)', '5-Hydroxytryptophan', 'Neurotransmitter for mood and memory'],
        ],
      },
      keyPoints: ['Histidine versus histamine (slide 53): histidine is a basic, essential **amino acid** with a **carboxyl group**, important for growth and repair of tissue and the source of histamine; histamine is an amine with *no* carboxyl group, made from histidine by decarboxylation, and released in injury and allergic and inflammatory reactions, causing **smooth muscle contraction** and dilation of capillaries.'],
      sourceRefs: [...a1([52, 53, 54, 55]), ...a3([37])],
    },
    {
      title: 'Transamination',
      kind: 'mechanism',
      paragraphs: [
        'Transamination transfers an amino group from an **amino acid** to a keto acid, forming the corresponding amino acid. **Aminotransferases** (e.g. AST and ALT) need pyridoxal phosphate (PLP), from vitamin B6, as prosthetic group; PLP carries the amino group, switching between its aldehyde form and pyridoxamine phosphate (AA1 slides 56–57).',
        'In mammals every α-**amino acid** *except* lysine and threonine can be transaminated. Proline, with a secondary amino group, cannot take part in PLP-dependent reactions (AA1 slide 59; AA3 slide 7).',
        'Transamination funnels nitrogen from all amino acids into a few compounds, which are then **oxidatively deaminated** or have their amino groups converted to urea (AA3 slide 7).',
      ],
      notes: [{ kind: 'annotation', text: 'The speaker note calling transamination a “ping-pong” reaction (AA1 slide 56) was added to the deck and is not quizzed.' }],
      keyPoints: ['Slide 58 gives the **AST** reaction as an example: aspartate + α-ketoglutarate ⇌ glutamate + oxaloacetate.'],
      sourceRefs: [...a1([56, 57, 58, 59]), ...a3([7])],
    },
    {
      title: 'Oxidative deamination and transdeamination',
      kind: 'regulation',
      paragraphs: [
        'Glutamate is **oxidatively deaminated** in **liver mitochondria**: L-glutamate + H₂O ⇌ α-ketoglutarate + NH₄⁺, catalysed by glutamate dehydrogenase (GDH), a complex **allosteric** enzyme. The ammonia goes to the urea cycle (AA1 slides 60–61).',
        'GDH is activated by GDP and ADP and inhibited by GTP and ATP: when the liver needs fuel from the citric acid cycle its activity *rises*; when ATP and GTP accumulate it is inhibited. Raised serum **GLDH** indicates liver damage (AA1 slides 61–62).',
        '**Transamination** coupled with GDH — transdeamination — gives a route for deaminating *all* amino acids (AA1 slide 62).',
      ],
      notes: [{ kind: 'annotation', text: 'Speaker notes on AA1 slides 61–62 (GDH in heavy drinkers; ADP-ribosylation by SIRT4) were added to the deck and are not quizzed.' }],
      keyPoints: ['The transdeamination diagram (slide 63): a transaminase moves the **amino group** from alanine to α-ketoglutarate, giving pyruvate and glutamate; L-glutamate dehydrogenase then deaminates glutamate, using NAD⁺ and releasing NH₃, NADH + H⁺ and α-ketoglutarate again.'],
      sourceRefs: a1([60, 61, 62, 63]),
    },
  ],
  summary: [
    'Pepsin (pH 2) in stomach; enteropeptidase → trypsin → other pancreatic proteases.',
    'Decarboxylation: histidine → histamine, DOPA → dopamine, 5-HTP → serotonin.',
    'Transamination needs PLP (B6); not Lys, Thr or Pro.',
    'GDH: Glu ⇌ α-KG + NH₄⁺; ADP/GDP activate, ATP/GTP inhibit. Transdeamination = aminotransferase + GDH.',
  ],
};

const lesson4: Draft = {
  id: 'amino-acid-metabolism-4',
  title: 'Ammonia: Assimilation, Transport and Toxicity',
  description: 'How glutamate and glutamine capture ammonia, how it reaches the liver and kidney, why it is toxic, and how animals excrete nitrogen.',
  xp: 25,
  sourceRefs: a3([4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]),
  objectives: [
    'Describe the glutamate dehydrogenase, glutamine synthetase and glutaminase reactions',
    'Explain how glutamine carries ammonia to the liver and kidney, including in acidosis',
    'Describe the alanine–glucose cycle',
    'Explain why ammonia is toxic',
  ],
  chunks: [
    {
      title: 'Capturing ammonia',
      kind: 'pathway',
      paragraphs: [
        'Reduced nitrogen enters the body as **dietary amino acids**, protein, and ammonia from gut bacteria. Glutamate dehydrogenase and glutamine synthetase convert ammonia into glutamate and glutamine; their amino and amide groups then pass to other carbon skeletons (AA3 slide 4).',
        'GDH incorporates free ammonia into α-ketoglutarate (an NADPH-requiring reaction) to give glutamate; glutamine synthetase adds a second ammonium to glutamate, using ATP, to give glutamine (AA3 slide 8). Glutamine is also a co-substrate for making asparagine (AA3 slide 5).',
        'Glutamine synthetase is mainly in astrocytes, protecting neurons from **excitotoxicity** by turning excess ammonia and glutamate into glutamine; its malfunction is linked to Alzheimer’s disease, epilepsy and **glioblastoma multiforme** (AA3 slide 10).',
        'The liver has both glutamine synthetase and glutaminase in different cells; urea cycle enzymes sit in the same cells as glutaminase, letting the liver **scavenge** ammonia *not* made into urea (AA3 slide 11).',
      ],
      keyPoints: [
        'The role-of-**glutamine** chart (slide 6): in **critical illness** the glutamine pool falls. Less glutamine means less **glutathione** synthesis (lower antioxidative capacity), weaker cellular defence mechanisms, less fuel for **enterocytes** (poorer intestinal barrier function), less proliferation and function of **immune cells** (lower immune competence) and less cellular energy supply, while protein catabolism rises and muscle mass breaks down. All of these arrows lead to higher **mortality**.',
        'The reaction diagram (slide 9): glutamate dehydrogenase takes NH₄⁺ + α-ketoglutarate to glutamate with NADPH + H⁺ (→ NADP⁺), and runs the other way with NADH/NAD⁺ in the glutamate-releasing direction. Glutamine synthetase (NH₃, ATP) makes glutamine from glutamate, and glutaminase (H₂O) returns glutamate and NH₃.',
      ],
      sourceRefs: a3([4, 5, 6, 8, 9, 10, 11]),
    },
    {
      title: 'Glutamine and alanine as carriers',
      kind: 'mechanism',
      paragraphs: [
        'In many **peripheral tissues** glutamine synthetase turns ammonia into glutamine, which travels to the liver; there mitochondrial glutaminase releases the ammonia, giving glutamate (AA3 slide 14).',
        'Glutamine is the major carrier of NH₃ from peripheral tissues to the kidney. In **acidosis** more glutamine goes to the kidney *instead of* the liver — conserving bicarbonate, which urea synthesis consumes. Renal glutaminase and then GDH each release an **ammonia**; it is excreted as NH₄⁺ (AA3 slide 12).',
        'Skeletal muscle sends ammonia as alanine. In the liver alanine is transaminated to pyruvate (and glutamate); the nitrogen goes to urea and the pyruvate to glucose, which returns to muscle — the **alanine–glucose cycle**, which puts the burden of **gluconeogenesis** on the liver (AA3 slides 15, 18).',
        'Muscle alanine comes from **protein breakdown** and from **transamination** of pyruvate by ALT. Alanine is **second only to glutamine** as a circulating **amino acid** (AA3 slide 19).',
      ],
      keyPoints: [
        'The “Transport of ammonia” figure (slide 13) has three columns. Most tissues: NH₄⁺ + glutamate + ATP → glutamine by glutamine synthetase (H₂O, ADP and Pᵢ released), and glutamine travels to the liver. Liver: glutaminase (H₂O) returns glutamate and NH₄⁺, which feeds urea; glutamate dehydrogenase links glutamate and α-ketoglutarate. Muscle: amino acids → NH₄⁺ by glutamate dehydrogenase, and pyruvate takes the **amino group** to alanine, which goes to the liver and becomes pyruvate and then glucose (the glucose–alanine cycle).',
        'The cycle drawn with ATP costs (slide 20): in muscle glycolysis turns glucose into 2 pyruvate with **2 ATP**, and ALT transaminates pyruvate (with an α-**amino acid**) to 2 alanine; in the liver the alanine gives back 2 pyruvate and 2 NH₂, urea synthesis costs **4 ATP**, and gluconeogenesis from 2 pyruvate costs **6 ATP**, so the liver spends about **10 ATP** to return glucose to muscle, which gains 2 ATP. The second drawing follows muscle protein → amino acids → NH₄⁺ + glutamate → alanine (alanine aminotransferase, with α-ketoglutarate) → blood alanine → liver (reversing the aminotransferase to pyruvate and glutamate) → pyruvate to glucose by gluconeogenesis and NH₄⁺ to urea.',
      ],
      notes: [{ kind: 'annotation', text: 'Speaker notes on AA3 slide 9 (the many roles of glutamine and glutaminase) were added to the deck and are not quizzed.' }],
      sourceRefs: a3([12, 13, 14, 15, 18, 19, 20]),
    },
    {
      title: 'Why ammonia is toxic',
      kind: 'clinical',
      paragraphs: [
        'Accumulated **ammonia** reverses the GDH reaction and depletes the cell of α-ketoglutarate, so **ATP synthesis** falls; active transport fails and the **electrochemical gradient** needed for nerve impulses is lost. Ammonia may also impede synthesis of the neurotransmitter GABA (AA3 slide 16).',
        'Increased glutamine synthesis may lead to encephalopathy; ammonia can also cause **acid–base disturbances** and inhibit **amino acid** transport and the Na⁺/K⁺-ATPase (AA3 slide 17).',
      ],
      sourceRefs: a3([16, 17]),
    },
    {
      title: 'Excreting nitrogen',
      kind: 'comparison',
      paragraphs: ['Animals that excrete nitrogen as ammonia (most aquatic species, such as bony fishes) are ammonotelic; as urea (terrestrial animals), ureotelic; as uric acid (birds and reptiles), uricotelic (AA3 slide 21).'],
      sourceRefs: a3([21]),
    },
  ],
  summary: [
    'GDH: α-KG + NH₃ → Glu. Glutamine synthetase: Glu + NH₄⁺ + ATP → Gln. Glutaminase reverses it.',
    'Glutamine carries ammonia to liver and kidney; in acidosis, to the kidney (NH₄⁺ excreted, HCO₃⁻ saved).',
    'Alanine–glucose cycle: muscle alanine → liver urea + glucose → muscle.',
    'Toxicity: α-KG depletion → ↓ATP, ↓GABA, glutamine → encephalopathy.',
  ],
};

const lesson5: Draft = {
  id: 'amino-acid-metabolism-5',
  title: 'The Urea Cycle',
  description: 'The five steps of urea synthesis, where they happen, how the cycle links to the citric acid cycle, its regulation, and what happens when an enzyme is missing.',
  xp: 25,
  sourceRefs: a3([22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 39]),
  objectives: [
    'Describe the five steps of the urea cycle and where each occurs',
    'Explain the role of N-acetylglutamate',
    'Link fumarate from the urea cycle to the citric acid cycle',
    'Describe inherited urea cycle defects and their management',
  ],
  chunks: [
    {
      title: 'Five steps in two compartments',
      kind: 'pathway',
      paragraphs: ['Urea is made mainly in the **liver**, in **five enzymatic steps**. The first two are in the **mitochondria** and the rest in the **cytosol**, so ornithine must enter the mitochondria and citrulline leave them (AA3 slides 23–26).'],
      table: {
        columns: ['Step', 'Reaction', 'Enzyme', 'Where'],
        rows: [
          ['I', 'NH₃ → carbamoyl phosphate', 'Carbamoyl phosphate synthetase I (needs N-acetylglutamate)', 'Mitochondria'],
          ['II', 'Carbamoyl phosphate + ornithine → citrulline', 'Ornithine transcarbamoylase', 'Mitochondria'],
          ['III', 'Citrulline + aspartate → argininosuccinate', 'Argininosuccinate synthetase', 'Cytosol'],
          ['IV', 'Argininosuccinate → arginine + fumarate', 'Argininosuccinate lyase', 'Cytosol'],
          ['V', 'Arginine → urea + ornithine', 'Arginase', 'Cytosol'],
        ],
      },
      keyPoints: [
        'The overview drawing (slide 22): ammonia from glutamine (from extrahepatic tissues), amino acids and alanine (from muscle) reaches the liver mitochondria as NH₄⁺ through glutaminase, aminotransferases and **glutamate** dehydrogenase; NH₄⁺ + HCO₃⁻ + 2 ATP give carbamoyl phosphate (CPS I), which joins ornithine to form citrulline (OTC) and leaves for the cytosol. There, citrulline + aspartate + ATP → **argininosuccinate** (AMP + PPᵢ released), then arginine + fumarate, then arginine + H₂O → urea + ornithine, and ornithine returns to the mitochondrion. Aspartate comes from oxaloacetate by **transamination** with glutamate. The next drawing (slide 23) adds the carriers in the inner mitochondrial membrane: ornithine in and citrulline out. Slide 30 shows the cycle on a liver and mitochondrion, with urea going by the blood to the kidneys and out in urine.',
        'The **summary table** (slide 29) lists the reactants, products, enzyme and place for each step: 1 NH₄⁺ + HCO₃⁻ + 2 ATP → carbamoyl phosphate + 2 ADP + Pᵢ (CPS1, mitochondria); 2 carbamoyl phosphate + ornithine → citrulline + Pᵢ (OTC, mitochondria); 3 citrulline + aspartate + ATP → argininosuccinate + AMP + PPᵢ (ASS, cytosol); 4 argininosuccinate → Arg + fumarate (ASL, cytosol); 5 Arg + H₂O → ornithine + urea (ARG1, cytosol).',
        'Step II is driven forward by **orthophosphate cleavage**; step III by **pyrophosphate cleavage** (AA3 slides 25–26).',
        'Urea travels in the blood to the kidneys. **Blood urea nitrogen** (BUN) tests kidney function; blood ammonia tests liver function (AA3 slide 23).',
      ],
      notes: [{ kind: 'annotation', text: 'The speaker note on AA3 slide 24 (only ureotelic organisms have arginase) was added to the deck and is not quizzed.' }],
      sourceRefs: a3([22, 23, 24, 25, 26, 29, 30]),
    },
    {
      title: 'Link to the citric acid cycle',
      kind: 'mechanism',
      paragraphs: [
        'Fumarate from the argininosuccinate lyase step enters the mitochondria, where **fumarase** and **malate dehydrogenase** turn it into oxaloacetate. Oxaloacetate can join acetyl-CoA in the citric acid cycle, be made into glucose, or be converted to aspartate — a nitrogen donor for the **urea cycle** (AA3 slide 27).',
      ],
      keyPoints: [
        '**Compartmentalisation** (slide 28): the first two urea cycle enzymes are in the mitochondrial matrix; the inhibitory effect of fumarate on its own formation is minimised because argininosuccinate lyase is in the **cytoplasm** while fumarase is in the **mitochondria**. The “**bicycle**” drawing links the urea cycle (ornithine, citrulline, argininosuccinate, arginine, urea) to the citric acid cycle through fumarate, malate, oxaloacetate, aspartate and 2-oxoglutarate.',
      ],
      notes: [{ kind: 'check', text: 'Slide 28 also carries a pasted picture about fat digestion (a micelle, bile salts, pancreatic lipase and colipase) that has nothing to do with the urea cycle; it appears to be a leftover from another deck and is not taught here.' }],
      sourceRefs: a3([27, 28]),
    },
    {
      title: 'Regulation',
      kind: 'regulation',
      paragraphs: [
        'Carbamoyl phosphate synthetase I needs **N-acetylglutamate** (NAG) as **allosteric activator**. NAG synthase makes it from acetyl-CoA and glutamate when protein intake is high, and is stimulated by arginine. Glutamate is both its substrate and so an activator of the cycle (AA3 slides 24, 33).',
        'Glucagon, insulin and glucocorticoids regulate expression of the liver’s **urea cycle** enzymes; elsewhere **cytokines** do. Regulation is largely transcriptional (AA3 slide 34).',
      ],
      sourceRefs: a3([24, 33, 34]),
    },
    {
      title: 'Inherited defects',
      kind: 'clinical',
      paragraphs: [
        'Infants with complete deficiency of a **urea cycle** enzyme die soon after their **first protein meal**; partial deficiency allows survival into early adulthood or later with management (AA3 slide 31).',
        'Hyperammonaemia causes lethargy, stupor, convulsions and CNS impairment, with coma and death in severe cases. Patients cannot tolerate **protein-rich diets** and are given **α-keto analogues** of the **essential amino acids** (AA3 slide 31).',
      ],
      table: {
        columns: ['Disorder', 'Defective enzyme or carrier'],
        rows: [
          ['NAGS deficiency', 'N-acetylglutamate synthase (no activator for CPS I)'],
          ['Hyperammonaemia type I', 'Carbamoyl phosphate synthetase I (CPS-I)'],
          ['Hyperammonaemia type II', 'Ornithine transcarbamoylase (OTC)'],
          ['Citrullinaemia type I (classic)', 'Argininosuccinate synthetase'],
          ['Argininosuccinic aciduria', 'Argininosuccinate lyase'],
          ['Hyperargininaemia', 'Arginase'],
          ['Citrullinaemia type II', 'Citrin (aspartate–glutamate transporter)'],
          ['HHH syndrome (hyperammonaemia, hyperornithinaemia, homocitrullinuria)', 'Ornithine transporter'],
        ],
      },
      keyPoints: [
        'The sulfur deck’s opening slide “Disorders of urea cycle” (47-slide copy, slide 2) lists three: **hyperammonaemia type 1** (deficiency of carbamoyl phosphate synthase), **hyperammonaemia type 2** (deficiency of ornithine transcarbamylase; the disease is **X-linked**) and **citrullinaemia** (a rare, probably recessively inherited disorder with a large amount of citrulline excreted in urine and absence of argininosuccinate synthetase).',
        'Slide 36 (“Urea cycle defects”): disease usually presents within the **first few days of life**; usual symptoms are somnolence, inability to keep the body temperature up and poor feeding, followed by vomiting, lethargy and coma. Very high plasma **ammonia** is the key finding, and the *absence* of **metabolic acidosis** distinguishes it from other inherited metabolic disorders; a **metabolic alkalosis** (*not* in all cases) may be present.',
        '**Azotaemia** (slide 39) is the rise of blood urea and other nitrogenous waste, grouped by where the problem is. Prerenal: congestive heart failure, burns, haemorrhage in the gut, shock and stress, dehydration. Renal: glomerulonephritis, pyelonephritis, diabetes mellitus, nephrotoxic drugs, renal failure, anabolic steroid use. Postrenal (urinary tract obstruction): stones or neoplasm, bladder or urethral abnormality, bladder outlet obstruction.',
      ],
      notes: [
        { kind: 'check', text: 'Slide 36 gives the very high plasma ammonia as “> 100 mmol/L”; plasma ammonia is measured in micromoles per litre (µmol/L), so this is a probable unit slip.' },
        { kind: 'annotation', text: 'The speaker note on AA3 slide 31 explaining how keto-analogues use excess ammonia was added to the deck and is not quizzed. Slide 39 also carries pasted AI-chat explanations of the three causes of azotaemia; the cause list above is the slide’s own diagram.' },
      ],
      sourceRefs: a3([31, 32, 35, 36, 39]),
    },
  ],
  summary: [
    'CPS I → OTC (mitochondria); ASS → ASL → arginase (cytosol).',
    'NAG activates CPS I; made from acetyl-CoA + Glu; stimulated by Arg.',
    'Fumarate → oxaloacetate → TCA, glucose or aspartate.',
    'Defects → hyperammonaemia; low-protein diet with α-keto analogues.',
  ],
};

const lesson6: Draft = {
  id: 'amino-acid-metabolism-6',
  title: 'Branched-Chain Amino Acids and Phenylalanine',
  description: 'How leucine, isoleucine and valine are broken down, maple syrup urine disease and its relatives, and phenylketonuria.',
  xp: 25,
  sourceRefs: a2([5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22]),
  objectives: [
    'Describe the first three steps of branched-chain amino acid catabolism',
    'State the end products of leucine, isoleucine and valine',
    'Describe MSUD, intermittent branched-chain ketonuria and isovaleric acidaemia',
    'Explain the cause, inheritance and management of phenylketonuria',
  ],
  chunks: [
    {
      title: 'Branched-chain amino acids',
      kind: 'pathway',
      paragraphs: [
        'Leucine, isoleucine and valine are **hydrophobic**, **essential** and important for **muscle protein**. They are an **alternative fuel** for the brain in starvation (AA2 slides 5–6).',
        'Their catabolism starts in muscle — **65%** of BCAA transamination occurs in skeletal muscle — and is also shown in liver, adipose, kidney and brain. It yields NADH and FADH₂ (AA2 slides 7, 9).',
      ],
      table: {
        columns: ['Step', 'What happens', 'Enzyme'],
        rows: [
          ['1', 'Transamination to branched-chain α-keto acids, with α-ketoglutarate as acceptor (giving glutamate)', 'Branched-chain aminotransferase (BCATm, BCATc)'],
          ['2', 'Oxidative decarboxylation to CoA derivatives', 'Branched-chain α-keto acid dehydrogenase complex'],
          ['3', 'FAD-linked dehydrogenation; pathways then diverge', '—'],
        ],
      },
      keyPoints: [
        'The **α-keto acid dehydrogenase complex** resembles pyruvate dehydrogenase; it is *inactivated* by phosphorylation and *activated* by dephosphorylation (AA2 slide 11).',
        'Valine → propionyl-CoA (glucogenic, to succinyl-CoA). Isoleucine → acetyl-CoA + propionyl-CoA (both). Leucine → acetyl-CoA + acetoacetyl-CoA (strictly ketogenic) (AA2 slide 10).',
        'The overview drawing (slide 15) shows valine, isoleucine and leucine passing through branched-chain aminotransferase to their α-keto acids, then through the branched-chain α-keto acid dehydrogenase complex (using NAD⁺ and CoA-SH, releasing CO₂) to the acyl-CoA derivatives. The block at the dehydrogenase complex is **maple syrup urine disease**. BCAA are degraded in brain, muscle and kidney to α-keto acids.',
        'The leucine pathway in detail (slide 13): in muscle, branched-chain aminotransferase moves leucine’s **amino group** to α-ketoglutarate (giving **glutamate**, which leaves as alanine with pyruvate or as glutamine) and forms **α-ketoisocaproate** (KIC). In liver mitochondria the dehydrogenase complex turns KIC into **isovaleryl-CoA** (releasing CO₂); isovaleryl-CoA dehydrogenase makes β-methylcrotonyl-CoA; a **biotin-dependent** carboxylase makes β-methylglutaconyl-CoA, then HMG-CoA, and HMG-CoA lyase splits it to acetyl-CoA and acetoacetate. A side route in the cytosol, KIC dioxygenase, makes **β-hydroxy-β-methylbutyrate** (HMB); 10–40% is lost in urine, and HMB can feed HMG-CoA and, through HMG-CoA reductase, mevalonate and **cholesterol**. When biotin is deficient, the enol-CoA hydratase route shifts more flux to HMB.',
      ],
      notes: [{ kind: 'annotation', text: 'Speaker notes on AA2 slides 7–8 (BCAA supplement benefits; abbreviations) were added to the deck and are not quizzed.' }],
      sourceRefs: a2([5, 6, 7, 8, 9, 10, 11, 13, 15]),
    },
    {
      title: 'Disorders of BCAA catabolism',
      kind: 'clinical',
      table: {
        columns: ['Disorder', 'Defect', 'Features and management'],
        rows: [
          ['Maple syrup urine disease', 'α-Keto acid dehydrogenase complex', 'α-Keto acids in blood and urine; urine and sweat smell of maple syrup; abnormal brain development, mental retardation, death in infancy. Restrict BCAA; some respond to large doses of thiamine'],
          ['Intermittent branched-chain ketonuria', 'Milder deficiency of the same complex', 'Symptoms later in life and only intermittently; BCAA restriction more effective'],
          ['Isovaleric acidaemia', 'Isovaleryl-CoA dehydrogenase (leucine pathway)', '“Cheesy” odour of breath and urine; mild mental retardation; vomiting, acidosis and coma after protein. Restrict leucine'],
        ],
      },
      notes: [{ kind: 'annotation', text: 'Speaker notes on AA2 slides 12 and 15 (extra MSUD details) were added to the deck and are not quizzed.' }],
      sourceRefs: a2([11, 12, 14, 16, 17]),
    },
    {
      title: 'Phenylketonuria',
      kind: 'clinical',
      paragraphs: [
        'Phenylalanine is normally hydroxylated to tyrosine by phenylalanine hydroxylase with tetrahydrobiopterin as cofactor. Deficiency of the hydroxylase, the cofactor, or the reductase that regenerates the cofactor can cause PKU (AA2 slide 20).',
        'Phenylketones accumulate in blood and urine; **phenylpyruvic acid** appears in urine (**musty odour**) **2–6 weeks** after blood phenylalanine rises. Features: severe mental retardation, low IQ, and dilution of hair and skin pigmentation (AA2 slide 18).',
        'The phenylalanine hydroxylase gene is on **chromosome 12**; PKU is autosomal recessive. Two carriers have a **25%** chance of an affected child; with a carrier frequency of about **1 in 50**, the chance at random is 0.02 × 0.02 × 0.25 = **1 in 10,000**, close to the observed 1 in 15,000 (AA2 slide 19).',
        'Management:\n- Restrict phenylalanine.\n- Keep the diet high in tyrosine for the first **4–5 years**.\n- Enforce **protein restriction** for several years.\n- Give tetrahydrobiopterin.\nAvoid aspartame (aspartyl-phenylalanine methyl ester) (AA2 slides 21–22).',
      ],
      notes: [{ kind: 'annotation', text: 'Speaker notes on AA2 slides 18–20 (symptom lists, PKU types, the α-ketoglutarate explanation of brain damage, “mousy” odour from phenylacetate) were added to the deck and are not quizzed.' }],
      sourceRefs: a2([18, 19, 20, 21, 22]),
    },
  ],
  summary: [
    'BCAA: transamination (muscle) → BCKA dehydrogenase → FAD dehydrogenation.',
    'Val glucogenic; Ile both; Leu ketogenic.',
    'MSUD = BCKA dehydrogenase defect; isovaleric acidaemia = isovaleryl-CoA dehydrogenase (cheesy odour).',
    'PKU: phenylalanine hydroxylase or BH₄ defect; autosomal recessive (chr 12); restrict Phe, give Tyr.',
  ],
};

const lesson7: Draft = {
  id: 'amino-acid-metabolism-7',
  title: 'Tyrosine, Tryptophan, Histidine and Serine',
  description: 'What tyrosine becomes, the tyrosinaemias, alkaptonuria and albinism, serotonin and melatonin from tryptophan, histidinaemia, and serine and glycine.',
  xp: 25,
  sourceRefs: a2([23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 56]),
  objectives: [
    'List the metabolic fates of tyrosine and the steps of catecholamine synthesis',
    'Match the tyrosinaemias, alkaptonuria and albinism to their enzyme defects, and distinguish albinism from vitiligo',
    'Describe serotonin, melatonin and niacin formation from tryptophan',
    'Describe histidinaemia and the formation of serine and glycine',
  ],
  chunks: [
    {
      title: 'Fates of tyrosine',
      kind: 'pathway',
      paragraphs: [
        '**Tyrosine** is catabolised to **acetoacetyl-CoA** (via **transamination**, dioxygenation and isomerisation) and is used to make catecholamines, melanin and the thyroid hormones T₄ and T₃ (AA2 slides 23, 26, 46).',
        '**Melanins** come from dopaquinone: **eumelanins** (brown or black) and pheomelanins (red or yellow — the yellow from the sulfur of cysteine) (AA2 slide 25).',
      ],
      table: {
        columns: ['Step', 'Enzyme'],
        rows: [
          ['Phenylalanine → tyrosine', 'Phenylalanine hydroxylase (tetrahydrobiopterin + O₂ → dihydrobiopterin + H₂O)'],
          ['Tyrosine → L-DOPA', 'Tyrosine hydroxylase (needs tetrahydrobiopterin)'],
          ['L-DOPA → dopamine + CO₂', 'Aromatic amino acid decarboxylase'],
          ['Dopamine → noradrenaline', 'Dopamine β-hydroxylase (ascorbate + O₂ → dehydroascorbate + H₂O)'],
          ['Noradrenaline → adrenaline', 'Phenylethanolamine N-methyltransferase, using S-adenosylmethionine (SAM → S-adenosylhomocysteine)'],
        ],
      },
      keyPoints: [
        'The tyrosine degradation pathway (slide 32): tyrosine → p-hydroxyphenylpyruvate (tyrosine transaminase) → **homogentisate** (p-hydroxyphenylpyruvate dioxygenase) → 4-maleylacetoacetate (homogentisate dioxygenase) → 4-fumarylacetoacetate (maleylacetoacetate cis-trans isomerase) → **acetoacetate** + fumarate (4-fumarylacetoacetase).',
        'Slide 40 shows **melanin synthesis**: tyrosine → DOPA (tyrosine hydroxylase) → dopaquinone (**tyrosinase**) → highly coloured polymeric intermediates → melanin, the black polymer made in melanocytes of skin, eyes and hair, which protects the skin against **sunlight**. Slide 41 is a picture of the Ayam Cemani, a black chicken breed, with no text.',
      ],
      notes: [{ kind: 'annotation', text: 'Speaker notes on AA2 slide 47 (Parkinson’s disease and L-DOPA) were added to the deck and are not quizzed.' }],
      sourceRefs: a2([23, 24, 25, 26, 32, 40, 41, 46, 47, 48]),
    },
    {
      title: 'Disorders of tyrosine metabolism',
      kind: 'clinical',
      paragraphs: [
        'About **10%** of neonates have temporarily raised **tyrosine**, from vitamin C deficiency or immature liver enzymes in prematurity (AA2 slide 28).',
        'Slide 39 contrasts congenital partial or complete loss of melanin in albinism with the patchy pigment loss of **vitiligo**, where melanocytes do not produce enough melanin. The slide describes vitiligo as **autoimmune** and says sunburn, emotional distress or chemical exposure may trigger or worsen it. It also describes **melanism** as excess melanin causing very dark skin or hair in animals.',
      ],
      table: {
        columns: ['Disorder', 'Deficient enzyme', 'Features'],
        rows: [
          ['Tyrosinaemia type I', 'Fumarylacetoacetase', 'Maleyl- and fumarylacetoacetate accumulate. Acute (first months): failure to thrive, vomiting, bloody stools, cabbage-like odour, jaundice, hepatitis. Chronic (around 1 year): cirrhosis, polyneuropathy, abdominal pain, heart weakness. Liver damage and Fanconi syndrome'],
          ['Tyrosinaemia type II (oculocutaneous; Richner–Hanhart)', 'Tyrosine aminotransferase', 'Eye lesions (tearing, photophobia, pain), painful skin lesions on palms and soles; ~50% some intellectual disability'],
          ['Tyrosinaemia type III', '4-Hydroxyphenylpyruvate dioxygenase', 'Intellectual disability, seizures, intermittent ataxia'],
          ['Alkaptonuria (homogentisic aciduria)', 'Homogentisate 1,2-dioxygenase', 'Homogentisic acid in urine darkens on standing (alkapton); ochronosis; arthritis later; no effective treatment'],
          ['Albinism', 'Tyrosinase', 'No melanin in skin, hair and eyes; photophobia, poor eyesight, sunburn and skin cancer'],
        ],
      },
      keyPoints: ['People with PKU may have light skin and hair but are *not* albinos: they get enough tyrosine from the diet to make **melanin** (AA2 slide 38).'],
      notes: [{ kind: 'check', text: 'AA2 names the alkaptonuria enzyme as homogentisate 1,2-dioxygenase (slide 35) and homogentisic acid oxidase (slide 44), and its review question asks how alkaptonuria differs from homogentisic aciduria. Both names are kept; the difference is not quizzed.' }],
      sourceRefs: a2([27, 28, 29, 30, 31, 33, 34, 35, 36, 37, 38, 39, 40, 44]),
    },
    {
      title: 'Tryptophan',
      kind: 'pathway',
      paragraphs: [
        '**Tryptophan** hydroxylase (needing tetrahydrobiopterin) makes 5-hydroxytryptophan, which aromatic **amino acid** decarboxylase turns into serotonin (5-HT) (AA2 slide 49).',
        'Serotonin is made in the brain (sleep, mood, appetite), platelets (aggregation, vasoconstriction), smooth muscle (contraction) and the gut’s enterochromaffin cells, the major store. Drugs acting on it treat depression (SSRIs), migraine, schizophrenia, OCD and chemotherapy-induced vomiting; LSD is an **agonist** (AA2 slide 50).',
        'In two steps serotonin becomes melatonin, made mainly in the pineal gland under the control of light; it lightens skin, suppresses ovarian function and may help sleep disorders (AA2 slide 51). Tryptophan is also converted, in several steps, to **nicotinic acid** (niacin) and NAD (AA2 slide 52).',
      ],
      keyPoints: ['The slide 52 scheme shows tryptophan going through several steps to nicotinic acid (niacin), which becomes **nicotinamide adenine dinucleotide** (NAD).'],
      sourceRefs: a2([49, 50, 51, 52]),
    },
    {
      title: 'Histidine, serine and glycine',
      kind: 'mechanism',
      paragraphs: [
        'Histidinaemia is an autosomal recessive deficiency of histidase (histidine **ammonia** lyase): histidine rises in blood, CSF and urine and urocanic acid falls. It seems **benign** in most people, *but* some have CNS disease, eye and speech defects or mental retardation (AA2 slide 42).',
        'Serine is made from the glycolytic intermediate 3-phosphoglycerate in three steps (dehydrogenase, transaminase, phosphatase). Serine hydroxymethyltransferase (PLP-dependent) converts serine to glycine, producing N⁵,N¹⁰-methylene-FH₄ — key for purines and thymine; glycine is used for haem, porphyrins and purines (AA2 slides 53–54).',
      ],
      notes: [{ kind: 'annotation', text: 'Speaker notes on AA2 slide 42 (more on histidase and 3-methylhistidine) were added to the deck and are not quizzed.' }],
      keyPoints: [
        'The **neurotransmitter** table (slide 56): proteinogenic amino acids acting as neurotransmitters are **glutamate**, aspartate and cysteine (excitatory) and glycine (inhibitory); non-proteinogenic ones are homocysteine (excitatory) and GABA, β-**alanine** and taurine (inhibitory).',
      ],
      sourceRefs: a2([42, 53, 54, 56]),
    },
  ],
  summary: [
    'Tyrosine → acetoacetyl-CoA, catecholamines, melanin, thyroid hormones.',
    'Type I tyrosinaemia: fumarylacetoacetase. Type II: tyrosine aminotransferase. Type III: 4-HPP dioxygenase.',
    'Alkaptonuria: homogentisate dioxygenase. Albinism: tyrosinase.',
    'Trp → 5-HTP → serotonin → melatonin; Trp → niacin. Histidinaemia: histidase.',
  ],
};

const lesson8: Draft = {
  id: 'amino-acid-metabolism-8',
  title: 'Sulfur-Containing Amino Acids',
  description: 'Methionine, SAM and the trans-sulfuration pathway to cysteine; homocystinuria and cystathioninuria; and the roles and breakdown of cysteine.',
  xp: 25,
  sourceRefs: [...a4([5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]), ...a4new([5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20])],
  objectives: [
    'Name the sulfur-containing amino acids and which are in proteins',
    'Trace methionine to cysteine through SAM and cystathionine',
    'Describe homocystinuria and cystathioninuria',
    'Describe the roles and catabolic routes of cysteine, including taurine',
  ],
  chunks: [
    {
      title: 'Methionine',
      kind: 'pathway',
      paragraphs: [
        'Methionine, cysteine, homocysteine and taurine are the four common **sulfur amino acids**; *only* methionine and cysteine are in proteins. Methionine is essential; cysteine is **non-essential**, made from methionine. They support **sulfur homeostasis**, **one-carbon metabolism** and the cell’s **redox state** and detoxification (AA4 slide 5).',
        'Methionine’s major fates are conversion to S-adenosylmethionine (SAM), the **principal methyl donor**, and the **trans-sulfuration pathway** to cystathionine and cysteine (AA4 slide 8). Converting homocysteine back to methionine links sulfur and methyl-group metabolism through **tetrahydrofolate** (AA4 slide 6).',
      ],
      table: {
        columns: ['Step', 'Enzyme or note'],
        rows: [
          ['Methionine → SAM → S-adenosylhomocysteine → homocysteine', 'Methyl group donated'],
          ['Homocysteine + serine → cystathionine (irreversible)', 'Cystathionine β-synthase (PLP)'],
          ['Cystathionine → cysteine + α-ketobutyrate', 'Cystathionine γ-lyase (PLP)'],
          ['α-Ketobutyrate → propionyl-CoA', 'Oxidative decarboxylation'],
        ],
      },
      keyPoints: [
        'Net effect again: the **sulfhydryl** of homocysteine goes to serine’s carbon chain; cysteine suppresses cystathionine β-synthase and inhibits γ-lyase (AA4 slide 10).',
        'Why it matters (47-slide copy, slide 7): converting homocysteine back to methionine forms tetrahydrofolate (THF), the active form of the vitamin **folic acid**, which links sulfur and methyl-group metabolism. Genetic defects in the enzymes that regulate sulfur pools cause **homocystinuria**, cystinuria, homocysteinaemia, cysteinaemia and **neural tube defects**; thiol imbalance is linked to vascular disease, Alzheimer’s disease, HIV and cancer, and treatments to restore thiol balance are being studied.',
        'Key points slide (slide 6): disorders of sulfur **amino acid metabolism** are rare **inborn errors** in pathways that affect one-carbon metabolism, cellular energetics, redox status and signalling. **Misfolding** and rapid degradation of mutated proteins, giving **loss of function**, is a key mechanism at the molecular level. Treatment is limited and mostly **dietary**: restrict the sulfur **amino acid**, replace the product missing behind the block, or turn the accumulating substrate into less toxic products, *rather than* treating the cause. Enzyme therapy for the commonest disorder, homocystinuria (HCU), is in clinical trial and gene therapy is in preclinical testing. The slide’s pictures show spina bifida (spina bifida occulta, meningocele, myelomeningocele) and a normal versus an Alzheimer’s brain (amyloid plaques, neurofibrillary tangles, synapse loss, microglial overactivation).',
        'The pathway diagram (slide 8), numbered 1–9: methionine → (1) SAM → methyl group donated, with **glycine** becoming sarcosine (2) → S-adenosylhomocysteine → homocysteine. Homocysteine + serine → (3) cystathionine → (4) cysteine + NH₄⁺ + α-ketobutyrate; cysteine → (5) cysteinesulfinic acid → hypotaurine → taurine (or cysteic acid → taurine). On the other side, choline → betaine → dimethylglycine remethylates homocysteine (6), and (7) 5-methyl-THF + homocysteine → THF + methionine; THF → 5,10-methenyl-THF → (8) 5,10-methylene-THF → (9) 5-methyl-THF closes the **folate loop**.',
      ],
      notes: [{ kind: 'annotation', text: 'The speaker note on slide 8 lists the diagram’s enzymes: (1) methionine adenosyltransferase, (2) glycine N-methyltransferase, (3) cystathionine β-synthase, (4) γ-cystathionase, (5) cysteine dioxygenase, (6) betaine–homocysteine methyltransferase, (7) methionine synthase, (8) 5,10-methylene-THF dehydrogenase, (9) MTHFR. Speaker notes on slides 9 and 12–16 (homocysteine as prothrombotic through endothelial injury, homocysteinylation of fibrinogen and platelet activation; homocystinuria types II and III as remethylation defects; betaine as a methyl donor that lowers homocysteine) were added to the deck and are not quizzed.' }],
      sourceRefs: [...a4([5, 6, 8, 9, 10]), ...a4new([6, 7, 8, 9, 10])],
    },
    {
      title: 'Homocystinuria and cystathioninuria',
      kind: 'clinical',
      paragraphs: [
        '**Homocystinuria** is a deficiency of cystathionine β-synthase (all types autosomal recessive). **Homocysteine** accumulates in blood and urine and methionine in blood. Homocysteine is prothrombotic, increasing cardiac events (AA4 slide 11).',
        'Homocysteine reacts with **lysyl semialdehydes** and interferes with **collagen cross-linking**; **homocysteine thiolactone** modifies LDL, causing aggregation and **atheroma**. Patients have severe mental retardation, spine deformity, bone demineralisation, joint dislocation, aortic aneurysms, bilateral lens dislocation, fair complexion with blue eyes, and hepatomegaly (AA4 slides 11–12).',
        'Treatment depends on subtype *but* usually includes more **pyridoxine** (B6). For cystathionine synthase deficiency: less methionine, more **cysteine**, B6, B12 and folate; feed betaine or its precursor choline (AA4 slide 13).',
        'Cystathioninuria is a rare deficiency of cystathionine γ-lyase (or reduced affinity, or PLP deficiency): cystathionine accumulates in blood and urine. Most are **asymptomatic** (AA4 slide 14).',
      ],
      notes: [{ kind: 'check', text: 'AA4 slide 13 says “eat more Met” when cystathionine synthase has reduced affinity for PLP, while the same slide advises restricting methionine. Kept as written; not quizzed.' }],
      sourceRefs: a4([11, 12, 13, 14]),
    },
    {
      title: 'Cysteine',
      kind: 'mechanism',
      paragraphs: [
        'Cysteine is the main route for putting **sulfur** into cell components: a precursor of **thiamine**, **biotin**, **lipoic acid** and coenzyme A, important for Fe–S clusters, in the active site of several enzymes, and forms disulfide bonds. Thioredoxin and glutathione protect cells from oxidative stress (AA4 slide 15).',
        'The major catabolic route is a **three-step pathway** to pyruvate. Cysteine can give **sulfite** and pyruvate; mitochondrial **sulfite oxidase** makes sulfate, which becomes PAPS (3′-phosphoadenosine 5′-phosphosulfate), the source of sulfate groups (AA4 slides 16–17).',
        '**Sulfite oxidase deficiency** causes excretion of thiosulfate and sulfite, with **neurological abnormalities** from birth and early death (AA4 slide 18).',
        'Cysteine can also give hypotaurine and taurine. Taurine may aid brain development, conjugates bile acids (helping cholesterol clearance), clears xenobiotics and toxins, and may regulate intracellular calcium and **osmoregulation** (AA4 slides 19–20).',
      ],
      keyPoints: [
        'Cysteine’s fate depends on what the cell **needs** (slide 19). The overview drawing (slide 14) splits it into an **oxidative** cysteine pathway (cysteine dioxygenase → cysteine sulfinic acid → hypotaurine → taurine, or sulfinyl pyruvate → sulfite → sulfate) and a **non-oxidative** pathway (3-mercaptopyruvate, H₂S, thiosulfate and sulfane sulfur), with glutathione made from **glutamate**, cysteine and **glycine** through γ-glutamylcysteine.',
        'The oxidation chain on slide 22: cysteine (–SH) → cysteine sulfenic acid → cysteine sulfinic acid → **cysteic acid** (sulfonic acid), each step an oxidation [Ox]. Sulfinic acid loses CO₂ to give hypotaurine, which is oxidised to taurine; cysteic acid loses CO₂ to give taurine directly.',
        'Slide 21 adds that cysteine may also become **thiocysteine** and thiosulfate, which can be converted to thiocyanate.',
      ],
      sourceRefs: [...a4([15, 16, 17, 18, 19, 20]), ...a4new([14, 18, 19, 20, 21, 22, 23])],
    },
  ],
  summary: [
    'Met (essential) → SAM → SAH → homocysteine → cystathionine (β-synthase) → cysteine (γ-lyase).',
    'Homocystinuria: β-synthase deficiency; thrombosis, lens dislocation, collagen defects; B6, ↓Met, ↑Cys, betaine.',
    'Cystathioninuria: γ-lyase; mostly asymptomatic.',
    'Cysteine → pyruvate + sulfite → sulfate → PAPS; also taurine.',
  ],
};

const lesson9: Draft = {
  id: 'amino-acid-metabolism-9',
  title: 'One-Carbon Metabolism',
  description: 'The three one-carbon carriers — biotin, tetrahydrofolate and SAM — where the one-carbon pool comes from and goes, and what happens when folate metabolism fails.',
  xp: 25,
  sourceRefs: [...a4([21, 22, 23, 25, 28, 32, 33, 34, 35, 37, 39, 40]), ...a4new([36, 37, 38, 40, 41, 42, 44, 45, 46, 47])],
  objectives: [
    'Match biotin, THF and SAM to the one-carbon groups they carry',
    'Describe the structure and formation of tetrahydrofolate',
    'Give the sources and recipients of the one-carbon pool',
    'Explain how sulfonamides work and list inborn errors of folate metabolism',
  ],
  chunks: [
    {
      title: 'Three carriers',
      kind: 'classification',
      table: {
        columns: ['Carrier', 'Carries'],
        rows: [
          ['Biotin', 'CO₂ (carboxylation reactions)'],
          ['Tetrahydrofolate (FH₄)', 'Formyl, methenyl/methylene, methyl (–HC=O, –HCOH, –CH₃)'],
          ['S-Adenosylmethionine (SAM)', 'Methyl (–CH₃)'],
        ],
      },
      paragraphs: [
        'Carbon in metabolism exists as CO₂, formyl (–CHO), formimino (–CHNH–), methenyl (–CH=), methylene (–CH₂–) and methyl (–CH₃) (AA4 slide 22).',
        'Biotin comes from the diet and **gut flora** and is sequestered by avidin in uncooked egg white (AA4 slide 23).',
      ],
      keyPoints: [
        'Biotin is attached to the ε-**amino group** of a lysine in the enzyme (enzyme-bound biotin, “**biocytin**”) (47-slide copy, slide 27). Carboxylation: bicarbonate + biotin–enzyme + ATP (→ ADP + Pᵢ) → carboxybiotin, which hands the CO₂ to the acceptor, for example enol-pyruvate → oxaloacetate, and the biotin is regenerated.',
        '**Oxidation states** in metabolism, from most to least oxidised: CO₂ (carried by biotin), formyl, formimino, methenyl, methylene, then methyl (carried by **THF** and, for methyl *only*, **SAM**) (AA4 slide 22).',
      ],
      notes: [{ kind: 'annotation', text: 'The speaker note on AA4 slide 23 about a veterinary drug was added to the deck and is not quizzed.' }],
      sourceRefs: [...a4([21, 22, 23]), ...a4new([24, 25, 26, 27])],
    },
    {
      title: 'Tetrahydrofolate',
      kind: 'structure',
      paragraphs: [
        'Folate (vitamin B9; tetrahydropteroyl **glutamate**) has a substituted **pteridine**, **para-aminobenzoate** and glutamate. It comes from the diet (folic acid is the synthetic form) and gut flora (AA4 slides 25, 28).',
        'Dihydrofolate reductase reduces folate first to 7,8-dihydrofolate (FH₂) and then to 5,6,7,8-tetrahydrofolate (FH₄), using NADPH for both steps. One-carbon units attach to N⁵, N¹⁰ or bridge both, and are **interconvertible** (AA4 slides 25, 32, 33).',
      ],
      table: {
        columns: ['Position', 'Group', 'Name of the form'],
        rows: [
          ['R₁ (N⁵ / N¹⁰)', '–CH₃ at N⁵, –H at N¹⁰', '5-methyl'],
          ['R₁', '–CHO at N⁵, –H at N¹⁰', '5-formyl (citrovorum factor, folinic acid, leucovorin)'],
          ['R₁', '–CHNH at N⁵, –H at N¹⁰', '5-formimino'],
          ['R₁', '–CH= bridging N⁵ and N¹⁰', '5,10-methenyl'],
          ['R₁', '–CH₂– bridging N⁵ and N¹⁰', '5,10-methylene'],
          ['R₁', '–H at N⁵, –CHO at N¹⁰', '10-formyl'],
          ['R₂ (tail)', '–OH, or poly(γ-glutamyl)ₙ glutamic acids', 'Mono-glutamate or polyglutamate'],
          ['R₃ (pteridine ring)', 'Unreduced / 7,8-dihydro / 5,6,7,8-tetrahydro', 'Folate / H₂ folate / H₄ folate'],
        ],
      },
      keyPoints: [
        'Structure (slides 29, 31–32): a substituted pteridine (2-amino-4-hydroxy-pteridine) joined to p-aminobenzoic acid is **pteroic acid**; adding L-glutamic acid gives folic acid (pteroylmonoglutamic acid). Tetrahydrofolic acid is the 5,6,7,8-tetrahydro form. One-carbon units attach at N⁵, N¹⁰ or both; up to **five glutamate** residues can be added as a **poly-γ-glutamate tail** (so it is tetrahydropteroyl polyglutamate).',
        'The reduction (slide 34): folate → (NADPH, dihydrofolate reductase) → dihydrofolate (FH₂) → (NADPH, dihydrofolate reductase) → tetrahydrofolate (FH₄).',
        'The **one-carbon pool** drawing (slide 34): **serine**, **glycine**, histidine, formaldehyde and formate donate to FH₄, forming FH₄–C, which is interconverted between formyl, methylene and methyl; the products are dTMP, serine, purines and B₁₂–CH₃, and FH₄ is regenerated.',
        'Other names for folic acid (slide 31): pteroylmonoglutamic acid, folacin, vitamin B9, *Lactobacillus casei* factor.',
      ],
      notes: [{ kind: 'check', text: 'Slide 31 lists “vitamin B6” among the names of folic acid. Folic acid is vitamin B9; B6 is pyridoxine. Kept as a slip on the slide, not taught as a name for folate.' }],
      sourceRefs: [...a4([25, 28, 32, 33]), ...a4new([28, 29, 30, 31, 32, 33, 34, 35])],
    },
    {
      title: 'The one-carbon pool',
      kind: 'pathway',
      paragraphs: [
        '**Serine** is the **major source** of one-carbon units — the carbon removed when serine becomes glycine. Because serine is made from glucose, **dietary carbohydrate** is a major source of the folate pool (AA4 slides 33, 35).',
        'Methionine, homocysteine, **purines** and thymine depend on one-carbon units from THF (AA4 slide 35).',
      ],
      table: {
        columns: ['Source', 'THF form', 'Used for'],
        rows: [
          ['Formate; tryptophan', 'N¹⁰-Formyl', 'Purine C2'],
          ['Histidine (via formiminoglutamate)', 'N⁵,N¹⁰-Methenyl', 'Purine C8'],
          ['Serine, glycine, formaldehyde', 'N⁵,N¹⁰-Methylene', 'dUMP → dTMP'],
          ['Reduction of N⁵,N¹⁰-methylene-THF', 'N⁵-Methyl', 'Vitamin B12 → methyl-B12'],
        ],
      },
      sourceRefs: [...a4([33, 34, 35, 37]), ...a4new([36, 37, 38, 40, 43, 44, 45])],
      keyPoints: [
        'Slide 44 asks “What are the metabolic roles of folic acid?” and answers with a chart: folate-dependent methionine biosynthesis lowers homocysteine, maintains biological methylations and influences glutathione levels (linked to vascular disease and a redox buffer); folate-dependent methylation of DNA (**CpG methylation**) regulates transcription and gene expression; non-genomic biological methylations are numerous and include biogenic amine synthesis, which implicates folate in **mood disorders**; folate cycles for one-carbon transfers needed in biosynthesis; folate is required for **nucleic acid synthesis** (DNA and RNA), and one mechanism that may be perturbed is **neural tube defects**; folate is required to convert dUMP to dTMP, and a low folate status can make **uracil** be misincorporated into DNA, causing DNA instability that may lead to **cancer**. Food folate feeds the pool.',
        '**Spina bifida** (slide 43) is the **neural tube defect** shown: A spina bifida occulta, B with meningocele, C with meningomyelocele, D with myeloschisis, compared with a normal newborn vertebra, with a cyst on the baby’s back.',
        'Slide 45 reminds that amino acids are also **neurotransmitters**. Proteinogenic: **glutamate**, aspartate and cysteine excitatory; glycine inhibitory. Non-proteinogenic: homocysteine excitatory; GABA, β-**alanine** and taurine inhibitory.',
      ],
      notes: [{ kind: 'check', text: 'The last slides of the 47-slide copy are not part of the lesson: slide 46 is a pair of closing pictures (“Our time here is limited, choose well what to do with it”, “Give Thanks”) and slide 47 is a picture of HDL constituents and functions that has nothing to do with folate; it looks like a leftover from another deck.' }],
    },
    {
      title: 'Sulfonamides and folate disorders',
      kind: 'clinical',
      paragraphs: [
        'Many bacteria make THF via **dihydropteroate**; humans lack these enzymes. **Sulfonamides** competitively bind dihydropteroate synthetase, competing with para-aminobenzoic acid (PABA) — so they are effective antibacterials (AA4 slide 39).',
        'Inborn errors of folate transport and metabolism: hereditary folate malabsorption, **glutamate** formiminotransferase deficiency, methylenetetrahydrofolate reductase deficiency, **methionine** synthase reductase deficiency (cblE) and methionine synthase deficiency (cblG) (AA4 slide 39).',
        'Impaired folate status reduces SAM (**hypomethylated DNA**, high homocysteine), thymidylate (more uracil in DNA) and **purines**, decreasing **DNA synthesis** and cell division — associated with cancer, cardiovascular disease, demyelination, neural tube defects and anaemia (AA4 slide 40; slide 42 in the 47-slide copy).',
      ],
      sourceRefs: [...a4([39, 40]), ...a4new([41, 42, 43, 44, 45, 46, 47])],
    },
  ],
  summary: [
    'Biotin: CO₂. THF: formyl to methyl. SAM: methyl.',
    'DHFR + NADPH: folate → FH₂ → FH₄; units on N⁵/N¹⁰.',
    'Serine → glycine is the main source; used for purines, dTMP, methionine.',
    'Sulfonamides block bacterial dihydropteroate synthetase (PABA analogue).',
  ],
};

// In the order of the lectures (owner, 2026-10-24): AA1 amino acids (1-3), AA2 fate of
// the carbon skeleton (6-7), AA3 transport of ammonia (4-5), AA4 sulfur amino acids
// (8-9). Lesson ids keep their numbers, so learners' progress is unchanged.
export const lessons: Draft[] = [lesson1, lesson2, lesson3, lesson6, lesson7, lesson4, lesson5, lesson8, lesson9].map((lesson) => ({
  ...lesson,
  ...readingExtras[lesson.id],
  interactive: interactive[lesson.id],
}));
