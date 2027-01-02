// A typed gut pharmacology trial paper, in its own wording (only plain spelling slips are
// fixed). It printed no key: every answer was worked out. The two items the banked gut paper
// already asks (the misoprostol patient, the stimulant purgatives) are left out.
import { note } from './pharm-kit.mjs';

const gi = 'gi';
const EACH = ['Sodium bicarbonate', 'Aluminium hydroxide', 'Calcium carbonate', 'Magnesium hydroxide', 'Propantheline'];
const effect = (text, a, why) => [`For each effect, select the agent that is most likely associated with it:\n${text}`, EACH, a, why, gi];

export const PHARM2_GUT_TRIAL = {
  course: 'hb3pharm2',
  label: 'Gut pharmacology trial 3',
  source: 'git trial 3.docx',
  trial: true,
  questions: [
    ['A patient presents with severe abdominal pain and a “burning” sensation in the upper abdomen. Endoscopy reveals several benign ulcers in the antral mucosa of the stomach. Which of the following drugs is most likely to provide the fastest, albeit probably the briefest, relief of the discomfort with just a single dose?', ['Antacids', 'Belladonna alkaloids', 'Cimetidine or another H2 blocker', 'Misoprostol', 'Propantheline'], 0, 'Antacids neutralise acid at once, and the effect soon wears off.', gi],
    ['Choose the main approach of peptic ulcer treatment:', ['Neutralisation of gastric acid', 'Eradication of Helicobacter pylori', 'Inhibition of gastric acid secretion', 'All the above'], 3, 'Treatment uses all three.', gi],
    ['Gastric acid secretion is under the control of the following agents EXCEPT:', ['Histamine', 'Acetylcholine', 'Serotonin', 'Gastrin'], 2, 'Histamine, acetylcholine and gastrin drive the parietal cell.', gi],
    ['Indicate the drug belonging to proton pump inhibitors:', ['Pirenzepine', 'Ranitidine', 'Omeprazole', 'Trimethaphan'], 2, 'Omeprazole is a proton pump inhibitor.', gi],
    ['All of the following agents intensify the secretion of gastric glands EXCEPT:', ['Pepsin', 'Gastrin', 'Histamine', 'Carbonate mineral waters'], 0, note('pepsin is what the glands secrete and does not drive them. Carbonated mineral waters are also argued.'), gi],
    ['All of the following drugs are antiemetics EXCEPT:', ['Metoclopramide', 'Ondansetron', 'Chlorpromazine', 'Apomorphine hydrochloride'], 3, 'Apomorphine causes vomiting.', gi],
    ['Indicate an antiemetic agent which is related to neuroleptics:', ['Metoclopramide', 'Nabilone', 'Tropisetron', 'Prochlorperazine'], 3, 'Prochlorperazine is a phenothiazine.', gi],
    ['All of these drugs reduce intestinal peristalsis EXCEPT:', ['Loperamide', 'Cisapride', 'Methyl cellulose', 'Magnesium aluminium silicate'], 1, 'Cisapride is a prokinetic: it increases movement.', gi],
    ['A 55-year-old woman with insulin-dependent diabetes of 40 years’ duration complains of severe bloating and abdominal distress, especially after meals. Evaluation is consistent with diabetic gastroparesis. The drug you would be most likely to recommend is', ['Docusate', 'Loperamide', 'Metoclopramide', 'Sucralfate'], 2, 'Metoclopramide speeds gastric emptying.', gi],
    ['A 2-year-old child was brought to the emergency room 1 hour after swallowing tablets from a bottle on top of the refrigerator. Symptoms included marked gastrointestinal distress, vomiting with blood, and epigastric pain. Metabolic acidosis and leukocytosis were also present. This patient is most likely to have swallowed tablets containing', ['Acetaminophen', 'Aspirin', 'Diphenhydramine', 'Iron', 'Vitamin C'], 3, 'Iron poisoning in a child burns the gut and causes acidosis.', gi],
    ['Your cousin is planning a three-week trip overseas and asks your advice about medicines for traveller’s diarrhoea. A drug suitable for noninfectious diarrhoea is', ['Aluminium hydroxide', 'Diphenoxylate', 'Magnesium hydroxide', 'Metoclopramide', 'Mineral oil'], 1, 'Diphenoxylate slows the gut.', gi],
    ['On your way to an examination you feel that an attack of diarrhoea is imminent. If you stopped at a pharmacy, you could buy this antidiarrhoeal drug without a prescription, even though it is related chemically to the strong opioid analgesic meperidine:', ['Aluminium hydroxide', 'Diphenoxylate', 'Loperamide', 'Magnesium hydroxide', 'Metoclopramide'], 2, 'Loperamide hardly enters the brain, so it is sold without a prescription.', gi],
    ['This antibiotic is not appropriate for use as an oral agent in the treatment of recurrent peptic ulcer associated with Helicobacter pylori:', ['Amoxicillin', 'Clarithromycin', 'Metronidazole', 'Tetracycline', 'Vancomycin'], 4, 'Vancomycin is not absorbed and does not act on H. pylori.', gi],
    ['Mechanistically, which of the following drugs will decrease stomach acid secretion by blockade of H2 histaminic receptors?', ['Pyrilamine', 'Hydroxyzine', 'Cisapride', 'Omeprazole', 'Ranitidine'], 4, 'Ranitidine is an H2 antagonist.', gi],
    ['Lansoprazole would be effective in the treatment of', ['Gastro-oesophageal reflux disease', 'Peptic ulcer disease', 'Zollinger-Ellison syndrome', 'All of the above', 'None of the above'], 3, 'A proton pump inhibitor treats all three.', gi],
    ['Which of the following is an appropriate non-drug recommendation for patients with gastro-oesophageal reflux disease (GERD)?', ['Eat larger but fewer meals', 'Avoid meals high in protein', 'Eat evening meals at least 3 hours before bed', 'Prop the head up with 10 pillows at night'], 2, 'An emptier stomach at bedtime means less reflux.', gi],
    ['Which of the following organisms has been implicated as a possible cause of chronic gastritis and peptic ulcer disease?', ['Campylobacter jejuni', 'Escherichia coli', 'Helicobacter pylori', 'Calymmatobacterium granulomatis', 'Giardia lamblia'], 2, 'Helicobacter pylori.', gi],
    ['Aluminium hydroxide is used to treat hyperphosphataemia associated with renal failure. Chronic use may cause all of the following conditions EXCEPT', ['Phosphate depletion', 'Calcium resorption and bone demineralisation', 'Anorexia and constipation', 'Fluid retention'], 3, 'Fluid retention goes with sodium-containing antacids.', gi],
    effect('May cause diarrhoea.', 3, 'Magnesium salts are laxative.'),
    effect('Cannot be used by patients with heart failure.', 0, 'The sodium load holds water.'),
    effect('Use with milk and an alkaline substance can cause the milk-alkali syndrome.', 2, 'Calcium with alkali raises blood calcium.'),
    effect('May cause dry mouth.', 4, 'Propantheline is an antimuscarinic.'),
    effect('Can be alternated with an antacid mixture to control diarrhoea.', 1, 'Aluminium hydroxide constipates.'),
  ],
};
