// Regression tests for fixes made from learners' "Report a problem" emails.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const { wrongIsPartOfAnswer, typedAcceptVariants } = await import('@/data/true-false');
const { typedAnswerMatches } = await import('@/data/questions');
const { buildPractice } = await import('@/data/legacy-questions');

describe('report 2026-10-31: legacy:cellstruct:1bmqjkt:tf', () => {
  it('a half-right option is never shown as a false statement', () => {
    assert.ok(wrongIsPartOfAnswer('wavelength of light used', 'wavelength of light used and numerical aperture of lens system'));
    assert.ok(!wrongIsPartOfAnswer('refractive index', 'wavelength of light used and numerical aperture of lens system'));
  });
  it('no true/false is made from it with the partial option', () => {
    const bank = JSON.parse(readFileSync('public/curriculum/cellstruct.json', 'utf8')).sets.flatMap((set) => set.questions);
    const target = bank.filter((q) => q.id === '1bmqjkt');
    assert.equal(target.length, 1);
    for (let i = 0; i < 300; i++) {
      for (const q of buildPractice(target, { course: 'cellstruct' }, 1, `seed-${i}`)) {
        if (q.id.endsWith(':tf')) assert.doesNotMatch(q.prompt, /wavelength of light used\s*\.?\s*(\(repeated\))?\.?$/i, q.prompt);
      }
    }
  });
});

describe('report 2026-10-31: legacy:cellstruct:7ekx8h:type', () => {
  it('"30x", "about 30x" and "30" are all accepted', () => {
    const accept = typedAcceptVariants('About 30x');
    for (const input of ['About 30x', 'about 30x', '30x', '30 X', '30', 'approx 30x'.replace('approx ', 'about ')]) assert.ok(typedAnswerMatches(input, accept), input);
    assert.ok(!typedAnswerMatches('300x', accept));
    assert.ok(!typedAnswerMatches('3', accept));
  });
});

// ---- Report follow-up 2026-10-31 (checked against the lectures) ----

const { heart } = await import('@/data/figures/cardiovascular-physiology');
const bank = (course) => JSON.parse(readFileSync(new URL(`../public/curriculum/${course}.json`, import.meta.url), 'utf8'));
const find = (course, id) => bank(course).sets.flatMap((set) => set.questions).find((q) => q.id === id);

it('heart diagram: mitral valve is the one under the left atrium, aortic valve is at the aortic root', () => {
  const spot = (id) => heart.spots.find((s) => s.id === id);
  // On the slide, 9 (mitral) is right of and below the left atrium (10); 8 (aortic) is left of it.
  assert.ok(spot('mitral').x > spot('left-atrium').x - 0.01 && spot('mitral').x > spot('aortic-valve').x);
  assert.ok(Math.abs(spot('mitral').x - 0.707) < 0.01 && Math.abs(spot('aortic-valve').x - 0.573) < 0.01);
});

it('algebra duality options are complete and distinct', () => {
  for (const id of ['1is6tdq', '1fd692', 'ppswc3', '18acuf3']) {
    const q = find('algebra', id);
    assert.equal(new Set(q.o).size, q.o.length, id);
    for (const option of q.o) assert.ok(option.length >= 8 && !/^\s*[∪∩′]/.test(option), `${id}: ${option}`);
  }
  assert.equal(find('algebra', '1is6tdq').o[2], '(A ∪ B) ∩ D');
  assert.equal(find('algebra', '1fd692').o[1], 'A ∪ ((B′ ∪ A) ∩ B)′ = U');
  assert.equal(find('algebra', 'ppswc3').o[0], 'A ∩ (B ∪ A) = A');
  assert.equal(find('algebra', '18acuf3').o[0], '(A ∩ B′)′ ∪ B = A′ ∪ B');
});

it('Big Bang: the one-second mark is stage 3 (quarks clump into protons and neutrons)', () => {
  const q = find('biolchem', 'm2rrr4');
  assert.equal(q.a, 1);
  assert.match(q.o[1], /Quarks clump together into protons and neutrons/);
});

