import { fact, type PastFactsByLesson, type PastSkips } from '@/data/past-facts/types';

export const BIOCHEMISTRY_FACTS: PastFactsByLesson = {
  // ── Collagen ──────────────────────────────────────────────
  'collagen-synthesis-2': [
    fact('1673f2 65a211', 'The collagen molecule is called tropocollagen. It is made of three polypeptide chains, not four, wound together into one rope-like triple helix.'),
    fact('0e8244', 'Each of the three chains is itself a left-handed helix with three amino acid residues per turn (not six), and the three chains twist round one another to the right.'),
    fact('24b8cf', 'Type I collagen is built from two α1(I) chains and one α2(I) chain, written [α1(I)]₂α2(I). A molecule of three identical α1(I) chains, [α1(I)]₃, is not the usual type I collagen.'),
    fact('ca0d84 c2eb4c 317498', 'Glycine, the smallest amino acid, occupies every third place (Gly-X-Y). With only a hydrogen as its side chain it lets the three chains come very close together in the middle of the triple helix, and it widens the range of shapes the chain can fold into. It has nothing to do with fitting proline rings into the helix; those sit on the outside.'),
  ],
  'collagen-synthesis-3': [
    fact('9bb3ac 35a40a 4a89b5', 'Lysyl hydroxylase has Fe²⁺ at its active site (with vitamin C, oxygen and α-ketoglutarate, like prolyl hydroxylase). It works on the new chain before the triple helix forms, and the lysines it modifies sit in the Y position of the Gly-X-Y repeat, so they lie on the carboxyl side of a glycine.'),
    fact('3a3471 d765e3', 'Lysyl oxidase, a copper enzyme, acts on the ε-amino groups of lysine and hydroxylysine in the collagen outside the cell and turns them into aldehydes that form the covalent cross-links. Lysyl hydroxylase is not part of cross-linking: it only modifies lysine earlier, inside the cell.'),
  ],
  'collagen-synthesis-4': [
    fact('dc33e5', 'Collagen is not made entirely outside the cell. The chains are made and modified inside the cell as procollagen, secreted, and only then trimmed and cross-linked in the matrix.'),
    fact('07e775', 'The propeptides at the two ends of procollagen have a different amino acid sequence from the rest of the chain: they do not have the repeating Gly-X-Y pattern. The C-terminal propeptide helps the three chains find each other and line up.'),
    fact('1ca783', 'The procollagen peptidases (an N-peptidase, ADAMTS-2, and a C-peptidase, BMP-1) are metalloproteases, but they are not matrix metalloproteases like the collagenases.'),
    fact('151ce5', 'Without a working N-procollagen peptidase, procollagen builds up in the skin because its propeptides are not removed. This is the cause of one form of Ehlers–Danlos syndrome.'),
    fact('dcadd0 6e4058', 'Human collagenase (a matrix metalloprotease) cuts the triple helix at one specific site, giving a three-quarter and a one-quarter fragment that other proteases then break down. Collagenase from the bacterium Clostridium histolyticum is different: it cuts collagen at more than 200 sites.'),
  ],

  // ── Haem ──────────────────────────────────────────────────
  'heme-metabolism-2': [
    fact('7f5d21 809be8 eb0fd7', 'Four molecules of porphobilinogen are joined head to tail into a straight chain of four pyrroles (a polypyrryl methane, hydroxymethylbilane) by uroporphyrinogen I synthase. UPG III co-synthase then closes the ring in the way that makes uroporphyrinogen III, the isomer used for haem.'),
  ],
  'heme-metabolism-3': [
    fact('a267bc 7751a0', 'Coproporphyrinogen III oxidase turns coproporphyrinogen III into protoporphyrinogen. It is not the classic target of lead: lead mainly blocks ALA dehydratase and ferrochelatase.'),
  ],

  // ── Immunology ────────────────────────────────────────────
  'immunology-4': [
    fact('0a04ff', 'Neutrophil defensins are small peptide antibiotics stored in the neutrophils’ granules; they kill microbes by punching holes in their membranes.'),
  ],
  'immunology-7': [
    fact('5816bd', 'In serum electrophoresis albumin runs furthest towards the positive electrode, because it is the most negatively charged and the smallest of the main proteins. Globulins follow in the order α1, α2, β, γ, and the antibodies (immunoglobulins) are mostly in the slow γ region.'),
  ],

  // ── Oxygen carriers ───────────────────────────────────────
  'oxygen-carriers-2': [
    fact('de1405 5669bf', 'Haemoglobin and myoglobin can bind oxygen only while the haem iron is ferrous (Fe²⁺). Iron in the +3 (ferric) state, as in methaemoglobin, cannot bind oxygen, so the site does not work properly.'),
    fact('791ea1 167dc8', 'Oxygen binds to the iron atom of haem. Carbon monoxide binds the haem iron too, but carbon dioxide does not: it is carried by attaching to the N-terminal amino groups of the globin chains (carbamino groups).'),
  ],
  'oxygen-carriers-4': [
    fact('1c7477', 'In foetal haemoglobin the residue at position 143 of the γ chain is serine, where adult β chains have histidine. That histidine helps hold 2,3-BPG, so HbF binds 2,3-BPG less and has a higher oxygen affinity.'),
    fact('81ee25 b1fe3b 682768 854ed5 098978', 'The vicious cycle of sickling: deoxygenated HbS polymerises and distorts the red cell; the stiff cells block small vessels; blocked vessels cause local hypoxaemia; and the lower oxygen makes more HbS polymerise, so more cells sickle. Haemolysis is a result of sickling, not a step in the cycle.'),
    fact('0233bc', 'Sickling is reversible at first: when a sickled cell is oxygenated again the HbS fibres dissolve. After many cycles some cells are damaged for good and stay sickled.'),
    fact('cc3ba2 cda49c a864da 1e5258 e22fc1', 'Anti-sickling oligopeptides are synthetic peptides whose sequence matches the carboxyl-terminal region of the βS chain. They copy the “sticky patch” (not the complementary site) and so inhibit the gelation of HbS in a stereo-specific way. They stop new fibres forming; they do not dissolve fibres already formed.'),
    fact('9eff89 d6f5c0', 'Cyanate (an isocyanic acid derivative) enters red cells and permanently carbamoylates the α-amino groups of haemoglobin. This raises the oxygen affinity of HbS, so less of it is in the deoxy form that polymerises.'),
    fact('59b856', 'Oxygen, intravenous fluids and pain relief are the usual supportive care in a sickle-cell crisis. New approaches to treatment aim at the disease itself, such as anti-sickling agents, drugs that raise foetal haemoglobin, and gene or marrow-based cures.'),
  ],

  // ── Hormones ──────────────────────────────────────────────
  'hormones-endocrine-biochemistry-1': [
    fact('3c0f7d', 'Specificity depends on the receptor: steroid hormones also show it, because they pass into the cell and bind receptors inside it that are specific to each steroid.'),
    fact('0aa16f 91f55d', 'The hypothalamus makes releasing hormones, among them gonadotropin releasing hormone (GnRH) and corticotropin releasing factor (CRF or CRH).'),
    fact('e659d4 02495a', 'The targets of luteinising hormone are the cells of the ovarian follicle (the theca cells make androgens, and the LH surge triggers ovulation) and the corpus luteum. This is true whoever the woman is: in polycystic ovary syndrome ovulation is rare and irregular, but any corpus luteum that forms still responds to LH.'),
  ],
  'hormones-endocrine-biochemistry-2': [
    fact('b25f57', 'Prolactin is a protein hormone made in the anterior pituitary. It is not a fatty-acid derivative, and it does not come from the adrenal cortex, whose hormones are steroids.'),
  ],
  'hormones-endocrine-biochemistry-3': [
    fact('f93011', 'Growth hormone releasing hormone (GHRH) is controlled by negative feedback from growth hormone and IGF-1, not from ACTH.'),
    fact('93003c', 'Growth hormone from the anterior pituitary stimulates protein synthesis directly in tissues, and also indirectly through IGF-1 made in the liver.'),
  ],

  // ── Amino acids ───────────────────────────────────────────
  'amino-acid-metabolism-1': [
    fact('dc613f 1d955d', 'Proline breaks α-helices because its side chain is joined back onto its own nitrogen as a ring. The ring fixes the bond angle, giving a rigid kink, and the nitrogen has no hydrogen left to hydrogen-bond to the next turn.'),
    fact('4b345c a32718 bfd071', 'Proteins contain only the 20 standard L-α-amino acids. β-Alanine (the amino group is on the β carbon) is not found in proteins; it is part of molecules such as coenzyme A and carnosine.'),
  ],
  'amino-acid-metabolism-2': [
    fact('072f95', 'The aromatic amino acids are phenylalanine, tyrosine and tryptophan (histidine is sometimes counted). Serine, with a small hydroxylated side chain, is not aromatic.'),
    fact('15861c', 'Leucine has an isobutyl side chain, (CH₃)₂–CH–CH₂–, which is branched and hydrophobic.'),
  ],
  'amino-acid-metabolism-3': [
    fact('eff27d', 'Glutamate dehydrogenase sits at an important junction of carbon and nitrogen metabolism: it links glutamate with α-ketoglutarate (the citric acid cycle) and ammonia.'),
    fact('725d67', 'GABA is made from glutamate by glutamate decarboxylase, which needs pyridoxal phosphate, the active form of vitamin B6 (pyridoxine). Without enough pyridoxine a newborn makes too little GABA, and convulsions follow.'),
  ],
  'amino-acid-metabolism-7': [
    fact('0862ef', 'Histamine is made from histidine by decarboxylation. It widens arterioles (redness) and makes venules leaky (swelling, oedema).'),
    fact('128ea3', 'Serotonin (5-hydroxytryptamine) is made from tryptophan: first it is hydroxylated, then decarboxylated.'),
  ],
  'amino-acid-metabolism-8': [
    fact('bddff0', 'Cysteine is not an essential amino acid in adults, because the body can make it from methionine (which gives the sulfur) and serine.'),
  ],

  // ── Cholesterol and lipoproteins ──────────────────────────
  'cholesterol-and-bile-biosynthesis-4': [
    fact('1697e4', 'The Friedewald equation estimates LDL cholesterol as total cholesterol − HDL cholesterol − triglyceride/2.2 (in mmol/L). It is widely used and fairly accurate, but it leaves out some factors, such as very high triglycerides, which make it less reliable.'),
    fact('b62c81', 'The clinical importance of apolipoproteins is that they are recognised by receptors on cells (apoB-100 and apoE for the LDL receptor), and they also activate enzymes (apoC-II for lipoprotein lipase).'),
    fact('de0763 9a0646 adef5a', 'Hypercholesterolaemia is associated with endothelial dysfunction, and may present with cardiac events such as angina or heart attack. A cholesterol below 3.5 mmol/L is low, so it is the one thing that would not be expected.'),
    fact('8c85fc', 'Xanthomas are deposits of cholesterol esters in the skin and tendons, taken up by macrophages.'),
    fact('32229b', 'Type III hyperlipidaemia is caused by a defect in apoprotein E. The remnants of chylomicrons and VLDL cannot be cleared by the liver, so both cholesterol and triglyceride rise in the serum.'),
    fact('16e508 9d7051', 'Excess VLDL (and chylomicrons) raises the risk of atherosclerosis and endothelial dysfunction. Very high triglycerides can also cause pancreatitis: the chylomicrons block capillaries, leading to ischaemia and local acidosis.'),
    fact('0f73b2', 'Phenotyping of lipid disorders names the pattern of lipoproteins that is raised; it does not show the cause. Apheresis, which removes LDL from the blood, can treat severe hypercholesterolaemia.'),
    fact('42190d', 'Coronary artery disease is multifactorial: several risk factors act together (lipids, smoking, blood pressure, diabetes, age and genes). The narrowing of a coronary artery by an atherosclerotic plaque is what happens, not the reason that many factors are involved.'),
  ],
  'cholesterol-and-bile-biosynthesis-5': [
    fact('c8109e', 'Pale stools suggest obstructive jaundice: when bile cannot reach the gut, the pigments that colour the stool are missing.'),
  ],
};

export const BIOCHEMISTRY_SKIPS: PastSkips = {
  ee2fb3: 'The question is too vague to teach (the answer “all of the above” does not name a disease).',
};
