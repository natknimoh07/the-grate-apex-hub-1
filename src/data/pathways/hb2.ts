import type { Pathway } from './types';

// The HB2 Biochemistry pathways, from the lessons named in `lessons` (data/topics/<topic>/).

const heme: Pathway = {
  id: 'heme',
  name: 'Haem synthesis',
  lessons: ['heme-metabolism-2', 'heme-metabolism-3', 'heme-metabolism-4', 'heme-metabolism-5'],
  intro: 'Eight enzymes build haem from glycine and succinyl-CoA. The first and the last three work in the mitochondria, the middle four in the cytosol. A block early on lets ALA and PBG pile up, which hurt nerves. A block later lets porphyrins pile up, which react to light in the skin.',
  start: 'Glycine + succinyl-CoA',
  steps: [
    { enzyme: 'ALA synthase', to: 'δ-Aminolevulinic acid (ALA)', where: 'Mitochondria', does: 'The committed step. It needs vitamin B₆ (pyridoxal phosphate), and haem holds it down.', block: { name: 'Vitamin B₆ deficiency', signs: ['Anaemia, with no ALA, PBG or porphyrin piling up'], why: 'ALA synthase needs vitamin B₆ as its cofactor. The pathway stops before its first product, so there is too little haem but nothing toxic builds up.' } },
    { enzyme: 'ALA dehydratase (PBG synthase)', to: 'Porphobilinogen (PBG)', where: 'Cytosol', does: 'Joins two ALA. The only enzyme here that needs a metal, zinc.', block: { name: 'Lead poisoning (and the very rare ALA dehydratase porphyria)', up: ['Zinc protoporphyrin in red cells (lead also blocks the last enzyme)'], signs: ['Anaemia, abdominal pain and nerve damage in someone exposed to a heavy metal'], test: 'Urinary ALA is high, but PBG is not.', why: 'Lead takes zinc’s place in ALA dehydratase, so ALA piles up. ALA resembles the brain’s transmitter GABA, which may explain the nerve signs. Lead also blocks ferrochelatase, so protoporphyrin collects in red cells with zinc in it.' } },
    { enzyme: 'PBG deaminase', to: 'Hydroxymethylbilane', where: 'Cytosol', does: 'Joins four PBG into an open chain.', block: { name: 'Acute intermittent porphyria', up: ['δ-Aminolevulinic acid (ALA)'], signs: ['Attacks of severe abdominal pain, vomiting and confusion, set off by a drug, alcohol or fasting, with normal skin'], test: 'Urinary ALA and PBG are both high; the urine may darken on standing.', why: 'ALA and PBG are not light-sensitive, so the skin is spared and the nerves suffer. Hemin and glucose treat an attack because both reduce ALA synthase.' } },
    { enzyme: 'Uroporphyrinogen III cosynthase', to: 'Uroporphyrinogen III', where: 'Cytosol', does: 'Closes the ring the right way round. Without it the ring closes into the useless type I isomer.', block: { name: 'Congenital erythropoietic porphyria', up: ['Type I porphyrin isomers'], signs: ['Severe sensitivity to light, with type I porphyrin isomers in the urine'], why: 'Hydroxymethylbilane still closes by itself, but into the type I isomer. That cannot become haem, so it builds up, reaches the skin and reacts to light.' } },
    { enzyme: 'Uroporphyrinogen decarboxylase', to: 'Coproporphyrinogen III', where: 'Cytosol', block: { name: 'Porphyria cutanea tarda', signs: ['An adult with blisters, fragile skin and scars on the backs of the hands, and no abdominal attacks'], test: 'Uroporphyrin is high in the urine.', why: 'Uroporphyrinogen collects in the skin and is oxidised to porphyrin, which absorbs light and makes oxygen radicals. Alcohol, liver disease and excess iron can bring it on.' } },
    { enzyme: 'Coproporphyrinogen oxidase', to: 'Protoporphyrinogen IX', where: 'Mitochondria', block: { name: 'Hereditary coproporphyria', signs: ['Abdominal and nerve attacks together with skin signs, with coproporphyrin the highest porphyrin'], why: 'This block is late enough for porphyrins to reach the skin, yet can still give the nerve attacks of the early blocks.' } },
    { enzyme: 'Protoporphyrinogen oxidase', to: 'Protoporphyrin IX', where: 'Mitochondria', block: { name: 'Variegate porphyria', signs: ['Abdominal and nerve attacks together with skin signs, with protoporphyrinogen piling up'], why: 'Like hereditary coproporphyria it can give both kinds of sign. The substance that piles up tells the two apart.' } },
    { enzyme: 'Ferrochelatase', to: 'Haem', where: 'Mitochondria', does: 'Puts Fe²⁺ into the finished ring.', block: { name: 'Erythropoietic protoporphyria', signs: ['Skin that reacts to sunlight, with protoporphyrin high in the red cells'], why: 'The ring is complete but iron cannot be put in, so protoporphyrin IX collects in red cells.' } },
  ],
  signals: [
    { id: 'haem', label: 'Plenty of haem (or hemin given as treatment)', effect: 'slower', acts: 'ALA synthase', why: 'Haem holds down ALA synthase, the committed step. That is why hemin calms an attack of acute intermittent porphyria: less ALA and PBG are made.' },
    { id: 'short', label: 'Haem runs short because a later step is blocked', effect: 'faster', acts: 'ALA synthase', why: 'With less haem the brake on ALA synthase comes off, so even more ALA is pushed towards the block. This is why ALA rises so high in lead poisoning.' },
  ],
  note: 'Early block (ALA, PBG): nerves and abdomen. Late block (porphyrins): skin. Hereditary coproporphyria and variegate porphyria can give both.',
};

