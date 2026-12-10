// Restores the printed I/II/III answer-code format used in the HB1 biochemistry
// papers that were imported as separate True/False statements.
// The five combinations below come from the source paper's answer-code table.
const OPTIONS = [
  'A. I, II and III',
  'B. I and II only',
  'C. II and III only',
  'D. I only',
  'E. III only',
];

const ANSWERS = { '111': 0, '110': 1, '011': 2, '100': 3, '001': 4 };

const DEFINITIONS = {
  'Amino Acid Metabolism': [
    ['The metabolic fate of oxaloacetate includes:', 'The metabolic fate of oxaloacetate includes:'],
    ['The generation of ammonia in the reaction catalysed by glutamate dehydrogenase', 'The generation of ammonia in the reaction catalysed by glutamate dehydrogenase:'],
    ['The accumulation of ammonia may lead to:', 'The accumulation of ammonia may lead to:'],
    ['Amino acids that can result in maple syrup urine disease during catabolism of their carbon chains:', 'Which of these amino acids can result in maple syrup disease during catabolism of their carbon chain:'],
    ['Tyrosinaemia is characterised by the following:', 'Tyrosinaemia is characterized by the following:'],
    ['Tyrosinaemia type II is associated with:', 'Tyrosinaemia type II is associated with:'],
    ['Phenylketonuria:', 'Phenylketonuria:'],
    ['Deficiency of the following enzymes may be characterised by the following:', 'Deficiency of the following enzymes may be characterized by the following:'],
    ['The urea cycle:', 'The urea cycle:'],
    ['Ammonia is toxic because:', 'Ammonia is toxic because:'],
    ['Cystathioninuria is associated with:', 'Cystathionuria is associated with the following:'],
    ['Isovaleric acidaemia is characterised by:', 'Isovaleryl acidemia is characterized by:'],
    ['The carbon skeleton of cysteine is metabolised to:', 'The carbon skeleton of cysteine is metabolised to:'],
    ['Intermittent branched-chain ketonuria is characterised by:', 'Intermittent branch chain ketonuria is characterized by:'],
    ['The α-keto acid dehydrogenase complex is similar to:', 'α-keto acid dehydrogenase complex is synonymous to:'],
    ['The components of folic acid are:', 'The components of folic acid are:'],
    ['The following amino acids are purely glucogenic:', 'The following groups of amino acids are purely glycogenic:'],
    ['The following amino acids are both glucogenic and ketogenic:', 'The following amino acids are both glycogenic and ketogenic:'],
    ['The carbon skeletons of the following amino acids are converted to acetyl-CoA:', 'The carbon skeletons of the following amino acids are converted to acetyl CoA:'],
    ['Polar uncharged amino acids include:', 'Polar uncharged amino acids:'],
    ['The following are polar positively charged amino acids:', 'The following are polar positively charged amino acids:'],
  ],
  'Inborn Errors of Metabolism': [
    ['Inborn errors of metabolism:', 'Inborn errors of metabolism:'],
    ['The biochemical consequences of a metabolic block involve:', 'The biochemical consequences of metabolic block involve:'],
    ['The initial specimen for detection of inborn errors of metabolism is:', 'Initial specimen for detection of inborn errors of metabolism:'],
    ['Specimens for prenatal screening for inborn errors of metabolism include:', 'Specimen for prenatal screening for inborn error of metabolism include:'],
    ['Neonatal screening for inborn errors focuses on a disease that is:', 'Neonatal screening for inborn error focuses on a disease:'],
    ['Late clinical findings of inborn errors of metabolism may include:', 'Late clinical findings of inborn errors of metabolism may include:'],
    ['Routine laboratory investigations for an inborn error of metabolism with an acid–base disturbance include:', 'Routine laboratory investigations for inborn error of metabolism related acid-base disturbance:'],
    ['Management of inborn errors of metabolism focuses on:', 'Management of inborn errors of metabolism focuses on:'],
    ['Phenylketonuria:', 'Phenylketonuria:'],
    ['Classic galactosaemia is a result of a defect in the enzyme', 'Classic galactosaemia is as a result of a defect in the enzyme:'],
    ['Precursor amino acids in the inborn error methylmalonic aciduria include:', 'Precursor amino acids in the inborn error of metabolism methyl malonic aciduria:'],
    ['Tay–Sachs disease presents with:', 'Tay Sachs disease presents with:'],
    ['Complications seen in a child with severe combined immunodeficiency include:', 'What is likely to be the complications exhibited by a child with severe combined immunodeficiency:'],
    ['These conditions are due to mutations in transport proteins:', 'These conditions are due to mutations in transport proteins:'],
    ['In osteogenesis imperfecta:', 'In osteogenesis imperfecta:'],
    ['Inborn errors of metabolism caused by mutation in hormone receptor genes include:', 'Inborn errors of metabolism caused by mutation in hormonal receptor genes:'],
  ],
};

