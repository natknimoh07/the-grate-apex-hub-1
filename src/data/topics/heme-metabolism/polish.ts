// Heme Metabolism → easier reading (owner, 2026-12-07). The engine and the rules are in
// src/data/lesson-polish.ts. Keys are "<lesson number>.<section index>"; `hl` is [teaching paragraph,
// sentence]; `teach` replaces a teaching paragraph with a list written out again, fact for fact.
import { makePolish, type SectionPolish } from '@/data/lesson-polish';
import type { Meanings } from '@/data/spell-out';

const MEANINGS: Meanings = [
  ['ALA', 'δ-aminolevulinic acid'],
  ['PBG', 'porphobilinogen'],
  ['CoA', 'coenzyme A'],
  ['TCA', 'tricarboxylic acid'],
  ['PLP', 'pyridoxal phosphate, the active form of vitamin B₆'],
  ['UDP', 'uridine diphosphate'],
  ['UGT', 'UDP-glucuronosyltransferase'],
  ['GABA', 'gamma-aminobutyric acid'],
  ['G6PD', 'glucose-6-phosphate dehydrogenase'],
  ['ABO', 'the ABO blood group system'],
  ['NADPH', 'reduced nicotinamide adenine dinucleotide phosphate'],
  ['P450', 'cytochrome P450, a family of drug-metabolising enzymes'],
  ['H₂O', 'water'],
  ['CO', 'carbon monoxide'],
];

