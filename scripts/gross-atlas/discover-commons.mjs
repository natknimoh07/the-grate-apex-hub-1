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
];
const endpoint = 'https://commons.wikimedia.org/w/api.php';
const acceptedLicense = /^(?:public domain|cc0|cc by(?:-|\s)|cc by-sa(?:-|\s))/i;
const candidates = new Map();

async function categoryFiles(system, category) {
  let continuation = {};
  do {
    const url = new URL(endpoint);
    Object.assign(continuation, {
      action: 'query', format: 'json', generator: 'categorymembers',
      gcmtitle: `Category:${category}`, gcmtype: 'file', gcmlimit: 'max',
      prop: 'imageinfo', iiprop: 'url|extmetadata', iiurlwidth: '1600',
      iiextmetadatalanguage: 'en',
    });
    for (const [key, value] of Object.entries(continuation)) url.searchParams.set(key, value);
    const response = await fetch(url, {
      headers: { 'User-Agent': 'GRATEAPEX-gross-anatomy-atlas/1.0 (educational image source audit)' },
    });
    if (!response.ok) throw new Error(`Commons returned HTTP ${response.status} for ${category}`);
    const data = await response.json();
    for (const page of Object.values(data.query?.pages ?? {})) {
      const info = page.imageinfo?.[0];
      if (!info) continue;
      const metadata = info.extmetadata ?? {};
      const license = metadata.LicenseShortName?.value?.replace(/<[^>]+>/g, '').trim() ?? '';
      if (!acceptedLicense.test(license) || /non.?commercial|no.?derivatives|nc\b|nd\b/i.test(license)) continue;
      const width = info.width ?? 0;
      const height = info.height ?? 0;
      if (Math.min(width, height) < 300) continue;
      const key = page.title.toLowerCase();
      const current = candidates.get(key) ?? {
        title: page.title,
        commonsUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title.replaceAll(' ', '_'))}`,
        fullUrl: info.url,
        thumbnailUrl: info.thumburl ?? info.url,
        width,
        height,
        license,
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
    }
    continuation = data.continue ?? {};
  } while (Object.keys(continuation).length);
}

for (const [system, category] of categories) {
  console.log(`Reading ${category}…`);
  await categoryFiles(system, category);
}

const rows = [...candidates.values()].sort((a, b) => a.systems[0].localeCompare(b.systems[0]) || a.title.localeCompare(b.title));
const bySystem = Object.fromEntries(['cardiovascular', 'respiratory', 'gastrointestinal'].map((system) => [system, rows.filter((row) => row.systems.includes(system)).length]));
console.log(`Candidates with CC BY/CC BY-SA/CC0/public-domain metadata: ${rows.length}`);
console.log(`Per system: ${JSON.stringify(bySystem)}`);
const output = process.argv[2] ?? 'scratch/gross-atlas-commons-candidates.json';
await writeFile(output, `${JSON.stringify({ generatedAt: new Date().toISOString(), bySystem, candidates: rows }, null, 2)}\n`, 'utf8');
console.log(`Wrote candidate metadata only: ${output}`);
