// Micrograph drills (owner, 2026-12-23): what each tissue or organ looks like, and the questions that
// lead to it. A set is one group that is learnt together (epithelium, cartilage and bone, …). Its `key`
// is the "Work it out" ladder: each question splits the set until one tissue is left, so the learner
// recognises the tissue and not one remembered picture.
//   shows   what you see in it. Used in the explanation, and for "why not" the tissue a learner chose.
//   alike   the tissues it is most often mistaken for: asked against it first ("Name it", "Same or not?").
// Wording comes from the lecture slides and the notes of the micrograph atlas lessons.

export type Tissue = { name: string; shows: string; alike?: readonly string[] };
/** One question of a set's ladder. `to`: the next question, or the tissue it leads to. */
export type KeyStep = { ask: string; options: readonly { label: string; to: KeyStep | string }[] };
export type MicroSet = {
  id: string;
  title: string;
  /** The Microanatomy topic it is drilled on. */
  topicId: string;
  /** What "Name it" asks. */
  prompt: string;
  /** What its members are, for "Same or not?". */
  noun: string;
  key: KeyStep;
};

export const TISSUES: Record<string, Tissue> = {
  // ── Epithelium ──
  'simple-squamous': { name: 'Simple squamous epithelium', shows: 'one row of very flat cells, with nuclei that bulge like bumps into the space', alike: ['simple-cuboidal'] },
  'simple-cuboidal': { name: 'Simple cuboidal epithelium', shows: 'one row of cells as tall as they are wide, each with a round nucleus in the middle', alike: ['stratified-cuboidal', 'simple-columnar'] },
  'simple-columnar': { name: 'Simple columnar epithelium, no goblet cells', shows: 'one row of tall cells with their nuclei lined up near the base, and no goblet cells or cilia', alike: ['columnar-goblet', 'columnar-ciliated'] },
  'columnar-goblet': { name: 'Simple columnar epithelium with goblet cells', shows: 'one row of tall cells with pale, cup-shaped goblet cells between them', alike: ['simple-columnar', 'pseudo-ciliated'] },
  'columnar-ciliated': { name: 'Simple columnar epithelium with cilia', shows: 'one row of tall cells, some with a fringe of cilia and some (peg cells) without', alike: ['pseudo-ciliated', 'simple-columnar'] },
  'pseudo-ciliated': { name: 'Pseudostratified columnar epithelium with cilia', shows: 'nuclei at different heights although every cell stands on the basement membrane, and a fringe of cilia on top', alike: ['pseudo-stereo', 'columnar-ciliated'] },
  'pseudo-stereo': { name: 'Pseudostratified columnar epithelium with stereocilia', shows: 'tall cells with small basal cells between them, and long, clumped tufts (stereocilia) reaching into a smooth lumen', alike: ['pseudo-ciliated', 'columnar-ciliated'] },
  'squamous-moist': { name: 'Stratified squamous non-keratinised epithelium', shows: 'many layers, with flat surface cells that still have their nuclei', alike: ['squamous-keratin', 'transitional'] },
  'squamous-keratin': { name: 'Stratified squamous keratinised epithelium', shows: 'many layers under a pink surface sheet with no nuclei: the keratin', alike: ['squamous-moist', 'transitional'] },
  'stratified-cuboidal': { name: 'Stratified cuboidal epithelium', shows: 'two (sometimes more) rows of cube-shaped cells round the lumen of a duct', alike: ['simple-cuboidal', 'stratified-columnar'] },
  'stratified-columnar': { name: 'Stratified columnar epithelium', shows: 'several layers, with tall cells in the top layer only', alike: ['pseudo-ciliated', 'stratified-cuboidal'] },
  transitional: { name: 'Transitional epithelium (urothelium)', shows: 'several layers with large, rounded surface cells that bulge into the lumen, some with two nuclei', alike: ['squamous-moist', 'stratified-cuboidal'] },

  // ── Glands ──
  'simple-tubular': { name: 'Simple tubular gland', shows: 'straight, unbranched tubes that open straight onto the surface', alike: ['branched-tubular', 'coiled-tubular'] },
  'coiled-tubular': { name: 'Simple coiled tubular gland', shows: 'one coiled tube cut across many times, so a cluster of small rings', alike: ['simple-tubular', 'mixed-gland'] },
  'branched-tubular': { name: 'Simple branched tubular gland', shows: 'several long tubes that join before they open onto the surface', alike: ['simple-tubular', 'branched-acinar'] },
  'branched-acinar': { name: 'Simple branched acinar gland', shows: 'several rounded sacs of pale, foamy cells sharing one short duct', alike: ['mucous-gland', 'branched-tubular'] },
  'mucous-gland': { name: 'Mucous gland', shows: 'pale, empty-looking units whose flat nuclei are pressed against the base', alike: ['mixed-gland', 'branched-acinar'] },
  'mixed-gland': { name: 'Mixed (seromucous) gland', shows: 'dark serous units with round nuclei beside pale mucous units with flat nuclei', alike: ['mucous-gland', 'endocrine-clumps'] },
  'endocrine-follicles': { name: 'Endocrine cells in follicles', shows: 'round lakes of pink colloid, each ringed by one row of cells, with no duct', alike: ['endocrine-clumps', 'mixed-gland'] },
  'endocrine-clumps': { name: 'Endocrine cells in clumps', shows: 'clusters of cells that stain differently, with capillaries between them and no duct', alike: ['endocrine-cords', 'endocrine-follicles'] },
  'endocrine-cords': { name: 'Endocrine cells in cords', shows: 'straight, parallel columns of pale cells with capillaries between them and no duct', alike: ['endocrine-clumps', 'endocrine-follicles'] },

  // ── Connective tissue and fat ──
  loose: { name: 'Loose (areolar) connective tissue', shows: 'thin fibres crossing every way with plenty of space and many kinds of cell between them', alike: ['dense-irregular', 'reticular'] },
  mesenchyme: { name: 'Mesenchyme (embryonic connective tissue)', shows: 'star-shaped cells joined by their processes in a pale matrix with almost no fibres', alike: ['mucous-ct', 'loose'] },
  'mucous-ct': { name: 'Mucous connective tissue (Wharton’s jelly)', shows: 'a few star-shaped cells far apart in a large amount of pale jelly', alike: ['mesenchyme', 'loose'] },
  'white-fat': { name: 'White (unilocular) adipose tissue', shows: 'large, empty-looking rings, one fat drop in each cell, with the nucleus flattened at the edge', alike: ['brown-fat', 'loose'] },
  'brown-fat': { name: 'Brown (multilocular) adipose tissue', shows: 'foamy cells full of many small drops, with a round nucleus near the middle', alike: ['white-fat', 'reticular'] },
  reticular: { name: 'Reticular connective tissue', shows: 'a fine, branching network of fibres (black with silver) with blood cells in the gaps', alike: ['loose', 'elastic-ct'] },
  'dense-irregular': { name: 'Dense irregular connective tissue', shows: 'thick collagen bundles running in many directions, with few cells between them', alike: ['dense-regular', 'loose'] },
  'dense-regular': { name: 'Dense regular connective tissue', shows: 'collagen bundles that all run the same way, with thin nuclei in rows between them', alike: ['dense-irregular', 'elastic-ct'] },
  'elastic-ct': { name: 'Elastic connective tissue', shows: 'dark, wavy elastic sheets lying side by side', alike: ['dense-regular', 'reticular'] },

  // ── Cartilage and bone ──
  hyaline: { name: 'Hyaline cartilage', shows: 'cells in lacunae, often in small groups, in a smooth, glassy matrix with no visible fibres', alike: ['elastic-cartilage', 'fibrocartilage'] },
  'elastic-cartilage': { name: 'Elastic cartilage', shows: 'cells in lacunae with a dark, tangled network of elastic fibres in the matrix', alike: ['hyaline', 'fibrocartilage'] },
  fibrocartilage: { name: 'Fibrocartilage', shows: 'cartilage cells in rows between thick, pink collagen bundles, and no perichondrium', alike: ['hyaline', 'elastic-cartilage'] },
  'compact-bone': { name: 'Compact bone', shows: 'rings of lamellae round a central canal (an osteon), with small dark lacunae between the rings', alike: ['developing-bone', 'hyaline'] },
  'developing-bone': { name: 'Developing (intramembranous) bone', shows: 'spicules of new bone in loose mesenchyme, with osteoblasts lined up along their edges', alike: ['compact-bone', 'fibrocartilage'] },

  // ── Muscle and nerve ──
  skeletal: { name: 'Skeletal muscle', shows: 'long, unbranched striped fibres with many nuclei pushed to the edge', alike: ['cardiac', 'smooth'] },
  cardiac: { name: 'Cardiac muscle', shows: 'branching striped fibres with one nucleus in the middle, joined end to end by dark intercalated discs', alike: ['skeletal', 'smooth'] },
  smooth: { name: 'Smooth muscle', shows: 'tapered cells with one long nucleus in the middle and no stripes', alike: ['cardiac', 'nerve'] },
  neurons: { name: 'Neurons (multipolar)', shows: 'large cell bodies with processes leaving them, a big pale nucleus with a dark nucleolus, and tiny glial nuclei around', alike: ['nerve', 'smooth'] },
  nerve: { name: 'Peripheral nerve', shows: 'thin pink axons running side by side, each in a pale sheath, with a few long nuclei between them', alike: ['smooth', 'neurons'] },

  // ── Male reproductive organs ──
  testis: { name: 'Testis (seminiferous tubules)', shows: 'tubules with a thick wall of germ cells several layers deep, smaller and denser towards the lumen', alike: ['epididymis', 'efferent'] },
  leydig: { name: 'Leydig (interstitial) cells', shows: 'clumps of pink, many-sided cells in the tissue between the seminiferous tubules', alike: ['testis', 'bulbourethral'] },
  efferent: { name: 'Efferent ductules', shows: 'an uneven, saw-toothed lumen, because tall ciliated cells take turns with short ones', alike: ['epididymis', 'deferens'] },
  epididymis: { name: 'Epididymis', shows: 'a duct with a smooth, even lumen, tall cells with stereocilia, and often sperm inside', alike: ['efferent', 'deferens'] },
  deferens: { name: 'Ductus deferens', shows: 'a small folded lumen in a very thick, three-layered muscle wall', alike: ['ampulla', 'epididymis'] },
  ampulla: { name: 'Ampulla of the ductus deferens', shows: 'a wide lumen with deep, branching folds, and a thinner muscle wall than the rest of the duct', alike: ['deferens', 'seminal-vesicle'] },
  'ejaculatory-duct': { name: 'Ejaculatory duct', shows: 'a folded duct lying inside the stroma of the prostate', alike: ['prostate', 'ampulla'] },
  'seminal-vesicle': { name: 'Seminal vesicle', shows: 'folds upon folds that give a honeycomb look, with a muscle coat outside', alike: ['prostate', 'ampulla'] },
  prostate: { name: 'Prostate', shows: 'folded, uneven glands in a stroma of smooth muscle and fibres, some holding round pink concretions', alike: ['seminal-vesicle', 'bulbourethral'] },
  bulbourethral: { name: 'Bulbourethral gland', shows: 'lobules of pale mucous units with nuclei at the base, with skeletal muscle in the septa or nearby', alike: ['prostate', 'seminal-vesicle'] },
  penis: { name: 'Penis (erectile tissue)', shows: 'two large corpora cavernosa side by side, and a corpus spongiosum below them with the urethra in it', alike: ['deferens', 'prostate'] },

  // ── Female reproductive organs ──
  'whole-ovary': { name: 'Ovary (cortex and medulla)', shows: 'follicles of different sizes round the outside and vessels in the middle', alike: ['corpus-luteum', 'uterine-tube'] },
  primordial: { name: 'Primordial follicle', shows: 'a large oocyte wrapped in one layer of flat cells', alike: ['unilaminar', 'multilaminar'] },
  unilaminar: { name: 'Primary follicle, one layer (unilaminar)', shows: 'an oocyte ringed by one layer of cube-shaped cells', alike: ['primordial', 'multilaminar'] },
  multilaminar: { name: 'Primary follicle, many layers (multilaminar)', shows: 'several layers of follicle cells round a clear zona pellucida, with no fluid space', alike: ['unilaminar', 'secondary'] },
  secondary: { name: 'Secondary (antral) follicle', shows: 'a fluid-filled space, the antrum, opening among the granulosa cells', alike: ['graafian', 'multilaminar'] },
  graafian: { name: 'Mature (Graafian) follicle', shows: 'one huge antrum, with the oocyte on a mound of cells (the cumulus oophorus)', alike: ['secondary', 'corpus-luteum'] },
  'corpus-luteum': { name: 'Corpus luteum', shows: 'a folded wall of large pale lutein cells round the old follicle cavity, and no oocyte', alike: ['graafian', 'whole-ovary'] },
  'uterine-tube': { name: 'Uterine tube', shows: 'thin, branching folds that nearly fill the lumen, inside a thin muscle wall', alike: ['vagina', 'cervix'] },
  proliferative: { name: 'Endometrium, proliferative phase', shows: 'straight, narrow glands in a dense stroma', alike: ['secretory', 'menstrual'] },
  secretory: { name: 'Endometrium, secretory phase', shows: 'coiled, saw-toothed glands with secretion in them and a swollen stroma', alike: ['proliferative', 'menstrual'] },
  menstrual: { name: 'Endometrium, menstrual phase', shows: 'a broken surface with blood in the stroma, while the glands at the base remain', alike: ['secretory', 'proliferative'] },
  cervix: { name: 'Cervix', shows: 'large branching glands and columnar cells in the canal, with squamous cells on the vaginal side', alike: ['vagina', 'proliferative'] },
  vagina: { name: 'Vagina', shows: 'a thick stratified squamous lining in folds, no glands, and smooth muscle bundles below', alike: ['cervix', 'uterine-tube'] },
  'mammary-inactive': { name: 'Mammary gland, inactive', shows: 'mostly connective tissue and fat, with only a few small ducts', alike: ['mammary-pregnancy', 'mammary-lactating'] },
  'mammary-pregnancy': { name: 'Mammary gland in pregnancy', shows: 'lobules crowded with small ducts and growing alveoli, and less connective tissue', alike: ['mammary-lactating', 'mammary-inactive'] },
  'mammary-lactating': { name: 'Mammary gland, lactating', shows: 'wide alveoli with thin walls and secretion inside, and very little connective tissue', alike: ['mammary-pregnancy', 'mammary-inactive'] },

  // ── Digestive tract and its glands ──
  oesophagus: { name: 'Oesophagus', shows: 'a thick stratified squamous lining, glands in the submucosa and thick muscle outside', alike: ['oesophago-gastric', 'tongue'] },
  'oesophago-gastric': { name: 'Gastro-oesophageal junction', shows: 'a sudden change from thick squamous lining to columnar cells with gastric pits', alike: ['oesophagus', 'stomach'] },
  stomach: { name: 'Stomach', shows: 'pits at the surface leading to straight, tightly packed glands, with no villi and no goblet cells', alike: ['large-intestine', 'small-intestine'] },
  'small-intestine': { name: 'Small intestine', shows: 'finger-like villi standing in the lumen, with crypts between their bases', alike: ['large-intestine', 'stomach'] },
  'large-intestine': { name: 'Large intestine', shows: 'straight crypts packed with goblet cells, and no villi', alike: ['small-intestine', 'appendix'] },
  appendix: { name: 'Appendix', shows: 'a small lumen ringed by lymphoid follicles', alike: ['large-intestine', 'small-intestine'] },
  tongue: { name: 'Tongue', shows: 'papillae on the surface and bundles of skeletal muscle running in three directions', alike: ['oesophagus', 'oesophago-gastric'] },
  liver: { name: 'Liver', shows: 'plates of cells spreading out from a central vein, with portal areas at the corners', alike: ['pancreas', 'large-intestine'] },
  pancreas: { name: 'Pancreas', shows: 'dark, tightly packed serous acini in lobules, some with pale islets among them', alike: ['liver', 'appendix'] },

  // ── Airways and lung ──
  trachea: { name: 'Trachea', shows: 'one large C-shaped piece of hyaline cartilage, with glands and respiratory epithelium inside it', alike: ['bronchus', 'larynx'] },
  bronchus: { name: 'Bronchus', shows: 'separate plates of cartilage round the airway, with lung tissue around it', alike: ['trachea', 'terminal-bronchiole'] },
  'terminal-bronchiole': { name: 'Terminal bronchiole', shows: 'a small folded lumen in a complete ring of smooth muscle, with no cartilage and no glands', alike: ['respiratory-bronchiole', 'bronchus'] },
  'respiratory-bronchiole': { name: 'Respiratory bronchiole', shows: 'a small airway whose cuboidal wall is broken by alveoli opening out of it', alike: ['terminal-bronchiole', 'alveoli'] },
  alveoli: { name: 'Alveoli', shows: 'a lacework of air spaces with very thin walls and capillaries in them', alike: ['respiratory-bronchiole', 'terminal-bronchiole'] },
  olfactory: { name: 'Olfactory epithelium', shows: 'a thick epithelium with three bands of nuclei, no goblet cells, and nerve bundles below it', alike: ['club-cells', 'larynx'] },
  larynx: { name: 'Larynx (vocal folds)', shows: 'two folds with a cleft (the ventricle) between them: glands in the upper fold, muscle in the lower', alike: ['trachea', 'olfactory'] },
  'club-cells': { name: 'Bronchiole lining with club cells', shows: 'dome-shaped cells without cilia that bulge into the lumen', alike: ['olfactory', 'respiratory-bronchiole'] },

  // ── Vessels ──
  'elastic-artery': { name: 'Elastic artery (aorta)', shows: 'a thick media made of many wavy elastic sheets', alike: ['muscular-artery', 'large-vein'] },
  'muscular-artery': { name: 'Muscular artery', shows: 'a thick media of smooth muscle, with a wavy internal elastic lamina at the lumen', alike: ['elastic-artery', 'medium-vein'] },
  arteriole: { name: 'Arteriole', shows: 'a very small round lumen with one or two rings of smooth muscle', alike: ['venule', 'muscular-artery'] },
  venule: { name: 'Venule', shows: 'a small vessel with red cells in it, wide for its thin wall', alike: ['arteriole', 'lymphatic'] },
  'medium-vein': { name: 'Medium vein', shows: 'a wide, uneven lumen and a thin wall in which the adventitia is the thickest coat', alike: ['muscular-artery', 'large-vein'] },
  'large-vein': { name: 'Large vein', shows: 'a thin media and a very thick adventitia with bundles of smooth muscle in it', alike: ['elastic-artery', 'medium-vein'] },
  lymphatic: { name: 'Lymphatic vessel', shows: 'a wide, clear space with a wall one thin layer thick and no red cells inside', alike: ['venule', 'medium-vein'] },

  // ── Lymphoid organs, kidney and skin ──
  'lymph-node': { name: 'Lymph node', shows: 'a capsule, a dark outer cortex with follicles and a paler medulla', alike: ['spleen', 'kidney'] },
  spleen: { name: 'Spleen', shows: 'round nodules of white pulp, each with a small artery, scattered in red pulp', alike: ['lymph-node', 'kidney'] },
  kidney: { name: 'Kidney', shows: 'tubules packed side by side, with round glomeruli among them in the cortex', alike: ['lymph-node', 'spleen'] },
  ureter: { name: 'Ureter', shows: 'a star-shaped lumen with a thick lining and smooth muscle round it', alike: ['kidney', 'thick-skin'] },
  'thick-skin': { name: 'Thick skin', shows: 'a very thick keratin layer, coiled sweat glands below and no hairs', alike: ['scalp', 'ureter'] },
  scalp: { name: 'Hairy skin (scalp)', shows: 'a thin epidermis over many hair follicles, with fat below', alike: ['thick-skin', 'spleen'] },
};

