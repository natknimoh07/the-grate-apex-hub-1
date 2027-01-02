// Pure helpers for the original app's lessons and questions (no React Native,
// no Firebase), so the tests can check them. Used by data/legacy-study.ts.
import type { Question } from '@/data/questions';
import { NOT_TYPED_STEM, OPEN_WHICH, trueFalseStatement, typedAcceptVariants, wrongIsPartOfAnswer } from '@/data/true-false';

// Other correct answers a learner reported (by question id), e.g. the calculated value behind a rounded answer.
export const EXTRA_TYPED_ANSWERS: Record<string, string[]> = {
  // Full check of every reported question (2027-01-01): the same answers in other words.
  'cardiovascular-system-gross:q6-04': ['simple squamous', 'squamous epithelium', 'simple squamous epithelial tissue'],
  'free-radicals-and-oxygen-toxicity:s1-4-1': ['reperfusion', 'during reperfusion', 'on reperfusion', 'at reperfusion', 'after reperfusion', 'when blood flow is restored', 'when the blood flow is restored', 'when blood returns', 'when the blood returns'],
  'free-radicals-and-oxygen-toxicity:q1-17': ['short', 'very short half-lives', 'very brief', 'extremely short'],
  'amino-acid-metabolism:s7-2-4': ['provides nitrogen', 'it provides nitrogen', 'nitrogen donor', 'it is a nitrogen donor', 'donates nitrogen', 'it donates the second nitrogen', 'provides the second nitrogen', 'it provides the second nitrogen', 'supplies nitrogen', 'it supplies nitrogen'],
  'amino-acid-metabolism:s2-1-5': ['solubility', 'its solubility', 'solubility in water', 'water solubility', 'how soluble it is'],
  'cholesterol-and-bile-biosynthesis:q5-13': ['sulfonic acid', 'sulphonic acid', 'sulfonic acid group', 'sulphonic acid group', 'sulfonate', 'sulphonate', 'SO3-'],
  'cardiovascular-physiology:s6-7-4': ['raised ICP', 'increased ICP', 'high ICP', 'increased intracranial pressure', 'high intracranial pressure', 'elevated intracranial pressure', 'a rise in intracranial pressure', 'when intracranial pressure rises'],
  'cardiovascular-physiology:q9-06': ['120-200 ms', '120 to 200 ms', '120-200 milliseconds', '0.12-0.20 seconds'],
  'gastrointestinal-physiology:q7-03': ['ICC', 'cells of Cajal', 'Cajal cells', 'interstitial cell of Cajal', 'ICCs'],
  'gastrointestinal-physiology:s9-5-2': ['2.5-3 mg/dL', 'above 2.5-3 mg/dL', 'above 2.5 mg/dL', 'over 2.5 mg/dL', 'more than 2.5-3 mg/dL'],
  'organology:q4-11': ['visceral pericardium', 'the epicardium', 'visceral layer of serous pericardium'],
  'legacy:compapp:1wn7bjk': ['left', 'to the left', 'on the left', 'left side', 'aligned left', 'aligned to the left'],
  'legacy:compapp:cpst24': ['May, July, September', 'May, July and September', 'May, Jul and Sep'],
  'legacy:biolchem:bcel04': ['20 million K', '20 million kelvin', '20 000 000 K', '20000000 K', '2 x 10^7 K', '20 x 10^6 K'],
  'legacy:biolchem:bcel13': ['non-metals', 'p-block elements', 'p block elements', 'p-block', 'p-block nonmetals'],
  'legacy:biolchem:bcel20': ['magnesium', 'Mg', 'magnesium ions', 'magnesium ion'],
  'legacy:biolchem:bcel24': ['too big', 'large', 'big', 'larger'],
  'legacy:biolchem:bcel25': ['three', '3', 'only three valence electrons', 'only 3 valence electrons', 'three outer electrons'],
  'legacy:biolchem:bcel26': ['repulsion between lone pairs', 'repulsion of lone pairs', 'lone pair-lone pair repulsion', 'repulsion between the lone pairs'],
  'legacy:biolchem:bcbo08': ['coordinate bonds', 'coordinate bond', 'coordinate covalent bonds', 'coordinate covalent bond', 'dative covalent bonds', 'dative covalent bond'],
  'legacy:bmc:yne07': ['Lindlar catalyst', "Lindlar's catalyst", 'H2 and Lindlar catalyst', "H2 with Lindlar's catalyst", 'hydrogen with Lindlar catalyst', 'hydrogen and Lindlar catalyst'],
  'legacy:bmc:ne8632': ['Lindlar catalyst', "Lindlar's catalyst", 'H2 and Lindlar catalyst', "H2 with Lindlar's catalyst", 'hydrogen with Lindlar catalyst', 'hydrogen and Lindlar catalyst'],
  // 0.61 x 560 / 1.4 = 244 nm, which the bank rounds to 240nm (its own explanation shows 244 nm).
  'legacy:cellstruct:1yhpue3': ['244 nm', '0.244 µm', '0.24 µm'],
  // Reported 2026-11-05: the answer is the prefix n- (normal); "n", "n-" and "normal" mean the same.
  'legacy:bmc:alk17': ['n-', 'n', 'normal', 'n- normal', 'n-normal'],
  // Reported 2026-11-05: CH3Cl is chloromethane (methyl chloride) and HCl is hydrogen chloride.
  // Reported 2026-11-23: UV light is the sunlight the lecture names as the largest energy source for prebiotic synthesis.
  'legacy:biolchem:bcev15': ['UV light', 'ultraviolet light', 'ultraviolet radiation', 'the sun', 'solar energy', 'solar radiation', 'sun', 'sun light'],
  // Reported 2026-11-24: the same answer written with ; / spaces or without the dashes.
  'legacy:bmc:rn4v3k': ['1,2, 1,3 and 1,4', '1,2; 1,3; 1,4', '1,2 1,3 1,4', '1,2- 1,3- 1,4-', '1,2-; 1,3-; 1,4-', '1,2, 1,3, 1,4', '1,2-, 1,3-, 1,4-', '1,2-, 1,3- and 1,4-', '1,2 / 1,3 / 1,4', '1,2-/1,3-/1,4-', 'ortho 1,2 meta 1,3 para 1,4', 'ortho 1,2-, meta 1,3-, para 1,4-'],
  // Reported 2026-12-10: the reworded stem asks what staining does to the cells.
  'legacy:cellstruct:cste02': ['kills the cells', 'it kills the cells', 'kills cells', 'kills the cell', 'the cells die', 'cells die', 'it usually kills the cells', 'it kills them'],
  // Reported 2026-12-07: alkanes do not mix with water.
  'legacy:bmc:8h61uj': ['water-repelling', 'water repelling', 'water-hating', 'water hating', 'non-polar and hydrophobic'],
  // Reported 2026-12-09: bile acids are the same molecules before conjugation.
  'legacy:hb2-physiology:3d6c97': ['bile salt', 'bile acids', 'bile acid', 'bile salts and bile acids', 'conjugated bile acids'],
  // Reported 2026-12-15 (typed version): Excel also lets a range name start with a backslash, as the explanation says.
  'legacy:compapp:1d69lwu': ['a letter, underscore or backslash', 'a letter, an underscore or a backslash', 'letter, underscore or backslash', 'letter or underscore or backslash', 'a letter, underscore (_) or backslash (\\)'],
  'legacy:bmc:alk25': ['CH3Cl', 'CH3Cl + HCl', 'CH3Cl and hydrogen chloride', 'chloromethane and HCl', 'chloromethane and hydrogen chloride', 'methyl chloride and HCl', 'methyl chloride and hydrogen chloride', 'chloromethane', 'methyl chloride'],
};

