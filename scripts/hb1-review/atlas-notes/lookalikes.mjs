// Atlas notes for "Look-alike Micrographs" (anatomy-09c): see atlas-notes/epithelium-simple.mjs for the format.
// Each pair page gets one concept: how to identify each picture (A and B), the traps, and the anatomy behind the difference.
export const concepts = {
  laUreterDeferens: {
    f: ['<b>A, ureter:</b> a wide <b>star-shaped lumen</b> lined by <b>transitional epithelium</b> (dome-shaped surface cells), a moderate muscle coat and fibrous adventitia.', '<b>B, ductus deferens:</b> a <b>small, narrow lumen</b> lined by pseudostratified columnar epithelium with stereocilia, inside a <b>very thick muscle wall</b> of three layers.'],
    l: ['Compare the thickness of the wall with the size of the lumen: in the ductus deferens the muscle is several times wider than the lumen.', 'Both lumens are folded, so “star-shaped” alone does not decide; read the lining.', 'Muscle layers: the ureter has an inner longitudinal and outer circular layer (plus a third outer layer in its lower third); the ductus deferens has inner longitudinal, middle circular and outer longitudinal.'],
    a: ['The ureter runs from the renal pelvis to the bladder and carries urine by peristalsis; the ductus deferens runs from the epididymis through the inguinal canal and carries sperm.', 'The ductus deferens is cut in a vasectomy and feels firm like a cord in the spermatic cord.'],
  },
  laEpididymisTubule: {
    f: ['<b>A, epididymis:</b> one coiled duct cut many times, lined by <b>tall pseudostratified cells with long stereocilia</b>, a <b>smooth lumen full of sperm</b> and a thin ring of smooth muscle.', '<b>B, seminiferous tubule:</b> a thick lining of <b>germ cells at different stages</b> (spermatogonia to spermatids) and Sertoli cells, a ragged lumen and <b>Leydig cells</b> in the tissue between tubules.'],
    l: ['Ask: is the wall one even layer of tall cells (epididymis) or many layers of different cells (tubule)?', 'Sperm in the lumen alone does not decide: both contain them, but only the epididymis has them packed in a smooth, round lumen.', 'Leydig cells between the structures point to the testis.'],
    a: ['Sperm are made in the seminiferous tubules, travel through the rete testis and efferent ductules, and mature and are stored in the epididymis.', 'Stereocilia are long non-motile microvilli that absorb fluid.'],
  },
  laSVTube: {
    f: ['<b>A, seminal vesicle:</b> thin folds that join into a <b>honeycomb of chambers</b>, lined by non-ciliated pseudostratified or simple columnar cells, with a <b>thick</b> inner circular and outer longitudinal muscle wall.', '<b>B, uterine tube (ampulla):</b> <b>branching folds that fill the lumen</b>, lined by simple columnar epithelium with many <b>ciliated cells</b>, with a <b>thin</b> muscle wall.'],
    l: ['Look for cilia on the surface cells: ciliated cells mean the tube.', 'Look at the muscle: thick and obvious in the seminal vesicle, thin in the tube.', 'Pink secretion pooled in the chambers is typical of the seminal vesicle.'],
    a: ['The seminal vesicle makes about 60% of the volume of semen (alkaline, rich in fructose); the uterine tube carries the oocyte towards the uterus and is where fertilisation usually happens.'],
  },
  laHyalineElastic: {
    f: ['<b>A, hyaline cartilage:</b> a <b>smooth, glassy, pale-blue matrix</b> with chondrocytes in lacunae, often in <b>isogenous groups</b>, and a perichondrium.', '<b>B, elastic cartilage:</b> a matrix <b>packed with dark, branching elastic fibres</b> (seen with a special stain) and larger, closely set cells.'],
    l: ['In H&E the elastic fibres may look like a faint network; a special stain such as orcein shows them clearly.', 'Use the site: ear and epiglottis are elastic; trachea, ribs and joint surfaces are hyaline.', 'Do not confuse the fibres of elastic cartilage with the thick parallel collagen of fibrocartilage.'],
    a: ['Elastic cartilage keeps its shape but springs back when bent (the ear and the epiglottis).', 'Hyaline cartilage is the most common type, forms the embryonic skeleton and calcifies with age; elastic cartilage rarely calcifies.'],
  },
  laFibroDense: {
    f: ['<b>A, fibrocartilage:</b> <b>round chondrocytes in lacunae</b>, often lined up in rows between bundles of collagen, with <b>no perichondrium</b>.', '<b>B, dense regular connective tissue:</b> parallel collagen bundles with <b>flat, dark fibroblast nuclei</b> in rows between them and no lacunae.'],
    l: ['Look at the cells: round with a clear space round them = chondrocytes in lacunae; flat and squeezed = fibroblasts.', 'Both have rows of cells between parallel bundles, so check the shape of the nucleus and the halo.', 'Neither has a perichondrium: its absence does not separate them.'],
    a: ['Fibrocartilage is found in intervertebral discs, the pubic symphysis and the menisci; dense regular tissue forms tendons and ligaments.', 'Fibrocartilage resists compression and tension together.'],
  },
  laSkeletalCardiac: {
    f: ['<b>A, skeletal muscle:</b> long, <b>unbranched</b> fibres with <b>many flat nuclei at the edge</b> of each fibre and clear cross-striations.', '<b>B, cardiac muscle:</b> shorter, <b>branching</b> fibres with <b>one or two central nuclei</b> and dark <b>intercalated discs</b> across the fibres.'],
    l: ['Find the nuclei first: edge and many = skeletal; centre and one or two = cardiac.', 'Intercalated discs are thin, dark, step-like lines across the fibre; they are the sure sign of cardiac muscle.', 'Branching of fibres in a longitudinal cut also points to cardiac muscle.'],
    a: ['Skeletal muscle is voluntary and each fibre is a multinucleate syncytium; cardiac muscle is involuntary and its cells are joined by gap junctions in the discs so the heart contracts as one.', 'Skeletal muscle repairs with satellite cells; cardiac muscle has almost no regeneration.'],
  },
  laSmoothDense: {
    f: ['<b>A, smooth muscle:</b> spindle cells with <b>cigar-shaped nuclei inside the cells</b>, staggered, in pink cytoplasm with no striations; in cross-section the nuclei are at different levels.', '<b>B, dense regular connective tissue:</b> <b>wavy, pale pink collagen</b> in parallel bundles with <b>flat, thin nuclei in rows between the fibres</b>.'],
    l: ['Smooth muscle is pinker and more cellular; collagen is paler and has few nuclei.', 'Smooth-muscle nuclei look corkscrewed when the cell contracts; fibroblast nuclei stay flat and thin.', 'Cells tapering at both ends are muscle cells; fibres with no cell outlines are collagen.'],
    a: ['Smooth muscle is involuntary and found in the walls of hollow organs and vessels; dense regular tissue forms tendons and ligaments and has little blood supply.'],
  },
  laKeratinised: {
    f: ['<b>A, keratinised stratified squamous (skin):</b> a surface layer of <b>dead keratin with no nuclei</b> and a visible <b>granular layer</b> (dark keratohyalin granules) under it.', '<b>B, non-keratinised stratified squamous (for example oesophagus or vagina):</b> flat surface cells that <b>keep their nuclei</b> and no granular layer.'],
    l: ['Look at the very top: pink flaky layer without nuclei = keratin.', 'The granular layer is only found where keratin forms.', 'Both have connective-tissue papillae below, so papillae do not separate them.'],
    a: ['Keratin makes the skin tough and waterproof; wet surfaces (mouth, oesophagus, anal canal, vagina) stay moist and soft because they are non-keratinised.', 'Palms and soles have the thickest keratin layer (thick skin).'],
  },
  laTransitionalSquamous: {
    f: ['<b>A, transitional epithelium (urothelium):</b> several layers with <b>large dome-shaped surface cells</b>, some of them <b>binucleate</b>, and a fairly flat base.', '<b>B, stratified squamous:</b> a thick lining whose <b>surface cells are flat</b>, over connective tissue that pushes up in papillae.'],
    l: ['Look at the top layer: domed and bulging = transitional; flat = squamous.', 'Transitional epithelium can look flatter when the bladder is stretched, so check the site and the base too.', 'Papillae under the lining suggest squamous epithelium.'],
    a: ['Transitional epithelium lines the renal pelvis, ureter, bladder and part of the urethra and stretches as the bladder fills.', 'Its surface cells have plaques that make it waterproof against urine.'],
  },
  laPseudoSimple: {
    f: ['<b>A, pseudostratified ciliated columnar (airway):</b> nuclei at <b>many different heights</b>, <b>cilia</b> on the surface and goblet cells.', '<b>B, simple columnar (intestine or stomach):</b> one tidy row of nuclei near the base, with a <b>brush border</b> of microvilli (intestine) or a mucous surface (stomach).'],
    l: ['Look at the nuclei: staggered in several rows = pseudostratified; lined up in one row = simple.', 'All the cells of a pseudostratified epithelium reach the basement membrane even though they look layered.', 'Cilia are longer and more separate than a brush border.'],
    a: ['Pseudostratified ciliated epithelium lines the trachea and bronchi, and cilia sweep mucus towards the throat.', 'Simple columnar epithelium of the gut is built for absorption and secretion.'],
  },
  laThyroidKidney: {
    f: ['<b>A, thyroid:</b> round <b>follicles of many sizes</b> filled with <b>pink colloid</b>, lined by simple cuboidal cells, with pale <b>parafollicular (C) cells</b> in between.', '<b>B, kidney cortex:</b> <b>tubules cut in many planes</b> with empty lumens or a brush border (proximal tubule) and <b>glomeruli</b> nearby.'],
    l: ['Colloid inside a lumen means thyroid; a glomerulus nearby means kidney.', 'Colloid can shrink away from the follicle edge, leaving scalloped spaces.', 'Proximal tubule cells are pink and tall with a fuzzy edge; thyroid cells are pale and low.'],
    a: ['The thyroid stores hormone as thyroglobulin in the colloid; the kidney filters blood at the glomerulus and modifies the filtrate in the tubules.'],
  },
  laPancreasParotid: {
    f: ['<b>A, pancreas:</b> many pancreatic acini and pale <b>islets of Langerhans</b>, with few small ducts and little fat.', '<b>B, parotid gland:</b> serous acini with <b>many striated ducts</b> and often <b>fat cells</b> between the lobules.'],
    l: ['Pale islets in the middle of dark acini mean pancreas.', 'Fat cells and a rich set of striated ducts mean parotid.', 'Both are serous glands, so the cells of the acini look alike: look at what lies between them.'],
    a: ['The pancreas is both exocrine (digestive enzymes) and endocrine (insulin and glucagon from the islets); the parotid is the largest salivary gland and is purely serous.'],
  },
  laSmallLarge: {
    f: ['<b>A, small intestine:</b> <b>villi</b> with a brush border and some goblet cells, with <b>crypts</b> between the villi.', '<b>B, large intestine:</b> a <b>flat surface with no villi</b> and <b>long straight crypts</b> packed with <b>goblet cells</b>.'],
    l: ['Villi mean small intestine, and a flat surface means large intestine.', 'Count goblet cells: very many in the colon, fewer in the small intestine.', 'Be careful with a cut across the base of the villi, which can look flat; look at the next field.'],
    a: ['The small intestine absorbs nutrients; the large intestine absorbs water and makes mucus for the faeces.', 'Plicae, villi and microvilli together greatly increase the absorbing area of the small intestine.'],
  },
  laStomachColon: {
    f: ['<b>A, stomach (fundus):</b> <b>gastric pits</b> over <b>long glands</b> with pink <b>parietal cells</b> and purple <b>chief cells</b>; the surface cells are mucous cells and no goblet cells are present.', '<b>B, colon:</b> <b>straight crypts</b> packed with pale <b>goblet cells</b> and a flat surface.'],
    l: ['Pink and purple cell types in the glands mean stomach; empty-looking goblet cells mean colon.', 'The pits are shorter than the glands in the stomach; in the colon the crypts run straight down to the muscularis mucosae.'],
    a: ['Parietal cells make acid and intrinsic factor, and chief cells make pepsinogen; the colon has no villi and has lymphoid nodules in its wall.'],
  },
  laOesophagusVagina: {
    f: ['<b>A, oesophagus:</b> <b>non-keratinised stratified squamous</b> epithelium, a muscularis mucosae, <b>oesophageal glands in the submucosa</b> and a muscularis externa (skeletal above, smooth below).', '<b>B, vagina:</b> the <b>same epithelium</b>, but <b>no glands at all</b> and smooth muscle in ill-defined layers.'],
    l: ['The lining is the same, so look at the wall: glands in the submucosa mean oesophagus.', 'The oesophagus has a muscularis mucosae and a lumen that is often collapsed; the vagina has a thick, pale, glycogen-rich epithelium.', 'In the vagina mucus comes from the cervix and the vestibular glands, not from the wall.'],
    a: ['The oesophagus carries food to the stomach, so its glands make lubricating mucus; the vagina is the birth canal and stays acid because of glycogen and lactobacilli.'],
  },
  laNodeSpleen: {
    f: ['<b>A, lymph node:</b> an outer <b>cortex with follicles</b> just under the capsule, an inner <b>medulla with cords and sinuses</b> and a <b>subcapsular sinus</b>.', '<b>B, spleen:</b> dark red <b>red pulp</b> with scattered <b>white pulp</b> nodules, each with a <b>central arteriole</b>, and no subcapsular sinus.'],
    l: ['A follicle with a vessel running through its middle is white pulp of the spleen.', 'A cortex and a medulla that are clearly separated mean lymph node.', 'The spleen is much redder because of the blood in the red pulp.'],
    a: ['Lymph nodes filter lymph; the spleen filters blood, removes old red blood cells and stores platelets.', 'Lymph enters a node through afferent vessels and leaves at the hilum.'],
  },
  laProlifSecretory: {
    f: ['<b>A, proliferative endometrium:</b> <b>straight, narrow glands</b> with empty lumens in a dense stroma (oestrogen, days 5 to 14).', '<b>B, secretory endometrium:</b> <b>coiled, saw-toothed, wide glands</b> full of secretion in an oedematous stroma (progesterone, days 15 to 28).'],
    l: ['Look at the gland outline: straight tubes or saw-toothed tubes.', 'Gland lumens with pink secretion also indicate the secretory phase.', 'A very thick lining with wavy glands is late secretory.'],
    a: ['Oestrogen from the growing follicles drives the proliferative phase; progesterone from the corpus luteum drives the secretory phase.', 'If no pregnancy occurs, the functional layer is shed in menstruation.'],
  },
  laGraafianLuteum: {
    f: ['<b>A, Graafian (mature) follicle:</b> a large <b>fluid-filled antrum</b> with an <b>oocyte</b> on a cumulus, lined by <b>granulosa cells</b> and surrounded by theca.', '<b>B, corpus luteum:</b> a <b>folded wall of large pale lutein cells</b> round a small centre with a clot or connective tissue and <b>no oocyte</b>.'],
    l: ['Look for the antrum and the oocyte: they are only in the follicle.', 'Lutein cells are large, pale and polygonal and fill the wall; granulosa cells in the follicle are small and layered.', 'The corpus luteum is a solid-looking structure, while the follicle looks hollow.'],
    a: ['The follicle makes oestrogen before ovulation; the corpus luteum makes progesterone and some oestrogen after ovulation and lasts about 14 days unless pregnancy occurs.'],
  },
  laInactiveLactating: {
    f: ['<b>A, inactive breast:</b> <b>few small ducts</b> in abundant dense connective tissue and fat, with <b>empty lumens</b>.', '<b>B, lactating breast:</b> <b>many dilated alveoli full of milk</b> with only thin connective tissue septa between them.'],
    l: ['Count how much of the field is glandular: little = inactive, most = lactating.', 'Pink secretion with fat droplets in the lumen means lactation.', 'Some alveoli in a lactating gland may be empty or collapsed.'],
    a: ['Oestrogen and progesterone build the ducts and alveoli in pregnancy, and prolactin makes milk after birth; oxytocin makes myoepithelial cells squeeze it out.'],
  },
  laTestisOvary: {
    f: ['<b>A, testis:</b> many round <b>seminiferous tubules</b> packed with germ cells, <b>Leydig cells</b> between them and a <b>thick tunica albuginea</b>.', '<b>B, ovary:</b> <b>follicles at different stages</b> (each with one oocyte) in a cellular stroma, with a thin tunica albuginea under a <b>surface layer of cuboidal cells</b>.'],
    l: ['A tubule with layers of germ cells or a follicle with one large oocyte settles it.', 'The ovary has a central medulla with large vessels; the testis has a mediastinum with the rete.', 'Both have a pale capsule, so do not rely on it alone.'],
    a: ['The testis makes sperm and testosterone; the ovary makes oocytes, oestrogen and progesterone.', 'Both are gonads that develop from the same ridge in the embryo.'],
  },
  laAdiposeMucous: {
    f: ['<b>A, white adipose tissue:</b> large, <b>round, empty-looking cells</b> (the fat was dissolved out) each with <b>one flat nucleus at the rim</b>, in a honeycomb with no lumens.', '<b>B, mucous gland:</b> <b>pale, foamy cells</b> arranged in <b>acini round a small central lumen</b>, with flat nuclei pushed to the base of each cell.'],
    l: ['Look for lumens: acini have one, adipose tissue has none.', 'Mucous cells are smaller and pale grey-blue; fat cells are much larger and empty.', 'The signet-ring shape of a fat cell comes from the nucleus at the edge.'],
    a: ['White adipose tissue stores energy and insulates the body; mucous glands make mucin, which forms mucus.'],
  },
};

export const pages = Object.fromEntries([
  'laUreterDeferens', 'laEpididymisTubule', 'laSVTube', 'laHyalineElastic', 'laFibroDense', 'laSkeletalCardiac', 'laSmoothDense',
  'laKeratinised', 'laTransitionalSquamous', 'laPseudoSimple', 'laThyroidKidney', 'laPancreasParotid', 'laSmallLarge', 'laStomachColon',
  'laOesophagusVagina', 'laNodeSpleen', 'laProlifSecretory', 'laGraafianLuteum', 'laInactiveLactating', 'laTestisOvary', 'laAdiposeMucous',
].map((key, i) => [`la-${i + 1}`, key]));
