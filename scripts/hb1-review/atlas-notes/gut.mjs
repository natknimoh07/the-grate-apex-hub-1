// Atlas notes for "Organs Atlas II" (the gut and mouth, anatomy-07c): see atlas-notes/epithelium-simple.mjs for the format.
export const concepts = {
  tubeFourCoats: {
    f: ['A <b>folded lumen</b> with four coats from inside out: <b>mucosa</b> (epithelium, lamina propria, muscularis mucosae), <b>submucosa</b>, <b>muscularis externa</b> and <b>adventitia or serosa</b>.', 'A thick muscularis externa in two layers (inner circular, outer longitudinal).'],
    l: ['Check the epithelium first: stratified squamous with submucosal glands = oesophagus.', 'This identification is uncertain on its page.'],
    a: ['The upper third of the oesophageal muscle is skeletal, the middle third mixed and the lower third smooth.', 'The oesophagus has an adventitia (not serosa) except for a short piece below the diaphragm.'],
  },
  oesophagus: {
    f: ['A thick <b>non-keratinised stratified squamous</b> lining.', '<b>Submucosa with mucous glands</b> (oesophageal glands proper) and a muscularis mucosae of longitudinal smooth muscle.', 'The lumen is collapsed and folded into longitudinal folds, which makes it star-shaped.'],
    l: ['Glands in the submucosa distinguish the oesophagus from the rest of the gut tube (the duodenum has them too, but a different epithelium).', 'Muscle bundles beside the wall may be skeletal in the upper part.'],
    a: ['The oesophagus carries food by peristalsis; the epithelium resists abrasion.', 'The mucous glands lubricate the passage of food.', 'Reflux can cause Barrett’s oesophagus, where the lining changes to columnar.'],
  },
  ogJunction: {
    f: ['<b>Stratified squamous epithelium</b> of the oesophagus ends abruptly and <b>simple columnar epithelium</b> of the stomach begins.', 'The lamina propria beneath changes from plain connective tissue to glands.'],
    l: ['The change is in one spot; the transition is sharp.', 'Cardiac glands (mucous) lie just below the junction.'],
    a: ['This is the squamocolumnar junction of the gut; it is the site of Barrett’s metaplasia and of cancers.', 'The lower oesophageal sphincter is a physiological sphincter at this level.'],
  },
  rugae: {
    f: ['<b>Folds (rugae)</b> of mucosa and submucosa packed with <b>straight gastric glands</b>.', 'The surface is lined by mucous columnar cells; pits (foveolae) dip into the mucosa.', 'A thick muscularis externa lies below.'],
    l: ['Rugae include the submucosa in their core; mucosal ridges alone are not rugae.', 'Rugae flatten when the stomach fills.'],
    a: ['The stomach has three muscle layers (inner oblique, middle circular, outer longitudinal).', 'The pits and glands are the units of acid and enzyme secretion.'],
  },
  rugaCore: {
    f: ['A <b>ruga</b>: a fold of mucosa lifted by a <b>core of submucosa</b>.', 'The muscularis externa lies beneath the base of the fold.', 'The glands in the mucosa are cut in various planes.'],
    l: ['The submucosal core is pale pink with vessels.', 'The core has no muscle, so it is not a plica circularis (small intestine) but similar in plan.'],
    a: ['Rugae allow the stomach to expand and let the stomach hold more food.'],
  },
  stomachLayers: {
    f: ['<b>Mucosa</b> with gastric glands and a thin <b>muscularis mucosae</b>, then <b>submucosa</b>, <b>muscularis externa</b> (three layers) and the <b>serosa</b>.', 'The labels name each coat.'],
    l: ['The muscularis mucosae is the thin dark pink line separating glands from submucosa.'],
    a: ['The stomach wall has a serosa (visceral peritoneum) because it is intraperitoneal.'],
  },
  gastricGlandsLow: {
    f: ['<b>Long straight glands</b> open into short pits; a thick muscularis lies beneath.', 'The glands look like closely packed tubes with pale pink and purple cells.'],
    l: ['The pits are short and the glands are long: the opposite of the pyloric region (long pits, short glands).', 'This identification is uncertain on its page.'],
    a: ['Fundic and body glands make acid and pepsinogen; pyloric glands make mucus and gastrin.'],
  },
  fundicGlands: {
    f: ['<b>Surface mucous cells</b> line the pits.', 'Deeper, <b>pale-pink parietal cells</b> are large and round with a central nucleus (fried-egg look).', '<b>Purple (basophilic) chief cells</b> fill the base of the gland.'],
    l: ['Parietal cells are pink and are in the neck and upper body; chief cells are blue-purple and are at the base.', 'Mucous neck cells are between the surface cells and the parietal cells.'],
    a: ['Parietal cells make hydrochloric acid and intrinsic factor (needed for vitamin B12 absorption).', 'Chief cells make pepsinogen and gastric lipase.', 'Enteroendocrine cells such as G cells (gastrin) and enterochromaffin-like cells (histamine) are also present.'],
  },
  smallWall: {
    f: ['<b>Villi and crypts</b> in the mucosa, a submucosa, a <b>two-layer muscularis externa</b> and the serosa.', 'The plate shows the whole wall at low power.'],
    l: ['Villi mean small intestine; no villi means colon or stomach.'],
    a: ['The small intestine is the main site of absorption, helped by plicae, villi and microvilli.'],
  },
  plica: {
    f: ['A <b>circular fold (plica circularis)</b> with a <b>submucosal core</b> covered by villi.', 'Plicae, villi and microvilli increase the surface area.'],
    l: ['The plicae are permanent folds; the villi are finger-like mucosal projections.', 'Plicae are well developed in the jejunum.'],
    a: ['The jejunum has tall, thin villi and plicae; it has few goblet cells and no Peyer’s patches.'],
  },
  smallLow: {
    f: ['<b>Tall villi</b> project into the lumen above a thin muscularis.', 'The wall has mucosa, submucosa and muscularis externa.'],
    l: ['A cut villus can look like an island.'],
    a: ['Villi are mucosal only; plicae contain submucosa.'],
  },
  collapsedSmall: {
    f: ['Two walls of a <b>collapsed intestine</b> face each other, each with villi and crypts.', 'The lumen is a narrow cleft between the two walls.'],
    l: ['Do not count the two walls as two organs.', 'This identification is uncertain on its page.'],
    a: ['The empty intestine collapses, so the mucosa is folded.'],
  },
  duodenumCheck: {
    f: ['<b>Villi</b> cut across on one side and <b>glands deep in the wall</b> on the other.', 'Brunner glands lie in the submucosa below the muscularis mucosae.'],
    l: ['The submucosal glands are the only certain sign of the duodenum.', 'This identification is uncertain on its page.'],
    a: ['The duodenum receives bile and pancreatic juice at the major duodenal papilla.'],
  },
  brunner: {
    f: ['<b>Villi</b> at the surface and <b>pale mucous glands</b> (arrows) below the muscularis mucosae.', 'The glands are branched tubuloacinar and extend into the submucosa.'],
    l: ['Glands below the muscularis mucosae (not above) are Brunner glands; crypts are above it.', 'This identification is uncertain on its page.'],
    a: ['Brunner glands secrete alkaline mucus with bicarbonate to protect the duodenum and raise the pH for pancreatic enzymes.'],
  },
  ileum: {
    f: ['<b>Short villi</b> above a large <b>lymphoid nodule</b> (part of a Peyer’s patch) in the mucosa and submucosa.', 'More goblet cells than in the duodenum.'],
    l: ['Peyer’s patches are the sign of the ileum.', 'Aggregated nodules may push through the muscularis mucosae.'],
    a: ['Peyer’s patches have M cells that sample antigens from the lumen.', 'The ileum absorbs vitamin B12, bile salts and what is left of nutrients.'],
  },
  colonCrypts: {
    f: ['<b>Crypts cut in different planes</b>, packed with <b>pale goblet cells</b>; no villi.', 'The surface is flat and lined by columnar absorptive cells with a thin brush border.', 'Tubular glands run straight to the muscularis mucosae.'],
    l: ['Cut across, the crypts look like rings of pale cells; the goblet cells make them look empty.', 'There are many goblet cells and no Paneth cells in the colon (usually).'],
    a: ['The colon absorbs water and electrolytes and forms faeces; the mucus lubricates it.', 'Colon cancer usually starts in the crypts.'],
  },
  colonCheck: {
    f: ['<b>Straight tubular glands</b> reach the muscularis mucosae; the surface is fairly flat.'],
    l: ['Flat surface + straight crypts + many goblet cells = colon.', 'This identification is uncertain on its page.'],
    a: ['The colon wall has the muscularis externa gathered into the taeniae coli.'],
  },
  colon: {
    f: ['<b>Straight crypts with goblet cells</b>, <b>no villi</b>, then the muscularis externa.', 'Lymphoid nodules may be present in the lamina propria.'],
    l: ['The crypts are evenly spaced and parallel to each other.'],
    a: ['The ascending colon absorbs more water; the descending colon stores faeces.'],
  },
  rectum: {
    f: ['<b>Crypts with goblet cells</b> and a <b>lymphoid nodule</b> in the mucosa.', 'The rectal crypts are deeper than in the colon.'],
    l: ['Do not mistake a large nodule for the appendix; the appendix has a small lumen ringed by follicles.', 'This identification is uncertain on its page.'],
    a: ['At the anorectal junction the epithelium changes to stratified squamous (anal canal).'],
  },
  appendix: {
    f: ['A <b>small, round lumen</b> ringed by <b>many lymphoid follicles</b> in the mucosa and submucosa.', 'The lumen is often irregular or filled with debris; crypts are few and short.', 'A complete muscularis externa and serosa surround it.'],
    l: ['The follicles fill most of the wall: the lumen is small because of lymphoid tissue.', 'The lining resembles the colon but with fewer crypts.'],
    a: ['The appendix is part of the gut-associated lymphoid tissue (GALT).', 'Obstruction of the lumen by a faecolith or enlarged lymphoid tissue causes appendicitis.'],
  },
  lining: {
    f: ['Glandular columnar mucosa on one side changes to <b>stratified squamous epithelium</b> on the other.'],
    l: ['The change shows that two organs or two regions meet: oesophagus and stomach or rectum and anus.', 'This identification is uncertain on its page.'],
    a: ['These junctions are common sites of metaplasia and cancer.'],
  },
  tongue: {
    f: ['<b>Papillae</b> of stratified squamous epithelium over <b>interlacing bundles of skeletal muscle</b>.', 'Muscle fibres run in three directions (long, cross and oblique).', 'Mucous and serous glands lie among the muscle bundles.'],
    l: ['The surface is covered by papillae (filiform are the most numerous; fungiform have taste buds).', 'Do not mistake the skeletal muscle for smooth muscle: look for striations and edge nuclei.'],
    a: ['Taste buds are in fungiform, foliate and circumvallate papillae; filiform papillae have none.', 'Von Ebner glands are serous glands that open at the base of circumvallate papillae.'],
  },
  tongueLip: {
    f: ['A <b>stratified squamous lining</b> beside <b>skeletal muscle</b> and mucous glands.'],
    l: ['Find the muscle and the glands before deciding between lip, tongue and cheek.', 'This identification is uncertain on its page.'],
    a: ['The oral mucosa has a keratinised part (gingiva, hard palate) and a non-keratinised part (cheek, floor of mouth).'],
  },
  lip: {
    f: ['<b>Hair follicles and sebaceous glands</b> sit above <b>skeletal muscle</b> (orbicularis oris).', 'The lip has skin on the outside, a red vermilion zone and oral mucosa inside.'],
    l: ['The red zone has no glands and a thin keratin layer, which lets the blood show through.', 'This identification is uncertain on its page.'],
    a: ['Minor salivary glands lie in the oral submucosa of the lip.'],
  },
};

export const pages = {
  'x-p1-123': 'tubeFourCoats',
  'x-p1-84a': 'oesophagus',
  'x-p2-358': 'ogJunction',
  'x-p1-133a': 'rugae',
  'x-p2-318': 'rugaCore',
  'x-p2-318b': 'rugaCore',
  'x-p2-315': 'stomachLayers',
  'x-p2-313': 'gastricGlandsLow',
  'x-p2-331': 'fundicGlands',
  'x-p1-125': 'smallWall',
  'x-p1-130': 'plica',
  'x-p2-326': 'smallLow',
  'x-p2-360': 'collapsedSmall',
  'x-p1-129': 'duodenumCheck',
  'x-p1-135': 'brunner',
  'x-p2-319': 'ileum',
  'x-p1-131': 'colonCrypts',
  'x-p1-128a': 'colonCheck',
  'x-p2-362a': 'colon',
  'x-p2-362b': 'rectum',
  'x-p2-324': 'appendix',
  'x-p3-20': 'lining',
  'x-p2-327': 'tongue',
  'x-p2-336': 'tongueLip',
  'x-p2-337a': 'lip',
};
