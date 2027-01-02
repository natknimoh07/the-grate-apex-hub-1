// Imports the typed HB3 trial papers that print their own answer keys into
// public/curriculum/hb3*.json. Reads the text of the owner's files from
// content/HB3/extracted/<number>.txt (made with pdftotext; the number is the file's
// place in the HB3 inventory). Safe to run again: it rebuilds only the sets it owns.
//   node scripts/import-hb3-keyed.mjs [--report]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { ANSWERS } from './hb3-answers/vibrio-pseudomonas.mjs';
import { LIPID_SECTIONS } from './hb3-answers/lipids-sections.mjs';

const COURSES = {
  hb3micro: 'Medical Microbiology',
  hb3paravir: 'Parasitology and Virology',
  hb3pharm2: 'Pharmacology II',
};

// [text file, course, topic id, topic label, source file]
const FILES = [
  ['014', 'hb3micro', 'chlamydia', 'Chlamydia', 'Chlamydia_MCQs_Final.pdf'],
  ['016', 'hb3micro', 'clostridia', 'Clostridia', 'Clostridia_Quiz.pdf'],
  ['031', 'hb3micro', 'neisseria', 'Gram-negative cocci', 'Gram negative cocci MCQs.pdf'],
  ['036', 'hb3micro', 'enteric', 'Vibrio, Campylobacter and related', 'MCQs on Vibrio, Campy etc.pdf'],
  ['053', 'hb3micro', 'mycoplasma', 'Mycoplasma and Ureaplasma', 'Mycoplasma and Ureaplasma.pdf'],
  ['068', 'hb3micro', 'pseudomonas', 'Pseudomonas and related', 'Pseudomonas and co MCQs.pdf'],
  ['074', 'hb3micro', 'tb', 'Tuberculosis', 'TB.pdf'],
  ['096', 'hb3micro', 'treponema', 'Treponema', 'Treponema_MCQs_Full.pdf'],
  ['140', 'hb3paravir', 'hepatitis', 'Hepatitis viruses', 'Microbiology_MCQs_Hepatitis.pdf'],
  ['141', 'hb3paravir', 'herpes', 'Herpesviruses', 'Microbiology_MCQs_Herpesviruses (1).pdf'],
  ['142', 'hb3paravir', 'paramyxo', 'Paramyxoviruses, coronaviruses and rabies', 'Microbiology_MCQs_Paramyxo_Corona_Rabies.pdf'],
  ['143', 'hb3paravir', 'retro', 'Retro, picorna, HPV and influenza', 'Microbiology_MCQs_Retro_Picorna_HPV_Influenza.pdf'],
  ['097', 'hb3micro', 'susceptibility', 'Antimicrobial susceptibility testing', 'Untitled.pdf'],
  ['137', 'hb3pharm2', 'lipids', 'Lipid-lowering drugs', 'LIPID LOWERING DRUGS EXAMINATION BY SAGESSE.pdf'],
];

// Repairs to the printed papers, by question id. A wrong or doubtful key says so in the explanation.
const FIXES = {
  '558ce30d': { e: 'Note on this question: a fault in lipoprotein lipase itself gives familial chylomicronaemia (type I), which is not among the options. Familial hypertriglyceridaemia, the paper’s answer, is the closest.' },
  fc78b0a0: { e: 'Note on this question: rosuvastatin depends very little on CYP450, and so does pitavastatin. The paper keys rosuvastatin; check which your lecturer teaches.' },
  '62e851ed': { add: 'C. trachomatis (serovars D–K)', e: 'Note on this question: the paper keyed C. pneumoniae, but a baby picks up C. trachomatis (serovars D–K) from the birth canal, which can infect the eyes, nasopharynx and lungs. The right answer was not among the options, so it has been added.' },
  '881c0fe8': { e: 'Note on this question: DEAFF (detection of early antigen fluorescent foci) is the usual answer in course notes and the only fitting option, but it looks for early antigen in cultured fibroblasts. Finding CMV antigen directly in white cells is called the pp65 antigenaemia test.' },
  e9fcd705: { e: 'Note on this question: this follows the paper. Many textbooks say hepatitis E is as severe as hepatitis A or worse (higher death rate), and it is especially dangerous in pregnancy. Check what your lecturer teaches.' },
  '9b30fa5e': { e: 'Note on this question: about 1 in 1,000 is right, but textbooks usually give a death rate of about 10–15% for measles encephalitis, not 50%.' },
  e5a0a5d6: { e: 'Note on this question: figures for death in bulbar polio vary widely (about 25–75%). This follows the paper’s 75%.' },
  '126a75cb': {
    q: 'Subacute sclerosing panencephalitis (SSPE) is best described as:',
    set: [1, 'A rare, severe chronic disease occurring in children/young adults after measles, with personality and behaviour changes, intellectual impairment, convulsions, myoclonic movements, coma, and death'],
  },
};