export type BankQuestion = { id: string; q: string; o: string[]; a: number; e: string; t: string; p?: string[]; kind?: 'input'; ans?: string; img?: string; tp?: string; /** "Select all that apply": every right option (`a` is the first, for older copies of the app). */ as?: number[]; /** A practice paper written to revise from, not a real exam: no "Past exam question" tag. */ trial?: true };

// ── Rich text (the original mini-markup: <b> <i> <sub> <sup> <term d="…">) ──
// Plus fractions, drawn as a numerator over a bar over a denominator (owner, 2026-11-07: "use math
// representations like the bar in divisions"): <frac><n>numerator</n><d>denominator</d></frac>.
// Fractions do not nest. Where only plain text will do (Ask AI, the glossary), one is written on one
// line, a/b, with brackets round a part of more than one term: (mass of solute)/(mass of solution).

export type Run = { t: string; b?: boolean; i?: boolean; sub?: boolean; sup?: boolean; /** Highlighted (a lesson's line to remember: <mark>, data/lesson-marks.ts). */ hl?: boolean; term?: string; /** A small picture number after the words before it, "2.1" (data/figure-refs.ts); `t` is empty. */ fig?: string; frac?: { num: Run[]; den: Run[] } };
const unescape = (s: string) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const FRACTION = /<frac><n>([\s\S]*?)<\/n><d>([\s\S]*?)<\/d><\/frac>/g;
/** One side of a fraction on one line: in brackets when it has more than one term. */
const fractionSide = (text: string) => {
  const side = text.trim();
  return /[\s+\-−×·÷/=]/.test(side) && !/^\([^()]*\)$/.test(side) ? `(${side})` : side;
};
const inlineFraction = (num: string, den: string) => `${fractionSide(num)}/${fractionSide(den)}`;
export const plainText = (s: string) => unescape(s.replace(FRACTION, (_, num: string, den: string) => inlineFraction(num.replace(/<[^>]+>/g, ''), den.replace(/<[^>]+>/g, ''))).replace(/<[^>]+>/g, ''));

