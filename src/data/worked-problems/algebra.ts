import { coef, type ProblemTemplate, round, show, signed, step } from './types';

const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
const choose = (n: number, k: number) => fact(n) / fact(k) / fact(n - k);
const deg = Math.PI / 180;
const LOW: Record<number, string> = { 2: '₂', 3: '₃', 5: '₅' };

export const ALGEBRA: ProblemTemplate[] = [
  {
    id: 'sum-linear', lesson: 'algebra-01', name: 'Add up a series with Σ', idea: 'Split the sum: a constant is added n times, and Σr = n(n + 1)/2.',
    make: (r) => {
      const n = r.int(6, 20); const a = r.int(2, 6); const b = r.nonzero(-5, 7); const s = (n * (n + 1)) / 2;
      return { text: `Find the sum of (${a}r ${signed(b)}) for r = 1 to ${n}.`, steps: [
        step(`What is 1 + 2 + … + ${n}?`, s, `n(n + 1)/2 = ${n} × ${n + 1} / 2 = ${s}.`, [[n * (n + 1), 'You left out the ÷ 2.'], [(n * (n - 1)) / 2, 'You used n − 1. The formula has n + 1.'], [n, 'That is only the last number. Add them all.']]),
        step(`What does the constant ${show(b)} add up to?`, n * b, `It is added ${n} times: ${n} × ${show(b)} = ${show(n * b)}.`, [[b, `The constant is inside the Σ, so it is added ${n} times, not once.`]]),
        step('What is the whole sum?', a * s + n * b, `${a} × ${s} ${signed(n * b)} = ${show(a * s + n * b)}.`, [[a * s + b, 'You added the constant only once.'], [s + n * b, `You forgot to multiply Σr by ${a}.`]]),
      ] };
    },
  },
  {
    id: 'sets-two', lesson: 'algebra-01', name: 'Two sets in a Venn diagram', idea: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B): those in both were counted twice.',
    make: (r) => {
      const both = r.int(4, 15); const a = r.int(8, 25); const b = r.int(8, 25); const none = r.int(2, 12); const A = a + both; const B = b + both; const total = a + b + both + none;
      return { text: `In a class of ${total} students, ${A} take Biology, ${B} take Chemistry and ${both} take both.`, steps: [
        step('How many take Biology only?', a, `${A} − ${both} = ${a}.`, [[A, 'That still includes those who take both.']]),
        step('How many take at least one of the two?', a + b + both, `${A} + ${B} − ${both} = ${a + b + both}.`, [[A + B, `The ${both} who take both were counted twice. Take them away once.`], [a + b, 'You left out those who take both. They also take at least one.']]),
        step('How many take neither?', none, `${total} − ${a + b + both} = ${none}.`, [[total - A - B, 'You took those in both away twice.'], [total - a - b, 'You took away those who take exactly one, but not those who take both.']]),
      ] };
    },
  },
  {
    id: 'simultaneous', lesson: 'algebra-02', name: 'Simultaneous equations', idea: 'Make one letter match in both equations, then subtract to remove it.',
    make: (r) => {
      const x = r.nonzero(-5, 6); const y = r.nonzero(-5, 6); const a = r.int(2, 5); const b = r.int(1, 4); const c = 1; const d = r.int(2, 5) + b; const p = a * x + b * y; const q = c * x + d * y; const k = a * d - b;
      return { text: `Solve ${a}x + ${coef(b)}y = ${show(p)} and x + ${d}y = ${show(q)}.`, steps: [
        step(`Multiply the second equation by ${a} so that x matches. What is its right-hand side now?`, a * q, `${a} × ${show(q)} = ${show(a * q)}, so ${a}x + ${a * d}y = ${show(a * q)}.`, [[q, 'Multiply every term, including the right-hand side.']]),
        step('Subtract the first equation from it. What is y?', y, `${a * d}y − ${coef(b)}y = ${show(a * q)} − (${show(p)}), so ${k}y = ${show(a * q - p)} and y = ${show(y)}.`, [[round((a * q + p) / k), 'You added the right-hand sides. Subtract, as you did on the left.'], [round((a * q - p) / (a * d + b)), 'You added the y terms. Subtract them.']]),
        step('What is x?', x, `x = ${show(q)} − ${d} × (${show(y)}) = ${show(x)}.`, [[q + d * y, 'Check the sign when you move the y term across.'], [y, 'That is y. Put it back to find x.']]),
      ] };
    },
  },
  {
    id: 'quadratic-roots', lesson: 'algebra-02', name: 'Solve a quadratic with the formula', idea: 'x = [−b ± √(b² − 4ac)] / 2a. Work out b² − 4ac first.',
    make: (r) => {
      const a = r.int(1, 3); const p = r.int(1, 6); const q = r.int(-6, -1); const b = -a * (p + q); const c = a * p * q; const D = b * b - 4 * a * c;
      const mid = b === 0 ? '' : ` ${b < 0 ? '−' : '+'} ${coef(Math.abs(b))}x`;
      return { text: `Solve ${coef(a)}x²${mid} ${signed(c)} = 0.`, steps: [
        step('What is the discriminant, b² − 4ac?', D, `(${show(b)})² − 4 × ${a} × (${show(c)}) = ${b * b} + ${-4 * a * c} = ${D}.`, [[b * b + 4 * a * c, 'c is negative, so −4ac is positive: add it.'], [-b * b - 4 * a * c, 'A square is never negative: (−b)² = b².'], [b * b - 4 * c, 'You left out a.']]),
        step('What is the larger root?', p, `(${show(-b)} + ${Math.sqrt(D)}) / ${2 * a} = ${p}.`, [[round((b + Math.sqrt(D)) / (2 * a)), 'The formula starts with −b, not b.'], [round((-b + Math.sqrt(D)) / 2), 'Divide by 2a, not by 2.'], [q, 'That is the smaller root.']]),
        step('What is the smaller root?', q, `(${show(-b)} − ${Math.sqrt(D)}) / ${2 * a} = ${show(q)}.`, [[round((b - Math.sqrt(D)) / (2 * a)), 'The formula starts with −b, not b.'], [p, 'That is the larger root. Use the minus sign now.']]),
      ] };
    },
  },
  {
    id: 'remainder', lesson: 'algebra-02', name: 'The remainder theorem', idea: 'Dividing f(x) by (x − a) leaves the remainder f(a).',
    make: (r) => {
      const a = r.nonzero(-3, 3); const b = r.nonzero(-5, 5); const c = r.nonzero(-6, 6); const d = r.int(1, 9); const f = (x: number) => x ** 3 + b * x * x + c * x + d;
      return { text: `Find the remainder when x³ ${b < 0 ? '−' : '+'} ${coef(Math.abs(b))}x² ${c < 0 ? '−' : '+'} ${coef(Math.abs(c))}x + ${d} is divided by (x ${signed(-a)}).`, steps: [
        step('Which value of x do you put in?', a, `x ${signed(-a)} = 0 when x = ${show(a)}.`, [[-a, 'Set the bracket equal to 0 and solve: the sign changes.']]),
        step('What is the remainder?', f(a), `(${show(a)})³ ${signed(b)} × (${show(a)})² ${signed(c)} × (${show(a)}) + ${d} = ${show(f(a))}.`, [[f(-a), 'You put in the value with the wrong sign.'], [f(a) - d, `You left out the constant ${d}.`]]),
      ] };
    },
  },
  {
    id: 'log-equation', lesson: 'algebra-03', name: 'Solve a log equation', idea: 'log a + log b = log ab, and logₙ m = k means m = nᵏ.',
    make: (r) => {
      const base = r.pick([2, 3, 5]); const k = base === 2 ? r.int(3, 6) : 2 + (base === 3 ? r.int(0, 2) : 0); const m = base ** k; const f = base === 2 ? r.pick([4, 8]) : base;
      return { text: `Solve log${LOW[base]} x + log${LOW[base]} ${f} = ${k}.`, steps: [
        step(`Write the left side as one log: log${LOW[base]}(n × x). What is n?`, f, `Adding logs multiplies the numbers: ${f} × x.`, []),
        step(`Turn it into an index equation. What is ${base} to the power ${k}?`, m, `${base}^${k} = ${m}.`, [[base * k, `${base}^${k} means ${base} multiplied by itself ${k} times, not ${base} × ${k}.`], [k ** base, 'You swapped the base and the power.']]),
        step('What is x?', m / f, `${f}x = ${m}, so x = ${m / f}.`, [[m - f, 'Adding logs multiplies the numbers, so divide; do not subtract.'], [m, `Now divide by ${f}.`], [m * f, 'Divide, do not multiply.']]),
      ] };
    },
  },
  {
    id: 'vertex', lesson: 'algebra-03', name: 'The turning point of a parabola', idea: 'The turning point is at x = −b/2a. Put it back in to get y.',
    make: (r) => {
      const a = r.pick([1, 2, 3, -1, -2]); const h = r.nonzero(-4, 5); const k = r.int(-8, 8); const b = -2 * a * h; const c = a * h * h + k;
      return { text: `Find the turning point of y = ${coef(a)}x² ${b < 0 ? '−' : '+'} ${coef(Math.abs(b))}x ${signed(c)}.`, steps: [
        step('What is x at the turning point?', h, `−b/2a = ${show(-b)} / ${show(2 * a)} = ${show(h)}.`, [[-h, 'The formula is −b/2a: change the sign of b.'], [-b / a, 'Divide by 2a, not a.']]),
        step('What is y there?', k, `${show(a)} × (${show(h)})² ${signed(b)} × (${show(h)}) ${signed(c)} = ${show(k)}.`, [[c, 'That is where the curve crosses the y-axis.'], [a * h * h - b * h + c, 'Check the sign of x when you put it in.']]),
      ] };
    },
  },
  {
    id: 'absolute', lesson: 'algebra-numbers', name: 'An equation with |x|', idea: '|A| = c means A = c or A = −c, so there are two answers.',
    make: (r) => {
      const a = r.int(2, 4); const x1 = r.int(2, 7); const x2 = r.int(-6, 0); const b = (-a * (x1 + x2)) / 2; const c = (a * (x1 - x2)) / 2;
      if (!Number.isInteger(b) || !Number.isInteger(c)) { const B = -(x1 + x2); const C = x1 - x2; return absolute(2, B, C); }
      return absolute(a, b, c);
    },
  },
  {
    id: 'inequality', lesson: 'algebra-numbers', name: 'An inequality with a negative x', idea: 'Dividing by a negative number turns the inequality sign round.',
    make: (r) => {
      const a = r.int(2, 6); const x = r.nonzero(-6, 6); const b = r.int(1, 12); const c = b - a * x;
      return { text: `Solve ${b} − ${a}x < ${show(c)}. Then find the smallest whole number that works.`, steps: [
        step(`Take ${b} from both sides: −${a}x < ?`, c - b, `${show(c)} − ${b} = ${show(c - b)}.`, [[c + b, 'Subtract on both sides, do not add.']]),
        step(`Divide by −${a}. The answer is x > ?`, x, `${show(c - b)} ÷ (−${a}) = ${show(x)}, and < turns into >.`, [[-x, 'Divide by the negative number: the sign changes.']]),
        step('What is the smallest whole number that works?', x + 1, `x must be greater than ${show(x)}, so ${show(x + 1)}.`, [[x, `x is greater than ${show(x)}, so ${show(x)} itself does not count.`], [x - 1, 'You did not turn the sign round when you divided by a negative number.']]),
      ] };
    },
  },
  {
    id: 'ap', lesson: 'algebra-04', name: 'Arithmetic progression', idea: 'uₙ = a + (n − 1)d and Sₙ = n(a + uₙ)/2.',
    make: (r) => {
      const a = r.int(2, 12); const d = r.nonzero(-3, 6); const n = r.int(8, 20); const u = a + (n - 1) * d;
      return { text: `An AP starts ${a}, ${show(a + d)}, ${show(a + 2 * d)}, …`, steps: [
        step('What is the common difference?', d, `${show(a + d)} − ${a} = ${show(d)}.`, [[-d, 'Take the first term from the second, not the other way round.']]),
        step(`What is term ${n}?`, u, `${a} + ${n - 1} × ${show(d)} = ${show(u)}.`, [[a + n * d, `Term ${n} is only ${n - 1} steps from the first term.`]]),
        step(`What is the sum of the first ${n} terms?`, (n * (a + u)) / 2, `${n} × (${a} + ${show(u)}) / 2 = ${show((n * (a + u)) / 2)}.`, [[n * (a + u), 'You left out the ÷ 2.'], [(n * (a + a + n * d)) / 2, 'The last term you used is one step too far.']]),
      ] };
    },
  },
  {
    id: 'gp-infinity', lesson: 'algebra-04', name: 'Geometric progression to infinity', idea: 'S∞ = a/(1 − r), only when r is between −1 and 1.',
    make: (r) => {
      const [p, q] = r.pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]] as const); const k = r.int(1, 5); const a = q * q * k; const s = (a * q) / (q - p);
      return { text: `A GP starts ${a}, ${(a * p) / q}, ${(a * p * p) / q / q}, …`, steps: [
        step('What is the common ratio? (You can type a fraction.)', p / q, `${(a * p) / q} ÷ ${a} = ${p}/${q}.`, [[q / p, 'Divide the second term by the first, not the first by the second.'], [(a * p) / q - a, 'That is the difference. A GP has a ratio: divide.']], { places: 3 }),
        step('What is the sum to infinity?', s, `${a} ÷ (1 − ${p}/${q}) = ${a} ÷ ${q - p}/${q} = ${show(s)}.`, [[(a * (q - p)) / q, 'You multiplied by (1 − r). Divide by it.'], [(a * q) / (q + p), 'You used 1 + r. It is 1 − r.']], { places: 2 }),
      ] };
    },
  },
  {
    id: 'committee', lesson: 'algebra-05', name: 'Choose a committee', idea: 'Order does not matter, so use combinations. Choose from each group, then multiply.',
    make: (r) => {
      const m = r.int(4, 7); const w = r.int(4, 7); const a = r.int(2, 3); const b = r.int(2, 3); const A = choose(m, a); const B = choose(w, b); const P = (n: number, k: number) => fact(n) / fact(n - k);
      return { text: `A committee of ${a} men and ${b} women is chosen from ${m} men and ${w} women.`, steps: [
        step(`In how many ways can the ${a} men be chosen?`, A, `${m}C${a} = ${P(m, a)} / ${fact(a)} = ${A}.`, [[P(m, a), `That counts different orders of the same men. Divide by ${a}! = ${fact(a)}.`], [m * a, 'Use a combination, not a product.']]),
        step(`In how many ways can the ${b} women be chosen?`, B, `${w}C${b} = ${P(w, b)} / ${fact(b)} = ${B}.`, [[P(w, b), `Divide by ${b}! = ${fact(b)}, because order does not matter.`]]),
        step('How many different committees are there?', A * B, `Each choice of men goes with each choice of women: ${A} × ${B} = ${A * B}.`, [[A + B, 'Men AND women are needed, so multiply. Add only for “or”.'], [choose(m + w, a + b), 'That ignores how many must be men and how many women.']]),
      ] };
    },
  },
  {
    id: 'binomial-term', lesson: 'algebra-05', name: 'A term in a binomial expansion', idea: 'The term in xʳ of (a + bx)ⁿ is nCr × aⁿ⁻ʳ × (bx)ʳ.',
    make: (r) => {
      const n = r.int(4, 6); const k = r.int(2, 3); const a = r.int(1, 3); const b = r.pick([2, 3, -1, -2]); const C = choose(n, k);
      return { text: `Find the coefficient of x${k === 2 ? '²' : '³'} in (${a} ${b < 0 ? '−' : '+'} ${coef(Math.abs(b))}x) to the power ${n}.`, steps: [
        step(`What is ${n}C${k}?`, C, `${n}! / (${k}! × ${n - k}!) = ${C}.`, [[fact(n) / fact(n - k), `Divide by ${k}! as well.`]]),
        step(`What is (${show(b)}) to the power ${k}?`, b ** k, `${show(b ** k)}. The whole of ${show(b)}x is raised to the power.`, [[b, `Raise ${show(b)} to the power ${k}, not only x.`], [-(b ** k), b < 0 && k === 2 ? 'A negative number squared is positive.' : 'Check the sign.']]),
        step('What is the coefficient?', C * a ** (n - k) * b ** k, `${C} × ${a}^${n - k} × ${show(b ** k)} = ${show(C * a ** (n - k) * b ** k)}.`, [[C * a ** (n - k) * b, `You did not raise ${show(b)} to the power ${k}.`], [C * b ** k, `You left out ${a}^${n - k}.`]]),
      ] };
    },
  },
  {
    id: 'line-two-points', lesson: 'algebra-06', name: 'A line through two points', idea: 'Gradient = change in y ÷ change in x. Then c = y − mx.',
    make: (r) => {
      const m = r.nonzero(-4, 4); const c = r.nonzero(-7, 7); const x1 = r.int(-4, 1); const x2 = x1 + r.int(2, 5); const y1 = m * x1 + c; const y2 = m * x2 + c;
      return { text: `A line passes through (${show(x1)}, ${show(y1)}) and (${show(x2)}, ${show(y2)}).`, steps: [
        step('What is its gradient?', m, `(${show(y2)} − ${show(y1)}) ÷ (${show(x2)} − ${show(x1)}) = ${show(y2 - y1)} ÷ ${x2 - x1} = ${show(m)}.`.replace(/− −(\d+)/g, '− (−$1)'), [[1 / m, 'You divided x by y. Gradient is the change in y over the change in x.']], { places: 3 }),
        step('Where does it cross the y-axis?', c, `c = y − mx = ${show(y1)} − (${show(m)} × ${show(x1)}) = ${show(c)}.`, [[y1 + m * x1, 'c = y − mx: subtract.'], [y1, 'That is the y of a point on the line. The y-axis is where x = 0.']]),
        step('What is the gradient of a line at right angles to it? (3 decimal places, or a fraction)', -1 / m, `−1 ÷ (${show(m)}) = ${show(-1 / m, 3)}.`, [[1 / m, 'Change the sign too: the two gradients multiply to −1.'], [-m, 'Turn it upside down as well as changing the sign.'], [m, 'That is a parallel line.']], { places: 3 }),
      ] };
    },
  },
  {
    id: 'trig-triangle', lesson: 'algebra-07', name: 'Sides and angles of a right triangle', idea: 'sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent.',
    make: (r) => {
      const [a, b, h] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]] as const); const k = r.int(1, 3); const A = a * k; const B = b * k; const H = h * k; const t = Math.asin(a / h) / deg;
      return { text: `In a right-angled triangle the side opposite angle θ is ${A} cm and the side next to it is ${B} cm.`, steps: [
        step('How long is the hypotenuse?', H, `√(${A}² + ${B}²) = √${H * H} = ${H} cm.`, [[A + B, 'Square, add, then take the square root. You cannot just add the sides.'], [H * H, 'Now take the square root.'], [round(Math.sqrt(B * B - A * A), 3), 'Add the squares: you are looking for the longest side.']], { unit: 'cm' }),
        step('What is sin θ? (3 decimal places, or a fraction)', a / h, `opposite ÷ hypotenuse = ${A}/${H} = ${show(a / h, 3)}.`, [[b / h, 'That is cos θ.'], [a / b, 'That is tan θ.']], { places: 3 }),
        step('What is θ in degrees, to 1 decimal place?', t, `θ = sin⁻¹(${show(a / h, 3)}) = ${show(t, 1)}°.`, [[90 - t, 'That is the other acute angle.'], [Math.asin(a / h), 'Your calculator is in radians. Change it to degrees.']], { places: 1, unit: '°' }),
      ] };
    },
  },
  {
    id: 'determinant', lesson: 'algebra-08', name: 'Solve with a 2 × 2 matrix', idea: 'Cramer’s rule: divide two determinants. ad − bc, in that order.',
    make: (r) => {
      const x = r.nonzero(-4, 5); const y = r.nonzero(-4, 5); let a = r.int(2, 5); const b = r.int(1, 4); const c = r.int(1, 4); const d = r.int(2, 5); if (a * d === b * c) a += 1;
      const p = a * x + b * y; const q = c * x + d * y; const D = a * d - b * c; const Dx = p * d - b * q;
      return { text: `Solve ${a}x + ${coef(b)}y = ${show(p)} and ${coef(c)}x + ${d}y = ${show(q)} using determinants.`, steps: [
        step(`What is the determinant of the matrix with rows (${a}, ${b}) and (${c}, ${d})?`, D, `${a} × ${d} − ${b} × ${c} = ${show(D)}.`, [[a * d + b * c, 'Subtract the second product, do not add it.'], [a * c - b * d, 'Multiply along the diagonals, not down the columns.']]),
        step('Replace the x column with the right-hand sides. What is that determinant?', Dx, `${show(p)} × ${d} − ${b} × (${show(q)}) = ${show(Dx)}.`, [[p * d + b * q, 'Subtract the second product.'], [a * q - p * c, 'You replaced the y column. That one gives y.']]),
        step('What is x?', x, `${show(Dx)} ÷ ${show(D)} = ${show(x)}.`, [[y, 'That is y.'], [round(D / Dx), 'You divided the wrong way round.']]),
      ] };
    },
  },
  {
    id: 'limit-factor', lesson: 'algebra-09', name: 'A limit that gives 0/0', idea: 'If putting the number in gives 0/0, factorise, cancel, then put it in.',
    make: (r) => {
      const a = r.nonzero(-5, 5); let b = r.nonzero(-6, 6); if (b === -a || b === a) b = a + 1 || 2; const B = -(a + b); const C = a * b;
      return { text: `Find the limit of (x² ${B === 0 ? '' : `${B < 0 ? '−' : '+'} ${coef(Math.abs(B))}x `}${signed(C)}) / (x ${signed(-a)}) as x approaches ${show(a)}.`, steps: [
        step(`Put x = ${show(a)} into the top. What do you get?`, 0, `The top is 0 and so is the bottom: 0/0 tells you nothing yet.`, []),
        step(`The top is (x ${signed(-a)})(x + k). What is k?`, -b, `The two numbers multiply to ${show(C)} and add to ${show(B)}: ${show(-a)} and ${show(-b)}.`, [[b, 'Check the sign: multiply the brackets out again.']]),
        step('Cancel, then put x in. What is the limit?', a - b, `${show(a)} ${signed(-b)} = ${show(a - b)}.`, [[a + b, 'You used k with the wrong sign.'], [0, '0/0 is not 0. Cancel the bracket first.']]),
      ] };
    },
  },
  {
    id: 'power-rule', lesson: 'algebra-10', name: 'Differentiate and find a gradient', idea: 'Bring the power down and take 1 from it. A constant becomes 0.',
    make: (r) => {
      const a = r.int(2, 5); const b = r.nonzero(-6, 6); const c = r.nonzero(-9, 9); const x = r.pick([1, 2, 3, -1, -2]); const d = 3 * a * x * x + 2 * b * x;
      return { text: `For y = ${a}x³ ${b < 0 ? '−' : '+'} ${coef(Math.abs(b))}x² ${signed(c)}, find the gradient at x = ${show(x)}.`, steps: [
        step('dy/dx = (first number)x² + (second number)x. What is the first number?', 3 * a, `3 × ${a} = ${3 * a}.`, [[a, 'Bring the power 3 down and multiply.']]),
        step('What is the second number?', 2 * b, `2 × (${show(b)}) = ${show(2 * b)}.`, [[b, 'Bring the power 2 down and multiply.']]),
        step(`What is the gradient at x = ${show(x)}?`, d, `${3 * a} × ${x * x} ${signed(2 * b)} × (${show(x)}) = ${show(d)}.`, [[d + c, 'The constant differentiates to 0. Leave it out.'], [a * x ** 3 + b * x * x + c, 'That is y, the height. Put x into dy/dx.'], [3 * a * x * x - 2 * b * x, 'Check the sign of x in the second term.']]),
      ] };
    },
  },
  {
    id: 'product-rule', lesson: 'algebra-10', name: 'The product rule at a point', idea: '(uv)′ = u′v + uv′. Never just multiply the two derivatives.',
    make: (r) => {
      const a = r.int(2, 4); const b = r.nonzero(-3, 5); const c = r.int(1, 5); const x = r.int(1, 3); const u = a * x + b; const v = x * x + c;
      return { text: `For y = (${a}x ${signed(b)})(x² + ${c}), find dy/dx at x = ${x}.`, steps: [
        step(`Let u = ${a}x ${signed(b)} and v = x² + ${c}. What is u′v at x = ${x}?`, a * v, `u′ = ${a} and v = ${v}: ${a} × ${v} = ${a * v}.`, [[u * v, 'That is uv. Differentiate u first.']]),
        step(`What is uv′ at x = ${x}?`, u * 2 * x, `u = ${show(u)} and v′ = 2x = ${2 * x}: ${show(u)} × ${2 * x} = ${show(u * 2 * x)}.`, [[u * v, 'That is uv. Differentiate v.']]),
        step('What is dy/dx?', a * v + 2 * x * u, `${a * v} ${signed(2 * x * u)} = ${show(a * v + 2 * x * u)}.`, [[a * 2 * x, 'You multiplied the two derivatives. Use u′v + uv′.'], [a * v - 2 * x * u, 'Add them. The minus belongs to the quotient rule.']]),
      ] };
    },
  },
  {
    id: 'turning-point', lesson: 'algebra-diff-apps', name: 'The greatest height', idea: 'At a maximum the rate of change is 0. Solve that, then put the time back in.',
    make: (r) => {
      const t = r.int(2, 5); const a = r.pick([5, 4, 2]); const b = 2 * a * t; const c = r.int(0, 10); const h = b * t - a * t * t + c;
      return { text: `A ball’s height is h = ${c ? `${c} + ` : ''}${b}t − ${a}t² metres after t seconds.`, steps: [
        step('What is its speed upwards at the start (t = 0)?', b, `dh/dt = ${b} − ${2 * a}t. At t = 0 this is ${b}.`, [[c, 'That is the starting height. Differentiate for the speed.']], { unit: 'm/s' }),
        step('After how many seconds is it at its highest?', t, `${b} − ${2 * a}t = 0, so t = ${b} ÷ ${2 * a} = ${t}.`, [[b / a, 'Differentiate t² to 2t first. This is when it is back at its starting height.']], { unit: 's' }),
        step('How high is it then?', h, `${c ? `${c} + ` : ''}${b} × ${t} − ${a} × ${t * t} = ${h}.`, [[h - c, 'You left out the starting height.'], [0, 'dh/dt is 0 there, but the height is not. Put t into h.']], { unit: 'm' }),
      ] };
    },
  },
  {
    id: 'marginal', lesson: 'algebra-diff-business', name: 'The output with most profit', idea: 'Profit is greatest where marginal revenue equals marginal cost.',
    make: (r) => {
      const a = r.int(1, 3); const q = r.int(5, 20); const c = r.int(4, 20); const p = c + 2 * a * q; const F = r.int(2, 9) * 10; const profit = p * q - a * q * q - c * q - F;
      return { text: `Revenue is R = ${p}q − ${coef(a)}q² and cost is C = ${F} + ${c}q (in cedis), for q items.`, steps: [
        step('What is the marginal cost?', c, `dC/dq = ${c}. The fixed cost ${F} differentiates to 0.`, [[F + c, 'The fixed cost does not change with q, so it goes.'], [F, 'That is the fixed cost.']]),
        step('For which q is profit greatest?', q, `Marginal revenue ${p} − ${2 * a}q = ${c}, so q = ${p - c} ÷ ${2 * a} = ${q}.`, [[p / 2 / a, 'That makes revenue greatest. Set marginal revenue equal to marginal cost.'], [(p - c) / a, 'Differentiate q² to 2q.']], { places: 2 }),
        step('What is the greatest profit?', profit, `R − C = ${p * q - a * q * q} − ${F + c * q} = ${show(profit)} cedis.`, [[p * q - a * q * q, 'That is revenue. Take the cost away.'], [profit + F, 'You left out the fixed cost.']]),
      ] };
    },
  },
  {
    id: 'definite-integral', lesson: 'algebra-11', name: 'A definite integral', idea: 'Add 1 to the power and divide by the new power. Then top limit minus bottom limit.',
    make: (r) => {
      const a = 3 * r.int(1, 3); const b = 2 * r.nonzero(-3, 4); const lo = r.int(1, 2); const hi = lo + r.int(1, 2); const F = (x: number) => (a / 3) * x ** 3 + (b / 2) * x * x;
      return { text: `Work out the integral of (${a}x² ${signed(b)}x) from x = ${lo} to x = ${hi}.`, steps: [
        step('The integral starts with (number)x³. What is the number?', a / 3, `${a} ÷ 3 = ${a / 3}.`, [[a, 'Divide by the new power, 3.'], [2 * a, 'That is differentiating. Add 1 to the power and divide.']]),
        step(`What is its value at x = ${hi}?`, F(hi), `${a / 3} × ${hi ** 3} ${signed(b / 2)} × ${hi * hi} = ${show(F(hi))}.`, [[a * hi * hi + b * hi, 'You used the function itself. Use its integral.']]),
        step('What is the definite integral?', F(hi) - F(lo), `${show(F(hi))} − (${show(F(lo))}) = ${show(F(hi) - F(lo))}.`, [[F(hi), `Take away the value at x = ${lo}.`], [F(hi) + F(lo), 'Subtract the bottom limit, do not add it.'], [F(lo) - F(hi), 'Top limit first, then bottom.']]),
      ] };
    },
  },
  {
    id: 'area-between', lesson: 'algebra-int-apps', name: 'The area under a parabola', idea: 'Find where the curve meets the axis, then integrate between those points.',
    make: (r) => {
      const n = 3 * r.int(1, 4); const k = r.int(1, 3); const up = (k * n ** 3) / 2; const area = (k * n ** 3) / 6;
      return { text: `Find the area between y = ${k * n}x − ${coef(k)}x² and the x-axis.`, steps: [
        step('The curve meets the axis at x = 0. Where else?', n, `${coef(k)}x(${n} − x) = 0, so x = ${n}.`, [[-n, 'Solve n − x = 0: x is positive.'], [k * n, 'Take the whole common factor out before you solve.']]),
        step(`The integral starts with ${k * n}x²/2. What is that at x = ${n}?`, up, `${k * n} × ${n * n} / 2 = ${show(up)}.`, [[(n * n) / 2, `Multiply by the ${k * n} in front as well.`], [k * n * n * n, 'Divide by the new power, 2.']]),
        step('What is the area?', area, `${show(up)} − ${coef(k) ? `${k} × ` : ''}${n ** 3}/3 = ${show(area)}.`, [[up, `Take away ${coef(k)}x³/3 too.`], [up - k * n ** 3, 'Divide x³ by 3.']]),
      ] };
    },
  },
  {
    id: 'growth', lesson: 'algebra-diffeq', name: 'Growth with dN/dt = kN', idea: 'The solution is N = N₀e^(kt). The doubling time is ln 2 ÷ k.',
    make: (r) => {
      const N = r.int(2, 9) * 100; const T = r.int(2, 6); const m = r.int(2, 4);
      return { text: `Bacteria grow so that dN/dt = kN. There are ${N} at the start and ${2 * N} after ${T} hours.`, steps: [
        step('What is k per hour, to 3 decimal places?', Math.LN2 / T, `2 = e^(${T}k), so k = ln 2 ÷ ${T} = ${show(Math.LN2 / T, 3)}.`, [[2 / T, 'Take the natural log of 2 first.'], [Math.log10(2) / T, 'Use ln (natural log), not log base 10.']], { places: 3 }),
        step(`How many are there after ${m * T} hours?`, N * 2 ** m, `${m * T} hours is ${m} doublings: ${N} × 2^${m} = ${N * 2 ** m}.`, [[N * 2 * m, 'It doubles each time: multiply by 2 again and again, not by 2 × the number of doublings.'], [N * (m + 1), 'That is steady growth. Here it doubles each time.']]),
      ] };
    },
  },
];

function absolute(a: number, b: number, c: number) {
  const hi = (c - b) / a; const lo = (-c - b) / a;
  return { text: `Solve |${a}x${b === 0 ? '' : ` ${signed(b)}`}| = ${c}.`, steps: [
    step('Take the positive case first. What is x?', hi, `${a}x${b === 0 ? '' : ` ${signed(b)}`} = ${c}, so x = ${show(c - b)} ÷ ${a} = ${show(hi)}.`, [[(c + b) / a, 'Check the sign when you move the constant across.'], [lo, 'That is the answer to the negative case.']]),
    step('Now the negative case. What is x?', lo, `${a}x${b === 0 ? '' : ` ${signed(b)}`} = −${c}, so x = ${show(-c - b)} ÷ ${a} = ${show(lo)}.`, [[-hi, `The second answer is not just the first with a minus sign. Solve again with −${c}.`], [hi, 'That is the first answer.']]),
  ] };
}
