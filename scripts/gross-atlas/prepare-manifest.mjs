// Convert the Commons discovery inventory into objective-mapped image records.
// This is a metadata step only; the downloader later hashes each actual file
// and keeps only byte-distinct licensed assets.
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const input = process.argv[2] ?? 'scratch/gross-atlas-commons-candidates.json';
const output = process.argv[3] ?? 'scratch/gross-atlas-prepared.json';
const rows = JSON.parse(await readFile(input, 'utf8')).candidates;

const allowed = {
  cardiovascular: new Set([
    "Gray's Anatomy plates of cardiovascular system", 'Dissection of the human heart',
    'Anatomy of the human cardiovascular system', 'Anatomy of the human heart',
    'Human heart cross-section', 'Human heart valves', 'Human coronary vessels',
    'Human heart muscles', 'Human heart anatomy', 'Human aorta',
    'Human pericardium', 'Mediastinum', 'Pericardium', 'Cardiac conduction system',
    'Coronary arteries', 'Cardiac veins', 'Heart chambers', 'Pulmonary trunk',
    'Cardiac skeleton', 'Right atrium', 'Right ventricle', 'Left atrium', 'Left ventricle',
    'Coronary veins', 'Heart conduction', 'Pericardial sinuses', 'Heart surface marking',
    'Aortic arch', 'Thoracic aorta', 'Abdominal aorta', 'Pericardial cavity', 'Coronary sinus',
  ]),
  respiratory: new Set([
    "Gray's Anatomy plates of respiratory system", 'Human lungs anatomy',
    'Dissection of the human lungs', 'Anatomy of the human respiratory system',
    'Human upper respiratory tract', 'Anatomy of the human lower respiratory tract',
    'Larynx and lower respiratory tract', 'Larynx, trachea and bronchi', 'Human diaphragm',
    'Human pleura', 'Thoracic wall', 'Human larynx', 'Human trachea', 'Pleura',
    'Human thoracic cage', 'Intercostal muscles', 'Bronchopulmonary segments', 'Bronchial tree',
    'Pleural recesses', 'Bronchopulmonary segment', 'Lung hilum', 'Lung lobes', 'Intercostal spaces',
    'Main bronchi', 'Pleural cavity',
  ]),
  gastrointestinal: new Set([
    "Gray's Anatomy plates of digestive system", 'Human digestive system',
    'Anatomy of the human abdomen', 'Dissection of the human abdomen',
    'Human abdominal digestive organs', 'Gastrointestinal tract', 'Mesentery',
    'Human spleen', 'Human stomach', 'Human pancreas', 'Human esophagus', 'Human intestines', 'Livers',
    'Human rectum and anus', 'Gallbladder', 'Human portal vein',
    'Arterial system of the human abdomen', 'Human large intestines',
    'Abdominal wall', 'Inguinal canal', 'Celiac artery', 'Superior mesenteric artery',
    'Inferior mesenteric artery', 'Anal canal',
    'Coeliac trunk', 'Mesenteric arteries', 'Portosystemic anastomosis', 'Rectus sheath',
    'Abdominal muscles', 'Abdominal lymph nodes', 'Human anal canal',
    'Coeliac artery', 'Celiac trunk', 'Mesenteric vasculature',
    // Batch 4. The inferior vena cava is taught with the posterior abdominal wall.
    'Inferior vena cava', 'Vermiform appendix', 'Cecum', 'Caecum', 'Human duodenum', 'Duodenum',
    'Jejunum', 'Ileum', 'Human rectum', 'Pancreatic duct', 'Bile ducts', 'Portal vein',
    'Human peritoneum', 'Peritoneum', 'Greater omentum', 'Lesser omentum', 'Gastroduodenal artery',
    'Rectus abdominis muscle', 'Thoracic duct',
  ]),
};
for (const category of [
  'Human aorta', 'Human heart', 'Pulmonary artery', 'Atrial appendage', 'Aortic valve', 'Tricuspid valve',
  'Pulmonary valve', 'Papillary muscles', 'Electrical conduction system of the heart', 'Sinoatrial node',
  'Atrioventricular node', 'Superior vena cava',
]) allowed.cardiovascular.add(category);
for (const category of [
  'Bronchi', 'Human lungs', 'Human rib cage', 'Rib cage', 'Human sternum', 'Thoracic diaphragm', 'Phrenic nerve',
  'Epiglottis', 'Vocal folds', 'Thyroid cartilage', 'Cricoid cartilage', 'Human pharynx', 'Nasal cavity',
]) allowed.respiratory.add(category);

