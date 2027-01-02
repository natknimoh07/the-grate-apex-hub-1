// Atlas notes for "Glands Atlas" (anatomy-04c): see atlas-notes/epithelium-simple.mjs for the format.
export const concepts = {
  adrenalLayers: {
    f: ['<b>A</b> is the connective-tissue <b>capsule</b>; <b>B</b> the thin zona glomerulosa, cells in round clumps; <b>C</b> the wide, pale zona fasciculata, cells in long straight cords; <b>D</b> the darker zona reticularis, cells in a network; <b>E</b> the <b>medulla</b>, with wide veins.', 'There are no ducts anywhere: this is an endocrine gland.'],
    l: ['The pale middle zone is the widest: find it first, then name the zones on either side of it.', 'Do not mistake the capsule for epidermis: it is connective tissue with vessels, not layers of cells.'],
    a: ['The cortex makes steroid hormones: aldosterone (glomerulosa), cortisol (fasciculata) and androgens (reticularis).', 'The medulla makes adrenaline and noradrenaline; its cells come from the neural crest.'],
  },
  parotidSerous: {
    f: ['Every acinus is <b>serous</b>: cells full of fine, dark granules (<b>SC</b>) with a <b>round nucleus near the base</b>.', 'A small <b>intercalated duct (ID)</b> with a low lining lies between the acini.', 'There are no pale mucous units.'],
    l: ['All dark serous acini: think parotid. Mixed, mostly serous: submandibular. Mostly pale mucous: sublingual.', 'The pancreas also has serous acini, but it has islets and no striated ducts.'],
    a: ['The parotid is the largest salivary gland; its duct (Stensen’s duct) opens opposite the upper second molar.', 'Its watery secretion is rich in amylase.'],
  },
  glandDev: {
    f: ['A gland starts as a <b>bud of epithelium that grows down</b> into the connective tissue.', 'If the stalk stays open it becomes an <b>exocrine gland</b> with a duct to the surface; if the stalk disappears it becomes an <b>endocrine gland</b> that releases hormone into blood.'],
    l: ['Do not mix up the two: exocrine glands have ducts, endocrine glands are ductless and sit next to capillaries.'],
    a: ['Unicellular glands (goblet cells) stay in the epithelium; multicellular glands sink into the connective tissue.', 'Some organs, such as the pancreas, are both exocrine and endocrine.'],
  },
  endocrineMajor: {
    f: ['The drawing places the main endocrine glands: hypothalamus, pituitary, pineal, thyroid, parathyroids, thymus, adrenals, pancreatic islets, ovaries and testes.'],
    l: ['Learn which glands are purely endocrine (pituitary, thyroid, parathyroid, adrenal, pineal) and which are mixed (pancreas, gonads).'],
    a: ['Hormones travel by blood, so endocrine tissue is full of fenestrated or sinusoidal capillaries.'],
  },
  endoClumps: {
    f: ['<b>Clumps and cords</b> of cells packed round capillaries; no ducts and no lumen.', 'Different staining of the cells: <b>acidophils</b> (pink), <b>basophils</b> (blue-purple) and <b>chromophobes</b> (pale).', 'Capillaries are thin-walled sinusoids between the clumps.'],
    l: ['The pituitary looks like a mass of cells with no lumens, unlike the thyroid (follicles) or adrenal cortex (cords).', 'The posterior pituitary is different: pale and fibrous with nerve fibres and pituicytes.'],
    a: ['Acidophils make growth hormone and prolactin; basophils make ACTH, TSH, FSH and LH; chromophobes are resting or degranulated cells.', 'The anterior pituitary (adenohypophysis) comes from Rathke’s pouch (oral ectoderm).'],
  },
  endoFollicles: {
    f: ['<b>Large round follicles</b> filled with pink <b>colloid</b>, lined by flat to cuboidal cells.', 'Pale <b>parafollicular (C) cells</b> sit singly between follicles or inside the wall.', 'Capillaries surround the follicles.'],
    l: ['Follicle size varies: do not call large follicles cysts.', 'The scalloped edge of colloid (small bubbles) shows the follicle is active.'],
    a: ['Follicular cells make thyroglobulin (T3 and T4 are made on it); C cells make calcitonin, which lowers blood calcium.', 'The thyroid is the only endocrine gland that stores a large amount of its hormone outside the cells.'],
  },
  endoCords: {
    f: ['<b>Straight cords</b> of pale, foamy cells run in parallel with capillaries between them.', 'The cells look vacuolated because lipid (cholesterol for steroid hormones) was dissolved out.', 'A capsule of connective tissue lies outside the cords.'],
    l: ['Cord arrangement identifies steroid-secreting cortex; the medulla is made of darker cells in small groups.', 'The zones differ: arches in the glomerulosa, straight cords in the fasciculata, a network in the reticularis.'],
    a: ['Zona glomerulosa: aldosterone. Zona fasciculata: cortisol. Zona reticularis: androgens.', 'Mnemonic: salt, sugar, sex from the outside inwards.'],
  },
  exoGland: {
    f: ['<b>Lobules</b> of densely packed, dark secretory acini separated by pale connective-tissue septa.', '<b>Ducts</b> run in the septa and are lined by cuboidal or columnar cells.', 'Many small round profiles are acini cut across.'],
    l: ['The pancreas has islets (pale rounded groups) among the acini; the parotid has fat cells and no islets.', 'This identification is uncertain on its page.'],
    a: ['Compound acinar glands: the secretory units are acini and the duct is branched.', 'Septa carry nerves, vessels and the larger ducts.'],
  },
  skinGlands: {
    f: ['Letters mark the layers of the skin and its glands: epidermis, dermis, a <b>sebaceous gland</b> (pale, foamy cells next to a hair follicle) and a <b>sweat gland</b> (coils of tubules deep in the dermis).', 'Sweat duct cells are small, dark and cuboidal; the secretory coils have larger pale cells.'],
    l: ['Sebaceous gland cells are filled with lipid, so they look pale and bubbly; sweat gland cells look pink and compact.', 'Sweat ducts spiral through the epidermis to open at the surface; sebaceous ducts open into the hair follicle.'],
    a: ['Sebaceous glands (holocrine) make sebum; eccrine sweat glands (merocrine) make watery sweat for cooling; apocrine glands in the axilla and groin make a thicker secretion.'],
  },
  glandTypesDraw: {
    f: ['A <b>simple</b> gland has an unbranched duct; a <b>compound</b> gland has a branched duct.', 'The secretory part can be <b>tubular</b>, <b>acinar</b> (rounded) or <b>tubuloacinar</b>; the tube can be straight, coiled or branched.'],
    l: ['Name the gland in two steps: the duct (simple or compound), then the secretory unit and its shape.'],
    a: ['Examples: simple tubular (intestinal crypts), simple coiled tubular (sweat), simple branched tubular (gastric), simple branched acinar (sebaceous), compound acinar (pancreas, salivary), compound tubuloacinar (salivary).'],
  },
  tubularSimple: {
    f: ['<b>Straight tubes</b> open directly onto the surface with no branching.', 'Cells are tall with basal nuclei and many pale goblet cells (in the colon).', 'The tubes lie side by side like test tubes, perpendicular to the surface.'],
    l: ['Cut across, the tubes look like round rings, each lined by one layer of cells with goblet cells.', 'Do not confuse a crypt with a villus: crypts are depressions, villi are projections.'],
    a: ['Intestinal crypts (of Lieberkühn) hold stem cells that renew the lining every 3 to 5 days.', 'Paneth cells at the base of small-intestinal crypts have bright pink granules and make lysozyme.'],
  },
  coiledTubular: {
    f: ['A <b>single tube coiled into a ball</b> deep in the dermis.', 'Secretory coil cells are large and pale; the <b>duct (D)</b> is smaller, dark and cuboidal, with two rows of cells.', 'Coils appear as many round sections.'],
    l: ['Cut sections show many circles of the same tube: they are one gland, not many.', 'The duct has a smaller, darker, stratified lining than the secretory coil.'],
    a: ['Eccrine sweat glands: secretory cells make a fluid like plasma and the duct reabsorbs sodium.', 'Myoepithelial cells around the coil help to squeeze out the sweat.'],
  },
  branchedTubular: {
    f: ['Several tubes <b>join one duct</b> before opening onto the surface.', 'Gastric glands have a neck, body and base; the lining shows pink parietal cells and blue chief cells.'],
    l: ['In section the branches look like separate rings at different depths.', 'The base is the part with chief cells; the neck has mucous neck cells and stem cells.'],
    a: ['Parietal cells make hydrochloric acid and intrinsic factor; chief cells make pepsinogen.', 'Some uterine glands are also simple branched tubular.'],
  },
  acinarSimple: {
    f: ['A flask-shaped <b>secretory end (acinus)</b> on a single duct.', 'The acinus is a rounded sac with a small central lumen.'],
    l: ['True simple acinar glands are rare in humans; the drawing is a model for learning the pattern.'],
    a: ['Acinus means berry: acinar glands have round secretory ends; tubular ones are tube-like.'],
  },
  branchedAcinar: {
    f: ['<b>Several pale acini</b> share one short duct, here opening into a hair follicle.', 'The cells are large, pale and foamy because they are packed with lipid droplets; their nuclei are round and centrally placed.', 'The cells at the edge are small and divide.'],
    l: ['The pale, bubbly cells are the clue for the sebaceous gland.', 'The whole cell breaks down and is released (holocrine secretion), so cell debris is found in the duct.'],
    a: ['Sebaceous glands secrete sebum (oily) onto hair; they are sensitive to androgens, and blocked glands cause acne.', 'They are absent from thick skin of the palms and soles.'],
  },
  nameGlandsAD: {
    f: ['A is simple tubular, B simple coiled tubular, C simple branched tubular and D simple acinar.', 'One unbranched duct in each, which makes all four <b>simple</b>.'],
    l: ['Look at the duct first: if it does not branch it is simple.'],
    a: ['Match each drawing with a real example: colonic crypt, sweat gland, gastric gland, a sebaceous acinus.'],
  },
  nameGlandsEH: {
    f: ['E to H have branched ducts, so they are <b>compound</b>: tubular, acinar or tubuloacinar depending on whether the end pieces are tubes, sacs or a mixture.'],
    l: ['A branched duct plus tubes is compound tubular; a branched duct plus sacs is compound acinar.'],
    a: ['Examples: compound tubular (Brunner glands, bulbourethral), compound acinar (mammary, pancreas), compound tubuloacinar (salivary, lacrimal).'],
  },
  ductSystem: {
    f: ['From the secretory end outward: <b>mucous acinus</b> with a <b>serous demilune</b>, <b>intercalated duct</b>, <b>striated duct</b>, <b>interlobular duct</b>, and the main excretory duct.', 'The duct epithelium grows taller and then stratified as the duct gets larger.'],
    l: ['Do not mix the sequence: intercalated is the smallest and first; striated ducts come next.', 'Striated ducts are the only ones with basal striations (infoldings packed with mitochondria).'],
    a: ['Ducts are not just pipes: striated ducts change the saliva by taking up sodium and adding potassium and bicarbonate.', 'Interlobular ducts run in connective tissue between lobules; the main duct has stratified epithelium.'],
  },
  ductsMicro: {
    f: ['Large branching ducts with a <b>clear lumen</b> run through connective-tissue septa between lobules of dark secretory acini.', 'The lining is stratified cuboidal or columnar epithelium.'],
    l: ['A duct has a wide lumen and a thick lining; an acinus has a tiny lumen.', 'This identification is uncertain on its page.'],
    a: ['The septa also carry the vessels and nerves of the gland.'],
  },
  ductLevels: {
    f: ['<b>Lobar</b> (main excretory) ducts drain the whole gland; <b>interlobular</b> ducts run between lobules; <b>intralobular</b> ducts lie inside lobules (intercalated and striated).'],
    l: ['The names tell you where the duct sits: inter = between lobules, intra = inside a lobule.'],
    a: ['Duct size and lining thicken from simple cuboidal (small) to stratified columnar (large).'],
  },
  striatedDuct: {
    f: ['The duct cells have <b>basal infoldings</b> packed with mitochondria, so the base of the cells looks striped.', 'The cells are tall, pink and cuboidal to columnar with a round central nucleus.', 'The lumen is round and clear.'],
    l: ['The stripes are in the base of the cell, not at the apex like a brush border.', 'Striated ducts are only in the salivary glands (and a few other glands) of the intralobular type.'],
    a: ['The infoldings increase the membrane that holds ion pumps (Na+/K+ ATPase) and give the duct the power to modify saliva.', 'The same pattern is seen in the kidney’s proximal tubule.'],
  },
  serousMucous: {
    f: ['<b>Serous cells</b> stain dark pink-purple with <b>round nuclei</b> near the base and fine granules.', '<b>Mucous cells</b> look <b>pale and empty</b> with <b>flattened nuclei</b> pushed against the base.', 'A serous cap sits like a crescent (<b>demilune</b>) on top of some mucous acini.'],
    l: ['Do not call mucous acini empty spaces: the mucus washed out during preparation.', 'Serous demilunes can look separate from the mucous cells, but their secretions reach the duct through small canals between the mucous cells.'],
    a: ['Serous cells make watery, enzyme-rich fluid (amylase); mucous cells make thick mucus (mucin).', 'Mixed glands, such as the submandibular and sublingual, have both.'],
  },
  mixedGland: {
    f: ['<b>M</b> marks mucous units and <b>S</b> serous ones; the gland has both, so it is a <b>mixed</b> gland.', 'Mucous acini are pale and wide with flat basal nuclei; serous acini are darker and round with round nuclei.'],
    l: ['Which type predominates helps to name the gland: more serous = submandibular; more mucous = sublingual.', 'The parotid is purely serous; many glands in the palate are purely mucous.'],
    a: ['Saliva is made by three paired major glands (parotid, submandibular, sublingual) and by many minor glands.', 'Serous cells secrete amylase; mucous cells secrete mucin.'],
  },
  submandibular: {
    f: ['<b>Mostly serous acini</b> (dark pink, round nuclei) with some pale mucous cells and serous demilunes.', 'Many <b>striated ducts</b> with pink, striped cells can be seen among the acini.', 'Labels mark a mucous cell, a serous cell and a duct.'],
    l: ['About 70% of the submandibular gland is serous; this is the difference from the sublingual gland.', 'Do not confuse the large pale ducts with fat cells.'],
    a: ['The submandibular gland lies under the mandible and opens into the floor of the mouth by the submandibular duct (Wharton’s duct) near the frenulum.', 'It is supplied by the chorda tympani (parasympathetic, facial nerve) via the submandibular ganglion.'],
  },
  sublingual: {
    f: ['<b>Large, pale mucous units</b> with a few small <b>serous demilunes (caps)</b> on top.', 'An <b>intercalated duct (ID)</b> is short, and striated ducts are rare.', 'The gland is mostly pale with flat basal nuclei.'],
    l: ['If most acini are pale mucous units, think sublingual; if most are dark serous, think parotid or submandibular.'],
    a: ['The sublingual gland lies under the tongue and opens by many small ducts (ducts of Rivinus) and sometimes by the duct of Bartholin into the submandibular duct.', 'It makes mainly mucus.'],
  },
  secretionModes: {
    f: ['<b>Merocrine:</b> products leave by exocytosis and the cell stays whole (salivary, pancreatic, eccrine sweat).', '<b>Apocrine:</b> the top of the cell breaks off with the secretion (mammary lipid, apocrine sweat).', '<b>Holocrine:</b> the whole cell breaks down and becomes the secretion (sebaceous gland).'],
    l: ['Most glands are merocrine; do not call a mammary gland holocrine.', 'Apocrine secretion is partly merocrine: the milk proteins are released by exocytosis and the lipid by the apocrine route.'],
    a: ['Holocrine glands need constant renewal of cells from the base.'],
  },
};

