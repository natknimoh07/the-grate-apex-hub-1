import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const subjects = [
  { file: 'medgen.json', title: 'MEDICAL GENETICS' },
  { file: 'stats.json', title: 'STATISTICS' },
];

function selectQuestions(data, count) {
  const groups = new Map();
  for (const set of data.sets) {
    for (const q of set.questions) {
      if (!q.o?.length || !Number.isInteger(q.a) || !q.o[q.a]) continue;
      const topic = q.t || set.name;
      if (!groups.has(topic)) groups.set(topic, []);
      groups.get(topic).push(q);
    }
  }
  const buckets = [...groups.values()];
  const result = [];
  while (result.length < count && buckets.some((b) => b.length)) {
    for (const bucket of buckets) {
      if (bucket.length && result.length < count) result.push(bucket.shift());
    }
  }
  if (result.length < count) throw new Error(`Only ${result.length} questions available`);
  return result;
}

const sections = subjects.map(({ file, title }) => {
  const data = JSON.parse(fs.readFileSync(path.join(root, 'public/curriculum', file), 'utf8'));
  const questions = selectQuestions(data, 30);
  const lines = [title, ''];
  questions.forEach((q, index) => {
    lines.push(`${index + 1}. ${q.q}`);
    q.o.forEach((option, i) => lines.push(`${String.fromCharCode(65 + i)}. ${option}`));
    lines.push('');
  });
  return lines.join('\n').trimEnd();
});

const output = `${sections.join('\n\n\n') }\n`;
const file = path.join(root, 'mentimeter-genetics-statistics-plain-text.txt');
fs.writeFileSync(file, output, 'utf8');
console.log(file);
