// Microbiology items that students recalled from their papers without answer choices, so they
// cannot be asked as multiple choice. Stems are as they were recalled. The model answers are
// written from the course; no key was printed.
import type { WrittenPaper, WrittenQuestion } from './types';

const ONE = 'Only one answer choice was recalled, so it is asked here as a short answer.';

const make = (paper: string) => (n: number, lesson: string, q: string, answer: string[], note?: string): WrittenQuestion => ({
  id: `${paper}-${n}`,
  q,
  marks: 1,
  answer,
  lesson: `hb3micro-${lesson}`,
  ...(note ? { note } : {}),
});

const a = make('micro2023');
const b = make('micro2025');
const c = make('microcomp');

const MIDSEM_2023: WrittenPaper = {
  id: 'micro-2023-short',
  course: 'hb3micro',
  label: 'Microbiology mid-semester 2023: short answers (recalled)',
  about: 'Items students wrote down without their answer choices.',
  questions: [
    a(3, 'growth', 'Microbiological transport media', ['They keep the organisms in a specimen alive on the way to the laboratory.', 'They do not let them multiply, so the numbers stay as they were in the patient.', 'Examples are Stuart, Amies and Cary-Blair media.'], `${ONE} The recalled choice was “enrich growth”, which is not what a transport medium does.`),
    a(6, 'growth', 'Selective media is designed to do what?', ['Let the wanted organisms grow while holding back the others.', 'It does this with substances such as salt, bile salts, dyes or antibiotics.']),
    a(8, 'types', 'Gram staining procedure results in what findings?', ['Gram-positive bacteria stain purple (they keep crystal violet and iodine).', 'Gram-negative bacteria stain pink or red (they lose the violet and take the counterstain).', 'It also shows the shape and arrangement of the cells.']),
    a(13, 'genetics', 'What are plasmids?', ['Small, usually circular pieces of DNA outside the chromosome.', 'They copy themselves on their own.', 'They often carry genes for drug resistance or virulence and can pass to other bacteria.']),
    a(26, 'pathogenicity', 'The antibody class capable of crossing placenta from mother to baby is ……', ['IgG.']),
    a(33, 'enterobact', 'Which of the following biochemical reactions (Indole, Methyl red, Voges-Proskauer, citrate) are important in the identification of E. coli?', ['All four are read together (the IMViC tests).', 'E. coli gives indole positive, methyl red positive, Voges-Proskauer negative and citrate negative (+ + − −).']),
    a(35, 'types', 'What is the approximate size of a bacteria cell?', ['About 0.5 to 2 µm across; most are a few micrometres long at most.']),
    a(36, 'types', 'The size of a enterobacteria......', ['Rods about 2 to 5 µm long and about 0.5 µm wide.']),
    a(44, 'salmonella', 'Which of the following is the causative agent of the plaque?', ['Plague is caused by Yersinia pestis.', 'If dental plaque was meant, it is a biofilm of mouth bacteria, led by Streptococcus mutans.'], 'The recalled word is “plaque” and the choices were not recalled, so it is not certain whether plague or dental plaque was meant.'),
    a(47, 'types', 'What is the correct order of staining reagent in Gram staining?', ['Crystal violet (primary stain).', 'Iodine (mordant).', 'Alcohol or acetone (decolouriser).', 'Safranin or dilute carbol fuchsin (counterstain).']),
    a(58, 'strep', 'The bacteria resistant to optochin is ………', ['The viridans streptococci. The pneumococcus, Streptococcus pneumoniae, is sensitive to optochin.'], 'This was recalled as a statement: “The bacteria resistant to optochin is Viridans streptococci”.'),
    a(60, 'strep', 'Hippurates hydrolysis test is used to differentiate?', ['Streptococcus agalactiae (group B, positive) from other beta-haemolytic streptococci.', 'It is also used to tell Campylobacter jejuni (positive) from other campylobacters.']),
    a(67, 'staph', 'What type of medium is Mannitol Salt Agar?', ['A selective and differential medium.', 'The high salt selects staphylococci; fermenting mannitol turns the medium yellow, as Staphylococcus aureus does.']),
    a(70, 'staph', 'The catalase test is performed to……..', ['Find the enzyme catalase, which splits hydrogen peroxide into water and oxygen (bubbles).', 'It tells staphylococci (positive) from streptococci (negative).']),
    a(71, 'staph', 'Coagulate negative Staphylococcus sensitive to novobiocin is…', ['Staphylococcus epidermidis. S. saprophyticus is the one that is resistant to novobiocin.']),
    a(82, 'neisseria', 'Cerebrospinal Meningitis is caused by....', ['Neisseria meningitidis (the meningococcus).'], `${ONE} The recalled choice was Neisseria gonorrhoeae, which is not the cause.`),
    a(89, 'vaginosis', 'Which of the following is true of lactobacillus?', ['It is a commensal of the mouth (it also lives in the gut and vagina).', 'It is a Gram-positive rod that forms no spores and makes lactic acid.'], ONE),
    a(90, 'rods', 'Which of the following is related to Listeria monocytogenes', ['Tumbling motility is a characteristic (seen at about 25 °C).', 'It is a Gram-positive rod that can grow in the cold.'], ONE),
    a(92, 'rods', 'What is Schick’ test used to determine?', ['Whether a person is immune to diphtheria (has antitoxin against the diphtheria toxin).']),
  ],
};

const MIDSEM_2025: WrittenPaper = {
  id: 'micro-2025-short',
  course: 'hb3micro',
  label: 'Microbiology mid-semester 2025: short answers (recalled)',
  about: 'Items students wrote down without their answer choices.',
  questions: [
    b(10, 'syphilis', 'salvasan 606 was for which disease', ['Syphilis (Salvarsan 606 was Ehrlich’s “magic bullet”).']),
    b(11, 'tetanus', 'floppy baby syndrome is for which bacteria', ['Clostridium botulinum (infant botulism).']),
    b(12, 'vaginosis', 'dental caries is caused by', ['Streptococcus mutans mainly, with lactobacilli: they turn sugar into acid that dissolves the tooth.']),
    b(25, 'rods', 'Schick test is used to test for', ['Immunity (or susceptibility) to diphtheria.']),
    b(37, 'strep', 'Optochin is used to differentiate between', ['Streptococcus pneumoniae (sensitive) and the viridans streptococci (resistant).']),
  ],
};

const COMPILATION: WrittenPaper = {
  id: 'micro-comp-short',
  course: 'hb3micro',
  label: 'First-semester microbiology compilation: short answers',
  about: 'Items recalled without their answer choices.',
  questions: [
    c(16, 'tetanus', 'Which of the following pairs of organisms is considered a strict anaerobe', ['Bacteroides and Clostridium.'], 'The answer choices were not recalled.'),
    c(23, 'tetanus', 'Anaerobes can never thrive in the:', ['The answer recalled with it is the lungs, because of their rich blood and oxygen supply.'], '“Never” is too strong: anaerobes do cause aspiration pneumonia and lung abscess, where the tissue has lost its oxygen.'),
  ],
};

export const MICRO_WRITTEN: readonly WrittenPaper[] = [MIDSEM_2023, MIDSEM_2025, COMPILATION];
