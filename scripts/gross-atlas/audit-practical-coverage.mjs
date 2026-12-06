// Which practical "identify" structures (practical-checklist.mjs) a learner can actually find
// as a pin on a figure in the topic: Explore / Test yourself / Label it and the
// "What is the marked part?" questions. Commons atlas pictures have no pins, so they do not count.
// Usage: node --import ./tests/register.mjs scripts/gross-atlas/audit-practical-coverage.mjs [report.json]
import { writeFile } from 'node:fs/promises';
import { PRACTICAL_CHECKLIST } from './practical-checklist.mjs';

const { builtTopics } = await import('@/data/topics');
const { getFigure } = await import('@/data/figures');
const { chunkFigures } = await import('@/data/lesson-types');

const normal = (text) => ` ${text.toLowerCase()
  .replace(/\boesophag/g, 'esophag').replace(/\bcoeliac\b/g, 'celiac').replace(/\bcaec/g, 'cec')
  .replace(/\ba\.(?=\s|$)/g, 'artery').replace(/\bv\.(?=\s|$)/g, 'vein').replace(/\barteries\b/g, 'artery').replace(/\bveins\b/g, 'vein')
  .replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim()} `;

const labelsByTopic = new Map();
const figuresByTopic = new Map();
for (const built of builtTopics) {
  const ids = new Set();
  for (const lesson of built.topic.lessons) {
    for (const chunk of lesson.reading?.chunks ?? lesson.chunks ?? []) for (const id of chunkFigures(chunk)) ids.add(id);
    for (const step of lesson.interactive?.steps ?? lesson.steps ?? []) for (const id of step.figures ?? []) ids.add(id);
  }
  const labels = [];
  for (const id of ids) for (const spot of getFigure(id)?.spots ?? []) labels.push({ figure: id, label: spot.label, key: normal(spot.label) });
  labelsByTopic.set(built.topic.id, labels);
  figuresByTopic.set(built.topic.id, ids.size);
}

const report = { generatedAt: new Date().toISOString(), sessions: [] };
// A learner studies all three pilot topics, so a pin in any of them counts
// (e.g. the gut arteries of session 7A are pinned in the gastrointestinal lessons).
const PILOT = ['cardiovascular-system-gross', 'respiratory-system-gross', 'gastrointestinal-system-gross'];
const pilotLabels = PILOT.flatMap((topic) => labelsByTopic.get(topic) ?? []);
for (const session of PRACTICAL_CHECKLIST) {
  const labels = pilotLabels;
  const rows = session.items.map((item) => {
    const names = item.split('|').map(normal);
    const hits = labels.filter((label) => names.some((name) => label.key.includes(name)));
    return { item: item.split('|')[0], covered: hits.length > 0, pins: hits.length, figures: [...new Set(hits.map((hit) => hit.figure))] };
  });
  report.sessions.push({
    session: session.session, title: session.title, topic: session.topic,
    figuresInTopic: figuresByTopic.get(session.topic) ?? 0,
    items: rows.length, covered: rows.filter((row) => row.covered).length,
    uncovered: rows.filter((row) => !row.covered).map((row) => row.item),
    rows,
  });
}
const total = report.sessions.reduce((sum, s) => sum + s.items, 0);
const covered = report.sessions.reduce((sum, s) => sum + s.covered, 0);
report.total = total;
report.covered = covered;
await writeFile(process.argv[2] ?? 'scratch/gross-practical-coverage.json', `${JSON.stringify(report, null, 2)}\n`, 'utf8');
for (const s of report.sessions) console.log(`Session ${s.session} (${s.title}): ${s.covered}/${s.items} structures have a pin`);
console.log(`All sessions: ${covered}/${total} (${Math.round((100 * covered) / total)}%)`);