export function parseRich(src: string): Run[] {
  const runs: Run[] = [];
  const state = { b: 0, i: 0, sub: 0, sup: 0, mark: 0 };
  let term: string | undefined;
  // Inside a fraction, text goes to its numerator or denominator.
  let frac: { num: Run[]; den: Run[] } | null = null;
  let target = runs;
  const re = /<(\/?)(b|i|sub|sup|mark|term|frac|fig|n|d)((?:\s+d="[^"]*")?)>|([^<]+)|(<)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    const text = m[4] ?? m[5];
    if (text !== undefined) {
      const run: Run = { t: unescape(text) };
      if (state.b) run.b = true;
      if (state.i) run.i = true;
      if (state.sub) run.sub = true;
      if (state.sup) run.sup = true;
      if (state.mark) run.hl = true;
      if (term) run.term = term;
      target.push(run);
    } else {
      const close = m[1] === '/';
      const tag = m[2] as 'b' | 'i' | 'sub' | 'sup' | 'mark' | 'term' | 'frac' | 'fig' | 'n' | 'd';
      if (tag === 'term') {
        if (close) term = undefined;
        else {
          const d = /d="([^"]*)"/.exec(m[3] || '');
          term = d ? unescape(d[1]) : undefined;
        }
      } else if (tag === 'fig') {
        const d = close ? null : /d="([^"]*)"/.exec(m[3] || '');
        if (d) target.push({ t: '', fig: d[1] });
      } else if (tag === 'frac') {
        if (!close) frac = { num: [], den: [] };
        else if (frac) {
          const side = (list: Run[]) => list.map((run) => run.t).join('');
          runs.push({ t: inlineFraction(side(frac.num), side(frac.den)), frac });
          frac = null;
        }
        target = runs;
      } else if (tag === 'n' || tag === 'd') {
        target = frac && !close ? (tag === 'n' ? frac.num : frac.den) : runs;
      } else state[tag] += close ? -1 : 1;
    }
  }
  return runs;
}

/** A deterministic shuffle for a seed (the same list every time for the same seed). */
export function shuffleSeeded<T>(items: readonly T[], seed: string): T[] {
  const random = seeded(seed);
  return [...items].map((item) => ({ item, key: random() })).sort((a, b) => a.key - b.key).map((entry) => entry.item);
}

// ── Original questions as this app's question types ────────────────