export const MICRO_SETS: readonly MicroSet[] = [
  {
    id: 'epithelium', title: 'Epithelium', topicId: 'histology', prompt: 'Which epithelium is this?', noun: 'epithelium',
    key: {
      ask: 'How many layers of cells are there?',
      options: [
        { label: 'One row, nuclei in line', to: { ask: 'What shape are the cells?', options: [
          { label: 'Flat, with bulging nuclei', to: 'simple-squamous' },
          { label: 'Cubes, with round nuclei', to: 'simple-cuboidal' },
          { label: 'Tall, with nuclei near the base', to: { ask: 'What is on the surface, or between the tall cells?', options: [
            { label: 'Nothing, or a thin brush border', to: 'simple-columnar' },
            { label: 'Pale goblet cells', to: 'columnar-goblet' },
            { label: 'A fringe of cilia', to: 'columnar-ciliated' },
          ] } },
        ] } },
        { label: 'Looks layered, but all cells reach the base', to: { ask: 'What stands on the surface?', options: [
          { label: 'A short, even fringe of cilia', to: 'pseudo-ciliated' },
          { label: 'Long, clumped tufts (stereocilia)', to: 'pseudo-stereo' },
        ] } },
        { label: 'Two or more true layers', to: { ask: 'Look at the top layer only. What are the surface cells like?', options: [
          { label: 'Flat, and still with nuclei', to: 'squamous-moist' },
          { label: 'A dead, pink sheet with no nuclei', to: 'squamous-keratin' },
          { label: 'Cubes', to: 'stratified-cuboidal' },
          { label: 'Tall columns', to: 'stratified-columnar' },
          { label: 'Big, rounded domes', to: 'transitional' },
        ] } },
      ],
    },
  },
  {
    id: 'glands', title: 'Glands', topicId: 'histology', prompt: 'Which gland, or arrangement of gland cells, is this?', noun: 'kind of gland',
    key: {
      ask: 'How does the secretion leave?',
      options: [
        { label: 'Along a tube or duct', to: { ask: 'What are the secreting parts like?', options: [
          { label: 'Tubes', to: { ask: 'What do the tubes do?', options: [
            { label: 'Run straight to the surface, one by one', to: 'simple-tubular' },
            { label: 'Coil into a ball', to: 'coiled-tubular' },
            { label: 'Join each other before they open', to: 'branched-tubular' },
          ] } },
          { label: 'Rounded sacs (acini)', to: { ask: 'What do the cells look like?', options: [
            { label: 'Pale and foamy, round one short duct', to: 'branched-acinar' },
            { label: 'All pale, with flat nuclei at the base', to: 'mucous-gland' },
            { label: 'Some dark, some pale', to: 'mixed-gland' },
          ] } },
        ] } },
        { label: 'Into the blood: capillaries, no duct', to: { ask: 'How are the cells arranged?', options: [
          { label: 'Round lakes of pink colloid', to: 'endocrine-follicles' },
          { label: 'In clumps', to: 'endocrine-clumps' },
          { label: 'In straight cords', to: 'endocrine-cords' },
        ] } },
      ],
    },
  },
  {
    id: 'connective', title: 'Connective tissue and fat', topicId: 'histology', prompt: 'Which connective tissue is this?', noun: 'tissue',
    key: {
      ask: 'What fills most of the picture?',
      options: [
        { label: 'Fibres', to: { ask: 'How are the fibres laid out?', options: [
          { label: 'Thin and loose, with lots of space', to: 'loose' },
          { label: 'Thick bundles, all the same way', to: 'dense-regular' },
          { label: 'Thick bundles, in all directions', to: 'dense-irregular' },
          { label: 'A fine, branching net', to: 'reticular' },
          { label: 'Dark, wavy sheets side by side', to: 'elastic-ct' },
        ] } },
        { label: 'Round, empty-looking or foamy cells', to: { ask: 'How many fat drops are in each cell?', options: [
          { label: 'One big drop', to: 'white-fat' },
          { label: 'Many small drops', to: 'brown-fat' },
        ] } },
        { label: 'Pale jelly with star-shaped cells', to: { ask: 'How close are the cells?', options: [
          { label: 'Close, and joined by their processes', to: 'mesenchyme' },
          { label: 'Few and far apart in a lot of jelly', to: 'mucous-ct' },
        ] } },
      ],
    },
  },
  {
    id: 'cartilage-bone', title: 'Cartilage and bone', topicId: 'histology', prompt: 'Which cartilage or bone is this?', noun: 'tissue',
    key: {
      ask: 'What are the cells sitting in?',
      options: [
        { label: 'Firm matrix, cells in rounded spaces', to: { ask: 'What can you see in the matrix?', options: [
          { label: 'Nothing: it is smooth and glassy', to: 'hyaline' },
          { label: 'Dark, tangled fibres', to: 'elastic-cartilage' },
          { label: 'Thick pink bundles, cells in rows', to: 'fibrocartilage' },
        ] } },
        { label: 'Bone', to: { ask: 'How is the bone arranged?', options: [
          { label: 'Rings round a central canal', to: 'compact-bone' },
          { label: 'Spicules in loose, cellular tissue', to: 'developing-bone' },
        ] } },
      ],
    },
  },
  {
    id: 'muscle-nerve', title: 'Muscle and nerve', topicId: 'histology', prompt: 'Which muscle or nervous tissue is this?', noun: 'tissue',
    key: {
      ask: 'What do you see first?',
      options: [
        { label: 'Solid pink or red fibres or cells', to: { ask: 'Where are the nuclei?', options: [
          { label: 'Many, pushed to the edge of each fibre', to: 'skeletal' },
          { label: 'In the middle of each cell', to: { ask: 'Do the cells branch and join end to end at dark lines?', options: [
            { label: 'Yes: branches, stripes and discs', to: 'cardiac' },
            { label: 'No: tapered cells, no stripes', to: 'smooth' },
          ] } },
        ] } },
        { label: 'Large cell bodies with processes', to: 'neurons' },
        { label: 'Thin pink threads in pale sheaths', to: 'nerve' },
      ],
    },
  },
  {
    id: 'male', title: 'Male reproductive organs', topicId: 'histology', prompt: 'Which part of the male reproductive system is this?', noun: 'organ',
    key: {
      ask: 'What kind of structure is it?',
      options: [
        { label: 'Germ cells in thick-walled tubules', to: 'testis' },
        { label: 'Clumps of pink cells between tubules', to: 'leydig' },
        { label: 'A duct: one lumen, or one duct cut many times', to: { ask: 'What is the lumen like?', options: [
          { label: 'Saw-toothed: tall and short cells', to: 'efferent' },
          { label: 'Smooth and round, with stereocilia', to: 'epididymis' },
          { label: 'Small, in a very thick muscle wall', to: 'deferens' },
          { label: 'Wide, with deep branching folds', to: 'ampulla' },
          { label: 'Folded, and set in prostate stroma', to: 'ejaculatory-duct' },
        ] } },
        { label: 'A gland: many lined spaces', to: { ask: 'What do the spaces look like?', options: [
          { label: 'A honeycomb of folds on folds', to: 'seminal-vesicle' },
          { label: 'Uneven glands in muscle and fibres', to: 'prostate' },
          { label: 'Lobules of pale mucous units', to: 'bulbourethral' },
        ] } },
        { label: 'Three bodies of erectile tissue', to: 'penis' },
      ],
    },
  },
  {
    id: 'female', title: 'Female reproductive organs', topicId: 'histology', prompt: 'Which part or stage of the female reproductive system is this?', noun: 'organ and stage',
    key: {
      ask: 'What do you see?',
      options: [
        { label: 'An oocyte, follicles or lutein cells', to: { ask: 'What surrounds the oocyte?', options: [
          { label: 'One layer of flat cells', to: 'primordial' },
          { label: 'One layer of cubes', to: 'unilaminar' },
          { label: 'Several layers, no fluid space', to: 'multilaminar' },
          { label: 'Several layers with a fluid space', to: { ask: 'How far has the space grown?', options: [
            { label: 'It is opening among the granulosa cells', to: 'secondary' },
            { label: 'It is huge; the oocyte sits on a mound', to: 'graafian' },
          ] } },
          { label: 'No oocyte: a folded wall of pale cells', to: 'corpus-luteum' },
          { label: 'Many follicles: it is the whole organ', to: 'whole-ovary' },
        ] } },
        { label: 'A tube full of thin, branching folds', to: 'uterine-tube' },
        { label: 'Tube-like glands in a cellular stroma', to: { ask: 'What are the glands like?', options: [
          { label: 'Straight and narrow', to: 'proliferative' },
          { label: 'Coiled and saw-toothed', to: 'secretory' },
          { label: 'Only at the base; blood above', to: 'menstrual' },
        ] } },
        { label: 'A stratified squamous lining', to: { ask: 'Are there glands?', options: [
          { label: 'Yes, in the part with columnar lining', to: 'cervix' },
          { label: 'None', to: 'vagina' },
        ] } },
        { label: 'Lobules of ducts and alveoli', to: { ask: 'How much of it is gland?', options: [
          { label: 'Very little: mostly fibres and fat', to: 'mammary-inactive' },
          { label: 'Crowded lobules, small alveoli', to: 'mammary-pregnancy' },
          { label: 'Nearly all: wide alveoli, thin walls', to: 'mammary-lactating' },
        ] } },
      ],
    },
  },
  {
    id: 'organs', title: 'Lymphoid organs, kidney and skin', topicId: 'histology', prompt: 'Which organ is this?', noun: 'organ',
    key: {
      ask: 'What is most of it made of?',
      options: [
        { label: 'Crowds of small, dark lymphocytes', to: { ask: 'How are they arranged?', options: [
          { label: 'A dark outer cortex, a paler middle', to: 'lymph-node' },
          { label: 'Round nodules scattered in red pulp', to: 'spleen' },
        ] } },
        { label: 'Tubules packed side by side', to: 'kidney' },
        { label: 'A star-shaped lumen in muscle', to: 'ureter' },
        { label: 'Epidermis over dermis', to: { ask: 'What is in the skin?', options: [
          { label: 'Very thick keratin, no hairs', to: 'thick-skin' },
          { label: 'Thin epidermis, many hair follicles', to: 'scalp' },
        ] } },
      ],
    },
  },
  {
    id: 'vessels', title: 'Blood vessels and lymphatics', topicId: 'cardiovascular-system-micro', prompt: 'Which vessel is this?', noun: 'kind of vessel',
    key: {
      ask: 'Which coat makes up most of the wall?',
      options: [
        { label: 'The middle coat (media)', to: { ask: 'What is the media made of?', options: [
          { label: 'Many wavy elastic sheets', to: 'elastic-artery' },
          { label: 'Many layers of smooth muscle', to: 'muscular-artery' },
          { label: 'Only one or two rings of muscle', to: 'arteriole' },
        ] } },
        { label: 'The outer coat (adventitia)', to: { ask: 'How thick is the outer coat?', options: [
          { label: 'Very thick, with muscle bundles in it', to: 'large-vein' },
          { label: 'Thin, round a wide, uneven lumen', to: 'medium-vein' },
        ] } },
        { label: 'Hardly any wall at all', to: { ask: 'Are there red cells inside?', options: [
          { label: 'Yes', to: 'venule' },
          { label: 'No, it looks empty', to: 'lymphatic' },
        ] } },
      ],
    },
  },
  {
    id: 'airways', title: 'Airways and lung', topicId: 'respiratory-system-micro', prompt: 'Which part of the airway is this?', noun: 'part of the airway',
    key: {
      ask: 'What do you see?',
      options: [
        { label: 'Cartilage in the wall', to: { ask: 'How is the cartilage laid out?', options: [
          { label: 'One large C-shaped piece', to: 'trachea' },
          { label: 'Separate plates, in lung tissue', to: 'bronchus' },
        ] } },
        { label: 'A small airway with no cartilage', to: { ask: 'Is its wall complete?', options: [
          { label: 'Yes: folded, with a ring of muscle', to: 'terminal-bronchiole' },
          { label: 'No: alveoli open out of it', to: 'respiratory-bronchiole' },
        ] } },
        { label: 'Only thin-walled air spaces', to: 'alveoli' },
        { label: 'Two folds with a cleft between them', to: 'larynx' },
        { label: 'A close-up of a lining', to: { ask: 'What are its cells like?', options: [
          { label: 'Thick, with three bands of nuclei', to: 'olfactory' },
          { label: 'One row, with domes and no cilia', to: 'club-cells' },
        ] } },
      ],
    },
  },
  {
    id: 'digestive', title: 'Digestive tract, liver and pancreas', topicId: 'gastrointestinal-system-micro', prompt: 'Which part of the digestive system is this?', noun: 'organ',
    key: {
      ask: 'What lines it?',
      options: [
        { label: 'Thick stratified squamous epithelium', to: { ask: 'What lies under the lining?', options: [
          { label: 'Submucosa with glands, then muscle', to: 'oesophagus' },
          { label: 'Muscle running in three directions', to: 'tongue' },
          { label: 'It suddenly changes to columnar cells', to: 'oesophago-gastric' },
        ] } },
        { label: 'Columnar cells, with glands or villi', to: { ask: 'What is the surface like?', options: [
          { label: 'Finger-like villi', to: 'small-intestine' },
          { label: 'Pits, then packed glands; no goblet cells', to: 'stomach' },
          { label: 'Flat, with crypts full of goblet cells', to: 'large-intestine' },
          { label: 'A small lumen ringed by follicles', to: 'appendix' },
        ] } },
        { label: 'Nothing: it is a solid organ', to: { ask: 'How are its cells arranged?', options: [
          { label: 'Plates spreading from a vein', to: 'liver' },
          { label: 'Dark acini in lobules', to: 'pancreas' },
        ] } },
      ],
    },
  },
];