const urea: Pathway = {
  id: 'urea',
  name: 'The urea cycle',
  lessons: ['amino-acid-metabolism-5'],
  intro: 'The liver turns toxic ammonia into urea in five steps: two in the mitochondria, three in the cytosol. A block anywhere lets ammonia rise. What else is in the blood and urine tells you where the block is.',
  per: 'one urea',
  loop: { from: 1, back: 'Ornithine goes back in' },
  start: 'Ammonia (NH₄⁺)',
  steps: [
    { enzyme: 'Carbamoyl phosphate synthetase I', to: 'Carbamoyl phosphate', energy: { ATP: -2 }, where: 'Mitochondria', does: 'Uses 2 ATP and works only when N-acetylglutamate activates it. The main control point.', block: { name: 'Hyperammonaemia type I (or no N-acetylglutamate to activate the enzyme)', signs: ['A newborn who becomes sleepy, feeds poorly and cannot keep warm; citrulline is low and there is no orotic acid in the urine'], test: 'Very high plasma ammonia with no metabolic acidosis.', why: 'Carbamoyl phosphate is never made, so there is none to spill over into orotic acid. A missing N-acetylglutamate synthase looks the same, because the enzyme has no activator.' } },
    { enzyme: 'Ornithine transcarbamoylase', to: 'Citrulline', where: 'Mitochondria', block: { name: 'Hyperammonaemia type II (X-linked)', up: ['Ammonia (NH₄⁺)', 'Orotic acid'], signs: ['A baby boy with very high ammonia and orotic acid in the urine; an uncle on his mother’s side died as a newborn'], why: 'Carbamoyl phosphate piles up and spills into pyrimidine synthesis, where it becomes orotic acid. This is the X-linked one, so boys are worst affected.' } },
    { enzyme: 'Argininosuccinate synthetase', to: 'Argininosuccinate', energy: { ATP: -2 }, where: 'Cytosol', does: 'Adds aspartate, which brings the second nitrogen. ATP goes to AMP, so it costs 2 ATP.', block: { name: 'Citrullinaemia type I', up: ['Ammonia (NH₄⁺)'], signs: ['High ammonia with a large amount of citrulline in the urine'], why: 'Citrulline is made but cannot be joined to aspartate, so it is excreted.' } },
    { enzyme: 'Argininosuccinate lyase', to: 'Arginine', where: 'Cytosol', does: 'Also releases fumarate, the link to the citric acid cycle.', block: { name: 'Argininosuccinic aciduria', up: ['Ammonia (NH₄⁺)'], signs: ['High ammonia with argininosuccinate in the urine'], why: 'The two nitrogens are already joined but cannot be split into arginine and fumarate.' } },
    { enzyme: 'Arginase', to: 'Urea (+ ornithine)', where: 'Cytosol', does: 'Ornithine goes back into the mitochondria for the next turn.', block: { name: 'Hyperargininaemia', up: ['Ammonia (NH₄⁺)'], signs: ['High arginine in the blood'], why: 'Arginine is made but cannot be cut, so urea and ornithine are not released.' } },
  ],
  signals: [
    { id: 'protein', label: 'A high-protein diet', effect: 'faster', acts: 'Carbamoyl phosphate synthetase I', why: 'High protein intake raises glutamate and N-acetylglutamate, the activator the first enzyme cannot work without. Over days the liver also makes more of the cycle’s enzymes.' },
    { id: 'fast', label: 'Fasting, with muscle protein being broken down', effect: 'faster', acts: 'Carbamoyl phosphate synthetase I', why: 'The amino acids are burned or made into glucose and their nitrogen must be got rid of, so the liver makes more urea cycle enzymes.' },
  ],
  note: 'High ammonia without acidosis points to the urea cycle. Then ask what else is high: orotic acid, citrulline, argininosuccinate or arginine.',
};

