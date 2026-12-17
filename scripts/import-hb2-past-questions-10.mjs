// Batch 10 of HB2 Biochemistry past questions: the few items of the amino acid / free radical
// compilation that were not in the bank (one multiple-choice question and the Parkinson’s disease
// and reactive-oxygen-species true/false statements). They go into "Past Questions 8 — Amino Acid
// Metabolism" and "Past Questions 12 — Free Radicals and Oxygen Toxicity". Answers were checked
// against the lectures. Safe to run again.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const path = 'public/curriculum/hb2-biochemistry.json';
const idFor = (q) => createHash('sha256').update(q).digest('hex').slice(0, 6);
const mk = (q, o, a, e, tp) => ({ id: idFor(q), q, o, a, e, t: '', tp });
const tf = (q, truth, e, tp) => mk(q, ['True', 'False'], truth ? 0 : 1, e, tp);

const groups = {
  s8: [
    mk('The secondary structure of a polypeptide is held together by which type of bond?', ['Disulphide bridges', 'Peptide bonds', 'Hydrogen bonds', 'Covalent bonds'], 2, 'Hydrogen bonds between backbone C=O and N–H groups hold α-helices and β-sheets; peptide bonds make up the primary structure.', 'amino-acid-metabolism'),
  ],
  s12: [
    tf('In Parkinson’s disease there is a concomitant increase in oxidised lipids.', true, 'Oxidative damage to membrane lipids is increased in the affected brain regions.', 'free-radicals-and-oxygen-toxicity'),
    tf('In Parkinson’s disease there is a concomitant increase in oxidative stress.', true, 'Dopamine metabolism and mitochondrial dysfunction raise oxidative stress.', 'free-radicals-and-oxygen-toxicity'),
    tf('In Parkinson’s disease there is a concomitant decrease in oxidised glutathione.', false, 'Reduced glutathione falls and oxidised glutathione rises, so the statement is false.', 'free-radicals-and-oxygen-toxicity'),
    tf('In Parkinson’s disease there is a concomitant increase in reduced glutathione.', false, 'Reduced glutathione (the antioxidant form) is depleted in the substantia nigra.', 'free-radicals-and-oxygen-toxicity'),
    tf('Excessive free-radical production and the resulting oxidative stress can harm cell components.', true, 'Free radicals damage lipids, proteins and DNA.', 'free-radicals-and-oxygen-toxicity'),
  ],
};

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const tokens = (s) => new Set(norm(s).split(' ').filter((w) => w.length > 2));
const bank = JSON.parse(readFileSync(path, 'utf8'));
const known = bank.sets.flatMap((set) => set.questions).map((x) => tokens(x.q));
let added = 0;
let total = 0;
for (const [setId, list] of Object.entries(groups)) {
  const target = bank.sets.find((set) => set.id === setId);
  if (!target) throw new Error(`Set ${setId} not found`);
  for (const item of list) {
    total++;
    const t = tokens(item.q);
    const dup = known.some((k) => {
      let hit = 0;
      for (const w of t) if (k.has(w)) hit++;
      return t.size >= 4 && hit / t.size >= 0.85 && hit / k.size >= 0.85;
    });
    if (dup) continue;
    target.questions.push(item);
    known.push(t);
    added++;
  }
}
writeFileSync(path, `${JSON.stringify(bank, null, 2).replace(/\n/g, '\r\n')}\r\n`);
console.log(`Read ${total}; added ${added}`);
