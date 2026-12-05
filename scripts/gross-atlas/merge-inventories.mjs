// Merge Commons discovery manifests by exact Commons file page title.
import { readFile, writeFile } from 'node:fs/promises';

const output = process.argv[3] ?? 'scratch/gross-atlas-commons-candidates.json';
const inputs = [process.argv[2], ...process.argv.slice(4)].filter(Boolean);
if (inputs.length < 2) throw new Error('Pass the base inventory and at least one additional inventory.');
const byTitle = new Map();
for (const input of inputs) {
  const data = JSON.parse(await readFile(input, 'utf8'));
  for (const row of data.candidates) {
    const key = row.title.toLowerCase();
    const current = byTitle.get(key);
    if (!current) {
      byTitle.set(key, row);
      continue;
    }
    for (const system of row.systems ?? []) if (!current.systems.includes(system)) current.systems.push(system);
    for (const category of row.sourceCategories ?? []) if (!current.sourceCategories.includes(category)) current.sourceCategories.push(category);
    Object.assign(current, Object.fromEntries(Object.entries(row).filter(([name, value]) => value && !current[name])));
  }
}
const candidates = [...byTitle.values()].sort((a, b) => a.title.localeCompare(b.title));
const bySystem = Object.fromEntries(['cardiovascular', 'respiratory', 'gastrointestinal'].map((system) => [system, candidates.filter((row) => row.systems?.includes(system)).length]));
await writeFile(output, `${JSON.stringify({ generatedAt: new Date().toISOString(), bySystem, candidates }, null, 2)}\n`, 'utf8');
console.log(`Merged ${inputs.length} inventories: ${candidates.length} distinct Commons file titles; ${JSON.stringify(bySystem)}.`);
console.log(`Wrote ${output}`);