const tyrosine: Pathway = {
  id: 'tyrosine',
  name: 'Phenylalanine and tyrosine',
  lessons: ['amino-acid-metabolism-6', 'amino-acid-metabolism-7', 'inborn-errors-of-metabolism-1', 'inborn-errors-of-metabolism-4'],
  intro: 'One chain, five inborn errors. Phenylalanine becomes tyrosine, and tyrosine is broken down to fumarate and acetoacetate. The disease depends on which substance is left behind.',
  start: 'Phenylalanine',
  steps: [
    { enzyme: 'Phenylalanine hydroxylase', to: 'Tyrosine', does: 'Needs tetrahydrobiopterin.', block: { name: 'Phenylketonuria (PKU)', up: ['Phenylpyruvate and other phenylketones'], short: 'Tyrosine', signs: ['An unscreened child with learning disability, seizures, fair skin and hair, and a mousy smell'], test: 'Phenylketones in the urine.', why: 'Phenylalanine is pushed down a side route to phenylketones and harms the growing brain. Tyrosine, which makes melanin, is short. A low-phenylalanine diet started early prevents most of it.' } },
    { enzyme: 'Tyrosine aminotransferase', to: '4-Hydroxyphenylpyruvate', block: { name: 'Tyrosinaemia type II (Richner–Hanhart)', signs: ['Painful sores on the palms and soles, with watering eyes that hate the light'], why: 'Tyrosine itself piles up, and the eyes and skin are where it does harm.' } },
    { enzyme: '4-Hydroxyphenylpyruvate dioxygenase', to: 'Homogentisate', block: { name: 'Tyrosinaemia type III', signs: ['Learning disability, seizures and unsteadiness that comes and goes, with clear palms and eyes'], why: 'The block is one step later than in type II, and mainly the nervous system is affected.' } },
    { enzyme: 'Homogentisate 1,2-dioxygenase', to: 'Maleylacetoacetate', block: { name: 'Alkaptonuria', signs: ['Urine that turns dark on standing, then dark cartilage and arthritis later in life'], why: 'Homogentisic acid is excreted and oxidised in air to a dark pigment, which also settles in cartilage (ochronosis). Garrod’s first inborn error.' } },
    { enzyme: 'Maleylacetoacetate isomerase', to: 'Fumarylacetoacetate' },
    { enzyme: 'Fumarylacetoacetase', to: 'Fumarate + acetoacetate', does: 'One half can make glucose, the other ketone bodies.', block: { name: 'Tyrosinaemia type I, the most severe', up: ['Maleylacetoacetate'], signs: ['A baby who fails to thrive, with jaundice, liver failure and a cabbage-like smell'], why: 'The last intermediates are toxic to the liver and the kidney tubules (Fanconi syndrome).' } },
  ],
  side: [{ at: 'Tyrosine', enzyme: 'Tyrosinase', to: 'Melanin', does: 'Missing in albinism: no pigment in skin, hair and eyes. People with PKU may be fair but are not albinos.' }],
  note: 'Same chain, different leftovers: phenylalanine harms the brain, tyrosine the eyes and skin, homogentisate the joints, fumarylacetoacetate the liver.',
};

