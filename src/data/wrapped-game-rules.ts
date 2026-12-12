// Apex Wrapped's "guess your stat" game and its glass effect (owner, 2026-12-12: "make
// it interactive and exciting where you try to guess your stat", "shattering glass").
// Pure: tests/wrapped-game.test.mjs. The screen is app/wrapped.tsx.
//
// Before a big number is shown, the learner picks it from three. The two wrong choices
// are worked out from the real number, far enough apart to be a real choice and rounded
// like a person would guess. The same learner always sees the same three (seeded), so
// going back and forth does not reshuffle them. Then the question pane shatters and the
// real number counts up.

/** A small, repeatable random sequence from a text seed (mulberry32 over a string hash). */
export function seededRandom(seed: string): () => number {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Rounds a guess the way people do: 7, 40, 350, 1,200, 15,000. */
export function roundLikeAGuess(n: number): number {
  if (n < 10) return Math.max(1, Math.round(n));
  const digits = Math.floor(Math.log10(n));
  const step = 10 ** Math.max(0, digits - 1);
  return Math.round(n / step) * step;
}

/** Three choices with the real number among them, smallest first. */
export function guessChoices(answer: number, seed: string): number[] {
  const real = Math.max(0, Math.round(answer));
  const random = seededRandom(`${seed}:${real}`);
  const picks = new Set<number>([real]);
  // One lower and one higher when that makes sense; a tiny number gets two higher.
  const factors = real <= 2 ? [2 + random(), 3.5 + random() * 2] : [0.35 + random() * 0.25, 1.7 + random() * 0.9];
  for (const factor of factors) {
    let guess = roundLikeAGuess(real * factor);
    // Keep every choice clearly different from the others.
    let tries = 0;
    while ([...picks].some((other) => Math.abs(other - guess) < Math.max(1, other * 0.15)) && tries < 20) {
      guess = roundLikeAGuess(guess * (factor < 1 ? 0.8 : 1.25) + (factor < 1 ? -1 : 1));
      tries += 1;
    }
    picks.add(Math.max(0, guess));
  }
  while (picks.size < 3) picks.add(Math.max(...picks) * 2 + 1);
  return [...picks].sort((a, b) => a - b);
}

/** Three names with the real one among them, in a fixed shuffled order. */
export function nameChoices(answer: string, others: readonly string[], seed: string): string[] {
  const random = seededRandom(`${seed}:${answer}`);
  const pool = [...new Set(others.filter((name) => name !== answer))];
  const wrong: string[] = [];
  while (wrong.length < 2 && pool.length) wrong.push(pool.splice(Math.floor(random() * pool.length), 1)[0]);
  const list = [answer, ...wrong];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

export type GuessVerdict = 'right' | 'low' | 'high';

export function guessVerdict(pick: number | string, answer: number | string): GuessVerdict {
  if (pick === answer) return 'right';
  if (typeof pick === 'number' && typeof answer === 'number') return pick < answer ? 'low' : 'high';
  return 'low';
}

/** What the reveal says after a guess. */
export function verdictLine(verdict: GuessVerdict, kind: 'number' | 'name'): string {
  if (verdict === 'right') return 'Spot on! You know yourself.';
  if (kind === 'name') return 'Not quite. Here is the one you really used most.';
  return verdict === 'low' ? 'You did more than you thought!' : 'A little less than that, but still a lot.';
}

/** The line on the last page about how the guesses went. */
export function scoreLine(right: number, played: number): string | null {
  if (played === 0) return null;
  if (right === played) return `You guessed all ${played} right. Nobody knows your studying like you do.`;
  if (right === 0) return `You guessed 0 of ${played}. Your year surprised you!`;
  return `You guessed ${right} of ${played} right.`;
}

// ── Shattering glass ───────────────────────────────────────────────────────

export type Shard = {
  /** SVG polygon points, in the pane's own pixels. */
  points: string;
  /** The shard's middle, where it spins around. */
  cx: number;
  cy: number;
  /** Where it flies: a push away from the impact, and a spin in degrees. */
  dx: number;
  dy: number;
  spin: number;
  /** Inner shards (near the impact) fly first. */
  delay: number;
};

/** Where a ray from (x, y) at this angle leaves the w×h rectangle. */
function edgePoint(x: number, y: number, angle: number, w: number, h: number): [number, number] {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  let t = Infinity;
  if (cos > 1e-9) t = Math.min(t, (w - x) / cos);
  if (cos < -1e-9) t = Math.min(t, -x / cos);
  if (sin > 1e-9) t = Math.min(t, (h - y) / sin);
  if (sin < -1e-9) t = Math.min(t, -y / sin);
  return [x + cos * t, y + sin * t];
}

const CORNERS = (w: number, h: number): [number, number][] => [[w, 0], [w, h], [0, h], [0, 0]];

/**
 * A pane broken at (x, y): cracks run out from the impact to the edges, and a ring of
 * cracks cuts each wedge into an inner and an outer shard. Every bit of the pane is in
 * exactly one shard, so together they cover it.
 */
export function glassShards(w: number, h: number, x: number, y: number, seed: string, rays = 9): Shard[] {
  const random = seededRandom(seed);
  const angles: number[] = [];
  const start = random() * Math.PI * 2;
  for (let i = 0; i < rays; i++) angles.push(start + ((i + 0.3 + random() * 0.4) / rays) * Math.PI * 2);
  const shards: Shard[] = [];
  const reach = Math.hypot(w, h);
  for (let i = 0; i < rays; i++) {
    const a0 = angles[i];
    const a1 = angles[(i + 1) % rays] + (i + 1 === rays ? Math.PI * 2 : 0);
    const e0 = edgePoint(x, y, a0, w, h);
    const e1 = edgePoint(x, y, a1, w, h);
    // Corners of the pane that fall inside this wedge keep the outer shard whole.
    const corners = CORNERS(w, h)
      .map(([cx, cy]) => {
        let a = Math.atan2(cy - y, cx - x);
        while (a < a0) a += Math.PI * 2;
        return { p: [cx, cy] as [number, number], a };
      })
      .filter((c) => c.a > a0 && c.a < a1)
      .sort((p, q) => p.a - q.a)
      .map((c) => c.p);
    const ring = 0.28 + random() * 0.18;
    const r0 = Math.min(Math.hypot(e0[0] - x, e0[1] - y), Math.hypot(e1[0] - x, e1[1] - y)) * ring;
    const m0: [number, number] = [x + Math.cos(a0) * r0, y + Math.sin(a0) * r0];
    const m1: [number, number] = [x + Math.cos(a1) * r0, y + Math.sin(a1) * r0];
    const mid = (a0 + a1) / 2;
    const push = (scale: number) => ({ dx: Math.cos(mid) * reach * scale, dy: Math.sin(mid) * reach * scale + reach * 0.25 });
    const make = (pts: [number, number][], scale: number, delay: number): Shard => {
      const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
      const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
      return {
        points: pts.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(' '),
        cx, cy,
        ...push(scale),
        spin: (random() - 0.5) * 220,
        delay,
      };
    };
    shards.push(make([[x, y], m0, m1], 0.35 + random() * 0.15, 0));
    shards.push(make([m0, e0, ...corners, e1, m1], 0.6 + random() * 0.3, 40 + Math.round(random() * 80)));
  }
  return shards;
}
