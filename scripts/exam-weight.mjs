// Exam weight against teaching (owner, 2026-12-23): how often each lesson section is examined,
// and how much of what those questions ask its own text teaches.
//
//   node --import ./tests/register.mjs scripts/exam-weight.mjs [course …] [--show n] [--write]
//
// Each past question (a bank question with a topic) goes to the section whose text matches it best
// (words weighed by how rare they are in the course). A question is "taught" when at least TAUGHT of
// the weight of its answer words is in that lesson's own text; the "Asked in past papers" lines do not
// count, so an idea taught only there shows up as thin. `need` = questions not taught + a share for
// sections with little text per question. --write saves docs/exam-weight.json. A word check, not a
// reading: read the questions (--show) before deciding that a section is weak.
import { readFileSync, writeFileSync } from 'node:fs';
import { words as raw } from './hb1-review/practice-owner.mjs';

const TAUGHT = 0.7;
const canon = (w) => w.replace(/haem/g, 'hem').replace(/oest/g, 'est').replace(/oed/g, 'ed').replace(/ae/g, 'e').replace(/our/g, 'or').replace(/z/g, 's').replace(/ll/g, 'l').replace(/(ation|ing|ed|ic|al|es|e|y)$/, '');
const words = (s) => raw(s).map(canon).filter((w) => w.length > 2);
const args = process.argv.slice(2);
const show = args.includes('--show') ? Number(args[args.indexOf('--show') + 1]) : 0;
const only = args.filter((a) => /^[a-z]/.test(a) || /^hb/.test(a));

const texts = (v, out = []) => {
  if (typeof v === 'string') out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => texts(x, out));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!['id', 'k', 'url', 'src', 'tone', 'fig', 'img', 'credit', 'sourceRefs', 'figures', 'figure', 'textbookNote'].includes(k)) texts(x, out);
  return out;
};
const { HB1_LOCAL_LESSONS } = await import('@/data/hb1-lessons');
const { getSubjectTopics } = await import('@/data/curriculum');
const { plainText } = await import('@/data/legacy-questions');

const courses = {};
const put = (course, lesson, title, section, body) => (courses[course] ??= []).push({ lesson, title, section, text: body, bag: new Set(words(`${section} ${body}`)), n: body.split(/\s+/).length });
for (const l of HB1_LOCAL_LESSONS) for (const s of l.sections) put(l.course ?? l.id.split('-')[0], l.id, l.title, s.title, texts(s.blocks).join(' ').replace(/<[^>]+>/g, ' '));
for (const [subject, course] of [['anatomy', 'hb2-anatomy'], ['biochemistry', 'hb2-biochemistry'], ['physiology', 'hb2-physiology']])
  for (const t of getSubjectTopics(subject)) for (const l of t.lessons) for (const c of l.chunks) put(course, l.id, `${t.title}: ${l.title}`, c.title, texts({ a: c.teach, b: c.paragraphs, c: c.steps, d: c.terms, e: c.table, f: c.keyPoints }).join(' '));

const report = {};
for (const [course, sections] of Object.entries(courses)) {
  if (only.length && !only.includes(course)) continue;
  const df = new Map();
  for (const s of sections) for (const w of s.bag) df.set(w, (df.get(w) ?? 0) + 1);
  const idf = (w) => Math.log((sections.length + 1) / ((df.get(w) ?? 0) + 0.5));
  const lessonBag = new Map();
  for (const s of sections) { const b = lessonBag.get(s.lesson) ?? new Set(); s.bag.forEach((w) => b.add(w)); lessonBag.set(s.lesson, b); s.q = []; }
  const seen = new Set();
  for (const set of JSON.parse(readFileSync(`public/curriculum/${course}.json`, 'utf8')).sets) for (const q of set.questions) {
    if (!q.tp || seen.has(q.id)) continue;
    seen.add(q.id);
    const tf = q.o?.length === 2 && /^true$/i.test(q.o[0]);
    const right = tf ? '' : q.a >= 0 ? q.o[q.a] : String(q.ans ?? '');
    const stem = words(plainText(q.q)); const key = words(plainText(right));
    const all = [...new Set([...stem, ...key, ...key])];
    let best = null; let score = 0;
    for (const s of sections) { let v = 0; for (const w of all) if (s.bag.has(w)) v += idf(w) * (key.includes(w) ? 1.6 : 1); if (v > score) { score = v; best = s; } }
    if (!best) continue;
    const ask = [...new Set(tf || !key.length ? stem : key)]; const bag = lessonBag.get(best.lesson);
    const total = ask.reduce((t, w) => t + idf(w), 0) || 1;
    best.q.push({ id: q.id, q: plainText(q.q).slice(0, 170), a: tf ? q.o[q.a] : plainText(right).slice(0, 90), taught: ask.reduce((t, w) => t + (bag.has(w) ? idf(w) : 0), 0) / total });
  }
  const rows = sections.filter((s) => s.q.length).map((s) => {
    const missed = s.q.filter((q) => q.taught < TAUGHT);
    const thin = Math.max(0, 1 - s.n / (s.q.length * 40));
    return { lesson: s.lesson, title: s.title, section: s.section, asked: s.q.length, notTaught: missed.length, words: s.n, need: Math.round((missed.length + thin * s.q.length * 0.5) * 10) / 10, missed };
  }).sort((a, b) => b.need - a.need);
  const asked = rows.reduce((t, r) => t + r.asked, 0); const missed = rows.reduce((t, r) => t + r.notTaught, 0);
  report[course] = { asked, taught: asked - missed, sections: rows.slice(0, 25).map(({ missed: m, ...r }) => ({ ...r, ids: m.map((q) => q.id) })) };
  console.log(`\n## ${course}: ${asked} past questions, ${Math.round(100 * (1 - missed / asked))}% taught in the lesson text`);
  for (const r of rows.slice(0, show || 8)) {
    console.log(`${r.need}\t${r.lesson} | ${r.section} | asked ${r.asked}, not taught ${r.notTaught}, ${r.words} words`);
    if (show) for (const q of r.missed.slice(0, 14)) console.log(`   - ${q.q} => ${q.a}`);
  }
}
if (args.includes('--write')) writeFileSync('docs/exam-weight.json', `${JSON.stringify(report, null, 1)}\n`);
