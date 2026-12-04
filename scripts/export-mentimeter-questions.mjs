import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const subjects = [
  { file: 'medgen.json', title: 'Medical Genetics' },
  { file: 'stats.json', title: 'Statistics' },
];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function getQuestions(data) {
  return data.sets.flatMap((set) => set.questions.map((q) => ({ ...q, setName: set.name })))
    .filter((q) => q.o?.length >= 2 && Number.isInteger(q.a) && q.o[q.a] != null);
}

function pickDiverse(questions, count) {
  const groups = new Map();
  for (const question of questions) {
    const key = question.t || question.setName || 'General';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(question);
  }
  const buckets = [...groups.values()];
  const picked = [];
  let round = 0;
  while (picked.length < count && buckets.some((bucket) => bucket.length)) {
    for (const bucket of buckets) {
      if (bucket.length && picked.length < count) picked.push(bucket.shift());
    }
    round++;
  }
  return picked;
}

function renderSection(subject, questions) {
  const entries = questions.map((q, index) => {
    const choices = q.o.map((choice, i) => `<li>${String.fromCharCode(65 + i)}. ${escapeHtml(choice)}${i === q.a ? ' <strong>✓ CORRECT</strong>' : ''}</li>`).join('');
    return `<article class="question"><h3>${index + 1}. ${escapeHtml(q.q)}</h3><ol class="choices" type="A">${choices}</ol><p class="answer"><strong>Correct answer:</strong> ${String.fromCharCode(65 + q.a)}. ${escapeHtml(q.o[q.a])}</p>${q.e ? `<p class="explanation"><strong>Why:</strong> ${escapeHtml(q.e)}</p>` : ''}<p class="source">Topic: ${escapeHtml(q.t || q.setName)}</p></article>`;
  }).join('\n');
  return `<section><h2>${escapeHtml(subject)}</h2><p class="instructions">Add each item as a Mentimeter Quiz Competition question. The correct option is marked so you can set its answer in Mentimeter.</p>${entries}</section>`;
}

const sections = subjects.map(({ file, title }) => {
  const data = JSON.parse(fs.readFileSync(path.join(root, 'public/curriculum', file), 'utf8'));
  const chosen = pickDiverse(getQuestions(data), 30);
  if (chosen.length < 30) throw new Error(`Only found ${chosen.length} usable questions in ${file}`);
  return renderSection(title, chosen);
});

const html = `<!doctype html><html><head><meta charset="utf-8"><title>GRATEAPEX Genetics and Statistics Quiz</title><style>
body{font:16px/1.5 Arial,sans-serif;color:#172033;max-width:850px;margin:38px auto;padding:0 24px}h1{font-size:30px}h2{margin-top:42px;border-bottom:2px solid #274c77;padding-bottom:8px}h3{margin-bottom:8px}.question{break-inside:avoid;border:1px solid #d7deea;border-radius:8px;padding:14px 18px;margin:14px 0}.choices{padding-left:26px}.choices li{padding:2px}.answer{background:#eaf5ee;padding:8px 10px;border-radius:5px}.explanation,.source{font-size:14px;color:#42506a}.instructions{color:#42506a}@media print{body{margin:0 auto}.question{border-color:#aaa}}
</style></head><body><h1>GRATEAPEX Quiz: Medical Genetics &amp; Statistics</h1><p>60 multiple-choice questions selected from the GRATEAPEX question banks, with correct answers and brief explanations.</p>${sections.join('\n')}<footer><p>Source: GRATEAPEX curriculum question banks.</p></footer></body></html>`;
const out = path.join(root, 'mentimeter-genetics-statistics-60-questions.html');
fs.writeFileSync(out, html, 'utf8');
console.log(out);