// Options that point at other options by letter ("Both (a) and (b)", "(C) and (D)", "Either (a) or (b)") must keep
// their order, or the letters stop pointing at the right options.
const ORDER_WORDS = /\b(all|none|both|neither) of the (above|following)|\bboth \([a-e]\s*\)|\b(a|b|c|d) (and|&) (b|c|d|e)\b|^all the above|^none of the above|\(\s*[a-e]\s*\)\s*(,|and|&|or|nor|\+)\s*\(?\s*[a-e]\b/i;

function seeded(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

type Base = { course: string; lessonId?: string; concept: string };

/** The original question, unchanged in meaning: multiple choice, or type-the-answer. */
export function toQuestion(q: BankQuestion, base: Base): Question {
  const common = { id: `legacy:${base.course}:${q.id}`, prompt: plainText(q.q), concept: plainText(base.concept || q.t || 'General'), explanation: q.e ? plainText(q.e) : undefined, topicId: base.course, lessonId: base.lessonId, usage: 'quiz' as const, reviewEligible: false, image: q.img, past: q.tp !== undefined && !q.trial ? true : undefined };
  if (q.kind === 'input' || !q.o?.length || q.a < 0) return { ...common, type: 'type', accept: [String(q.ans ?? '')] };
  const options = q.o.map(plainText);
  if (q.as?.length) return { ...common, type: 'multi', options, answers: q.as };
  const trueFalse = options.length === 2 && /^true$/i.test(options[0]) && /^false$/i.test(options[1]);
  // Letters naming the parts of a diagram (A, B, C…) stay in order.
  const letters = options.every((option) => /^[A-E]$/.test(option));
  const printedLabels = options.every((option) => /^[A-E][.)]\s*/.test(option));
  return { ...common, type: 'choice', options, answer: q.a, fixedOrder: asPrinted(base.course, q) || trueFalse || letters || printedLabels || options.some((option) => ORDER_WORDS.test(option)) };
}

// HB3 past and trial papers are asked exactly as they were printed: same options, same order,
// never turned into true/false, typing or matching (owner, 2026-12-30).
const asPrinted = (course: string, q: BankQuestion) => course.startsWith('hb3') && (q.tp !== undefined || isPracticeOnly(q.id));

/** The CDC epidemiology quizzes: extra practice, never in exam-style modes or battles (owner, 2027-01-01). */
export const isPracticeOnly = (questionId: string) => questionId.startsWith('cdc');

// "Variability, cost and time" and "Variability, cost, and time" are one answer (report 2026-11-20: a correct match was marked wrong).
const sameAnswer = (a: string, b: string) => {
  const norm = (text: string) => text.toLowerCase().replace(/[^a-z0-9+\s]/g, ' ').replace(/\s+/g, ' ').trim();
  return norm(a) === norm(b);
};

const short = (text: string) => text.length <= 28 && text.split(/\s+/).length <= 4 && !ORDER_WORDS.test(text) && !/^(true|false|yes|no)$/i.test(text);

/**
 * A practice set from original questions, mixing this app's question types the
 * way the original material allows: multiple choice as written, true/false and
 * type-the-answer versions of some questions, and matching rounds built from
 * short answers. Deterministic for a seed.
 */
export function buildPractice(source: readonly (BankQuestion & { setName?: string })[], base: Omit<Base, 'concept'>, count: number, seed: string): Question[] {
  const random = seeded(seed);
  const pool = [...source].sort(() => random() - 0.5).slice(0, count);
  const out: Question[] = [];
  const matchable: (BankQuestion & { setName?: string })[] = [];
  for (const q of pool) {
    const concept = plainText(q.t || q.setName || 'General');
    const original = toQuestion(q, { ...base, concept });
    const roll = random();
    // A question about a picture is asked as written (a matching round or typed answer would drop the picture).
    if (original.type === 'choice' && !q.img && !asPrinted(base.course, q) && q.o.length >= 3 &&!/\bexcept\b|\bnot\b/i.test(q.q)) {
      const answer = plainText(q.o[q.a]);
      if (roll < 0.15 && short(answer) && !/which of the following/i.test(q.q) && !OPEN_WHICH.test(q.q) && !NOT_TYPED_STEM.test(q.q)) {
        out.push({ ...original, id: `${original.id}:type`, type: 'type', accept: [...typedAcceptVariants(answer), ...(EXTRA_TYPED_ANSWERS[original.id] ?? [])], label: 'Type the answer' } as Question);
        continue;
      }
      if (roll < 0.3) {
        const showCorrect = random() < 0.5;
        const wrong = q.o.map(plainText).filter((_, index) => index !== q.a);
        const shown = showCorrect ? answer : wrong[Math.floor(random() * wrong.length)];
        // Asked as one plain statement ("Hydrolase is the enzyme type that…"); a question
        // that does not read well as a statement stays as written.
        const statement = !showCorrect && wrongIsPartOfAnswer(shown, answer) ? null : trueFalseStatement(plainText(q.q), shown);
        if (statement) {
          out.push({ ...original, id: `${original.id}:tf`, type: 'choice', prompt: statement, options: ['True', 'False'], answer: showCorrect ? 0 : 1, fixedOrder: true, label: 'True or false' } as Question);
          continue;
        }
      }
      if (roll < 0.42 && short(answer) && plainText(q.q).length <= 140) {
        matchable.push(q);
        continue;
      }
    }
    out.push(original);
  }
  // Matching rounds of four short-answer questions (distinct answers); leftovers stay as asked.
  while (matchable.length >= 4) {
    const group: typeof matchable = [];
    while (group.length < 4 && matchable.length) {
      const next = matchable.shift()!;
      if (!group.some((item) => sameAnswer(plainText(item.o[item.a]), plainText(next.o[next.a])))) group.push(next);
      else out.push(toQuestion(next, { ...base, concept: next.t || 'General' }));
    }
    if (group.length < 4) {
      group.forEach((item) => out.push(toQuestion(item, { ...base, concept: item.t || 'General' })));
      break;
    }
    out.push({
      id: `legacy:${base.course}:match:${group.map((item) => item.id).join('-')}`,
      type: 'match',
      prompt: 'Match each question to its answer.',
      pairs: group.map((item) => ({ left: plainText(item.q), right: plainText(item.o[item.a]) })),
      concept: plainText(group[0].t || 'General'),
      topicId: base.course,
      lessonId: base.lessonId,
      usage: 'quiz',
      reviewEligible: false,
      label: 'Matching',
    });
  }
  matchable.forEach((item) => out.push(toQuestion(item, { ...base, concept: item.t || 'General' })));
  return out.sort(() => random() - 0.5);
}

