// Every question learners had reported was checked against the lecture files (2027-01-01).
// This keeps the corrected keys, the typed answers and the true/false wording from slipping back.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const { trueFalseStatement, typedAcceptVariants } = await import('../src/data/true-false.ts');
const { EXTRA_TYPED_ANSWERS } = await import('../src/data/legacy-questions.ts');
const { typedAnswerMatches } = await import('../src/data/questions.ts');

const bank = (course) => JSON.parse(readFileSync(new URL(`../public/curriculum/${course}.json`, import.meta.url), 'utf8')).sets.flatMap((set) => set.questions);
const question = (course, id) => bank(course).find((item) => item.id === id);
const answer = (course, id) => { const q = question(course, id); return q.o[q.a]; };

test('the answer keys follow the lectures', () => {
  assert.equal(answer('biolchem', '19alnkf'), 'Too weak'); // Lecture 1: "Si-Si bonds are weak"
  assert.match(answer('biolchem', '1wua161'), /evolved in parallel/); // Lecture 2: the more plausible view
  assert.match(answer('biolchem', '1d3pi87'), /^Both nuclear magnetic resonance and X-ray/);
  assert.match(answer('biolchem', 'q9nt1i'), /C-2 keto group reacts with its C-5 hydroxyl/); // Lecture 5
  assert.match(answer('biolchem', '1p7xeao'), /centres collapsed/);
  for (const id of ['19alnkf', '1wua161', '1d3pi87', 'q9nt1i', '1p7xeao']) assert.match(question('biolchem', id).e, /^Note on this question:/);
});

test('the bones question is asked once, with all its options', () => {
  const about = bank('hb2-anatomy').filter((item) => /highest number of bones/.test(item.q));
  assert.equal(about.length, 1);
  assert.equal(about[0].o.length, 5);
  assert.equal(about[0].o[about[0].a], 'A foetus');
});

test('no nonsense true/false statements', () => {
  assert.equal(trueFalseStatement('What happens when an alkene is treated with hot, concentrated KMnO4?', 'The C=C bond is cleaved'), null);
  assert.equal(trueFalseStatement('WHO and IHME databases are', 'Secondary sources'), null);
  assert.equal(trueFalseStatement('Who first described cells?', 'Robert Hooke'), 'Robert Hooke first described cells.');
});

test('a short form counts only when it stands for the words before it', () => {
  assert.ok(typedAnswerMatches('SA node', typedAcceptVariants('Sinoatrial (SA) node')));
  assert.ok(typedAnswerMatches('LH', typedAcceptVariants('Luteinizing hormone (LH)')));
  assert.ok(!typedAcceptVariants('Copper(II) acetate').includes('II acetate'));
  assert.ok(!typedAnswerMatches('AV valve', typedAcceptVariants('Left atrioventricular (AV) valve')));
});

test('reported typed answers in other words are accepted, wrong ones are not', () => {
  const right = (id, shown, typed) => typedAnswerMatches(typed, [...typedAcceptVariants(shown), ...EXTRA_TYPED_ANSWERS[id]]);
  assert.ok(right('cardiovascular-system-gross:q6-04', 'Simple squamous epithelium', 'simple squamous'));
  assert.ok(!right('cardiovascular-system-gross:q6-04', 'Simple squamous epithelium', 'stratified squamous'));
  assert.ok(right('free-radicals-and-oxygen-toxicity:s1-4-1', 'When blood flow returns', 'during reperfusion'));
  assert.ok(!right('free-radicals-and-oxygen-toxicity:s1-4-1', 'When blood flow returns', 'when blood flow stops'));
  assert.ok(right('legacy:biolchem:bcel04', '20 × 10⁶ K', '20 million K'));
  assert.ok(!right('legacy:biolchem:bcel04', '20 × 10⁶ K', '20 × 10³ K'));
  assert.ok(right('legacy:biolchem:bcel25', 'Three valence electrons', '3'));
  assert.ok(!right('legacy:biolchem:bcel25', 'Three valence electrons', 'five valence electrons'));
  assert.ok(!right('legacy:biolchem:bcel24', 'Too large', 'too small'));
  assert.ok(right('cardiovascular-physiology:q9-06', '0.12–0.20 s', '120-200 ms'));
});

test('a spelling slip is forgiven, a different number is not', () => {
  assert.ok(typedAnswerMatches('intersticial cells', ['interstitial cells']));
  assert.ok(!typedAnswerMatches('10 nm pores', ['20 nm pores']));
  assert.ok(!typedAnswerMatches('five valence electrons', ['Three valence electrons']));
  assert.ok(typedAnswerMatches('3 valence electrons', ['Three valence electrons']));
});