it('medgen permeability question labels (a) and (b) in its options', () => {
  const q = find('medgen', '56v4sb');
  assert.match(q.o[0], /^\(a\)/);
  assert.match(q.o[1], /^\(b\)/);
});

it('typed set answers are right in any order, with or without brackets', () => {
  const accept = ['{−3, −2, −1, 0}'];
  assert.ok(typedAnswerMatches('{-3,-2,-1,0}'.replace(/-/g, '−'), accept));
  assert.ok(typedAnswerMatches('{0, −1, −2, −3}', accept));
  assert.ok(typedAnswerMatches('−1, 0, −3, −2', accept));
  assert.ok(!typedAnswerMatches('{−3, −2, −1}', accept));
  assert.ok(!typedAnswerMatches('{−3, −2, −1, 1}', accept));
});


it('no question bank has options that lost their symbols (scripts/audit-missing-symbols.mjs)', async () => {
  const { execFileSync } = await import('node:child_process');
  const out = execFileSync('node', ['scripts/audit-missing-symbols.mjs'], { encoding: 'utf8' });
  assert.match(out, /Total flagged: 0/, out);
});

it('cell-cycle keys follow the standard accounts (checked online 2026-10-31)', () => {
  const key = (id) => { const q = find('medgen', id); return q.o[q.a]; };
  assert.equal(key('1d86bov'), 'S phase');
  assert.equal(key('whyj6j'), 'Prophase');
  assert.equal(key('6z57du'), 'M phase');
  assert.equal(key('sise1b'), 'G₁ phase');
});

