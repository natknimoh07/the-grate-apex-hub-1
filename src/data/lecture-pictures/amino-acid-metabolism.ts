// Amino Acid Metabolism → the lectures' own pictures, shown in the lessons (owner, 2026-12-30: “some lessons keep
// describing images in the slides, please add those images”). Cut from the four 2024 decks into
// public/figures/amino-acid-metabolism/a<deck>-s<slide>.jpg. Left out: photographs of patients (albinism, vitiligo),
// watermarked tables and an advertising poster.
// Merged into SLIDE_PICTURES (data/slide-pictures.ts); see data/lecture-pictures/cardiovascular-physiology.ts.
import type { Illustration } from '@/data/illustrations';

const lesson = (n: number) => `amino-acid-metabolism-${n}`;
/** The deck each file name starts with. */
const LECTURE: Record<string, string> = {
  a1: 'Amino Acid Metabolism',
  a2: 'Fate of the Carbon Skeleton',
  a3: 'Transport of Ammonia',
  a4: 'Sulfur-Containing Amino Acids',
};

const pic = (file: string, slide: number, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/amino-acid-metabolism/${file}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, ${LECTURE[file.split('-')[0]]} (Biochemistry)`,
  sourceUrl: '',
  note,
  slide,
});

/** lesson id → reading-section title → its pictures. */
export const AMINO_ACID_SLIDE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  [lesson(1)]: {
    'The α-amino acid': [
      pic('a1-s4', 4, 966, 772, 'Where amino acids fit among the body’s fuels.',
        'Three foods, three colours: protein (red), carbohydrate (brown) and fat (yellow). Follow the red path first. Amino acids join the nitrogen pool; from there some build tissue protein, some lose their nitrogen as NH₃, which goes to the urea cycle, and their carbon enters at pyruvate, acetyl-CoA or the citric acid cycle. All three fuels meet at acetyl-CoA and end in the electron transport chain, which makes ATP.'),
      pic('a1-s7', 7, 1200, 441, 'The parts of an amino acid, and how two of them join.',
        'Left: one central (α) carbon holds four things: an amino group, a carboxyl group, a hydrogen and the R group. Only R changes from one amino acid to the next. Right: two glycines join. The OH of one carboxyl group and an H of the other’s amino group leave as water, and the C–N link left behind is the peptide bond.'),
      pic('a1-s25', 25, 405, 280, 'Two mirror-image forms of an amino acid, like a left and a right hand.',
        'Both molecules have the same four groups around the central carbon (C): COOH, NH₂, H and R. They are mirror images, and just as a left glove will not fit the right hand, you cannot turn one to lie exactly on the other. These are the L and D forms. Glycine is the exception: its R is also H, so it has no mirror-image form.'),
    ],
    'Charge and the isoelectric point': [
      pic('a1-s23', 23, 985, 667, 'The titration curve of glycine.',
        'Read the curve from bottom to top as base is added. At low pH glycine is a cation (NH₃⁺ and COOH). Around pK₁ (2.34) the carboxyl group gives up its proton; around pK₂ (9.60) the amino group does. The flat, pink parts are where glycine buffers best. Midway, at the pI, it is a zwitterion with no net charge: (2.34 + 9.60) ÷ 2 = 5.97.'),
    ],
    'From amino acids to proteins': [
      pic('a1-s11', 11, 1200, 398, 'A polypeptide chain with its peptide bonds in green.',
        'Follow the backbone from left to right: N, C (carrying R), C (carrying O), then N again. That pattern repeats all along the chain. The green links are the peptide bonds. The R groups stick out from the backbone, pointing to opposite sides in turn, and it is their order that makes one protein different from another.'),
      pic('a1-s14', 14, 940, 590, 'The weak forces between side chains that fold a protein.',
        'The green ribbon is one chain folded back on itself. Pink: non-polar side chains pack together, held by van der Waals forces. Orange: a hydrogen bond between an OH and an oxygen. Blue: an ionic bond between a positive NH₃⁺ and a negative COO⁻. Each force is weak alone, but there are many of them.'),
      pic('a1-s15', 15, 654, 581, 'The same protein folded in two ways: mostly helices (a) and mostly sheets (b).',
        'Coiled ribbons are α-helices; flat red arrows are strands of a β-sheet. In (a) the chain is almost all helix. In (b) part of it has refolded into a sheet of four strands. The order of amino acids has not changed, only the shape, and a protein with the wrong shape may lose its function or cause disease.'),
      pic('a1-s21', 21, 960, 625, 'Crystals of arginine, valine, alanine and lysine under the microscope.',
        'Four pure amino acids, four quite different crystal patterns. They share the same backbone, so the difference comes from the R group, which decides how the molecules pack together. The bright colours come from the way the photographs were lit, not from the amino acids themselves. You do not need to recognise these for an exam.'),
    ],
    'What amino acids do': [
      pic('a1-s26', 26, 1200, 564, 'What an amino acid can be used for.',
        'The amino acid is in the middle, with its R group in green. The four boxes are its jobs: a component of peptides, proteins and phospholipids; a precursor of keto acids, biogenic amines, glucose, nucleotides, haem and creatine; a neurotransmitter (glutamate, aspartate, glycine); and a carrier of NH₂ groups between tissues.'),
      pic('a1-s46', 46, 1129, 900, 'The 21 amino acids that proteins are built from, grouped by side chain.',
        'Four groups: A, electrically charged side chains; B, polar but uncharged; C, special cases (cysteine, selenocysteine, glycine, proline); D, hydrophobic. The blue label is the three-letter code and the red one the single letter. It shows 21, not 20, because it counts selenocysteine. The small numbers are pKa values. Tap the picture to enlarge it.'),
    ],
  },
  [lesson(2)]: {
    'Five classes by R group': [
      pic('a1-s34', 34, 711, 594, 'Class 1: non-polar, aliphatic R groups.',
        'Only the shaded part differs. Go from the smallest R group (glycine, just H) to the larger branched ones (valine, leucine, isoleucine). Methionine has a sulphur in its chain. Proline is the odd one out: its side chain loops back to its own nitrogen and makes a ring. These side chains avoid water, so they are usually found inside a protein.'),
      pic('a1-s35', 35, 604, 423, 'Class 2: aromatic R groups.',
        'Each shaded R group contains a ring. Phenylalanine has a plain benzene ring; tyrosine is the same with an OH added, which is exactly the change phenylalanine hydroxylase makes. Tryptophan has a double ring containing nitrogen, called indole.'),
      pic('a1-s36', 36, 558, 583, 'Class 3: polar, uncharged R groups.',
        'Look for the group that can form hydrogen bonds with water: OH in serine and threonine, SH in cysteine, and an amide (C=O with NH₂) in asparagine and glutamine. None of them carries a charge at body pH. Asparagine and glutamine are the amides of aspartate and glutamate.'),
      pic('a1-s37', 37, 457, 372, 'Class 4: negatively charged R groups.',
        'Both side chains end in a second carboxyl group (COO⁻), which is why these are the acidic amino acids. The only difference is length: glutamate has one more CH₂ than aspartate.'),
      pic('a1-s38', 38, 635, 450, 'Class 5: positively charged R groups.',
        'Find what each side chain ends in: lysine, an amino group (NH₃⁺) on a long chain; arginine, a guanidinium group, with its charge shared among three nitrogens; histidine, an imidazole ring. Histidine is drawn here without its charge, because at body pH only some of its molecules carry one.'),
    ],
    'Essential and non-essential': [
      pic('a1-s41', 41, 1200, 835, 'What makes an amino acid essential.',
        'The four boxes give the lecture’s points: the body does not make them, so food must supply them; the diet may lack them, especially in illness; all are needed at the same time; and if one is missing, even for a while, protein synthesis may stop. The ten names are printed faintly in the background.'),
      pic('a1-s44', 44, 650, 776, 'The twenty amino acids, non-essential on the left and essential on the right.',
        'Blue stars mark the conditionally essential ones. The two blue arrows matter most: methionine makes cysteine, and phenylalanine makes tyrosine. If the one on the right is lacking, the one on the left becomes essential too. Red dots mark those made in larger amounts than protein needs, because they help to excrete NH₄⁺. (“Glycino” on the slide is glycine.)'),
    ],
    'Glucogenic and ketogenic': [
      pic('a1-s49', 49, 1200, 620, 'Where the carbon skeleton of each amino acid enters metabolism.',
        'Green boxes feed pyruvate or the citric acid cycle, so they can become glucose. White boxes feed acetyl-CoA or acetoacetyl-CoA, so they can become ketone bodies. A red star marks an amino acid that does both. Leucine and lysine (spelt “Lycine” on the slide) have no star and are never in a green box: they are purely ketogenic.'),
    ],
  },
  [lesson(3)]: {
    'Digestion and the amino acid pool': [
      pic('a1-s29', 29, 980, 655, 'The amino acid pool: what fills it and what empties it.',
        'The red tub is the pool. It is filled by digested food protein and by the breakdown (decomposition) of body protein. It empties in two directions: back into body protein, or into breakdown, where the nitrogen leaves as ammonia, then urea, and the carbon becomes sugar, fat or energy. Notice the arrows to and from body protein: protein is always being replaced.'),
    ],
    Decarboxylation: [
      pic('a1-s52', 52, 840, 300, 'Histidine loses CO₂ and becomes histamine.',
        'Compare the two molecules. The ring and the NH₂ are unchanged; only the carboxyl group has gone, released as CO₂. That one step turns an amino acid into a biologically active amine. The enzyme is histidine decarboxylase.'),
      pic('a1-s55', 55, 528, 690, 'From tryptophan to serotonin in two steps.',
        'Step 1 adds an OH to the ring: tryptophan hydroxylase, using O₂ and tetrahydrobiopterin, makes 5-hydroxytryptophan. Step 2 removes the carboxyl group: a decarboxylase, using pyridoxal phosphate, makes serotonin. Hydroxylate first, then decarboxylate; dopamine is made from tyrosine in the same order.'),
    ],
    Transamination: [
      pic('a1-s57', 57, 490, 485, 'Aspartate transaminase swaps an amino group for a keto group.',
        'Watch the boxed NH₃⁺. At the top left it belongs to aspartate; at the bottom right it belongs to glutamate. Aspartate, having lost it, becomes oxaloacetate; α-ketoglutarate, having gained it, becomes glutamate. No free ammonia appears. Pyridoxal phosphate (PLP) carries the amino group across, and the reaction runs both ways.'),
      pic('a1-s58', 58, 919, 361, 'The AST reaction written out with full structures.',
        'The NH₂ group is in red. It starts on aspartate and ends on glutamate, and nothing else about the carbon skeletons changes. The pair of arrows shows that the reaction is reversible, so which way it runs depends on how much of each substance there is.'),
    ],
    'Oxidative deamination and transdeamination': [
      pic('a1-s60', 60, 992, 295, 'Glutamate dehydrogenase frees the amino group as ammonium.',
        'Two steps, both by glutamate dehydrogenase. First NAD⁺ or NADP⁺ takes hydrogen away, leaving an imine (C=NH₂⁺, in red). Then water comes in, NH₄⁺ leaves, and a keto group (C=O) takes its place: α-ketoglutarate. Unlike transamination, this reaction does release free ammonium.'),
      pic('a1-s63', 63, 1051, 738, 'Transdeamination: the two reactions joined together.',
        'Start at the top. A transaminase moves the amino group from alanine to α-ketoglutarate, giving pyruvate and glutamate. Then glutamate dehydrogenase takes the amino group off glutamate as NH₃ and gives back α-ketoglutarate, ready for another round. So glutamate is the collecting point through which many amino acids lose their nitrogen.'),
    ],
  },
  [lesson(4)]: {
    'Capturing ammonia': [
      pic('a3-s6', 6, 1200, 654, 'Why the glutamine pool matters in critical illness.',
        'Follow the green arrow outward. Critical illness drains the glutamine pool, and each job glutamine does then suffers: making glutathione, feeding the cells of the gut lining, and supporting immune cells. The small triangles show the direction of change: most fall, while protein catabolism and muscle breakdown rise. The dotted arrows link all of these to a higher risk of death.'),
      pic('a3-s9', 9, 1200, 483, 'The enzymes that put ammonia onto α-ketoglutarate and glutamate.',
        'Read the lower strip from left to right. α-Ketoglutarate takes up one nitrogen to become glutamate, and glutamate takes up a second, using ATP, to become glutamine (glutamine synthetase). The lower arrows run back: glutaminase adds water to glutamine and releases NH₃. Synthetase stores ammonia safely; glutaminase sets it free where it is needed.'),
    ],
    'Glutamine and alanine as carriers': [
      pic('a3-s13', 13, 1200, 632, 'Two safe ways to send nitrogen to the liver.',
        'Three panels: most tissues, liver, muscle. Most tissues load ammonia onto glutamate and send glutamine; in the liver glutaminase releases the NH₄⁺ for urea. Muscle sends alanine instead. In the liver alanine gives up its nitrogen and becomes pyruvate, then glucose, which returns to the muscle: the glucose–alanine cycle.'),
      pic('a3-s20a', 20, 726, 581, 'The glucose–alanine cycle with its cost in ATP.',
        'Start in muscle (right). Glucose gives 2 pyruvate and 2 ATP; ALT adds nitrogen to make 2 alanine, which travel in the blood to the liver. There the nitrogen goes to urea (4 ATP) and the pyruvate is rebuilt into glucose (6 ATP). Muscle gains 2 ATP and the liver spends 10, so the energy cost is moved from muscle to liver.'),
      pic('a3-s20b', 20, 410, 738, 'The same cycle drawn between an arm muscle and the liver.',
        'Two things travel in the blood: alanine down to the liver, glucose back up to the muscle. Alanine aminotransferase works at both ends, in opposite directions: it puts the amino group onto pyruvate in muscle and takes it off again in the liver.'),
    ],
  },
  [lesson(5)]: {
    'Five steps in two compartments': [
      pic('a3-s22', 22, 727, 900, 'The urea cycle, part in the mitochondrial matrix and part in the cytosol.',
        'The grey shape is the matrix. Inside it, NH₄⁺ and bicarbonate become carbamoyl phosphate (2 ATP), which joins ornithine to make citrulline. Citrulline leaves; in the cytosol aspartate adds the second nitrogen, fumarate is released, and arginase splits off urea and gives back ornithine. The circled numbers follow the four steps of the cycle itself; carbamoyl phosphate comes before them.'),
      pic('a3-s23', 23, 640, 725, 'From an amino acid to urea in the urine.',
        'Follow the numbers. (1) In the liver the amino group is removed from the amino acid. (2) It becomes ammonia. (3) Ammonia and CO₂ are combined into urea. (4) Urea travels in the blood to the kidney, which passes it to the bladder. So urea is made in the liver and only excreted by the kidney; that is why kidney failure raises blood urea.'),
      pic('a3-s30', 30, 805, 809, 'The five enzymes of the urea cycle, numbered in order.',
        '(1) carbamoyl phosphate synthetase, (2) ornithine transcarbamoylase, (3) argininosuccinate synthase, (4) argininosuccinate lyase, (5) arginase. In pink, aspartate enters and fumarate leaves. At the bottom, water is added, urea is released and ornithine is ready again. (“Agrinine” on the slide is arginine.)'),
    ],
    'Link to the citric acid cycle': [
      pic('a3-s28', 28, 980, 310, 'The urea cycle and the citric acid cycle linked like the wheels of a bicycle.',
        'Red wheel: the urea cycle. Blue wheel: the route from fumarate back to aspartate. Argininosuccinate, in the middle, belongs to both. When it is split, arginine stays in the red wheel and fumarate goes to the blue one, becoming malate, oxaloacetate and then aspartate (with nitrogen from glutamate). That aspartate returns with the second nitrogen for urea.'),
    ],
    'Inherited defects': [
      pic('a3-s35', 35, 625, 477, 'Where each inherited defect blocks the urea cycle.',
        'Each pair of red lines is a block, and what stands before it builds up. Before citrulline: CPS I deficiency (type I) and OTC deficiency (type II), which is X-linked, the commonest, and raises orotic acid. Then argininosuccinate synthetase deficiency, with high citrulline; argininosuccinate lyase deficiency; and arginase deficiency. The arrows show NH₄⁺, glutamine and alanine rising, above all in types I and II.'),
      pic('a3-s39', 39, 737, 465, 'Causes of azotaemia, grouped by where the problem lies.',
        'The drawing gives you the order: before the kidney (prerenal), in the kidney (renal), after it (postrenal). Prerenal causes reduce the blood reaching the kidney, or load the blood with extra protein, as in bleeding into the gut. Renal causes damage the kidney itself. Postrenal causes block the way out. Here urea is made normally but not cleared, the opposite of a urea cycle defect.'),
    ],
  },
  [lesson(6)]: {
    'Branched-chain amino acids': [
      pic('a2-s8', 8, 696, 520, 'Leucine, isoleucine and valine share their first two enzymes.',
        'Read each column downwards. The two boxes across all three columns are the shared steps: one aminotransferase, then one dehydrogenase complex. After that they part. Leucine ends as acetoacetate and acetyl-CoA (ketogenic), valine as succinyl-CoA (glucogenic), and isoleucine as both. One faulty shared enzyme therefore affects all three.'),
      pic('a2-s13', 13, 975, 781, 'The breakdown of leucine in muscle and liver.',
        'Follow the thick arrows. Leucine loses its amino group in muscle and becomes KIC; the liver then oxidises KIC to isovaleryl-CoA and, on the right, step by step to HMG-CoA, which splits into acetyl-CoA and acetoacetate. The path on the left is a small side route to HMB. Notice that one carboxylase on the main route needs biotin.'),
      pic('a2-s15', 15, 1060, 750, 'The step that is blocked in maple syrup urine disease.',
        'Valine, isoleucine and leucine (left) become their α-keto acids (middle), and then their acyl-CoA derivatives (right). The red cross is on the second enzyme, the branched-chain α-keto acid dehydrogenase complex. With it blocked, the three amino acids and their keto acids pile up; the keto acids give the urine its sweet, burnt-sugar smell.'),
    ],
    Phenylketonuria: [
      pic('a2-s19', 19, 488, 600, 'How phenylketonuria is inherited.',
        'P is the normal gene and p the faulty one. Both parents are Pp: healthy carriers. Follow the arrows to the four possible children: PP is normal, two are carriers (pP, Pp), and pp has PKU. So each pregnancy has a 1 in 4 chance of an affected child, and that chance is the same every time.'),
      pic('a2-s20', 20, 912, 690, 'Phenylalanine hydroxylase and the cofactor it depends on.',
        'The red box is the enzyme. It turns phenylalanine into tyrosine with O₂, and uses up tetrahydrobiopterin (BH₄) as it does so. The loop below remakes BH₄, and dihydropteridine reductase is needed for that. So phenylalanine can build up in two ways: the enzyme itself fails, or its cofactor is not regenerated.'),
    ],
  },
  [lesson(7)]: {
    'Fates of tyrosine': [
      pic('a2-s25', 25, 565, 750, 'Two kinds of melanin made from tyrosine.',
        'Tyrosinase takes tyrosine and DOPA to dopaquinone, and there the path divides. Straight down it gives eumelanins, the brown and black pigments. If cysteine joins (the arrow to the right) it gives pheomelanins, the red and yellow ones. Both branches need tyrosinase, so without it neither pigment is made.'),
      pic('a2-s32', 32, 1200, 340, 'The breakdown of tyrosine to fumarate and acetoacetate.',
        'Follow the arrows round. Tyrosine loses its amino group, becomes homogentisate, and the ring is then opened to give maleylacetoacetate. The last products are fumarate (glucogenic) and acetoacetate (ketogenic), which is why tyrosine is both. Remember homogentisate dioxygenase, the enzyme on the right: it is the one missing in alkaptonuria.'),
      pic('a2-s40', 40, 1010, 480, 'From tyrosine to melanin through DOPA.',
        'Hydroxylation adds a second OH to the ring, giving DOPA. Tyrosinase then oxidises the two OH groups to C=O groups, giving dopaquinone. Dopaquinone is reactive: it goes on through coloured intermediates and links into melanin, a large black polymer.'),
      pic('a2-s41', 41, 786, 393, 'Black hens, an example of very heavy melanin pigmentation.',
        'The lecture uses these birds to show what melanin does. Their feathers, skin and combs are all black because they make far more melanin than other hens. Compare this with albinism, where the same pathway makes little or none.'),
      pic('a2-s48', 48, 1200, 470, 'From phenylalanine to adrenaline.',
        'Read the top row from left to right, then the bottom row from right to left. Phenylalanine → tyrosine → DOPA → dopamine → noradrenaline → adrenaline. The cofactors are worth learning: tetrahydrobiopterin for the two hydroxylases, vitamin C (ascorbate) for dopamine to noradrenaline, and SAM for the methyl group that makes adrenaline.'),
    ],
    'Disorders of tyrosine metabolism': [
      pic('a2-s37', 37, 792, 565, 'One pathway, two diseases: PKU and albinism.',
        'Each number on the arrows matches an enzyme in the grey box. A block at 1 (phenylalanine hydroxylase) is PKU. A block at 4 (tyrosinase) is albinism. Notice that DOPA has two exits: enzyme 3 makes dopamine and enzyme 4 makes melanin. That is why a person with albinism still makes dopamine.'),
    ],
    Tryptophan: [
      pic('a2-s49', 49, 1130, 370, 'Tryptophan becomes serotonin.',
        'The red box marks the indole ring, the double ring that identifies tryptophan. Tryptophan hydroxylase adds an OH to it, and a decarboxylase then removes CO₂. The product, 5-hydroxytryptamine (5-HT), is serotonin; its chemical name tells you both changes.'),
      pic('a2-s51', 51, 1180, 310, 'Serotonin becomes melatonin.',
        'Compare the two ends of the molecule. On the left, OH has become OCH₃ (a methyl group added). On the right, NH₂ has become NHCOCH₃ (an acetyl group added). Those are the two steps that turn serotonin into melatonin, the hormone that helps to set the sleep–wake rhythm.'),
      pic('a2-s52', 52, 990, 520, 'Tryptophan can also become niacin and then NAD.',
        'In several steps the double ring is opened and rebuilt as the single ring of nicotinic acid (niacin), which is used to make NAD. So a diet with enough tryptophan supplies part of the niacin the body needs.'),
    ],
    'Histidine, serine and glycine': [
      pic('a2-s42', 42, 859, 276, 'The breakdown of histidine to glutamate.',
        'Read from right to left. Three reactions open the ring of histidine and give N-formiminoglutamate (FIGLU). Tetrahydrofolate then takes away the formimino group, a one-carbon unit, and glutamate is left. If folate is lacking this last step slows down and FIGLU appears in the urine.'),
      pic('a2-s53', 53, 1010, 600, 'Serine is made from an intermediate of glycolysis.',
        '3-Phosphoglycerate leaves glycolysis and goes through three steps: oxidised (NAD⁺ → NADH), given an amino group by glutamate, then freed of its phosphate. The red arrow is the control: serine inhibits the first enzyme, so production slows when there is enough. This is feedback inhibition.'),
      pic('a2-s54', 54, 1090, 680, 'Serine becomes glycine and gives a carbon to folate.',
        'Follow the red boxes. The CH₂ of serine’s side chain moves onto tetrahydrofolate, giving N⁵,N¹⁰-methylene-FH₄; what is left of serine is glycine. The enzyme, serine hydroxymethyltransferase, needs PLP. The carbon that folate now carries is used to make purines and thymine.'),
    ],
  },
  [lesson(8)]: {
    Methionine: [
      pic('a4-s8', 8, 1024, 900, 'Methionine metabolism: the cycle, and the way out to cysteine and taurine.',
        'Go down the middle: methionine → SAM → SAH → homocysteine. Here the path divides. Homocysteine can go back up to methionine, helped by betaine (left) or by 5-methyl-THF (right). Or it can go down, joining serine to make cystathionine, then cysteine, and at last taurine. The numbers 1 to 9 stand for the enzymes named in the notes of this section.'),
      pic('a4-s9', 9, 717, 540, 'The methionine cycle and the transsulfuration pathway.',
        'CBS is cystathionine β-synthase: it joins homocysteine to serine, and this step is irreversible. Below it, cystathionine is split into cysteine and α-ketobutyrate. Cysteine then has three fates along the bottom: glutathione, hydrogen sulphide (H₂S) and taurine.'),
      pic('a4-s6a', 6, 640, 335, 'Three forms of spina bifida.',
        'From left to right the defect becomes more serious. Occulta: the bone has not closed, but nothing bulges out. Meningocele: the coverings bulge out as a sac of fluid. Myelomeningocele: the spinal cord and nerves lie in the sac as well. The lecture shows it because poor folate and methionine metabolism is linked to neural tube defects.'),
      pic('a4-s6b', 6, 869, 558, 'Healthy brain tissue compared with Alzheimer’s disease.',
        'The dotted line divides the brain: healthy on the left, Alzheimer’s on the right, where the tissue has shrunk (atrophy). The labels name what is seen: amyloid beta plaques outside the nerve cells, neurofibrillary tangles inside them, loss of synapses, and inflamed support cells. The left edge of the picture is cut off on the slide.'),
    ],
    Cysteine: [
      pic('a4-s14', 14, 880, 890, 'The many routes of sulphur, from methionine to sulphate.',
        'Find cysteine in the middle. To its left is the oxidative route, to taurine and sulphate; to its right is the non-oxidative route, to H₂S and thiosulphate; above it is glutathione. Check two labels. The enzyme from homocysteine to cystathionine is printed CSE, but it is CBS (as on slide 9). And the part bracketed as the transsulfuration pathway is the methionine cycle.'),
      pic('a4-s19', 19, 1200, 254, 'Cysteine is broken down to pyruvate.',
        'Follow the sulphur (S) at the bottom of each molecule. O₂ first oxidises SH to SO₂⁻. A transaminase then replaces the amino group with C=O, using α-ketoglutarate and PLP. Last, the sulphur falls off as SO₂ without an enzyme, leaving pyruvate. So cysteine is glucogenic.'),
      pic('a4-s22', 22, 1080, 550, 'Step-by-step oxidation of cysteine, and how taurine is made.',
        'Along the top, each [Ox] adds an oxygen to the sulphur (green): sulfenic, sulfinic, then sulfonic acid. The two arrows downwards remove CO₂. Taurine can therefore be reached by two routes: through hypotaurine, or through cysteic acid.'),
    ],
  },
  [lesson(9)]: {
    'Three carriers': [
      pic('a4-s27', 27, 1030, 730, 'Biotin, the carrier of CO₂.',
        'Top: biotin is joined to its enzyme through a lysine, on a long flexible arm. Bottom: ATP is spent to load bicarbonate onto biotin, giving carboxybiotin. The arm then hands the CO₂ over, here to pyruvate (in its enol form), which becomes oxaloacetate. This is pyruvate carboxylase, the first step of gluconeogenesis.'),
    ],
    Tetrahydrofolate: [
      pic('a4-s31', 31, 1020, 590, 'The three parts of tetrahydrofolate, and where the carbon is carried.',
        'The brackets divide the molecule: a pteridine ring, p-aminobenzoic acid (PABA) and glutamate. The two arrows point to N⁵ and N¹⁰, the nitrogens that hold the one-carbon unit, separately or as a bridge between them. In cells several glutamates may be attached at the right-hand end.'),
      pic('a4-s34b', 34, 508, 780, 'Folate is reduced twice to become tetrahydrofolate.',
        'Look at the hydrogens in yellow boxes. Folate has none; dihydrofolate has gained two, on positions 7 and 8; tetrahydrofolate has gained two more, on 5 and 6. One enzyme, dihydrofolate reductase, does both steps with NADPH. Drugs that block it, such as methotrexate, stop the active form being made.'),
      pic('a4-s34a', 34, 582, 760, 'Where one-carbon units come from and where they go.',
        'Three coloured boxes, read downwards. Sources: serine, glycine, histidine, formaldehyde and formate give a carbon to FH₄. The pool: the carbon is held as formyl, methylene or methyl. Products: dTMP, serine, purines and methyl-B₁₂. Notice that methylene to methyl has a one-way arrow. FH₄ then goes back to collect another carbon.'),
    ],
    'The one-carbon pool': [
      pic('a4-s44', 44, 1070, 803, 'What folate does, and what goes wrong without it.',
        'Start at the yellow folate cycle in the middle, fed by food folate. Its arrows lead to DNA and RNA synthesis (important for closing the neural tube), to turning dUMP into dTMP (if this fails, uracil is put into DNA and it becomes unstable), and to methionine, which keeps homocysteine low and supplies methyl groups for DNA and for brain chemistry.'),
    ],
    'Sulfonamides and folate disorders': [
      pic('a4-s39', 39, 548, 875, 'Where sulfonamides and trimethoprim stop bacteria making folate.',
        'The yellow boxes are the two drugs, blocking one pathway in two places. Sulfonamides look like PABA and compete with it at an early step. Trimethoprim blocks the reductase that makes the active form. Without tetrahydrofolic acid the bacterium cannot make thymidine, purines or methionine. We take folate ready-made in food, so sulfonamides do not starve our cells of it.'),
    ],
  },
};
