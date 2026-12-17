// Adds only this importer's bank questions to the battle bank. The standard
// full rebuild can also include unfinished topic questions in a shared checkout.
import { readFileSync, writeFileSync } from 'node:fs';
import { serialise } from './build-battle-bank.mjs';

const read = (path) => JSON.parse(readFileSync(path, 'utf8'));
const write = (path, value) => writeFileSync(path, serialise(value));
const bank = read('public/curriculum/hb2-physiology.json');
const set = bank.sets.find((item) => item.id === 's5');
const battlePath = 'public/battle-bank/hb2-physiology.json';
const indexPath = 'public/battle-bank/index.json';
const battle = read(battlePath);
const index = read(indexPath);
const ids = new Set(battle.questions.map((item) => item.id));
const byTopic = new Map();
for (const q of set.questions) {
  if (!q.tp || !Array.isArray(q.o) || q.o.length < 2 || q.a < 0 || q.a >= q.o.length) continue;
  const id = `p:${set.id}:${q.id}`;
  if (ids.has(id)) continue;
  battle.questions.push({ id, topic: q.tp, level: null, prompt: q.q.replace(/\s+/g, ' ').trim(), options: q.o, answer: q.a });
  ids.add(id);
  byTopic.set(q.tp, (byTopic.get(q.tp) ?? 0) + 1);
}
const summary = index.courses.find((item) => item.id === 'hb2-physiology');
for (const [topic, added] of byTopic) {
  const row = summary.topics.find((item) => item.id === topic);
  if (row) row.unrated += added;
  else summary.topics.push({ id: topic, title: topic, easy: 0, medium: 0, hard: 0, unrated: added });
  summary.total += added;
}
write(battlePath, battle);
write(indexPath, index);
console.log(`Added ${[...byTopic.values()].reduce((a, b) => a + b, 0)} questions to the Physiology battle bank.`);