// Parts of a paper laid out in ways this script cannot read, typed by hand.
const TYPED = { '137': LIPID_SECTIONS };

// Options added to a printed question whose right answer was not listed (answer "F" in hb3-answers).
const ADDED = { '036': { 59: 'Flecks of mucus in very watery stool, with no blood' } };

/** Our own answers for a paper that prints none: number → { letter, why }. */
const ownKey = (file) => new Map((ANSWERS[file] ?? '').split('\n').flatMap((line) => {
  const m = /^(\d+) ([A-F]) (.+)$/.exec(line.trim());
  return m ? [[+m[1], { letter: m[2], why: m[3] }]] : [];
}));

const fix = (item) => {
  const change = FIXES[item.id];
  if (!change) return item;
  const out = { ...item, o: [...item.o] };
  if (change.q) out.q = change.q;
  if (change.set) out.o[change.set[0]] = change.set[1];
  if (change.add) out.a = out.o.push(change.add) - 1;
  if (change.e) out.e = change.e;
  return out;
};

const squash = (s) => s.replace(/\s+/g, ' ').trim();
const clean = (text) => text.replace(/\r/g, '').replace(/\f/g, '\n').split('\n')
  .filter((line) => !/^\s*(\d{1,3}|Page \d+.*|Microbiology USMLE.*)\s*$/i.test(line) || /^\s*\d{1,3}[.)]\s*$/.test(line))
  .join('\n');

/** The key: number → { letter, why }. Printed after the last "Answers" heading. */
function readKey(text) {
  const headings = [...text.matchAll(/^[ \t]*(ANSWERS?( KEY)?( WITH EXPLANATIONS)?|Answer Key|Answers)[ \t]*:?[ \t]*$/gim)];
  // A key laid out in columns can share its heading's line with the first entries.
  const columns = /^[ \t]*Answer Key[ \t]+\d/im.exec(text);
  if (!headings.length && !columns) return { body: text, key: new Map() };
  // The first heading that is followed by entries (some files also name the key on the cover).
  const at = headings.find((m) => /^\s*(?:Section[^\n]*\n\s*)*1\s*[.\-,)]?\s*[A-E]\b/i.test(text.slice(m.index + m[0].length, m.index + m[0].length + 400)));
  if (!at && !columns) return { body: text, key: new Map() };
  const start = at ? at.index : columns.index;
  const tail = text.slice(at ? at.index + at[0].length : columns.index + columns[0].length - 1);
  const entry = /(?<![A-Za-z0-9])(\d{1,3})\s*[.\-)]?\s*([A-E])(?![A-Za-z])/g;
  const marks = [...tail.matchAll(entry)];
  const key = new Map();
  marks.forEach((m, i) => {
    const after = squash(tail.slice(m.index + m[0].length, marks[i + 1]?.index ?? m.index + m[0].length + 400).split(/\n\s*(?:Section\b|SECTION\b|Study tip)/)[0]);
    const why = /^—/.test(after) ? after.replace(/^—\s*/, '') : '';
    if (!key.has(+m[1])) key.set(+m[1], { letter: m[2], why });
  });
  return { body: text.slice(0, start), key };
}