const clotting: Pathway = {
  id: 'clotting',
  name: 'The clotting cascade',
  lessons: ['blood-coagulation-and-fibrinolysis-1', 'blood-coagulation-and-fibrinolysis-2', 'blood-coagulation-and-fibrinolysis-3'],
  intro: 'Each activated factor switches on many molecules of the next, so a tiny start becomes a clot. Take one factor away and the cascade stops there. This is the intrinsic pathway, down to the finished clot.',
  start: 'Exposed collagen',
  words: { up: 'Still made', down: 'Not made', askUp: 'What is the last thing the cascade still makes?', askDown: 'What does the body end up without?' },
  steps: [
    { enzyme: 'Factor XII (Hageman factor)', to: 'Factor XIIa', does: 'Switched on by contact with collagen, or with glass in the laboratory.', block: { name: 'Factor XII deficiency', short: 'Factor XIIa', signs: ['No bleeding problem at all, although the blood clots slowly in a glass tube'], why: 'In the body, clotting is mainly started by tissue factor (the extrinsic pathway), so people without factor XII do not bleed.' } },
    { enzyme: 'Factor XI', to: 'Factor XIa', block: { name: 'Haemophilia C', signs: ['A bleeding disorder in which factors VIII and IX are both normal, and contact activation works'], why: 'Haemophilia C is the absence of factor XI, one step above the two common haemophilias.' } },
    { enzyme: 'Factor IX (Christmas factor)', to: 'Factor IXa', does: 'Vitamin K-dependent.', block: { name: 'Haemophilia B (Christmas disease), about 15% of haemophilia', signs: ['A boy who bleeds into his joints, but his factor VIII is normal'], why: 'It looks just like haemophilia A, because factors IX and VIII do the same job together. Only a factor test tells them apart. X-linked recessive.' } },
    { enzyme: 'Factor VIII, helping factor IXa', to: 'Factor Xa', does: 'A cofactor, not an enzyme. It speeds this step about a thousand times.', block: { name: 'Haemophilia A, over 80% of haemophilia', signs: ['A boy who bleeds into his joints and muscles, with a normal factor IX: the commonest form'], why: 'Factor VIII is made but does not work. Without it factor IXa activates factor X far too slowly. X-linked recessive.' } },
    { enzyme: 'Prothrombin (II), cut by factors Xa and Va', to: 'Thrombin', does: 'Vitamin K-dependent, like VII, IX and X.', block: { name: 'Vitamin K deficiency, or warfarin', down: ['Working factors VII, IX and X'], signs: ['Bleeding in a newborn who missed the injection given at birth, or in a man with a blocked bile duct'], why: 'Vitamin K adds the second carboxyl group (γ-carboxyglutamate) that lets II, VII, IX and X hold calcium. The factors are made but cannot work. It is fat-soluble, so it needs bile.' } },
    { enzyme: 'Thrombin, cutting fibrinogen (I)', to: 'Soft fibrin clot', does: 'Cuts four Arg–Gly bonds and frees the negatively charged fibrinopeptides.' },
    { enzyme: 'Factor XIIIa', to: 'Cross-linked, stable clot', does: 'A transglutaminase: joins glutamine on one fibrin to lysine on the next.', block: { name: 'Factor XIII deficiency', signs: ['A clot forms, but bleeding starts again later and wounds heal poorly'], why: 'The first clot is held only by weak forces. Without the cross-links it falls apart.' } },
  ],
  side: [{ at: 'Factor Xa', enzyme: 'Tissue factor + factor VIIa', to: 'Also makes factor Xa', does: 'The extrinsic pathway: the main way clotting starts in the body.' }],
  signals: [
    { id: 'warfarin', label: 'Warfarin is given', effect: 'slower', acts: 'Prothrombin (II), cut by factors Xa and Va', also: ['Factor IX (Christmas factor)'], why: 'Warfarin stops vitamin K being recycled, so new II, VII, IX and X cannot hold calcium. It works only on new factors, so it takes days.' },
    { id: 'thrombin', label: 'The first traces of thrombin appear', effect: 'faster', acts: 'Factor VIII, helping factor IXa', also: ['Factor XIIIa', 'Prothrombin (II), cut by factors Xa and Va'], why: 'Thrombin activates factors V, VIII and XIII and platelets, so it speeds up its own production: positive feedback.' },
  ],
  note: 'V, VIII and tissue factor are helpers, not enzymes. There is no factor VI: it turned out to be activated factor V.',
};