it('the Windows file-name question keeps "<" and explains the older-Windows list', () => {
  const q = find('compapp', '18dut31');
  assert.equal(q.o[q.a], '<');
  assert.match(q.e, /older Windows/);
  assert.match(q.e, /allows ' and !/);
});

describe('report 2026-11-02: legacy:cellstruct:1yhpue3:type', () => {
  it('the calculated 244 nm (or 0.24 µm) is accepted as well as 240nm', () => {
    const bank = JSON.parse(readFileSync('public/curriculum/cellstruct.json', 'utf8')).sets.flatMap((set) => set.questions);
    const target = bank.filter((q) => q.id === '1yhpue3');
    assert.equal(target.length, 1);
    let seen = 0;
    for (let i = 0; i < 400 && seen < 3; i++) {
      for (const q of buildPractice(target, { course: 'cellstruct' }, 1, `seed-${i}`)) {
        if (!q.id.endsWith(':type')) continue;
        seen++;
        for (const input of ['240nm', '240 nm', '244 nm', '244', '0.24 µm', '0.24 um']) assert.ok(typedAnswerMatches(input, q.accept), input);
        assert.ok(!typedAnswerMatches('120 nm', q.accept));
        assert.ok(!typedAnswerMatches('244 um', q.accept));
      }
    }
    assert.ok(seen > 0, 'a typed version was never made');
  });
});

it('typed signed numbers keep their sign (report on legacy:algebra:eme29e:type, 2026-11-03)', () => {
  const accept = typedAcceptVariants('x = -5/8');
  for (const input of ['x = -5/8', '-5/8', 'x=-5/8', 'x = −5/8', '-0.625', 'x = -0.625', '-5 / 8']) assert.ok(typedAnswerMatches(input, accept), input);
  for (const input of ['5/8', 'x = 5/8', '-8/5', '0.625']) assert.ok(!typedAnswerMatches(input, accept), input);
});

describe('report 2026-11-05: legacy:bmc:alk17:type and legacy:bmc:alk25:type', () => {
  const bank = JSON.parse(readFileSync('public/curriculum/bmc.json', 'utf8')).sets.flatMap((set) => set.questions);
  const typedOf = (id, ansOk) => {
    const target = bank.filter((q) => q.id === id);
    assert.equal(target.length, 1);
    for (let i = 0; i < 600; i++) {
      for (const q of buildPractice(target, { course: 'bmc' }, 1, `seed-${i}`)) if (q.id.endsWith(':type')) return q;
    }
    return null;
  };
  it('n-, n and normal are accepted for the unbranched prefix', () => {
    const q = typedOf('alk17');
    assert.ok(q, 'a typed version was never made');
    for (const input of ['n- (normal)', 'n-', 'n', 'normal', 'N-']) assert.ok(typedAnswerMatches(input, q.accept), input);
    assert.ok(!typedAnswerMatches('iso', q.accept));
    assert.ok(!typedAnswerMatches('neo', q.accept));
  });
  it('CH3Cl and HCl is accepted written other ways, but not other products', () => {
    const q = typedOf('alk25');
    assert.ok(q, 'a typed version was never made');
    for (const input of ['CH₃Cl and HCl', 'CH3Cl and HCl', 'CH3Cl', 'HCl and CH3Cl', 'chloromethane and HCl', 'methyl chloride and hydrogen chloride']) assert.ok(typedAnswerMatches(input, q.accept), input);
    assert.ok(!typedAnswerMatches('CCl4 and H2', q.accept));
    assert.ok(!typedAnswerMatches('CH3OH and HCl', q.accept));
  });
});

describe('report 2026-11-05: legacy:bmc:9rtdfc:type', () => {
  it('"which formula" is never asked as a typed answer with its options hidden', () => {
    const bank = JSON.parse(readFileSync('public/curriculum/bmc.json', 'utf8')).sets.flatMap((set) => set.questions);
    const target = bank.filter((q) => q.id === '9rtdfc');
    assert.equal(target.length, 1);
    assert.match(target[0].q, /of the following/i);
    for (let i = 0; i < 300; i++) for (const q of buildPractice(target, { course: 'bmc' }, 1, `seed-${i}`)) assert.ok(!q.id.endsWith(':type'), q.id);
  });
});

describe('report 2026-11-08/09: ethyne π bonds, Fick true/false, heart-skeleton pins', () => {
  it('ethyne has two π bonds (answer key is "Two π-bonds")', () => {
    const bank = JSON.parse(readFileSync('public/curriculum/bmc.json', 'utf8')).sets.flatMap((set) => set.questions);
    const q = bank.find((item) => item.id === '11ywyzc');
    assert.ok(q);
    assert.equal(q.o[q.a], 'Two π-bonds');
  });
  it('the Fick true/false statement says systemic arteries', () => {
    const src = readFileSync('src/data/topics/cardiovascular-physiology/section-questions-a.ts', 'utf8');
    assert.match(src, /Systemic arterial blood has the same composition in every systemic artery/);
  });
  it('right fibrous trigone and septal cusp pins sit over their own leader lines (not swapped)', () => {
    const src = readFileSync('src/data/figures/pictures/cardiovascular-system-gross.ts', 'utf8');
    const x = (id) => Number(new RegExp(`id: "${id}", label: "[^"]+", x: ([0-9.]+)`).exec(src)[1]);
    assert.ok(x('right-fibrous-trigone') < 0.5 && x('septal-cusp-of-tricuspid-valve') > 0.52);
  });
});

it('picture questions are never put in a matching round (report on match:cardiovascular-physiology:fig-…, 2026-11-04)', () => {
  const src = readFileSync('src/data/hb2-study.ts', 'utf8');
  assert.match(src, /matchable\.push/);
  assert.match(src, /!question\.figure/);
});

describe('report 2026-11-10: cardiovascular physiology wording and typed answers', () => {
  const src = readFileSync('src/data/topics/cardiovascular-physiology/section-questions-b.ts', 'utf8');
  it('orthostatic hypotension questions name the condition', () => {
    assert.match(src, /noradrenaline on standing in orthostatic hypotension\?/);
    assert.match(src, /common thread among the causes of orthostatic hypotension\?/);
  });
  it('the oedema permeability question asks about substances', () => {
    assert.match(src, /Which of these substances increases capillary permeability and so causes oedema\?/);
  });
  it('"Which is an obstructive cause…" is never a typed question', async () => {
    const { OPEN_WHICH } = await import('../src/data/true-false.ts');
    assert.ok(OPEN_WHICH.test('Which is an OBSTRUCTIVE cause of shock?'));
    assert.ok(!OPEN_WHICH.test('Which enzyme removes water?'));
  });
});

describe('report 2026-11-13: bmc statement keys, organology q4-11, ejection fraction c1-04, picture matching', () => {
  const bmc = () => JSON.parse(readFileSync('public/curriculum/bmc.json', 'utf8')).sets.flatMap((set) => set.questions);
  const keyed = (id) => {
    const q = bmc().find((item) => item.id === id);
    assert.ok(q, `${id} is missing from bmc.json`);
    return q.o[q.a];
  };
  it('1m7gm5z is keyed "All three statements are true", like its twin nutayo', () => {
    assert.equal(keyed('1m7gm5z'), 'All three statements are true');
    assert.equal(keyed('nutayo'), 'All three statements are true');
  });
  it('xta25i is keyed "Only one of the statements is true"', () => {
    assert.equal(keyed('xta25i'), 'Only one of the statements is true');
  });
  it('organology q4-11 no longer gives the answer away in its stem', () => {
    const line = readFileSync('src/data/topics/organology/questions.ts', 'utf8').split('\n').find((text) => text.includes("'q4-11'"));
    assert.ok(line, 'q4-11 is missing');
    assert.doesNotMatch(line, /serosa \(the visceral serous pericardium\)/);
    assert.match(line, /Which layer of the heart’s wall is a serosa\?/);
  });
  it('c1-04 gives the stroke volume, so the ejection fraction can be worked out', () => {
    const line = readFileSync('src/data/topics/cardiovascular-physiology/interactive.ts', 'utf8').split('\n').find((text) => text.includes("'c1-04'"));
    assert.ok(line, 'c1-04 is missing');
    assert.match(line, /stroke volume of about 85 mL/);
  });
  it('a picture question is never put into a matching round', async () => {
    const { buildLocalPractice } = await import('@/data/hb2-study');
    const make = (image) => Array.from({ length: 8 }, (_, i) => ({
      id: `pic-${i}`, type: 'choice', prompt: `What is the marked part ${i}?`, options: [`Part ${i}`, `Other ${i}a`, `Other ${i}b`, `Other ${i}c`], answer: 0,
      concept: 'Parts', usage: 'quiz', reviewEligible: false, ...(image ? { image: `/figures/test/${i}.png` } : {}),
    }));
    let matchedWithout = 0;
    for (let i = 0; i < 300; i++) {
      for (const q of buildLocalPractice(make(true), 8, `seed-${i}`)) assert.notEqual(q.type, 'match', `seed-${i}: a matching round was made from picture questions`);
      if (buildLocalPractice(make(false), 8, `seed-${i}`).some((q) => q.type === 'match')) matchedWithout += 1;
    }
    // The same questions without pictures do get matching rounds, so the check above means something.
    assert.ok(matchedWithout > 0, 'no matching round was made even without pictures: the test needs other questions');
  });
});

describe('reports 2026-11-14 to 2026-12-05', () => {
  const bank = (course) => JSON.parse(readFileSync(`public/curriculum/${course}.json`, 'utf8')).sets.flatMap((set) => set.questions);
  const get = (course, id) => {
    const q = bank(course).find((item) => item.id === id);
    assert.ok(q, `${course}:${id} is missing`);
    return q;
  };
  it('Excel questions keyed to the option their own explanation describes', () => {
    assert.match(get('compapp', '1f6qnmg').o[get('compapp', '1f6qnmg').a], /New blank cells are inserted and existing cells move down/);
    assert.equal(get('compapp', 'nhexzu').o[get('compapp', 'nhexzu').a], 'The step size between values');
    assert.match(get('compapp', '1qrv6gy').o[get('compapp', '1qrv6gy').a], /across Sheet1, Sheet2, Sheet3 and Sheet4/);
  });
  it('stems that depended on a missing picture, cell or earlier question now stand alone', () => {
    assert.match(get('compapp', '1qwyup8').q, /entered in cell F4/);
    assert.match(get('commskills', '1rl71tl').q, /the word "tomorrow"/);
    assert.match(get('bmc', '1lgyj3d').q, /\(CH₃\)₂CHCH₂F/);
    for (const id of ['stds02', 'stds03']) assert.match(get('stats', id).q, /118, 120, 122, 125, 130, 130, 140/);
    assert.match(get('stats', 'stcd15').q, /4th side effect/);
    assert.doesNotMatch(get('stats', 'stds03').q, /same seven/);
  });
  it('the grouped mode of the heart-rate table is 68.25, i.e. 68.3', () => {
    const q = get('stats', '116avf3');
    assert.equal(q.ans, '68.3');
    assert.ok(64.5 + ((14 - 8) / (2 * 14 - 8 - 12)) * 5 === 68.25);
  });
  it('statement-set keys follow the chemistry: 1usdcsh has one true statement, qv01bu two', () => {
    const a = get('bmc', '1usdcsh');
    assert.equal(a.o[a.a], 'Only one of the statements is true');
    const b = get('bmc', 'qv01bu');
    assert.equal(b.o[b.a], 'Two of the three statements are true');
    assert.match(b.e, /^Statements \(1\) and \(3\) are true/);
  });
  it('a two-part question is never turned into a true/false statement or a typed answer', async () => {
    const { trueFalseStatement, NOT_TYPED_STEM } = await import('@/data/true-false');
    assert.equal(trueFalseStatement('Who first isolated benzene, and from what?', 'Michael Faraday, from coal gas'), null);
    assert.ok(NOT_TYPED_STEM.test('What does the symbol µm stand for, and what is it equal to in metres?'));
    assert.ok(NOT_TYPED_STEM.test('From A–D, choose the sentence that has the functional pattern: SVC'));
    assert.ok(!NOT_TYPED_STEM.test('Which reagent turns 2-butyne into cis-2-butene?'));
  });
  it('a matching round never holds the same answer twice, however it is punctuated', () => {
    const rows = ['Variability, cost and time', 'Variability, cost, and time', 'Outliers', 'Statistical ethics', 'Bar chart', 'Pie chart', 'Ogive', 'Polygon'];
    const source = rows.map((answer, i) => ({ id: `m${i}`, q: `Question number ${i}?`, o: [answer, `x${i}a`, `x${i}b`, `x${i}c`], a: 0, e: '', t: 'T' }));
    for (let i = 0; i < 400; i++) {
      for (const q of buildPractice(source, { course: 'stats' }, 8, `seed-${i}`)) {
        if (q.type !== 'match') continue;
        const norm = q.pairs.map((pair) => pair.right.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim());
        assert.equal(new Set(norm).size, norm.length, `seed-${i}: a matching round has near-identical answers`);
      }
    }
  });
  it('learners’ other correct typed answers are accepted', () => {
    const src = readFileSync('src/data/legacy-questions.ts', 'utf8');
    for (const id of ['legacy:biolchem:bcev15', 'legacy:bmc:rn4v3k']) assert.ok(src.includes(`'${id}'`), `${id} has no extra typed answers`);
    const hb2 = readFileSync('src/data/hb2-study.ts', 'utf8');
    for (const id of ['free-radicals-and-oxygen-toxicity:s1-4-1', 'free-radicals-and-oxygen-toxicity:q1-17', 'cardiovascular-system-gross:q6-04', 'cholesterol-and-bile-biosynthesis:q5-13', 'cardiovascular-physiology:fig-conduction-sa-node']) assert.ok(hb2.includes(`'${id}'`), `${id} has no extra typed answers`);
  });
  it('topic questions: Cushing reflex named, glycine distractor fixed, squalene precursor, no course-map question', () => {
    const read = (path) => readFileSync(path, 'utf8');
    assert.match(read('src/data/topics/cardiovascular-physiology/section-questions-b.ts'), /trigger the Cushing reflex\?/);
    const aa = read('src/data/topics/amino-acid-metabolism/section-questions.ts').split('\n').find((l) => l.includes("'s5-4-5'"));
    assert.doesNotMatch(aa, /Cholesterol and bile acids/);
    const chol = read('src/data/topics/cholesterol-and-bile-biosynthesis/questions.ts').split('\n').find((l) => l.includes("'q3-13'"));
    assert.doesNotMatch(chol, /immediate precursor/);
    const sec = read('src/data/topics/cholesterol-and-bile-biosynthesis/section-questions.ts');
    assert.doesNotMatch(sec, /id: 's2-1-3'/);
    assert.match(sec, /The lecture says the liver accounts for about 20%/);
  });
});

describe('reports 2026-11-14 to 2026-12-05: questions the owner left to Claude', () => {
  const bank = (course) => JSON.parse(readFileSync(`public/curriculum/${course}.json`, 'utf8')).sets.flatMap((set) => set.questions);
  it('fct571 names the compound its keyed answer describes', () => {
    const q = bank('bmc').find((item) => item.id === 'fct571');
    assert.match(q.q, /1-bromo-2,2-dimethylpropane/);
    assert.equal(q.o[q.a], 'Neopentyl bromide');
  });
  it('questions about a structure that is not in the app are out of the bank', () => {
    const ids = new Set(bank('bmc').map((item) => item.id));
    assert.ok(!ids.has('nmarh6') && !ids.has('11ajlfh'));
  });
  it('1ydln1l is keyed to the lecture’s “artificial” reason', () => {
    const q = bank('biolchem').find((item) => item.id === '1ydln1l');
    assert.equal(q.o[q.a], 'Synthetic');
  });
  it('organology q4-07 no longer depends on naming an unlabelled picture', () => {
    const line = readFileSync('src/data/topics/organology/questions.ts', 'utf8').split('\n').find((text) => text.includes("'q4-07'"));
    assert.doesNotMatch(line, /probably the urinary bladder|pic\(/);
  });
});

describe('bmc questions that pointed at structures the app does not have', () => {
  const bank = JSON.parse(readFileSync('public/curriculum/bmc.json', 'utf8')).sets.flatMap((set) => set.questions);
  it('none asks the learner to pick "Structure (a)" … without a picture', () => {
    for (const q of bank) {
      if (q.img) continue;
      assert.ok(!q.o.some((option) => /^Structure \([a-e]\)/.test(option)), `${q.id} still offers structures that are not shown`);
    }
  });
  it('hgo5cg (no correct option) is gone and the rewritten questions keep their keys', () => {
    const byId = (id) => bank.find((q) => q.id === id);
    assert.equal(byId('hgo5cg'), undefined);
    assert.equal(byId('7eo7hq').o[byId('7eo7hq').a], '2-Chloro-2-methylpropane (tertiary)');
    assert.equal(byId('179tc78').o[byId('179tc78').a], '2-Butanol');
    assert.equal(byId('1a3hemc').o[byId('1a3hemc').a], '2,5-Diiodophenol');
    assert.equal(byId('7cjxes').o[byId('7cjxes').a], '4-Bromo-2-chloro-1-nitrobenzene');
    assert.match(byId('5e2fza').q, /\(CH₃\)₂CHCH₂COOH/);
  });
});

describe('reports 2026-12-06 to 2026-12-11', () => {
  const bank = (course) => JSON.parse(readFileSync(`public/curriculum/${course}.json`, 'utf8')).sets.flatMap((set) => set.questions);
  const byId = (course, id) => bank(course).find((q) => q.id === id);
  const keyed = (course, id) => { const q = byId(course, id); return q.o[q.a]; };

  it('a typed symbol answer (^, $, &) is accepted, as the symbol or its name', () => {
    for (const [answer, inputs, wrong] of [
      ['^', ['^', ' ^ ', 'caret'], ['*', '%']],
      ['$', ['$', 'dollar sign'], ['#', '&']],
      ['Ampersand (&)', ['&', 'ampersand', 'Ampersand (&)'], ['+', '*']],
    ]) {
      const accept = typedAcceptVariants(answer);
      for (const input of inputs) assert.ok(typedAnswerMatches(input, accept), `${answer}: "${input}" was refused`);
      for (const input of wrong) assert.ok(!typedAnswerMatches(input, accept), `${answer}: "${input}" was accepted`);
    }
  });

  it('"which of these" questions are never asked as typed answers', () => {
    const target = bank('algebra').filter((q) => q.id === 'lqr84n');
    assert.equal(target.length, 1);
    for (let i = 0; i < 300; i++) {
      for (const q of buildPractice(target, { course: 'algebra' }, 1, `seed-${i}`)) assert.notEqual(q.type, 'type', 'lqr84n was asked as a typed answer');
    }
  });

  it('wrong keys are corrected', () => {
    assert.equal(keyed('bmc', 'd1pgi4'), '1-Chlorophenol');
    assert.equal(keyed('bmc', '15q02rf'), 'Only one of the statements is true');
    assert.equal(keyed('bmc', '17ebz5i'), 'R-F > R-Cl > R-Br > R-I');
    assert.equal(keyed('cellstruct', '1pjklyf'), '100 microns');
    assert.equal(keyed('cellstruct', '29a85m'), 'Contrast');
    assert.equal(keyed('commskills', 'dw8sxe'), 'It helps us to achieve brevity.');
    assert.equal(keyed('hb2-biochemistry', '1697e4'), 'Both statements are true, but the second is NOT a correct explanation of the first');
  });

  it('questions that cannot be answered as written are out of the bank', () => {
    assert.equal(byId('algebra', '1kt9jd0'), undefined, 'asked about graphs the app does not have');
    assert.equal(byId('cellstruct', 'w3tqb8'), undefined, 'its key was a true statement and another option was cut off');
    assert.doesNotMatch(readFileSync('src/data/topics/gastrointestinal-physiology/lesson-questions-7.ts', 'utf8'), /'s7-2-15'/);
  });

  it('no question asks about an underlined word (the app cannot underline)', () => {
    for (const q of bank('commskills')) assert.doesNotMatch(q.q, /the underlined word/i, q.id);
  });

  it('typed answers learners reported are accepted', async () => {
    const { buildLocalPractice } = await import('@/data/hb2-study');
    const typedFor = (id, answer, prompt) => {
      for (let i = 0; i < 400; i++) {
        const q = { id, type: 'choice', prompt, options: [answer, 'Option two here', 'Option three here', 'Option four here'], answer: 0, concept: 'x' };
        const typed = buildLocalPractice([q], 1, `seed-${i}`).find((item) => item.type === 'type');
        if (typed) return typed.accept;
      }
      return null;
    };
    const cajal = typedFor('gastrointestinal-physiology:q7-03', 'Interstitial cells of Cajal', 'Which cells generate slow waves?');
    assert.ok(cajal && typedAnswerMatches('ICC', cajal) && typedAnswerMatches('cells of Cajal', cajal));
    const aspartate = typedFor('amino-acid-metabolism:s7-2-4', 'It donates a nitrogen', 'Why is aspartate made from oxaloacetate useful to the urea cycle?');
    assert.ok(aspartate && typedAnswerMatches('donates nitrogen', aspartate) && typedAnswerMatches('it provides the second nitrogen', aspartate));
  });
  it('the Jan, Mar fill question says what is selected and what is asked (2026-12-21 report)', () => {
    const q = bank('compapp').find((x) => x.id === 'cpst24');
    assert.match(q.q, /two cells/);
    assert.match(q.q, /next three cells/);
    assert.equal(q.o[q.a], 'May, Jul, Sep');
  });
  it('2026-12-19 reports: aldehyde/ketone statements are all true; right ventricle EDV has a combined answer', () => {
    const a = bank('bmc').find((x) => x.id === 'm1w0v3');
    assert.equal(a.o[a.a], 'All three statements are true');
    const v = bank('hb2-physiology').find((x) => x.id === '8c9d16');
    assert.match(v.o[v.a], /exercise and greater during inspiration/);
  });
  it('plain text alignment typed answer accepts "left" (2026-12-21 report)', () => {
    const q = bank('compapp').find((x) => x.id === '1wn7bjk');
    assert.equal(q.o[q.a], 'Left-aligned');
    let found = null;
    for (let i = 0; i < 400 && !found; i++) found = buildPractice([q], { course: 'compapp' }, 1, `seed-${i}`).find((x) => x.id.endsWith(':type'));
    assert.ok(found, 'a typed version is made');
    for (const input of ['left', 'Left-aligned', 'left aligned', 'to the left']) assert.ok(typedAnswerMatches(input, found.accept), input);
    assert.ok(!typedAnswerMatches('right', found.accept));
  });
});