export const microSet = (id: string | undefined | null): MicroSet | undefined => MICRO_SETS.find((set) => set.id === id);
/** The sets drilled on one Microanatomy topic. */
export const microSetsFor = (topicId: string | undefined | null): MicroSet[] => MICRO_SETS.filter((set) => set.topicId === topicId);

/** Every tissue below a step, in the order of the ladder. */
export const leavesOf = (step: KeyStep | string): string[] => (typeof step === 'string' ? [step] : step.options.flatMap((option) => leavesOf(option.to)));

/** The option to take at each step to reach a tissue; null when the set does not hold it. */
export function pathTo(step: KeyStep | string, tissue: string): number[] | null {
  if (typeof step === 'string') return step === tissue ? [] : null;
  for (let i = 0; i < step.options.length; i++) {
    const rest = pathTo(step.options[i].to, tissue);
    if (rest) return [i, ...rest];
  }
  return null;
}

/** The set a tissue belongs to. */
export const setOfTissue = (tissue: string): MicroSet => MICRO_SETS.find((set) => leavesOf(set.key).includes(tissue))!;

/** The other tissues of the set, the easiest to confuse first: look-alikes, then the nearest on the ladder. */
export function nearestTissues(set: MicroSet, tissue: string): string[] {
  const path = pathTo(set.key, tissue) ?? [];
  const shared = (other: string) => {
    const theirs = pathTo(set.key, other) ?? [];
    let same = 0;
    while (same < path.length && path[same] === theirs[same]) same++;
    return same;
  };
  const alike = TISSUES[tissue].alike ?? [];
  const rank = (other: string) => (alike.includes(other) ? 100 - alike.indexOf(other) : shared(other));
  return leavesOf(set.key).filter((other) => other !== tissue).sort((a, b) => rank(b) - rank(a));
}