const collagen: Pathway = {
  id: 'collagen',
  name: 'Making collagen',
  lessons: ['collagen-synthesis-3', 'collagen-synthesis-4', 'collagen-synthesis-5'],
  intro: 'Collagen is started inside the cell and finished outside it. Each stage has its own disease, and the last stage that worked tells you which one.',
  start: 'Newly made pro-α chains',
  words: { up: 'Still made', down: 'Not made properly', askUp: 'What is the last thing made properly?', askDown: 'What do the tissues end up without?' },
  steps: [
    { enzyme: 'Prolyl and lysyl hydroxylases', to: 'Hydroxylated chains', where: 'Inside the cell', does: 'Need Fe²⁺, O₂, α-ketoglutarate and vitamin C. Some of the new hydroxylysines then get sugars.', block: { name: 'Scurvy', signs: ['Someone who eats no fresh fruit or vegetables, with bleeding gums and wounds that will not heal'], test: 'The collagen made melts at a lower temperature than normal.', why: 'Vitamin C keeps the iron in prolyl hydroxylase as Fe²⁺. Without hydroxyproline the triple helix is not stable at body temperature.' } },
    { enzyme: 'Winding of the triple helix (glycine at every third place)', to: 'Procollagen', where: 'Inside the cell', block: { name: 'Osteogenesis imperfecta', signs: ['A child whose brittle bones break again and again'], test: 'In one case a glycine in type I collagen had become a cysteine.', why: 'Only glycine is small enough for the middle of the helix. One wrong residue disturbs the winding of type I collagen, the main protein of bone.' } },
    { enzyme: 'Procollagen peptidases', to: 'Tropocollagen, lined up in fibres', where: 'Outside the cell', does: 'Cut off the end pieces, so fibres form only outside the cell.', block: { name: 'Ehlers–Danlos syndrome type VII (dermatosparaxis in cattle)', signs: ['Very fragile skin; a gel of its collagen still shows pro-α1 and pro-α2 chains'], why: 'The end pieces stay on, so the molecules cannot pack into proper fibres.' } },
    { enzyme: 'Lysyl oxidase', to: 'Cross-linked, strong fibres', where: 'Outside the cell', does: 'A copper enzyme. It turns lysine into allysine, which forms the cross-links.', block: { name: 'Lathyrism, or copper deficiency', signs: ['Animals fed sweet-pea seeds: weak vessels that burst and bent bones, although the fibres line up normally'], why: 'The toxin β-aminopropionitrile blocks lysyl oxidase. The fibres form but have no cross-links, so they have little strength.' } },
  ],
  note: 'Vitamin C belongs to the hydroxylases, inside the cell. Copper belongs to lysyl oxidase, outside it.',
};