function readQuestions(text, file) {
  const printed = readKey(text);
  const body = printed.body;
  const key = printed.key.size ? printed.key : ownKey(file);
  const starts = [...body.matchAll(/^[ \t]*(\d{1,3})[.)](?=\s)/gm)];
  const out = [];
  const skipped = [];
  starts.forEach((m, i) => {
    const number = +m[1];
    let block = body.slice(m.index + m[0].length, starts[i + 1]?.index ?? body.length);
    const inline = /\bAnswer\s*:\s*([A-E])\b/i.exec(block);
    if (inline) block = block.slice(0, inline.index);
    block = squash(block.split(/\n\s*(?:SECTION\b|Section\b)/)[0]);
    // Options in order: A., then B. after it, and so on.
    const found = [];
    let from = 0;
    for (const letter of 'ABCDE') {
      const at = new RegExp(`(?:^|\\s)${letter}\\s*[.)]\\s+`, 'g');
      at.lastIndex = from;
      const hit = at.exec(block);
      if (!hit) break;
      found.push({ start: hit.index, end: at.lastIndex });
      from = at.lastIndex;
    }
    const answer = inline?.[1]?.toUpperCase() ?? key.get(number)?.letter;
    const q = found.length ? block.slice(0, found[0].start).trim() : '';
    const o = found.map((f, j) => block.slice(f.end, found[j + 1]?.start ?? block.length).trim());
    const added = answer === 'F' ? ADDED[file]?.[number] : undefined;
    if (added) o.push(added);
    const a = added ? o.length - 1 : answer ? 'ABCDE'.indexOf(answer) : -1;
    if (q.length < 8 || o.length < 3 || o.some((x) => !x || x.length > 220) || new Set(o).size !== o.length || a < 0 || a >= o.length) {
      skipped.push(number);
      return;
    }
    out.push({ number, q, o, a, e: key.get(number)?.why ?? '' });
  });
  return { questions: out, skipped };
}

const banks = {};
const seen = {};
const report = [];
for (const [file, course, topic, label, source] of FILES) {
  const path = `content/HB3/extracted/${file}.txt`;
  if (!existsSync(path)) { report.push(`${file}: no text at ${path}`); continue; }
  const { questions, skipped } = readQuestions(clean(readFileSync(path, 'utf8')), file);
  const known = (seen[course] ??= new Set());
  const fresh = [];
  for (const item of [...questions, ...(TYPED[file] ?? [])]) {
    const norm = item.q.toLowerCase().replace(/[^a-z0-9]+/g, '') + item.o.join('|').toLowerCase();
    if (known.has(norm)) continue;
    known.add(norm);
    const id = createHash('sha1').update(`${course}|${norm}`).digest('hex').slice(0, 8);
    fresh.push(fix({ id, q: item.q, o: item.o, a: item.a, e: item.e, t: label, tp: topic, trial: true, ...(item.as ? { as: item.as } : {}) }));
  }
  report.push(`${file} ${source}: ${fresh.length} imported, ${skipped.length} skipped${TYPED[file] ? ` (${TYPED[file].length} typed by hand)` : ''}${skipped.length ? ` (${skipped.slice(0, 12).join(', ')}${skipped.length > 12 ? '…' : ''})` : ''}`);
  if (!fresh.length) continue;
  const bank = (banks[course] ??= { id: course, name: COURSES[course], sets: [] });
  bank.sets.push({ id: `p${bank.sets.length + 1}`, name: `Predicted Paper ${bank.sets.length + 1} — ${label}`, questions: fresh });
}

console.log(report.join('\n'));
if (process.argv.includes('--report')) process.exit(0);
for (const [course, bank] of Object.entries(banks)) {
  const path = `public/curriculum/${course}.json`;
  // Sets added later by other imports (ids not starting "p") are kept.
  const other = existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')).sets.filter((set) => !/^p\d+$/.test(set.id)) : [];
  writeFileSync(path, JSON.stringify({ ...bank, sets: [...bank.sets, ...other] }));
  console.log(course, bank.sets.reduce((n, set) => n + set.questions.length, 0), 'questions');
}
