// Spelling mistakes in the past-question banks (owner, 2026-12-22: "fix all spelling mistakes in the past
// questions"). The words were found by checking every question, option and explanation against English
// dictionaries and the vocabulary of the lessons (the list of unknown words was then read by hand). Only clear
// mistakes are corrected; British and American spellings (foetal/fetal, keratinized) and recognised terms
// are left as they are. Run: node scripts/spelling-fixes.mjs [bank ...]   (idempotent)
import { readFileSync, writeFileSync } from 'node:fs';

export const FIXES = {
  reabsorbtion: 'reabsorption', charactristics: 'characteristics', cluters: 'clusters', somatommamotrophin: 'somatomammotrophin',
  hirschprung: 'Hirschsprung', musosae: 'mucosae', centrocinar: 'centroacinar', bradikinine: 'bradykinin', atropin: 'atropine',
  alcalosis: 'alkalosis', rythm: 'rhythm', reabsorped: 'reabsorbed', adrenergetic: 'adrenergic', prologation: 'prolongation',
  folloving: 'following', folowed: 'followed', pepsinogene: 'pepsinogen', tripsin: 'trypsin', tripsinogen: 'trypsinogen', tripsinogene: 'trypsinogen',
  gonadoptrophin: 'gonadotrophin', interstial: 'interstitial', intervetebral: 'intervertebral', hyadatiform: 'hydatidiform', hydatiform: 'hydatidiform',
  langerhan: 'Langerhans', progesteron: 'progesterone', attachedment: 'attachment', diffusses: 'diffuses', holinergic: 'cholinergic',
  cholinergetic: 'cholinergic', pneumatocytes: 'pneumocytes', catheholamines: 'catecholamines', cateholamines: 'catecholamines', catecholamins: 'catecholamines',
  coloid: 'colloid', absorbtion: 'absorption', hmgcoa: 'HMG-CoA', adrenominetics: 'adrenomimetics', satts: 'salts', moities: 'moieties', glucagons: 'glucagon', giantism: 'gigantism', absopption: 'absorption', aminoacids: 'amino acids', aminoacid: 'amino acid', aminoacide: 'amino acid',
  glicogen: 'glycogen', empting: 'emptying', creatinin: 'creatinine', intracelular: 'intracellular', proxymal: 'proximal', coetaneous: 'cutaneous',
  dicaharge: 'discharge', pramesonephric: 'paramesonephric', ologozoospermia: 'oligozoospermia', promitive: 'primitive', extraembrypnic: 'extraembryonic',
  fibroblats: 'fibroblasts', outweights: 'outweighs', symphsis: 'symphysis', columar: 'columnar', developmnt: 'development', curvaturse: 'curvatures',
  chondrocyted: 'chondrocytes', enviroment: 'environment', environtment: 'environment', simulatenously: 'simultaneously', luteininzing: 'luteinizing',
  luteininizing: 'luteinizing', ilieum: 'ilium', diseasess: 'diseases', tinnitis: 'tinnitus', triquetrial: 'triquetral', telecephalon: 'telencephalon',
  graffian: 'Graafian', cels: 'cells', pleuripotential: 'pluripotential', oesphagus: 'oesophagus', prduction: 'production', epithelialreticular: 'epithelial reticular',
  discontinous: 'discontinuous', reticualris: 'reticularis', ejacutory: 'ejaculatory', erytropoeitin: 'erythropoietin', covex: 'convex', lutuem: 'luteum',
  somastostatin: 'somatostatin', fibrinoysin: 'fibrinolysin', gastrie: 'gastric', difusion: 'diffusion', diffussion: 'diffusion', difussion: 'diffusion',
  faciliated: 'facilitated', nauriuretic: 'natriuretic', respiratorry: 'respiratory', statesments: 'statements', starement: 'statement', inuline: 'inulin',
  glomerules: 'glomeruli', papilles: 'papillae', occure: 'occur', prostaglandines: 'prostaglandins', calsitriol: 'calcitriol', juxtaglomerulary: 'juxtaglomerular',
  hypotalamus: 'hypothalamus', polydypsia: 'polydipsia', hyppocampus: 'hippocampus', amygdale: 'amygdala', evaparation: 'evaporation',
  sympathethic: 'sympathetic', sympatetic: 'sympathetic', vibtate: 'vibrate', extracelluarly: 'extracellularly', decytabine: 'decitabine',
  atrioventicular: 'atrioventricular', gastroschissis: 'gastroschisis', atriovenrticular: 'atrioventricular',
  histanime: 'histamine', histamin: 'histamine', amilase: 'amylase', amilolitic: 'amylolytic', proteolitic: 'proteolytic', lypolitic: 'lipolytic',
  amylolitic: 'amylolytic', lypases: 'lipases', glicerol: 'glycerol', triglycerds: 'triglycerides', chylomicrones: 'chylomicrons', disacharids: 'disaccharides',
  monosacharids: 'monosaccharides', glucosaminglicans: 'glucosaminoglycans', glucogenolisis: 'glycogenolysis', tiroxin: 'thyroxine',
  essentiol: 'essential', enterokynase: 'enterokinase', influece: 'influence', pariethal: 'parietal', resabsorbed: 'reabsorbed', hormon: 'hormone',
  dehydroepiandrosteron: 'dehydroepiandrosterone', dehydroepiandroserone: 'dehydroepiandrosterone', choleretica: 'choleretic', insuline: 'insulin',
  relaxion: 'relaxation', unvoluntarily: 'involuntarily', parathormon: 'parathormone', aldosteron: 'aldosterone', noradrenalin: 'noradrenaline',
  vasopresin: 'vasopressin', strenght: 'strength', miocardium: 'myocardium', blod: 'blood', blooed: 'blood', frequence: 'frequency', diacrotic: 'dicrotic', sacharase: 'saccharase',
  syncitium: 'syncytium', cardiomyocites: 'cardiomyocytes', cardyomyocytes: 'cardiomyocytes', cardiomiocytes: 'cardiomyocytes', angioitensin: 'angiotensin',
  isovolumetrtc: 'isovolumetric', glucokorticoids: 'glucocorticoids', reflexvely: 'reflexively', parasympaticus: 'parasympathetic', coduction: 'conduction',
  ateries: 'arteries', pessure: 'pressure', thecardiac: 'the cardiac', wernike: 'Wernicke', amygdaloidal: 'amygdaloid', folowed: 'followed', midd: 'mid',
  coecum: 'caecum', polypnoe: 'polypnoea', eupnoe: 'eupnoea', tachypnoe: 'tachypnoea', dyspnoe: 'dyspnoea', hyperpnoe: 'hyperpnoea',
  carboxi: 'carboxy', carbhemoglobin: 'carbhaemoglobin', inflamatory: 'inflammatory', mineralcorticoids: 'mineralocorticoids',
  bronhial: 'bronchial', inpaired: 'impaired', asthama: 'asthma', presure: 'pressure', cianosis: 'cyanosis', primery: 'primary', menshioned: 'mentioned',
  analized: 'analysed', alfa: 'alpha', pollux: 'pollex', torrs: 'torr', malfusion: 'non-fusion', retinine: 'retinene',
  yarish: 'Jarisch', ashner: 'Aschner', dagnini: 'Dagnini', intraabdominal: 'intra-abdominal', transpor: 'transport', hypoproteinemia: 'hypoproteinaemia',
  adrenalin: 'adrenaline', androgenes: 'androgens', estrogenes: 'oestrogens', enkephalines: 'enkephalins', endorphines: 'endorphins',
  angiotensinogens: 'angiotensinogen', glicerol: 'glycerol', hemoreceptors: 'chemoreceptors', chatelier: 'Le Chatelier',
  amilolytic: 'amylolytic', plasmaosmolality: 'plasma osmolality', renalstone: 'renal stone',
  respirtory: 'respiratory', synthsis: 'synthesis', testesterone: 'testosterone', testosteron: 'testosterone', cumulous: 'cumulus', homlogous: 'homologous',
  dcletion: 'deletion', gencrally: 'generally', frequeney: 'frequency', hybridiation: 'hybridization', trytophan: 'tryptophan', cystosine: 'cytosine',
  occured: 'occurred', rapidaly: 'rapidly', antigencity: 'antigenicity', discase: 'disease', meitotic: 'meiotic', heterogenesity: 'heterogeneity',
  andriogen: 'androgen', cyctic: 'cystic', cyelin: 'cyclin', mosaicsm: 'mosaicism', exreme: 'extreme', etrance: 'entrance', transpoase: 'transposase',
  transluscent: 'translucent', secetory: 'secretory', specializatons: 'specializations', insomia: 'insomnia', recticulum: 'reticulum',
  paramycium: 'paramecium',
  substraction: 'subtraction', haunchback: 'hunchback', donar: 'donor', cervisiae: 'cerevisiae', creuztfeldt: 'Creutzfeldt', jackob: 'Jakob', kippel: 'Klippel',
  iymphocytes: 'lymphocytes', triquetal: 'triquetral', triquetrium: 'triquetrum', maleolus: 'malleolus', translocatiom: 'translocation', assortmen: 'assortment',
  monomere: 'monomer', gondal: 'gonadal', inspidus: 'insipidus', mendal: 'Mendel', agrose: 'agarose', gillbert: 'Gilbert', hypoloid: 'hypoploid', towort: 'Twort',
  atropin: 'atropine', charactristics: 'characteristics', anomly: 'anomaly', dwarfness: 'dwarfism',
  heatgenerating: 'heat-generating', lightsensitive: 'light-sensitive', watersoluble: 'water-soluble', brushborder: 'brush border', hprotein: 'H-protein', outlow: 'outflow',
};