const fattyAcid: Pathway = {
  id: 'fatty-acid',
  name: 'Fatty acid synthesis',
  lessons: ['fatty-acid-biosynthesis-3', 'fatty-acid-biosynthesis-4', 'fatty-acid-biosynthesis-5', 'fatty-acid-biosynthesis-8'],
  intro: 'Acetyl-CoA is made in the mitochondria, but fatty acids are built in the cytosol. The carbon crosses as citrate, is activated to malonyl-CoA, then added two carbons at a time.',
  per: 'two carbons added',
  loop: { from: 3, back: 'Round again, two carbons at a time' },
  start: 'Acetyl-CoA in the mitochondria',
  steps: [
    { enzyme: 'Citrate synthase', to: 'Citrate', where: 'Mitochondria', does: 'Joins acetyl-CoA to oxaloacetate. Citrate can leave; acetyl-CoA cannot.' },
    { enzyme: 'ATP-citrate lyase', to: 'Acetyl-CoA in the cytosol', energy: { ATP: -1 }, where: 'Cytosol', does: 'Splits citrate again, using ATP.', block: { name: 'ATP-citrate lyase blocked', signs: ['Citrate leaves the mitochondria but is never split, so no acetyl groups arrive to be built with'], why: 'Acetyl-CoA cannot cross the inner mitochondrial membrane. If citrate is not split in the cytosol there is nothing to build with.' } },
    { enzyme: 'Acetyl-CoA carboxylase', to: 'Malonyl-CoA', energy: { ATP: -1 }, where: 'Cytosol', does: 'Adds CO₂ using biotin and one ATP. The committed step and main control point.', block: { name: 'Biotin deficiency', signs: ['There is acetyl-CoA in the cytosol, but no CO₂ can be added to it'], why: 'Biotin carries the CO₂ on acetyl-CoA carboxylase. Without malonyl-CoA no two-carbon units can be added.' } },
    { enzyme: 'Ketoacyl-ACP synthase', to: 'β-Ketoacyl-ACP', where: 'Cytosol', does: 'Joins the acetyl and malonyl groups. The CO₂ added in the last step leaves again and drives the joining.', block: { name: 'The joining (condensing) enzyme blocked', signs: ['Acetyl and malonyl groups sit side by side on the enzyme complex, but no CO₂ is released'], why: 'Losing the CO₂ is what drives the new carbon–carbon bond. No joining, no longer chain.' } },
    { enzyme: 'Reduce, dehydrate, reduce', to: 'A chain two carbons longer, and in the end palmitate', energy: { NADPH: -2 }, where: 'Cytosol', does: 'Both reductions use NADPH.', block: { name: 'Too little NADPH', signs: ['The chain is joined but keeps its keto group'], why: 'NADPH comes from malic enzyme and the pentose phosphate pathway: fourteen for each palmitate. Without it the keto group cannot be removed.' } },
  ],
  side: [{ at: 'Acetyl-CoA in the cytosol', enzyme: 'Malate dehydrogenase, then malic enzyme', to: 'NADPH + pyruvate', does: 'The oxaloacetate left from citrate goes home as pyruvate and makes NADPH on the way.' }],
  signals: [
    { id: 'insulin', label: 'A meal (insulin high)', effect: 'faster', acts: 'Acetyl-CoA carboxylase', why: 'Insulin switches acetyl-CoA carboxylase on, so more malonyl-CoA is made and fat is stored.' },
    { id: 'glucagon', label: 'Fasting (glucagon high)', effect: 'slower', acts: 'Acetyl-CoA carboxylase', why: 'Glucagon switches acetyl-CoA carboxylase off. With less malonyl-CoA the body burns fat instead of making it.' },
  ],
  note: 'Synthesis: cytosol, NADPH, chain held on ACP. β-Oxidation: mitochondria, makes NADH and FADH₂, chain held on CoA.',
};

export const HB2_PATHWAYS: readonly Pathway[] = [heme, urea, tyrosine, clotting, collagen, fattyAcid];
