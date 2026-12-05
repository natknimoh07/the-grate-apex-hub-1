// Check every prepared atlas candidate against its live topic concept IDs.
import { readFile, writeFile } from 'node:fs/promises';

const input = process.argv[2] ?? 'scratch/gross-atlas-prepared.json';
const reportPath = process.argv[3] ?? 'scratch/gross-atlas-objective-audit.json';
const prepared = JSON.parse(await readFile(input, 'utf8'));
const topics = {
  cardiovascular: 'cardiovascular-system-gross',
  respiratory: 'respiratory-system-gross',
  gastrointestinal: 'gastrointestinal-system-gross',
};
const report = {};
for (const [system, topicId] of Object.entries(topics)) {
  const source = await readFile(`src/data/topics/${topicId}/sources.ts`, 'utf8');
  const ids = new Set([...source.matchAll(/^\s{2}(?:'([^']+)'|"([^"]+)"|([A-Za-z0-9_-]+))\s*:\s*\{/gm)].map((match) => match[1] ?? match[2] ?? match[3]));
  const used = [...new Set(prepared.candidates.filter((row) => row.system === system).map((row) => row.conceptId))];
  report[system] = { prepared: prepared.candidates.filter((row) => row.system === system).length, validConcepts: used.filter((id) => ids.has(id)), unknownConcepts: used.filter((id) => !ids.has(id)) };
}
await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
console.log(JSON.stringify(report, null, 2));
