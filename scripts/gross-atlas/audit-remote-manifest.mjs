import { readFile, writeFile } from 'node:fs/promises';

const file = process.argv[2] ?? 'src/data/figures/gross-atlas-manifest.ts';
const reportPath = process.argv[3] ?? 'scratch/gross-atlas-final-audit.json';
const source = await readFile(file, 'utf8');
const match = source.match(/export const grossAtlasImages:\s*GrossAtlasImage\[\]\s*=\s*(\[.*\]);/s);
if (!match) throw new Error('Could not read grossAtlasImages from the generated module.');
const rows = JSON.parse(match[1]);
const hashes = new Set(rows.map((row) => row.sha1));
const bySystem = Object.fromEntries(['cardiovascular', 'respiratory', 'gastrointestinal'].map((system) => [system, rows.filter((row) => row.system === system).length]));
const byObjective = Object.fromEntries(Object.keys(bySystem).map((system) => [system, Object.fromEntries([...new Set(rows.filter((row) => row.system === system).map((row) => row.conceptId))].map((id) => [id, rows.filter((row) => row.system === system && row.conceptId === id).length]))]));
const licenses = Object.fromEntries([...new Set(rows.map((row) => row.license))].map((license) => [license, rows.filter((row) => row.license === license).length]));
const topicIds = { cardiovascular: 'cardiovascular-system-gross', respiratory: 'respiratory-system-gross', gastrointestinal: 'gastrointestinal-system-gross' };
const concepts = {};
for (const [system, topicId] of Object.entries(topicIds)) {
  const topic = await readFile(`src/data/topics/${topicId}/sources.ts`, 'utf8');
  const all = [...new Set([...topic.matchAll(/^\s{2}(?:'([^']+)'|"([^"]+)"|([A-Za-z0-9_-]+))\s*:\s*\{/gm)].map((match) => match[1] ?? match[2] ?? match[3]))];
  const used = new Set(rows.filter((row) => row.system === system).map((row) => row.conceptId));
  concepts[system] = { totalCourseConcepts: all.length, coveredByAtLeastOneImage: all.filter((id) => used.has(id)).length, uncovered: all.filter((id) => !used.has(id)) };
}
const audit = {
  generatedAt: new Date().toISOString(),
  total: rows.length,
  uniqueSha1: hashes.size,
  duplicateSha1Rows: rows.length - hashes.size,
  missingCredits: rows.filter((row) => !row.author || !row.license || !row.sourceUrl || !row.licenseUrl).length,
  imageHosts: [...new Set(rows.filter((row) => /^https?:\/\//i.test(row.image)).map((row) => new URL(row.image).hostname))],
  localImageRows: rows.filter((row) => row.image.startsWith('/')).length,
  bySystem,
  byObjective,
  courseConceptCoverage: concepts,
  licenses,
};
await writeFile(reportPath, `${JSON.stringify(audit, null, 2)}\n`, 'utf8');
console.log(JSON.stringify(audit, null, 2));