const banks = process.argv.slice(2).length ? process.argv.slice(2) : ['hb2-anatomy', 'hb2-physiology', 'hb2-biochemistry'];
const keys = Object.keys(FIXES).filter((k) => FIXES[k].toLowerCase() !== k);
const re = new RegExp(`(?<![A-Za-zÀ-ÿ])(${keys.sort((a, b) => b.length - a.length).join('|')})(?![A-Za-zÀ-ÿ])`, 'gi');
const fixText = (text) => text.replace(re, (word) => {
  const to = FIXES[word.toLowerCase()];
  if (word === word.toUpperCase() && word.length > 1) return to.toUpperCase();
  return word[0] === word[0].toUpperCase() ? to[0].toUpperCase() + to.slice(1) : to;
});

let changed = 0;
for (const bank of banks) {
  const path = new URL(`../public/curriculum/${bank}.json`, import.meta.url);
  const raw = readFileSync(path, 'utf8');
  const data = JSON.parse(raw);
  const indent = /^\{\r?\n/.test(raw) ? 2 : 0;
  const crlf = raw.includes('\r\n'); // keep each bank's own layout
  for (const set of data.sets) for (const q of set.questions) {
    for (const field of ['q', 'e']) if (typeof q[field] === 'string') { const t = fixText(q[field]); if (t !== q[field]) { q[field] = t; changed++; } }
    if (Array.isArray(q.o)) {
      const fixed = q.o.map(fixText);
      // a misspelling that is one of the wrong options on purpose (spelling questions) must stay: skip if two options would become the same
      if (new Set(fixed.map((o) => o.toLowerCase())).size === fixed.length) { changed += fixed.filter((o, i) => o !== q.o[i]).length; q.o = fixed; }
    }
  }
  const out = indent ? JSON.stringify(data, null, indent) : JSON.stringify(data);
  writeFileSync(path, crlf ? out.replace(/\n/g, '\r\n') : out);
}
console.log(`spelling fixes applied (${changed} texts changed).`);