const NOTE = (message) => `Note on this question: ${message}`;

function explanationFor(items) {
  return items
    .map((item, index) => item.e && `Statement ${['I', 'II', 'III'][index]}: ${item.e.replace(/^Note on this question:\s*/i, '')}`)
    .filter(Boolean)
    .join(' ');
}

function combinedQuestion(items, prompt, options, answer, explanation = '') {
  const statements = items.map((item) => item.q.slice(item._completionStem.length).trim());
  const sourceOptionsNote = 'Note on this question: The A–E answer-code options reproduce the choices printed in the source paper.';
  const answerExplanation = explanation || explanationFor(items);
  return {
    ...items[0],
    q: `${prompt}\n${statements.map((statement, index) => `${['I', 'II', 'III'][index]}. ${statement}`).join('\n')}`,
    o: options,
    a: answer,
    e: [answerExplanation, sourceOptionsNote].filter(Boolean).join(' '),
    _completionStem: undefined,
  };
}

export function restoreMultipleCompletion(questions, label) {
  const definitions = DEFINITIONS[label];
  if (!definitions) return questions;

  const remaining = [...questions];
  const replacements = new Map();
  const removedIds = new Set();

  for (const [sourceStem, printedPrompt] of definitions) {
    const matches = remaining.filter((question) =>
      question.o?.length === 2 && question.o[0] === 'True' && question.o[1] === 'False' && question.q.startsWith(sourceStem));
    if (matches.length < 2) continue;

    const items = matches.map((question) => ({ ...question, _completionStem: sourceStem }));
    if (sourceStem === 'Inborn errors of metabolism:' && items.length === 2) {
      items.push({ q: `${sourceStem} dependent on external factors.`, o: ['True', 'False'], a: 1, e: '', t: '', tp: items[0].tp, _completionStem: sourceStem });
    }
    if (items.length !== 3) continue;

    const key = items.map((item) => item.a === 0 ? '1' : '0').join('');
    const answer = sourceStem === 'The urea cycle:' && key === '101' ? 0 : ANSWERS[key];
    if (answer === undefined) continue;
    const explanation = sourceStem === 'The urea cycle:' && key === '101'
      ? NOTE('The printed key marks A (I, II and III), but statement II is false, and the printed answer codes have no option for I and III only. The original options are preserved.')
      : '';
    const question = combinedQuestion(items, printedPrompt, OPTIONS, answer, explanation);
    replacements.set(items[0].id, question);
    for (const item of matches.slice(1)) removedIds.add(item.id);
    if (items[0].id) removedIds.delete(items[0].id);
  }

  // The source paper gives all three numbered statements for this item; the
  // importer retained only statement III as a stand-alone True/False question.
  if (label === 'Amino Acid Metabolism') {
    const existing = remaining.find((question) => question.o?.[0] === 'True' && question.q.startsWith('Homocystinuria is caused by'));
    if (existing) {
      const items = [
        { ...existing, q: 'Homocystinuria is caused by: methionine synthase.', _completionStem: 'Homocystinuria is caused by: ' },
        { ...existing, id: `${existing.id}-ii`, q: 'Homocystinuria is caused by: pyridoxal phosphate.', _completionStem: 'Homocystinuria is caused by: ' },
        { ...existing, id: `${existing.id}-iii`, q: 'Homocystinuria is caused by: deficiency of cystathionine β-synthase.', _completionStem: 'Homocystinuria is caused by: ' },
      ];
      const q = combinedQuestion(items, 'Homocystinuria is caused by:', OPTIONS, 4,
        'Only statement III matches the source key: cystathionine β-synthase deficiency causes classical homocystinuria.');
      replacements.set(existing.id, q);
    }
  }

  const output = [];
  for (const question of remaining) {
    if (removedIds.has(question.id)) continue;
    output.push(replacements.get(question.id) ?? question);
  }
  return output;
}

export function restoreBankMultipleCompletion(bank) {
  const byName = {
    'Amino Acid Metabolism': 'Past Questions 8 — Amino Acid Metabolism',
    'Inborn Errors of Metabolism': 'Past Questions 9 — Inborn Errors of Metabolism',
  };
  for (const [label, name] of Object.entries(byName)) {
    const set = bank.sets.find((candidate) => candidate.name === name);
    if (!set) continue;
    set.questions = restoreMultipleCompletion(set.questions, label);
    const note = 'Note on this question: The A–E answer-code options reproduce the choices printed in the source paper.';
    for (const question of set.questions) {
      if (question.o?.[0] !== OPTIONS[0] || !question.q.includes('\nI.')) continue;
      if (!question.e?.includes(note)) question.e = [question.e, note].filter(Boolean).join(' ');
    }
  }
  return bank;
}
