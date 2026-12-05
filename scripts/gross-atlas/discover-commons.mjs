// Discover anatomy images on Wikimedia Commons and retain per-file rights metadata.
// Usage: node scripts/gross-atlas/discover-commons.mjs [output.json]
// This only writes a candidate list. It does not download images or approve content.
import { writeFile } from 'node:fs/promises';

const categories = [
  ['cardiovascular', "Gray's Anatomy plates of cardiovascular system"],
  ['cardiovascular', 'Dissection of the human heart'],
  ['cardiovascular', 'Anatomy of the human cardiovascular system'],
  ['respiratory', "Gray's Anatomy plates of respiratory system"],
  ['respiratory', 'Human lungs anatomy'],
  ['respiratory', 'Dissection of the human lungs'],
  ['gastrointestinal', "Gray's Anatomy plates of digestive system"],
  ['gastrointestinal', 'Human digestive system'],
  ['gastrointestinal', 'Anatomy of the human abdomen'],
  ['gastrointestinal', 'Dissection of the human abdomen'],
  ['cardiovascular', 'Anatomy of the human heart'],
  ['cardiovascular', 'Human heart cross-section'],
  ['cardiovascular', 'Human heart valves'],
  ['cardiovascular', 'Human coronary vessels'],
  ['respiratory', 'Anatomy of the human respiratory system'],
  ['respiratory', 'Human upper respiratory tract'],
  ['respiratory', 'Anatomy of the human lower respiratory tract'],
  ['respiratory', 'Larynx and lower respiratory tract'],
  ['respiratory', 'Larynx, trachea and bronchi'],
  ['respiratory', 'Human diaphragm'],
  ['gastrointestinal', 'Human abdominal digestive organs'],
  ['gastrointestinal', 'Gastrointestinal tract'],
  ['gastrointestinal', 'Mesentery'],
  ['gastrointestinal', 'Accessory digestive glands'],
  ['gastrointestinal', 'Human spleen'],
  ['gastrointestinal', 'Human stomach'],
  ['gastrointestinal', 'Human pancreas'],
  ['gastrointestinal', 'Human esophagus'],
  ['gastrointestinal', 'Human intestines'],
  ['gastrointestinal', 'Livers'],
  ['cardiovascular', 'Human heart muscles'],
  ['cardiovascular', 'Human heart anatomy'],
  ['cardiovascular', 'Human aorta'],
  ['cardiovascular', 'Human pericardium'],
  ['cardiovascular', 'Mediastinum'],
  ['respiratory', 'Human pleura'],
  ['respiratory', 'Thoracic wall'],
  ['respiratory', 'Human larynx'],
  ['respiratory', 'Human trachea'],
  ['gastrointestinal', 'Human rectum and anus'],
  ['gastrointestinal', 'Gallbladder'],
  ['gastrointestinal', 'Human portal vein'],
  ['gastrointestinal', 'Arterial system of the human abdomen'],
  ['gastrointestinal', 'Human large intestines'],
  ['cardiovascular', 'Pericardium'],
  ['cardiovascular', 'Cardiac conduction system'],
  ['cardiovascular', 'Coronary arteries'],
  ['cardiovascular', 'Cardiac veins'],
  ['cardiovascular', 'Heart chambers'],
  ['cardiovascular', 'Pulmonary trunk'],
  ['respiratory', 'Pleura'],
  ['respiratory', 'Human thoracic cage'],
  ['respiratory', 'Intercostal muscles'],
  ['respiratory', 'Bronchopulmonary segments'],
  ['respiratory', 'Bronchial tree'],
  ['gastrointestinal', 'Abdominal wall'],
  ['gastrointestinal', 'Inguinal canal'],
  ['gastrointestinal', 'Celiac artery'],
  ['gastrointestinal', 'Superior mesenteric artery'],
  ['gastrointestinal', 'Inferior mesenteric artery'],
  ['gastrointestinal', 'Anal canal'],
  ['cardiovascular', 'Cardiac skeleton'],
  ['cardiovascular', 'Right atrium'],
  ['cardiovascular', 'Right ventricle'],
  ['cardiovascular', 'Left atrium'],
  ['cardiovascular', 'Left ventricle'],
  ['cardiovascular', 'Coronary veins'],
  ['cardiovascular', 'Heart conduction'],
  ['cardiovascular', 'Pericardial sinuses'],
  ['cardiovascular', 'Heart surface marking'],
  ['respiratory', 'Pleural recesses'],
  ['respiratory', 'Bronchopulmonary segment'],
  ['respiratory', 'Lung hilum'],
  ['respiratory', 'Lung lobes'],
  ['respiratory', 'Intercostal spaces'],
  ['gastrointestinal', 'Coeliac trunk'],
  ['gastrointestinal', 'Mesenteric arteries'],
  ['gastrointestinal', 'Portosystemic anastomosis'],
  ['gastrointestinal', 'Rectus sheath'],
  ['gastrointestinal', 'Abdominal muscles'],
  ['gastrointestinal', 'Abdominal lymph nodes'],
  ['gastrointestinal', 'Human anal canal'],
  ['cardiovascular', 'Aortic arch'],
  ['cardiovascular', 'Thoracic aorta'],
  ['cardiovascular', 'Abdominal aorta'],
  ['cardiovascular', 'Pericardial cavity'],
  ['cardiovascular', 'Coronary sinus'],
  ['respiratory', 'Main bronchi'],
  ['respiratory', 'Pleural cavity'],
  ['gastrointestinal', 'Coeliac artery'],
  ['gastrointestinal', 'Celiac trunk'],
  ['gastrointestinal', 'Mesenteric vasculature'],
  // Batch 4 (2026-12-05): real Commons category names found for the thin objectives.
  // Many names above (e.g. Pericardial cavity, Coronary sinus, Main bronchi, Pleural cavity,
  // Celiac trunk, Mesenteric vasculature) do not exist on Commons and return no files.
  // Clinical-photo and imaging-heavy categories (hernias, pneumothorax, anus) are left out on purpose.
  ['cardiovascular', 'Human aorta'],
  ['cardiovascular', 'Human heart'],
  ['cardiovascular', 'Pulmonary artery'],
  ['cardiovascular', 'Atrial appendage'],
  ['cardiovascular', 'Aortic valve'],
  ['cardiovascular', 'Tricuspid valve'],
  ['cardiovascular', 'Pulmonary valve'],
  ['cardiovascular', 'Papillary muscles'],
  ['cardiovascular', 'Electrical conduction system of the heart'],
  ['cardiovascular', 'Sinoatrial node'],
  ['cardiovascular', 'Atrioventricular node'],
  ['cardiovascular', 'Inferior vena cava'],
  ['cardiovascular', 'Superior vena cava'],
  ['respiratory', 'Bronchi'],
  ['respiratory', 'Human lungs'],
  ['respiratory', 'Human rib cage'],
  ['respiratory', 'Rib cage'],
  ['respiratory', 'Human sternum'],
  ['respiratory', 'Thoracic diaphragm'],
  ['respiratory', 'Phrenic nerve'],
  ['respiratory', 'Epiglottis'],
  ['respiratory', 'Vocal folds'],
  ['respiratory', 'Thyroid cartilage'],
  ['respiratory', 'Cricoid cartilage'],
  ['respiratory', 'Human pharynx'],
  ['respiratory', 'Nasal cavity'],
  ['gastrointestinal', 'Vermiform appendix'],
  ['gastrointestinal', 'Cecum'],
  ['gastrointestinal', 'Caecum'],
  ['gastrointestinal', 'Human duodenum'],
  ['gastrointestinal', 'Duodenum'],
  ['gastrointestinal', 'Jejunum'],
  ['gastrointestinal', 'Ileum'],
  ['gastrointestinal', 'Human rectum'],
  ['gastrointestinal', 'Pancreatic duct'],
  ['gastrointestinal', 'Bile ducts'],
  ['gastrointestinal', 'Portal vein'],
  ['gastrointestinal', 'Human peritoneum'],
  ['gastrointestinal', 'Peritoneum'],
  ['gastrointestinal', 'Greater omentum'],
  ['gastrointestinal', 'Lesser omentum'],
  ['gastrointestinal', 'Gastroduodenal artery'],
  ['gastrointestinal', 'Rectus abdominis muscle'],
  ['gastrointestinal', 'Thoracic duct'],
];
const endpoint = 'https://commons.wikimedia.org/w/api.php';
const acceptedLicense = /^(?:public domain|cc0|cc by(?:-|\s)|cc by-sa(?:-|\s))/i;
const candidates = new Map();
const output = process.argv[2] ?? 'scratch/gross-atlas-commons-candidates.json';
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function requestCategory(url, category) {
  for (let attempt = 0; attempt < 6; attempt++) {
    let response;
    try {
      response = await fetch(url, {
        headers: { 'User-Agent': 'GRATEAPEX-gross-anatomy-atlas/1.0 (educational image source audit)' },
      });
    } catch (error) {
      if (attempt === 5) throw error;
      const wait = Math.min(2000 * (2 ** attempt), 30000);
      console.log(`Commons connection failed for ${category}; retrying in ${Math.ceil(wait / 1000)}s.`);
      await pause(wait);
      continue;
    }
    if (response.ok) return response.json();
    if (![429, 503].includes(response.status) || attempt === 5) {
      throw new Error(`Commons returned HTTP ${response.status} for ${category}`);
    }
    const retrySeconds = Number(response.headers.get('Retry-After'));
    const wait = Number.isFinite(retrySeconds) && retrySeconds > 0
      ? Math.min(retrySeconds * 1000, 30000)
      : Math.min(2000 * (2 ** attempt), 30000);
    console.log(`Commons rate-limited ${category}; retrying in ${Math.ceil(wait / 1000)}s.`);
    await pause(wait);
  }
  throw new Error(`Commons retry limit reached for ${category}`);
}