// Files that are not gross human anatomy, or that would teach the wrong thing in an
// identification question, are left out (checked on the file's title and description).
const exclusions = [
  ['animal', /\b(?:pigs?|porcine|swine|sheep|ovine|lambs?|cows?|bovine|calf|chickens?|hens?|ducks?|geese|goose|foie|rats?|mouse|mice|murine|rabbits?|dogs?|dog’s|dog's|canine|cats?|feline|felis|horses?|equine|fish|birds?|frogs?|deer|goats?|monkeys?|macaques?|zebrafish|primates?|veterinary|animals?|zookeys|caecidae|species|genus|mollus\w*|gastropods?|insects?|larva|bulls?|oxen|cattle|buffalo|camels?|elephants?|whales?|dolphins?|reptiles?|snakes?|lizards?|turtles?|sharks?|beef|pork|mutton|veal|offal|tripe)\b/i],
  ['microscopy', /histolog|micrograph|microscop|H&E|haematoxylin|hematoxylin|\bstain(?:ed|ing)?\b|cytolog|(?<!air )\bcells?\b|epitheli|\bvill(?:us|i)\b|\bx\s?\d{2,}\b|magnifi|hybridi[sz]ation|autoradiograph|\bin situ\b|\bculture\b|immunohisto|fluorescen|confocal/i],
  ['pre-modern drawing', /\b1[0-6]th[- ]?century|medieval|mediaeval|\b1[0-5]\d\d\b|tibet|ayurved|acupunct|vesalius|estienne|geminus|compendiosa|votive|\bBCE\b/i],
  ['embryology', /embryo|stage of development|development of the|\bfetus|\bfetal|foetus|foetal|week of development/i],
  ['ultrasound, endoscopy or ECG', /ultrasound|ultrasonograph|sonograph|echocardiog|\becho\b|endoscop|gastroscop|colonoscop|laparoscop|bronchoscop|laryngoscop|\bECG|\bEKG|electrocardiog|manometr|fluoroscop|barium|scintig|deglut|swallow|parasternal|apical (?:2|4|two|four)|transthoracic|short axis|long axis|subcostal view/i],
  ['pathology', /carcinoma|cancer|granulom|tumou?r|metasta|neoplas|lymphoma|cirrho|\bclot|thromb|croup|inflammation|itis\b|ulcer|polyp|infarct|necros|patholog|disease|syndrome|abscess|fistula|stenosis|aneurysm|poisoning|wound|injur|trauma|\blesions?\b|varic|atresia|malform|anomal|congenital|aortic dissection|dissection of the aorta|operation|surgery|surgical|transplant|implant|prosthe|stent|catheter|pacemaker|gallstone|gallenstein|\bstones?\b|\bdefects?\b|\basd\b|\bvsd\b|\bcpr\b|resuscitat|intubat|tracheostom|oxygen therapy|transtracheal|ventilator|venogram|fibrin|ground glass|spasm|congestion|\bdied\b|asthma|agenesis|\bgraft|\bvs\b/i],
  ['not anatomy', /ortholog|\bgenes?\b|protein|molecul|signalling|signaling|lineage|progenitor|mechanism|electrolyte|receptor|enzyme|\bgraphs?\b|\bcharts?\b|pressure|contracci|distensi|\bschool|onderwijs|exhibition|tentoonstelling|sculpture|statue|portrait|\bposter\b|\bstamps?\b|\blogo\b|\bicons?\b|emoji|cartoon|manuscript|cuisine|recipe|cooking|brockhaus|librsvg|rendersvg|corset|spiro|\breport\b|\bvol(?:ume)?\.? ?\d|\bversus\b|ofrenda|blackout|\btest\b|absorption|places of articulation|speech organ|pronunciation|phonet|vowel|consonant/i],
];
// Accented letters and common non-English anatomy words in a file title usually mean translated labels.
const accentedOrForeignTitle = /[àáâãäåæèéêëìíîïðñòóôõöøùúûüýÿąćčďęěėįłńňőřśšťůűųźżžçşğıß]|\bgray\d+(?!en\b)[a-z]{2}\b|\s(?:az|es|fr|de|it|pt|ru|tr|ca|eu|gl|pl|nl|hu|cs|sk|ro|bg|uk|sr|hr|sl|lt|lv|et|fi|sv|da|no|is|ga|cy|sq|mk|el|he|ar|fa|ur|hi|bn|ta|th|vi|id|ms|zh|ja|ko)(?:\s|$)|\bintestin\b|traducid|translated|traduit|\b(?:coeur|oreillette|droite|gauche|ventricule|pericarde|coupe|petite|grande|tabulae|corporis|humani|quibus|musculorum|anatomiae|anatomicae|sistema|système|systeme|apparato|aparato|numerad\w*|anatomia|corazon|coracao|pulmon\w*|estomago|higado|figura|herz|lunge|magen|leber|kehlkopf|darm|bauch|brustraum|cuore|polmon\w*|fegato|esofago|laringe|traquea|appareil|musculaires|muculaires|fibres|grene|ubication|be-x-old|syc|pa)\b|\((?:he|ar|fa|zh(?: ?[st])?|ja|ko|ru|uk|de|fr|es|it|pt|pl|nl|ca|tr|el|bg|sr|hy|ka|hi|ur|bn|ta|th|vi|id|ms|be|eu|gl|hu|cs|sk|ro|fi|sv|da|no|nb|et|lt|lv|sl|hr|mk|sq|az|kk|uz)\)/i;
const nonLatin = /[Ͱ-ϿЀ-ӿ԰-֏֐-׿؀-ۿऀ-ॿ฀-๿぀-ヿ㐀-鿿가-힯]/;
const nonEnglishTitle = /\b(?:deutsch|german|catalan|català|español|espanol|spanish|français|francais|french|italiano|italian|polski|polish|português|portuguese|русский|russian|nederlands|dutch|svenska|swedish|magyar|türkçe|turkish|arabic|persian|farsi|hebrew|chinese|japanese|korean|azerbaijani|basque|euskara)\b/i;

function decodeEntities(text) {
  return String(text ?? '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)));
}

function exclusionFor(title, description) {
  const text = `${title} ${description}`;
  const hit = exclusions.find(([, pattern]) => pattern.test(text));
  if (hit) return hit[0];
  if (nonEnglishTitle.test(title) || nonLatin.test(title) || accentedOrForeignTitle.test(title) || !descriptionMayBeEnglish(description)) return 'labels in another language';
  if (!titleLooksEnglish(title, description)) return 'labels in another language';
  return null;
}

// A positive English signal: an English anatomy word in the title, or an atlas-series code
// (Gray972, Sobo 1906 534, Slide2…) with an English description.
const ENGLISH_STEMS = ['heart', 'liver', 'stomach', 'bowel', 'intestin', 'arter', 'venous', 'vessel', 'valve', 'chest', 'thora', 'abdom', 'diaphragm', 'larynx', 'laryng', 'trache', 'windpipe', 'gallbladder', 'biliary', 'pancrea', 'spleen', 'splenic', 'duoden', 'jejun', 'ileum', 'colon', 'rectum', 'rectal', 'appendi', 'oesophag', 'esophag', 'sternum', 'sternal', 'costal', 'intercostal', 'nasal', 'sinus', 'pharyn', 'tonsil', 'epiglott', 'vocal', 'bronch', 'alveol', 'pleura', 'aorta', 'aortic', 'coronar', 'atrium', 'atria', 'ventric', 'cardiac', 'muscle', 'anatom', 'human', 'diagram', 'system', 'digestive', 'respirat', 'circulat', 'cardiovascular', 'mediastin', 'pericard', 'periton', 'omentum', 'mesenter', 'inguinal', 'canal', 'portal', 'coeliac', 'celiac', 'lymph', 'model', 'dissect', 'specimen', 'organs', 'torso', 'trunk', 'branch', 'blood', 'supply', 'cavity', 'cartilage', 'ligament', 'membrane', 'segment', 'lobes', 'hilum', 'fissure', 'surface', 'border', 'sagittal', 'coronal', 'axial', 'transverse', 'frontal', 'location', 'position', 'relation', 'structure', 'internal', 'external', 'interior', 'upper', 'lower', 'tract', 'airway', 'breathing', 'digestion', 'pulmonary', 'hepatic', 'gastric', 'iliac', 'femoral', 'subclavian', 'carotid', 'jugular', 'azygos', 'thymus', 'sphincter', 'pylor', 'fundus', 'caecum', 'cecum', 'sigmoid', 'vermiform', 'gland', 'nerve', 'phrenic', 'vagus', 'plexus', 'illustration', 'drawing', 'schem', 'label', 'numbered', 'showing', 'anterior', 'posterior', 'superior', 'inferior', 'lateral', 'medial', 'section', 'cross'];
const ENGLISH_WORDS = new Set(['lung', 'lungs', 'gut', 'vein', 'veins', 'gall', 'bile', 'duct', 'ducts', 'node', 'rib', 'ribs', 'nose', 'cord', 'cords', 'fold', 'folds', 'anal', 'anus', 'cava', 'body', 'wall', 'lobe', 'root', 'apex', 'base', 'view', 'left', 'right', 'front', 'back', 'side', 'tree', 'organ', 'parts', 'cast', 'the', 'of', 'and', 'with', 'from', 'how']);
const foreignFunctionWords = /\b(?:et|de|del|la|le|les|el|los|las|und|der|die|das|och|og|y|con|di|della|des|du|van|het|een|ze|em|dos|meyers)\b/i;
const seriesTitle = /^(?:gray\s?\d|sobo\b|grant\b|slide|dsc|img|image|fig|plate|blausen|anatomist|\d)/i;
function titleLooksEnglish(title, description) {
  if (foreignFunctionWords.test(title)) return false;
  const words = title.toLowerCase().match(/[a-z]+/g) ?? [];
  if (words.some((word) => ENGLISH_WORDS.has(word) || (word.length >= 4 && ENGLISH_STEMS.some((stem) => word.startsWith(stem))))) return true;
  return seriesTitle.test(title) && descriptionMayBeEnglish(description);
}

// Blood-vessel plates of regions these three courses do not teach (head, pelvis, lower limb).
const outsideTheseCourses = /\beye|eyelid|orbit|brain|cerebr|\bface\b|facial|scalp|tongue|\bear\b|\bfoot\b|\bfeet\b|\bleg\b|thigh|knee|popliteal|gluteal|pelvi|perine|penis|uter|ovar|prostat|testi|scrot|vulva|vagin|bladder|kidney|lymphatics of the|\bbones?\b/i;

/** False when the description is clearly in another language (a sign the labels are too). */
function descriptionMayBeEnglish(description) {
  const first = description.split(/\n/)[0];
  if (first.length < 25) return true;
  if (nonLatin.test(first)) return false;
  const english = (first.match(englishWords) ?? []).length;
  const other = (first.match(otherWords) ?? []).length;
  return !(other > english || (english === 0 && other > 0));
}

// Several Commons files are the same picture: a crop, a labelled copy, a colour or render variant.
const derivativeWords = /\b(?:parts?|crop(?:ped)?|edit(?:ed)?|modified|mod|labell?ed|unlabell?ed|annotated|numbered|colou?r(?:ed|ized)?|enhanced|version|small|large|hd|hq|bw|en)\b/gi;
function pictureKey(title) {
  return title.toLowerCase().replace(/\.[a-z0-9]+$/, '').replace(derivativeWords, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
}

/** A short, readable author line: Commons' Artist field can hold whole citations and URLs. */
function cleanAuthor(raw, credit) {
  let text = decodeEntities(raw || credit || '').split(/\n/)[0].replace(/\s+/g, ' ').trim();
  const assumed = text.match(/^No machine-readable author provided\.\s*(.+?) assumed/i);
  if (assumed) return `${assumed[1]} (assumed by Commons)`;
  if (/^BruceBlaus\b/i.test(text)) return 'Blausen.com staff (BruceBlaus)';
  if (/wellcome/i.test(`${raw} ${credit}`) && (/^https?:\/\//i.test(text) || !text)) return 'Wellcome Collection';
  text = text.replace(/\bhttps?:\/\/\S+/g, '').replace(/\s+/g, ' ').trim();
  if (text.length > 120) text = `${text.slice(0, 117).replace(/[\s,;:]+\S*$/, '')}…`;
  return text;
}

const englishWords = /\b(?:the|of|and|with|from|showing|shows|view|its|human|left|right|anterior|posterior|superior|inferior|seen|section|branches)\b/gi;
const otherWords = /\b(?:der|die|das|und|mit|von|des|la|le|les|el|los|las|del|della|di|och|het|een|van|és|ve|ile|ze|du|une|est|para|con|em|da|dos|och|und)\b/gi;
const anatomyWord = /heart|cardi|aort|arter|vein|vena|vessel|lung|pulmon|bronch|trache|laryn|pleur|diaphragm|thora|\bribs?\b|stern|nose|nasal|pharyn|epiglott|vocal|cartilage|stomach|gastr|liver|hepat|gall|bile|pancrea|spleen|intestin|bowel|colon|caec|cecum|append|rect|anal|duoden|jejun|ileum|oesoph|esoph|abdom|perito|oment|mesent|ingui|mediastin|pericard|valve|atri|ventric|coronar|portal|celiac|coeliac|anatomy|dissection|muscle|duct|node/i;

/** A display title without Commons file-name clutter (Wellcome numbers, Flickr ids, Blausen numbers). */
function displayTitle(title) {
  return title
    .replace(/\s*Wellcome [A-Z]\d{6,}\s*/g, ' ')
    .replace(/\s*\(\d{8,}\)\s*/g, ' ')
    .replace(/^Blausen \d+\s+/i, '')
    .replace(/^\d{3,4}\s+(?=[A-Z])/, '') // OpenStax figure numbers, e.g. "2306 The Larynx"
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim();
}

/** An English caption from the description's first sentence, else a clean title, else the objective. */
function captionFor(title, description, objective) {
  const first = decodeEntities(description).split(/\n/)[0].replace(/\s+/g, ' ').trim();
  let sentence = (first.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? first).replace(/[.\s]+$/, '');
  // Source statements ("Illustration from Anatomy & Physiology…") say nothing about the picture.
  if (/^(?:an? )?(?:anatomical )?(?:illustration|image|figure|picture|photo(?:graph)?) (?:from|of the \d|taken)|^(?:from|see|own work|this (?:is|image))\b/i.test(sentence)) sentence = '';
  // A sentence cut off before its list ("Segments of the aorta, including:") is not a caption.
  if (/[:;,]$|\b(?:including|includes|include|showing|shows|of|the|and|with)$/i.test(sentence)) sentence = '';
  const english = (sentence.match(englishWords) ?? []).length;
  const other = (sentence.match(otherWords) ?? []).length;
  if (sentence.length >= 12 && sentence.length <= 160 && english > other && anatomyWord.test(sentence)) return sentence.charAt(0).toUpperCase() + sentence.slice(1);
  const shown = displayTitle(title);
  if (!/^(?:gray|plate|fig(?:ure)?|image|img|anatomy)[\s._-]*\d*$/i.test(shown) && anatomyWord.test(shown) && !/[^\x00-\x7F]/.test(shown)) return shown;
  return objective;
}

/** A photo of a real body (blurred until tapped, like data/cadaver-photos.ts), not a drawing or model. */
function isRealSpecimen(row, title, description) {
  const drawn = /gray\d|plate|drawing|engrav|illustrat|diagram|schem|watercolou?r|model|3d|render|sobotta|lithograph|\bfig\b|figure|atlas|svg/i.test(`${title} ${description} ${row.title}`);
  // Anatomist90's Commons photos are all of dissected human bodies (as in data/cadaver-photos.ts).
  const real = (row.sourceCategories ?? []).some((category) => /^Dissection of/i.test(category))
    || /dissect|cadaver|specimen|autopsy|donor/i.test(`${title} ${description}`) || /^Anatomist90$/i.test(row.author ?? '');
  return real && !drawn;
}

const rules = {
  cardiovascular: [
    [/transverse pericardial|oblique pericardial|pericardial sinus/i, 'pericardial-sinuses', 'Transverse and oblique pericardial sinuses'],
    [/fibrous pericard|serous pericard|pericardial layers/i, 'pericardium-layers', 'Fibrous and serous pericardium'],
    [/pericardium.*supply|phrenic nerve.*pericard|pericardial artery/i, 'pericardium-supply-clinical', 'Pericardial blood and nerve supply'],
    [/endocard|myocard|epicard|layers of the heart|heart wall|capas del coraz|capasdelcoraz/i, 'cardiac-wall-grooves', 'Heart wall layers, chambers and grooves'],
    [/thoracic duct|ductus thoracicus|azygos/i, 'inferior-mediastinum-contents', 'Contents of the posterior mediastinum'],
    [/superior vena cava|brachiocephalic vein/i, 'superior-mediastinum', 'Superior vena cava and veins of the superior mediastinum'],
    [/superior mesenteric|inferior mesenteric|mesenteric arter/i, 'mesenteric-arteries', 'Superior and inferior mesenteric arteries'],
    [/coeliac|celiac|renal arter|suprarenal arter|gonadal arter|lumbar arter|inferior phrenic arter/i, 'abdominal-aorta', 'Abdominal aorta and its branches'],
    [/arch of (?:the )?aorta|aortic arch|ascending aorta|brachiocephalic trunk|common carotid|left subclavian/i, 'ascending-aorta-arch', 'Arch of the aorta and its branches'],
    [/pericard/i, 'pericardial-relations', 'Pericardium and its relations'],
    [/mediastin/i, 'mediastinum-divisions', 'Mediastinum and its divisions'],
    [/conduction|sinoatrial|sinus node|atrioventricular node|bundle ?of ?his|purkinje/i, 'conduction-system', 'Cardiac conduction system'],
    [/valve|chordae|papillary|cusps/i, 'valves-auscultation', 'Heart valves and valve apparatus'],
    [/left coronar/i, 'left-coronary', 'Left coronary artery and its branches'],
    [/right coronar/i, 'right-coronary', 'Right coronary artery and its branches'],
    [/cardiac vein|coronary veins|coronary sinus|great cardiac|middle cardiac|small cardiac/i, 'cardiac-veins', 'Cardiac veins and venous drainage'],
    [/coronar/i, 'right-coronary', 'Coronary arteries'],
    [/cardiac skeleton|fibrous skeleton|annulus fibrosus/i, 'cardiac-skeleton', 'Fibrous skeleton of the heart'],
    [/left atri(?:um|al)|left ventricle|mitral valve/i, 'left-heart-chambers', 'Left atrium and ventricle'],
    [/right atri(?:um|al)|right auricle/i, 'right-atrium', 'Right atrium and auricle'],
    [/right ventricle|tricuspid valve/i, 'right-ventricle', 'Right ventricle and tricuspid valve'],
    [/surface marking|surface projection|cardiac dullness/i, 'heart-surface-marking', 'Surface marking of the heart'],
    [/atri(?:um|al)|auricle|ventricle|septum|trabecul|chamber|endocard|myocard|epicard/i, 'cardiac-wall-grooves', 'Heart chambers, wall and grooves'],
    [/abdominal aorta/i, 'abdominal-aorta', 'Abdominal aorta and its branches'],
    [/thoracic aorta/i, 'thoracic-aorta', 'Thoracic aorta and its branches'],
    [/aortic arch/i, 'ascending-aorta-arch', 'Arch of the aorta and its branches'],
    [/pulmonary trunk|pulmonary arter/i, 'pulmonary-trunk', 'Pulmonary trunk and pulmonary arteries'],
    [/aorta|aortic arch|vena cava|brachiocephal/i, 'ascending-aorta-arch', 'Great vessels and aorta'],
    [/arter|vein|capillar|vascular|circulat|vessel|anastomos/i, 'vascular-organization', 'Systemic vessels and vascular organisation'],
    [/heart|cardiac/i, 'heart-borders-surfaces', 'Heart position, surfaces and borders'],
  ],
  respiratory: [
    [/tonsil|waldeyer/i, 'waldeyer-ring', 'Waldeyer tonsillar ring'],
    [/laryngeal aditus|laryngeal inlet/i, 'laryngeal-aditus', 'Laryngeal aditus and its boundaries'],
    [/laryngeal membrane|vocal ligament|cricothyroid membrane/i, 'larynx-membranes', 'Laryngeal membranes and ligaments'],
    [/larynx position|vertebral level of the larynx/i, 'larynx-position', 'Position and vertebral level of the larynx'],
    [/trachea.*neck|neck.*trachea/i, 'trachea-neck-relations', 'Cervical trachea and neck relations'],
    [/trachea.*thorax|thoracic trachea/i, 'trachea-thorax-relations', 'Thoracic trachea and mediastinal relations'],
    [/intercostal space|costal space/i, 'intercostal-space-joints', 'Intercostal spaces and neurovascular bundles'],
    [/intercostal muscle|serratus posterior|transversus thoracis/i, 'thoracic-muscles', 'Thoracic and intercostal muscles'],
    [/thoracic aperture|thoracic inlet|thoracic outlet/i, 'thoracic-apertures', 'Superior and inferior thoracic apertures'],
    [/diaphragm.*supply|phrenic nerve|phrenic artery/i, 'diaphragm-supply', 'Diaphragm blood and nerve supply'],
    [/diaphragm.*opening|oesophageal hiatus|esophageal hiatus|caval opening/i, 'diaphragm-openings', 'Diaphragmatic openings'],
    [/diaphragm|crus|central tendon|hiatus|caval opening/i, 'diaphragm-parts', 'Diaphragm, parts and openings'],
    [/bronchopulmonary segment|segmental bronch/i, 'bronchopulmonary-segments', 'Bronchopulmonary segments'],
    [/main bronch|primary bronch|bronchial tree|tracheobronchial/i, 'main-bronchi', 'Main bronchi and their differences'],
    [/pleural cavity|pleural sac/i, 'pleura-layers', 'Pleural cavity and pleural sac'],
    [/parietal pleura|visceral pleura|pleural layers/i, 'pleura-layers', 'Parietal and visceral pleura'],
    [/pleural reflection|line of pleural reflection/i, 'pleural-reflections', 'Lines of pleural reflection'],
    [/pleur|recess|costodiaphragmatic/i, 'pleural-recesses-lines', 'Pleura, reflections and recesses'],
    [/lung surface|lung border|lung apex|lung base|hilum|lung features/i, 'lung-features', 'Lung surfaces, borders and features'],
    [/bronchial artery|pulmonary vessel|lung supply/i, 'lung-supply', 'Arterial and venous supply of the lungs'],
    [/lung|bronch|fissure|lobar|segment/i, 'lung-roots-fissures', 'Lung lobes, fissures and roots'],
    [/laryn|epiglott|glott|vocal|cricoid|thyroid cartilage/i, 'larynx-cartilages-resp', 'Larynx and laryngeal cartilages'],
    [/trache|carina/i, 'trachea-extent', 'Trachea and its relations'],
    [/pharyn|tonsil/i, 'pharynx-parts', 'Pharynx and tonsillar ring'],
    [/nasal|nose|concha|sinus/i, 'nasal-cavity-resp', 'Nose and nasal cavity'],
    [/intercostal|thoracic wall|\bribs?\b|rib cage|costal|stern(?:um|al)|thora(?:x|cic cage)/i, 'thorax-components', 'Thoracic wall and intercostal spaces'],
    [/respirat|airway|pulmonary/i, 'rs-components', 'Respiratory tract components'],
  ],
  gastrointestinal: [
    [/anal canal|pectinate line|internal anal sphincter|external anal sphincter/i, 'anal-canal', 'Anal canal, sphincters and pectinate line'],
    [/coeliac trunk|celiac trunk/i, 'coeliac-trunk', 'Coeliac trunk and its branches'],
    [/coeliac artery|celiac artery|mesenteric vasculature/i, 'sma-ima-branches', 'Arterial supply and branches of the abdominal gut'],
    [/superior mesenteric|inferior mesenteric|\bSMA\b|\bIMA\b|marginal artery/i, 'sma-ima-branches', 'Superior and inferior mesenteric arteries'],
    [/portocaval|portosystemic|porto-systemic/i, 'portocaval-anastomoses', 'Portocaval anastomoses'],
    [/common hepatic artery|hepatic artery proper|left gastric artery|splenic artery|gastroduodenal artery|gastro-?epiploic|short gastric arter/i, 'coeliac-trunk', 'Branches of the coeliac trunk'],
    [/thoracic duct|cisterna chyli|lymphatic trunk/i, 'lymphatic-ducts', 'Lymphatic trunks, cisterna chyli and the thoracic duct'],
    [/inferior vena cava/i, 'posterior-wall-vessels', 'Abdominal aorta, inferior vena cava and posterior wall vessels'],
    [/lymphatic|lymph node|lymph nodes/i, 'gi-lymphatics', 'Gastrointestinal lymphatic drainage'],
    [/autonomic|innervation|vagus|splanchnic|enteric nerve/i, 'gi-innervation', 'Autonomic innervation of the gastrointestinal tract'],
    [/hiatal hernia|phrenicoesophageal/i, 'hiatal-hernia', 'Oesophageal hiatus and hiatal hernia'],
    [/duodenal ulcer|duodenal compression|sma syndrome/i, 'duodenal-clinical', 'Duodenal clinical relations'],
    [/wall vessel|epigastric artery|lymphatic vessel/i, 'wall-vessels-lymph', 'Abdominal wall vessels and lymphatics'],
    [/wall nerve|iliohypogastric|ilioinguinal|genitofemoral/i, 'wall-nerves', 'Nerves of the anterolateral abdominal wall'],
    [/rectus abdominis|external oblique|internal oblique|transversus abdominis/i, 'wall-muscles', 'Anterolateral abdominal wall muscles'],
    [/abdominal wall|fascia|wall layers/i, 'wall-layers-fascia', 'Layers and fascia of the anterolateral abdominal wall'],
    [/rectus sheath|arcuate line/i, 'rectus-sheath', 'Rectus sheath and arcuate line'],
    [/external oblique|internal oblique|transversus abdominis|abdominal wall muscle/i, 'wall-muscles', 'Anterolateral abdominal wall muscles'],
    [/surface point|abdominal region|abdominal quadrant|nine regions/i, 'surface-points', 'Surface anatomy and abdominal regions'],
    [/spermatic cord/i, 'spermatic-cord', 'Spermatic cord and its coverings'],
    [/inguinal hernia|femoral hernia/i, 'inguinal-femoral-hernia', 'Inguinal and femoral hernias'],
    [/umbilical hernia|umbilical defect/i, 'umbilical-wall-defects', 'Umbilical wall defects'],
    [/abdominal incision|surgical incision/i, 'abdominal-incisions', 'Abdominal incisions and surface landmarks'],
    [/lumbar plexus|lumbar sympathetic|autonomic.*abdomen/i, 'abdominal-autonomics-lumbar-plexus', 'Abdominal autonomics and lumbar plexus'],
    [/inguinal|hernia|spermatic|umbilical|linea alba|rectus sheath/i, 'inguinal-canal', 'Abdominal wall, inguinal region and hernias'],
    [/peritone|omentum|mesenter|mesocolon/i, 'posterior-wall-structure', 'Peritoneum, mesentery and abdominal relations'],
    [/portal vein|hepatic portal|portal system/i, 'portal-system', 'Hepatic portal system'],
    [/oesoph|esoph/i, 'oesophagus', 'Oesophagus and its relations'],
    [/stomach|gastric|pylor/i, 'stomach', 'Stomach, parts and relations'],
    [/duoden/i, 'duodenum', 'Duodenum and its relations'],
    [/jejun|ileum|small intestine|intestinal vill/i, 'jejunum-ileum', 'Jejunum and ileum'],
    [/rectum|anus/i, 'rectum', 'Rectum and its relations'],
    [/colon|caec|cecum|appendix|sigmoid|large intestine|intestin/i, 'colon-features', 'Large intestine and its features'],
    [/gallbladder|gall bladder|bile duct/i, 'gallbladder', 'Gallbladder and biliary passages'],
    [/liver|hepatic/i, 'liver', 'Liver and its relations'],
    [/pancrea/i, 'pancreas', 'Pancreas and pancreatic ducts'],
    [/spleen|splenic/i, 'spleen', 'Spleen and its relations'],
    [/portal vein|portal system|portocaval/i, 'portal-system', 'Hepatic portal system'],
    [/coeliac|celiac|gut arter|intestinal arter|arterial system/i, 'gut-arteries-overview', 'Arterial supply of the gastrointestinal tract'],
    [/abdominal aorta|inferior vena cava|posterior abdominal wall/i, 'posterior-wall-vessels', 'Posterior abdominal wall and great vessels'],
    [/abdominal|abdomen|digest|gastrointestinal|alimentary|gut/i, 'gross-organ-recognition', 'Digestive organs overview'],
  ],
};

const lessonFor = {
  cardiovascular: {
    'cvs-overview': 1, 'mediastinum-divisions': 1, 'superior-mediastinum': 1, 'inferior-mediastinum-contents': 1,
    'pericardium-layers': 2, 'pericardial-relations': 2, 'pericardial-sinuses': 2, 'pericardium-supply-clinical': 2,
    'heart-size-position': 3, 'heart-borders-surfaces': 3, 'heart-surface-marking': 3, 'cardiac-wall-grooves': 3,
    'right-atrium': 4, 'right-ventricle': 4, 'left-heart-chambers': 4, 'cardiac-skeleton': 4, 'valves-auscultation': 4,
    'conduction-system': 5, 'right-coronary': 5, 'left-coronary': 5, 'cardiac-veins': 5, 'heart-clinical': 5,
    'vascular-organization': 6, 'vessel-wall-arteries': 6, 'veins': 6, 'capillaries': 6,
    'ascending-aorta-arch': 7, 'pulmonary-trunk': 7, 'thoracic-aorta': 7, 'abdominal-aorta': 7, 'mesenteric-arteries': 7,
  },
  respiratory: {
    'rs-components': 1, 'nasal-cavity-resp': 1, 'pharynx-parts': 1, 'waldeyer-ring': 1,
    'larynx-position': 2, 'larynx-cartilages-resp': 2, 'larynx-membranes': 2, 'laryngeal-aditus': 2,
    'trachea-extent': 3, 'trachea-neck-relations': 3, 'trachea-thorax-relations': 3,
    'thorax-components': 4, 'thoracic-muscles': 4, 'thoracic-apertures': 4, 'intercostal-space-joints': 4,
    'diaphragm-parts': 5, 'diaphragm-openings': 5, 'diaphragm-supply': 5,
    'pleura-layers': 6, 'pleural-reflections': 6, 'pleural-recesses-lines': 6, 'pleura-clinical': 6,
    'lung-features': 7, 'lung-roots-fissures': 7, 'main-bronchi': 7, 'bronchopulmonary-segments': 7, 'lung-supply': 7,
  },
  gastrointestinal: {
    'abdomen-regions': 1, 'wall-layers-fascia': 1, 'wall-muscles': 1, 'surface-points': 1, 'abdominal-incisions': 1,
    'rectus-sheath': 2, 'wall-vessels-lymph': 2, 'wall-nerves': 2,
    'inguinal-canal': 3, 'spermatic-cord': 3, 'inguinal-femoral-hernia': 3, 'umbilical-wall-defects': 3,
    'posterior-wall-structure': 4, 'posterior-wall-vessels': 4, 'lymphatic-ducts': 4, 'abdominal-autonomics-lumbar-plexus': 4,
    oesophagus: 5, stomach: 5, 'gross-organ-recognition': 5, 'hiatal-hernia': 5,
    duodenum: 6, 'jejunum-ileum': 6, 'duodenal-clinical': 6,
    'colon-features': 7, rectum: 7, 'anal-canal': 7,
    liver: 8, gallbladder: 8, pancreas: 8, spleen: 8,
    'gut-arteries-overview': 9, 'coeliac-trunk': 9, 'sma-ima-branches': 9,
    'portal-system': 10, 'portocaval-anastomoses': 10, 'gi-lymphatics': 10, 'gi-innervation': 10,
  },
};

function cleanTitle(title) {
  return title.replace(/^File:/, '').replace(/\.[^.]+$/, '').replaceAll('_', ' ').trim();
}

function chooseSystem(row) {
  const text = `${cleanTitle(row.title)} ${row.description ?? ''}`;
  // Anatomically specific words override Commons' cross-linked categories.
  const strong = [
    ['gastrointestinal', /digest|stomach|gastric|oesoph|esoph|intestin|colon|rectum|anal canal|liver|hepatic|gallbladder|pancrea|spleen|mesenter|duoden|jejun|ileum|appendix|peritone|abdominal|abdomen|foregut|midgut|hindgut|coeliac|celiac|portal vein|inferior vena cava|thoracic duct|cisterna chyli|omentum|caecum|cecum/i],
    ['respiratory', /respirat|lung|bronch|pleur|trache|laryn|pharyn|nasal cavity|diaphragm|intercostal|thoracic wall|thorax/i],
    ['cardiovascular', /heart|cardiac|coronar|aort|arter|vein|vascular|mediastin|pericard|valve|atrium|ventricle|cava|circulation/i],
  ];
  const matching = strong.filter(([, pattern]) => pattern.test(text)).map(([system]) => system);
  if (matching.length === 1) return matching[0];
  for (const system of Object.keys(allowed)) {
    if (row.sourceCategories.some((category) => allowed[system].has(category))) return system;
  }
  return matching[0] ?? null;
}

function objectiveFor(system, row) {
  const title = cleanTitle(row.title);
  // The file's own title and description first; the Commons category names only when they say nothing.
  const own = `${title} ${row.description ?? ''}`;
  const withCategories = `${own} ${(row.sourceCategories ?? []).join(' ')}`;
  const rule = rules[system].find(([pattern]) => pattern.test(own)) ?? rules[system].find(([pattern]) => pattern.test(withCategories));
  if (rule) return { conceptId: rule[1], objective: rule[2] };
  const category = row.sourceCategories.find((candidate) => allowed[system].has(candidate));
  if (!category) return null;
  const fallback = {
    cardiovascular: ['heart-size-position', 'Heart and cardiovascular anatomy'],
    respiratory: ['rs-components', 'Respiratory tract and thoracic anatomy'],
    gastrointestinal: ['gross-organ-recognition', 'Digestive organs overview'],
  }[system];
  return { conceptId: fallback[0], objective: fallback[1] };
}

// Translated copies of a labelled diagram: the English one (-en) is kept, the others are not.
function titleLooksLikeLanguageVariant(title) {
  return /(?:[-_ .](?:vie|af|ar|ast|az|be|bg|bn|br|ca|cs|cy|da|de|el|eo|es|et|eu|fa|fi|fr|ga|gl|he|hi|hr|hu|hy|id|is|it|ja|ka|kk|ko|ku|lt|lv|mk|ml|ms|nb|nl|nn|no|oc|pl|pt|ro|ru|si|sk|sl|sq|sr|sv|ta|th|tl|tr|uk|ur|uz|vi|zh))(?:\.[^.]+)?$/i.test(title)
    || /\((?:Spanish|French|German|Portuguese|Arabic|Russian)\)/i.test(title);
}

// Commons photos the app already shows (data/cadaver-photos.ts) are not counted or shown twice.
const alreadyInApp = new Set();
for (const file of ['src/data/cadaver-photos.ts', 'src/data/figures/cadaver.ts']) {
  for (const match of (await readFile(file, 'utf8')).matchAll(/['"]([^'"]+\.(?:jpe?g|png|svg|tiff?))['"]/gi)) alreadyInApp.add(match[1].replaceAll('_', ' ').toLowerCase());
}

const staged = [];
const rejected = { license: 0, attribution: 0, relevance: 0, system: 0, languageVariant: 0, fileType: 0, 'already in the app': 0 };
const rejectedExamples = {};
for (const row of rows) {
  if (!row.licenseEligible || Math.min(row.width ?? 0, row.height ?? 0) < 300) { rejected.license++; continue; }
  // Documents, videos and 3D files have no single picture to identify.
  if (/\.(?:pdf|djvu|webm|ogv|ogg|mp4|mpg|stl|wav|mp3|flac)$/i.test(row.title)) { rejected.fileType++; continue; }
  if (alreadyInApp.has(row.title.replace(/^File:/, '').replaceAll('_', ' ').toLowerCase())) { rejected['already in the app']++; continue; }
  const system = chooseSystem(row);
  if (!system || ![...allowed[system]].some((category) => row.sourceCategories.includes(category))) { rejected.system++; continue; }
  const isPd = /^public domain$/i.test(row.license) || /^cc0$/i.test(row.license);
  if (!isPd && !row.author && !row.credit) { rejected.attribution++; continue; }
  if (titleLooksLikeLanguageVariant(row.title)) { rejected.languageVariant++; continue; }
  const description = decodeEntities(row.description ?? '');
  const exclusion = exclusionFor(cleanTitle(row.title), description);
  if (exclusion) {
    rejected[exclusion] = (rejected[exclusion] ?? 0) + 1;
    (rejectedExamples[exclusion] ??= []).length < 12 && rejectedExamples[exclusion].push(cleanTitle(row.title));
    continue;
  }
  const objective = objectiveFor(system, row);
  if (!objective) { rejected.relevance++; continue; }
  if (objective.conceptId === 'vascular-organization' && outsideTheseCourses.test(`${cleanTitle(row.title)} ${description}`)) {
    rejected['vessels outside these courses'] = (rejected['vessels outside these courses'] ?? 0) + 1;
    continue;
  }
  const id = createHash('sha256').update(row.title.toLowerCase()).digest('hex').slice(0, 18);
  const topicId = `${system}-system-gross`;
  const author = cleanAuthor(row.author, row.credit) || 'Public-domain work; author not recorded on Commons';
  staged.push({
    id,
    system,
    topicId,
    lessonId: `${topicId}-${lessonFor[system][objective.conceptId] ?? (system === 'gastrointestinal' ? 5 : 1)}`,
    conceptId: objective.conceptId,
    objective: objective.objective,
    title: cleanTitle(row.title),
    caption: captionFor(cleanTitle(row.title), description, objective.objective),
    realSpecimen: isRealSpecimen(row, cleanTitle(row.title), description),
    commonsTitle: row.title,
    description,
    width: row.width,
    height: row.height,
    imageUrl: row.thumbnailUrl,
    sourceUrl: row.commonsUrl,
    author,
    license: row.license,
    licenseUrl: row.licenseUrl || row.commonsUrl,
    sourceCategories: row.sourceCategories.filter((category) => allowed[system].has(category)),
    image: `/images/gross-atlas/${system}/${id}.jpg`,
  });
}

// One copy of each picture: prefer the one with an English caption, then the larger file.
const bestByKey = new Map();
for (const item of staged) {
  const key = pictureKey(item.title);
  const current = bestByKey.get(key);
  const score = (row) => (row.caption !== row.objective ? 1e9 : 0) + row.width * row.height;
  if (!current || score(item) > score(current)) bestByKey.set(key, item);
}
rejected['near-duplicate'] = staged.length - bestByKey.size;
staged.splice(0, staged.length, ...bestByKey.values());
staged.sort((a, b) => a.system.localeCompare(b.system) || a.conceptId.localeCompare(b.conceptId) || a.title.localeCompare(b.title));
const bySystem = Object.fromEntries(Object.keys(allowed).map((system) => [system, staged.filter((item) => item.system === system).length]));
const byObjective = Object.fromEntries(Object.keys(allowed).map((system) => [system, Object.fromEntries([...new Set(staged.filter((item) => item.system === system).map((item) => item.conceptId))].map((id) => [id, staged.filter((item) => item.system === system && item.conceptId === id).length]))]));
await writeFile(output, `${JSON.stringify({ generatedAt: new Date().toISOString(), bySystem, byObjective, rejected, rejectedExamples, candidates: staged }, null, 2)}\n`, 'utf8');
console.log(`Prepared ${staged.length} objective-mapped, licence-eligible candidates: ${JSON.stringify(bySystem)}`);
console.log(`Rejected: ${JSON.stringify(rejected)}`);
console.log(`Wrote ${output}`);