export const pages = {
  'x-bt093': 'glandDev',
  'x-bt095': 'endocrineMajor',
  'x-bt096': 'endoClumps',
  'x-bt096-2': 'endoFollicles',
  'x-bt096-3': 'endoCords',
  'x-bt097': 'exoGland',
  'x-bt098': 'adrenalLayers',
  'x-bt101': 'glandTypesDraw',
  'x-bt102': 'tubularSimple',
  'x-bt103': 'coiledTubular',
  'x-bt104': 'branchedTubular',
  'x-bt105': 'acinarSimple',
  'x-bt106': 'branchedAcinar',
  'x-bt109': 'nameGlandsAD',
  'x-bt110': 'nameGlandsEH',
  'x-bt112': 'ductSystem',
  'x-bt115': 'ductsMicro',
  'x-bt117': 'ductLevels',
  'x-bt118': 'striatedDuct',
  'x-bt120-2': 'serousMucous',
  'x-bt121': 'mixedGland',
  'x-bt122': 'submandibular',
  'x-bt122-2': ['mixedGland', 'Labels: serous acini (SA), mucous acini (MA), a duct in connective tissue (DCT) and an excretory duct; match each to its look.'],
  'x-bt122-3': 'parotidSerous',
  'x-bt123-2': 'secretionModes',
};