async function saveCandidates() {
  const rows = [...candidates.values()].sort((a, b) => a.systems[0].localeCompare(b.systems[0]) || a.title.localeCompare(b.title));
  const bySystem = Object.fromEntries(['cardiovascular', 'respiratory', 'gastrointestinal'].map((system) => [system, rows.filter((row) => row.systems.includes(system)).length]));
  await writeFile(output, `${JSON.stringify({ generatedAt: new Date().toISOString(), bySystem, candidates: rows }, null, 2)}\n`, 'utf8');
  return { rows, bySystem };
}

async function categoryFiles(system, category, limit = Infinity) {
  let continuation = '';
  const fileTitles = [];
  do {
    const url = new URL(endpoint);
    const params = {
      action: 'query', format: 'json', list: 'categorymembers',
      cmtitle: `Category:${category}`, cmtype: 'file', cmlimit: 'max', maxlag: '5',
    };
    for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
    if (continuation) url.searchParams.set('cmcontinue', continuation);
    const data = await requestCategory(url, category);
    fileTitles.push(...(data.query?.categorymembers ?? []).map((member) => member.title));
    continuation = data.continue?.cmcontinue ?? '';
    if (continuation) await pause(1200);
  } while (continuation);

  let categoryFilesKept = 0;
  console.log(`${category}: Commons listed ${fileTitles.length} files; reading image metadata in batches.`);
  const selectedTitles = fileTitles.slice(0, limit);
  for (let offset = 0; offset < selectedTitles.length; offset += 50) {
    const url = new URL(endpoint);
    const params = {
      action: 'query', format: 'json', prop: 'imageinfo',
      titles: selectedTitles.slice(offset, offset + 50).join('|'),
      iiprop: 'url|size|extmetadata', iiurlwidth: '1600',
      iiextmetadatalanguage: 'en', maxlag: '5',
    };
    for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
    const data = await requestCategory(url, category);
    const imagePages = Object.values(data.query?.pages ?? {});
    for (const page of imagePages) {
      const info = page.imageinfo?.[0];
      if (!info) continue;
      const metadata = info.extmetadata ?? {};
      const license = metadata.LicenseShortName?.value?.replace(/<[^>]+>/g, '').trim() ?? '';
      const width = info.width ?? 0;
      const height = info.height ?? 0;
      if (Math.min(width, height) < 300) continue;
      const licenseEligible = acceptedLicense.test(license) && !/non.?commercial|no.?derivatives|nc\b|nd\b/i.test(license);
      const key = page.title.toLowerCase();
      const current = candidates.get(key) ?? {
        title: page.title,
        commonsUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title.replaceAll(' ', '_'))}`,
        fullUrl: info.url,
        thumbnailUrl: info.thumburl ?? info.url,
        width,
        height,
        license,
        licenseEligible,
        licenseUrl: metadata.LicenseUrl?.value ?? '',
        author: metadata.Artist?.value?.replace(/<[^>]+>/g, '').trim() ?? '',
        credit: metadata.Credit?.value?.replace(/<[^>]+>/g, '').trim() ?? '',
        description: metadata.ImageDescription?.value?.replace(/<[^>]+>/g, '').trim() ?? '',
        systems: [],
        sourceCategories: [],
      };
      if (!current.systems.includes(system)) current.systems.push(system);
      if (!current.sourceCategories.includes(category)) current.sourceCategories.push(category);
      candidates.set(key, current);
      categoryFilesKept++;
    }
    await saveCandidates();
    if (offset + 50 < selectedTitles.length) await pause(1200);
  }
  console.log(`${category}: retained ${categoryFilesKept} images >=300px with full licence metadata.`);
}

const selectedCategory = process.argv[3];
const selectedNames = new Set((selectedCategory ?? '').split('|').filter(Boolean));
const selectedCategories = selectedNames.size ? categories.filter(([, category]) => selectedNames.has(category)) : categories;
const perCategoryLimit = process.argv[4] ? Number(process.argv[4]) : Infinity;
for (const [index, [system, category]] of selectedCategories.entries()) {
  console.log(`Reading ${category}…`);
  await categoryFiles(system, category, perCategoryLimit);
  const { rows, bySystem } = await saveCandidates();
  console.log(`Saved ${rows.length} candidates so far: ${JSON.stringify(bySystem)}`);
  if (index < selectedCategories.length - 1) await pause(3500);
}

const { rows, bySystem } = await saveCandidates();
const eligible = rows.filter((row) => row.licenseEligible);
console.log(`Candidates with accepted CC BY/CC BY-SA/CC0/public-domain metadata: ${eligible.length} of ${rows.length} total candidates.`);
console.log(`Per system: ${JSON.stringify(bySystem)}`);
console.log(`Wrote candidate metadata only: ${output}`);