export const POLISH: Record<string, SectionPolish> = {
  // ── Lesson 1: Porphyrins and haem
  '1.0': { hl: [0, 1], bold: ['prosthetic group', 'haemoglobin', 'myoglobin', 'cytochromes', 'catalase'] },
  '1.1': { hl: [0, 1], bold: ['porphyrins', 'porphin', 'pyrroles', 'methene bridges'] },
  '1.2': {
    hl: [0, 1],
    teach: {
      1: '- **Uroporphyrin** carries one acetate group (–CH₂–COO⁻) and one propionate group (–CH₂–CH₂–COO⁻) on each pyrrole.\n- In **coproporphyrin**, the acetate groups have lost a carbon dioxide each and become methyl groups (–CH₃), so each pyrrole carries one methyl and one propionate.',
      2: '- In **protoporphyrin**, two of the four propionates have been converted into vinyl groups (–CH=CH₂), so it carries four methyls, two vinyls and two propionates.\nThe names come from where these compounds were first found: uroporphyrin in urine and coproporphyrin in faeces (“copro” means dung), which is also where they appear in diseases of haem synthesis.',
    },
  },
  '1.3': { hl: [1, 2], bold: ['type I', 'type III', 'protoporphyrin IX'] },
  '1.4': { hl: [2, 1], bold: ['ferroprotoporphyrin IX', 'ferrous', 'ferric', 'methaemoglobin'] },
  // ── Lesson 2: Haem synthesis I
  '2.0': { hl: [2, 2], bold: ['ALA synthase', 'glycine', 'succinyl-CoA', 'pyridoxal phosphate'] },
  '2.1': { hl: [1, 0], bold: ['34 carbons', 'glycine', 'succinyl-CoA'] },
  '2.2': { hl: [2, 2], bold: ['porphobilinogen', 'ALA dehydratase', 'zinc', 'lead'] },
  '2.3': { hl: [0, 0], bold: ['PBG deaminase', 'hydroxymethylbilane', 'dipyrromethane'] },
  '2.4': { hl: [1, 0], bold: ['uroporphyrinogen III synthase', 'cosynthase', 'AP-AP-AP-PA', 'congenital erythropoietic porphyria'] },
  // ── Lesson 3: Haem synthesis II
  '3.0': { hl: [0, 1], bold: ['uroporphyrinogen decarboxylase', 'coproporphyrinogen III', 'porphyria cutanea tarda'] },
  '3.1': { hl: [1, 1], bold: ['coproporphyrinogen oxidase', 'vinyl', 'protoporphyrinogen IX'] },
  '3.2': { hl: [2, 0], bold: ['protoporphyrinogen oxidase', 'protoporphyrin IX', 'ferrochelatase'] },
  '3.3': { hl: [0, 1], bold: ['mitochondria', 'cytosol', 'mature red blood cells'] },
  // ── Lesson 4: Regulating haem synthesis
  '4.0': { hl: [0, 2], bold: ['ALA synthase', 'feedback', 'repress'] },
  '4.1': { hl: [0, 1], bold: ['85%', 'cytochrome P450', 'globin'] },
  '4.2': { hl: [0, 2], bold: ['hemin', 'globin', 'eIF2'] },
  '4.3': { hl: [1, 1], bold: ['hemin', 'Panhematin', 'hematin', 'acute porphyria'] },
  // ── Lesson 5: Porphyrias and lead poisoning
  '5.0': { hl: [0, 2], bold: ['enzyme block', 'substrate', 'intermediates'] },
  '5.1': { hl: [0, 0], bold: ['porphyrias', 'autosomal dominant', 'barbiturates'] },
  '5.2': {
    hl: [2, 0],
    teach: {
      0: 'Each step of haem synthesis has its own porphyria, named after its main features:\n- Deficiency of **ALA dehydratase** causes ALA dehydratase porphyria, a very rare condition.\n- Deficiency of **PBG deaminase** causes **acute intermittent porphyria**.',
      1: '- Deficiency of **uroporphyrinogen III cosynthase** causes **congenital erythropoietic porphyria**, in which the type I isomers accumulate.\n- Deficiency of **uroporphyrinogen decarboxylase** causes **porphyria cutanea tarda**.\n- Deficiency of **coproporphyrinogen oxidase** causes **hereditary coproporphyria**, and deficiency of **protoporphyrinogen oxidase** causes **variegate porphyria**.\n- Finally, deficiency of **ferrochelatase** causes **erythropoietic protoporphyria**.',
    },
  },
  '5.3': { hl: [0, 0], bold: ['porphobilinogen deaminase', 'hepatic porphyria', 'neurovisceral'] },
  '5.4': { hl: [1, 1], bold: ['uroporphyrinogen decarboxylase', 'photosensitivity', 'tarda'] },
  '5.5': { hl: [0, 1], bold: ['ALA dehydratase', 'ferrochelatase', 'zinc', 'GABA'] },
  // ── Lesson 6: Haem catabolism
  '6.0': { hl: [0, 1], bold: ['120 days', 'macrophages', '250–300 mg'] },
  '6.1': { hl: [0, 1], bold: ['haem oxygenase', 'α-methene bridge', 'carbon monoxide', 'iron'] },
  '6.2': { hl: [0, 1], bold: ['biliverdin', 'biliverdin reductase', 'bilirubin'] },
  '6.3': { hl: [2, 0], bold: ['phagocytosis', 'transferrin', 'unconjugated bilirubin', 'albumin'] },
  // ── Lesson 7: Bilirubin and jaundice
  '7.0': { hl: [0, 1], bold: ['albumin', 'ligandin'] },
  '7.1': { hl: [0, 1], bold: ['conjugation', 'glucuronic acid', 'UDP-glucuronate', 'bilirubin diglucuronide'] },
  '7.2': { hl: [1, 0], bold: ['urobilinogen', 'stercobilin', 'urobilin'] },
  '7.3': {
    hl: [0, 1],
    teach: {
      1: '- **Prehepatic jaundice:** too much bilirubin is produced, usually because red cells are being destroyed too fast (haemolysis). Examples include blood group incompatibility (ABO or Rhesus), G6PD deficiency, sickle cell disease and thalassaemia. The liver cannot conjugate it fast enough, so **unconjugated** bilirubin rises.',
      2: '- **Hepatic jaundice:** the liver itself is at fault. Infections such as viral hepatitis, and drugs and chemicals such as alcohol and paracetamol overdose, damage the liver cells. Inherited defects can affect particular steps: in **Gilbert’s and Crigler–Najjar syndromes**, the uptake or conjugation of bilirubin is reduced, so unconjugated bilirubin rises; in **Dubin–Johnson and Rotor syndromes**, the excretion of conjugated bilirubin is impaired. Other diseases, such as Wilson’s disease, α₁-antitrypsin deficiency and autoimmune hepatitis, also damage the liver.',
      3: '- **Posthepatic (obstructive) jaundice:** bile cannot drain, either within the liver or in the ducts outside it. Within the liver, drugs such as oral contraceptives, primary biliary cirrhosis and inflammation of the bile ducts can obstruct the flow; outside the liver, gallstones and tumours, such as cancer of the head of the pancreas, block the bile duct. **Conjugated** bilirubin backs up into the blood, darkening the urine, and the stools become pale.',
    },
  },
  '7.4': { hl: [2, 1], bold: ['phototherapy', 'blue light', 'kernicterus'] },
};

/** A reading section polished: lists, highlight, bold key words, short forms spelled out. */
export const polishChunk = makePolish(MEANINGS, POLISH);
