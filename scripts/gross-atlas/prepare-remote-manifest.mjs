// Resolve Commons SHA-1s and 960 px thumbnails, then build an objective-balanced
// source manifest for images served by Wikimedia Commons at study time.
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const input = process.argv[2] ?? 'scratch/gross-atlas-prepared.json';
const output = process.argv[3] ?? 'src/data/figures/gross-atlas-manifest.ts';
const reportPath = process.argv[4] ?? 'scratch/gross-atlas-remote-audit.json';
const target = Number(process.argv[5] ?? 1000);
const systems = ['cardiovascular', 'respiratory', 'gastrointestinal'];
const quotas = { cardiovascular: Math.floor(target * 0.35), respiratory: Math.floor(target * 0.30), gastrointestinal: target - Math.floor(target * 0.65) };
const endpoint = 'https://commons.wikimedia.org/w/api.php';
const candidates = JSON.parse(await readFile(input, 'utf8')).candidates;
const batches = [];
for (let i = 0; i < candidates.length; i += 50) batches.push(candidates.slice(i, i + 50));
const records = new Map();
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let lastRequestAt = 0;

async function readBatch(batch) {
  const titles = batch.map((row) => row.commonsTitle).join('|');
  const url = new URL(endpoint);
  for (const [key, value] of Object.entries({
    action: 'query', format: 'json', prop: 'imageinfo', titles,
    iiprop: 'url|sha1', iiurlwidth: '960', maxlag: '5',
  })) url.searchParams.set(key, value);
  for (let attempt = 0; attempt < 6; attempt++) {
    const wait = Math.max(0, lastRequestAt + 1100 - Date.now());
    if (wait) await pause(wait);
    lastRequestAt = Date.now();
    let response;
    try {
      response = await fetch(url, { signal: AbortSignal.timeout(30000), headers: { 'User-Agent': 'GRATEAPEX-gross-anatomy-atlas/1.0 (educational image source audit)' } });
    } catch (error) {
      if (attempt === 5) throw error;
      await pause(Math.min(2000 * 2 ** attempt, 30000));
      continue;
    }
    if (response.ok) {
      const data = await response.json();
      for (const page of Object.values(data.query?.pages ?? {})) {
        const info = page.imageinfo?.[0];
        if (!info?.sha1 || !info.thumburl) continue;
        records.set(page.title.toLowerCase(), { sha1: info.sha1, imageUrl: info.thumburl, width: info.thumbwidth ?? 960, height: info.thumbheight ?? 640 });
      }
      return;
    }
    if (![429, 503].includes(response.status) || attempt === 5) throw new Error(`Commons returned HTTP ${response.status}`);
    const retry = Number(response.headers.get('Retry-After'));
    await pause(Math.min(retry > 0 ? retry * 1000 + 1000 : 3000 * 2 ** attempt, 60000));
  }
}

for (const [index, batch] of batches.entries()) {
  await readBatch(batch);
  if ((index + 1) % 5 === 0 || index === batches.length - 1) console.log(`Resolved Commons image identity for ${Math.min((index + 1) * 50, candidates.length)}/${candidates.length} candidates.`);
}

const hydrated = candidates.flatMap((row) => {
  const identity = records.get(row.commonsTitle.toLowerCase());
  return identity ? [{ ...row, ...identity, sourceHash: identity.sha1 }] : [];
});
function objectiveRounds(system) {
  const byObjective = new Map();
  for (const row of hydrated.filter((candidate) => candidate.system === system)) {
    const list = byObjective.get(row.conceptId) ?? [];
    list.push(row);
    byObjective.set(row.conceptId, list);
  }
  for (const list of byObjective.values()) list.sort((a, b) => a.title.localeCompare(b.title));
  const result = [];
  let found = true;
  while (found) {
    found = false;
    for (const list of byObjective.values()) if (list.length) { result.push(list.shift()); found = true; }
  }
  return result;
}

const selected = [];
const usedHashes = new Set();
const counts = Object.fromEntries(systems.map((system) => [system, 0]));
const queues = Object.fromEntries(systems.map((system) => [system, objectiveRounds(system)]));
let changed = true;
while (changed && selected.length < target) {
  changed = false;
  for (const system of systems) {
    if (counts[system] >= quotas[system]) continue;
    const row = queues[system].shift();
    if (!row) continue;
    changed = true;
    if (usedHashes.has(row.sha1)) continue;
    usedHashes.add(row.sha1);
    counts[system]++;
    selected.push(row);
    if (selected.length >= target) break;
  }
}
if (selected.length < target) {
  const fallback = hydrated.filter((row) => !usedHashes.has(row.sha1));
  for (const row of fallback) {
    usedHashes.add(row.sha1);
    counts[row.system]++;
    selected.push(row);
    if (selected.length >= target) break;
  }
}

// Preserve any correctly downloaded local images from the earlier sample batch.
let previous = [];
try {
  const source = await readFile(output, 'utf8');
  const match = source.match(/export const grossAtlasImages:\s*GrossAtlasImage\[\]\s*=\s*(\[.*\]);/s);
  if (match) previous = JSON.parse(match[1]);
} catch {}
const localById = new Map(previous.map((item) => [item.id, item]));
const rows = selected.map((item) => {
  const local = localById.get(item.id);
  let image = item.imageUrl;
  if (local?.image) {
    try {
      // The local sample is a real imported Commons image; preserve those few offline assets.
      const localPath = path.join('public', local.image.replace(/^\//, '').replaceAll('/', path.sep));
      if (existsSync(localPath)) image = local.image;
    } catch {}
  }
  return {
    id: item.id, system: item.system, topicId: item.topicId, lessonId: item.lessonId,
    conceptId: item.conceptId, objective: item.objective, title: item.title,
    caption: item.caption ?? item.title, realSpecimen: Boolean(item.realSpecimen),
    commonsTitle: item.commonsTitle, description: item.description,
    width: item.width, height: item.height, image, sha1: item.sha1,
    sourceUrl: item.sourceUrl, author: item.author, license: item.license,
    licenseUrl: item.licenseUrl,
  };
});
const byObjective = Object.fromEntries(systems.map((system) => [system, Object.fromEntries([...new Set(rows.filter((row) => row.system === system).map((row) => row.conceptId))].map((id) => [id, rows.filter((row) => row.system === system && row.conceptId === id).length]))]));
const audit = { generatedAt: new Date().toISOString(), target, uniqueSourceFiles: rows.length, bySystem: counts, byObjective, unresolvedCandidates: candidates.length - hydrated.length, sourceHashDuplicatesExcluded: hydrated.length - usedHashes.size };
await writeFile(reportPath, `${JSON.stringify(audit, null, 2)}\n`, 'utf8');
const body = `// Generated by scripts/gross-atlas/prepare-remote-manifest.mjs; do not edit by hand.\nexport type GrossAtlasImage = { id: string; system: 'cardiovascular' | 'respiratory' | 'gastrointestinal'; topicId: string; lessonId: string; conceptId: string; objective: string; title: string; caption: string; realSpecimen: boolean; commonsTitle: string; description: string; width: number; height: number; image: string; sha1: string; sourceUrl: string; author: string; license: string; licenseUrl: string };\nexport const grossAtlasImages: GrossAtlasImage[] = ${JSON.stringify(rows)};\n`;
await writeFile(output, body, 'utf8');
console.log(JSON.stringify(audit, null, 2));
console.log(`Wrote ${output} and ${reportPath}.`);
