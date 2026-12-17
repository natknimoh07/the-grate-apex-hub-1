// Batch 7 of HB2 Biochemistry past questions: the myoglobin / haemoglobin / sickle-cell statements
// of the first-semester multiple-completion paper that were not in the bank yet. They go into the
// existing set "Past Questions 4 — Haem, Haemoglobin & Haemostasis" (topic oxygen-carriers). Answers
// were checked against the lectures; where the printed key disagrees the explanation starts with
// "Note on this question:". Safe to run again (questions already in the set are skipped).
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const path = 'public/curriculum/hb2-biochemistry.json';
const idFor = (q) => createHash('sha256').update(q).digest('hex').slice(0, 6);
const CODES = ['A. I, II and III', 'B. I and II only', 'C. II and III only', 'D. I only', 'E. III only'];
const stmt = (lead, items, key, e) => {
  const q = `${lead}\n${items.map((s, i) => `${['I', 'II', 'III'][i]}. ${s}`).join('\n')}`;
  return { id: idFor(q), q, o: CODES, a: 'ABCDE'.indexOf(key), e, t: '', tp: 'oxygen-carriers' };
};
const note = (text) => `Note on this question: ${text}`;

const questions = [
  stmt('In myoglobin:', ['The N-terminal non-helical region is made up of two amino acid residues designated NA1 and NA2.', 'The oxygen-binding site is the sixth co-ordination position of the haem iron.', 'The carboxyl-terminal non-helical region comprises five amino acids termed H1 through to H5.'], 'B', 'Statements I and II are true. The C-terminal non-helical region is HC1–HC5, not H1–H5, so III is false.'),
  stmt('The following statements are true:', ['The affinity of free haem for carbon monoxide and oxygen is about the same.', 'In myoglobin and haemoglobin, the binding affinity for CO is about 200 times that of O₂.', 'The hindered haem environment ensures a reduction in affinity for carbon monoxide and reversible binding of oxygen.'], 'C', 'Free haem binds CO about 25,000 times more strongly than O₂, so I is false. The protein’s hindered haem pocket cuts the CO advantage to about 200-fold and allows reversible O₂ binding.'),
  stmt('An active site in haemoglobin:', ['Has histidine F8 attached.', 'Has histidine E7 attached.', 'Can bind CO₂, O₂ and CO.'], 'B', 'The proximal histidine F8 binds the iron and the distal histidine E7 lies next to the bound oxygen. The haem binds O₂ and CO; CO₂ binds to the N-terminal amino groups of the globin chains, so III is false.'),
  stmt('Concerning protein structure:', ['Primary structure is when the protein has only one polypeptide chain.', 'An example of secondary structure of a protein is the α-helix.', 'Primary structure is the sequence of amino acids in a protein.'], 'C', 'Primary structure is the amino acid sequence (not the number of chains). The α-helix is a secondary structure.'),
  stmt('The hindered haem environment ensures that:', ['Haemoglobin is not easily oxygenated.', 'There is decreased affinity for CO₂.', 'There is reversible binding of O₂.'], 'E', 'The pocket keeps Fe²⁺ from oxidising and lowers the affinity for CO, so oxygen binds reversibly. It does not make oxygenation difficult, and CO₂ is not bound at the haem.'),
  stmt('Conserved amino acids in the haemoglobin polypeptide chains include:', ['Histidine E7.', 'Histidine F8.', 'Glycine B6.'], 'A', 'The two haem-linked histidines (E7, F8) and glycine B6 (needed for the close B–E helix contact) are conserved.'),
  stmt('The allosteric properties of haemoglobin include:', ['Co-operative binding of O₂.', 'Conformational changes in structure brought about by an increase in [H⁺].', 'The non-sigmoidal nature of the haemoglobin oxygen dissociation curve.'], 'B', 'Haemoglobin binds O₂ co-operatively (a sigmoid curve) and H⁺ changes its conformation (the Bohr effect), so III is false.'),
  stmt('The allosteric properties of haemoglobin include:', ['The inability of CO₂ to produce any conformational change on binding to haemoglobin.', 'Changes in oxygen affinity brought about by the binding of 2,3-BPG.', 'The tendency to shift from the R to the T form when haemoglobin binds H⁺.'], 'C', 'CO₂ binding (carbamate formation) does favour the T form, so I is false; 2,3-BPG lowers oxygen affinity and H⁺ pushes haemoglobin from R to T.'),
  stmt('The functions of the polypeptide chains of haemoglobin include:', ['Prevention of oxidation of the haem iron.', 'Creation of a hindered haem environment.', 'Increasing the affinity of binding of carbon monoxide.'], 'B', 'The globin protects the iron from oxidation and creates the hindered pocket that reduces CO affinity, so III is false.'),
  stmt('The following statements are true:', ['Binding of 2,3-BPG to haemoglobin causes a shift from the T to the R quaternary structure.', 'For any given pO₂ beyond zero torr, oxygen saturation is higher for myoglobin than for haemoglobin.', 'The binding of CO₂ to haemoglobin favours the deoxyhaemoglobin (T) quaternary structure.'], 'C', '2,3-BPG stabilises the T form (it moves haemoglobin towards T, not R), so I is false. Myoglobin has a higher affinity, and CO₂ binding favours the T form.'),
  stmt('The functions of the distal histidine (His E7) in haemoglobin include:', ['Prevention of oxidation of Fe²⁺ to Fe³⁺.', 'Encouraging linear binding of CO at the active site.', 'Increasing the affinity of binding of CO to haemoglobin.'], 'D', 'His E7 helps keep the iron reduced, but it forces CO to bind at an angle (it discourages linear binding) and so lowers CO affinity.'),
  stmt('In sickle cell trait:', ['More than 50% of the haemoglobin in the red blood cells is HbS.', 'Some red blood cells carry only HbA while others carry only HbS.', 'Both HbS and HbA molecules are present in all the red blood cells.'], 'E', note('the printed key was C. In the heterozygote HbA is the larger share (about 60%) and every red cell holds both HbA and HbS, so only statement III is true.')),
  stmt('In sickle cell anaemia:', ['Normally no HbF is detected.', 'The concentration of HbS is too low for sickling to occur at normal oxygen levels.', 'Deoxygenation of the tissues can trigger a sickling crisis.'], 'E', note('the printed key was A. Patients keep some HbF (it protects against sickling), and in HbS disease the HbS concentration is high enough for sickling when haemoglobin is deoxygenated, so only statement III is true.')),
];

const bank = JSON.parse(readFileSync(path, 'utf8'));
const target = bank.sets.find((set) => set.id === 's4');
if (!target || !/Haem, Haemoglobin/.test(target.name)) throw new Error('Set s4 (Haem, Haemoglobin & Haemostasis) not found');
const have = new Set(bank.sets.flatMap((set) => set.questions).map((q) => q.id));
let added = 0;
for (const q of questions) {
  if (have.has(q.id)) continue;
  target.questions.push(q);
  added++;
}
// Same layout as the file already has (two-space indent, CRLF), so the change shows as added lines only.
writeFileSync(path, `${JSON.stringify(bank, null, 2).replace(/\n/g, '\r\n')}\r\n`);
console.log(`Read: ${questions.length}; added: ${added}`);
