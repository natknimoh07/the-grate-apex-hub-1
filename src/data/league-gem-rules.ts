// The league badges, drawn as the real stones and metals they are named after
// (owner, 2026-12-12: "redesign the league symbols to match actual emerald and stones as
// they are supposed to represent not heart colours"). Before this each league used an
// emoji, and the gem leagues used coloured hearts.
//
// Pure: every badge is a list of flat shapes on a 100 × 100 square, so the same drawing is
// used by the app (components/league-gem.tsx, react-native-svg) and by the Apex Wrapped
// share picture (lib/wrapped-share-image.ts, as SVG text). tests/league-gems.test.mjs.
//
//   Bronze, Silver, Gold   a polished medal with a raised star
//   Sapphire               an oval brilliant cut, deep blue
//   Ruby                   a cushion brilliant cut, red
//   Emerald                the emerald cut (rectangle, cut corners, step facets), green
//   Amethyst               a cluster of raw purple crystal points
//   Pearl                  a lustrous sphere
//   Obsidian               a shard of black volcanic glass
//   Diamond                a round brilliant seen from the side, icy white-blue

export type GemGradient =
  | { kind: 'radial'; cx: number; cy: number; r: number; stops: [number, string][] }
  | { kind: 'linear'; x1: number; y1: number; x2: number; y2: number; stops: [number, string][] };

export type GemShape =
  | { kind: 'poly'; points: number[]; fill: string; opacity?: number; stroke?: string }
  | { kind: 'circle'; cx: number; cy: number; r: number; fill: string; opacity?: number; gradient?: GemGradient };

type Pt = [number, number];

/** Five shades, darkest first. */
type Shades = readonly [string, string, string, string, string];

const round = (n: number) => Math.round(n * 10) / 10;
const flat = (points: Pt[]) => points.flatMap(([x, y]) => [round(x), round(y)]);

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
}
const toHex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
export function mix(a: string, b: string, t: number) {
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  return `#${toHex(r1 + (r2 - r1) * t)}${toHex(g1 + (g2 - g1) * t)}${toHex(b1 + (b2 - b1) * t)}`;
}

/** A shade for a brightness from -1 (darkest) to 1 (lightest). */
function shade(shades: Shades, brightness: number) {
  const t = (Math.max(-1, Math.min(1, brightness)) + 1) / 2 * (shades.length - 1);
  const i = Math.min(shades.length - 2, Math.floor(t));
  return mix(shades[i], shades[i + 1], t - i);
}

// Light falls from the top left.
const LIGHT = Math.atan2(-1, -0.8);
const lit = (points: Pt[], centre: Pt = [50, 50]) => {
  const cx = points.reduce((s, p) => s + p[0], 0) / points.length - centre[0];
  const cy = points.reduce((s, p) => s + p[1], 0) / points.length - centre[1];
  return Math.cos(Math.atan2(cy, cx) - LIGHT);
};

const poly = (points: Pt[], fill: string, extra: { opacity?: number; stroke?: string } = {}): GemShape => ({ kind: 'poly', points: flat(points), fill, ...extra });

/** A four-pointed glint. */
function sparkle(x: number, y: number, size: number, opacity = 0.95): GemShape {
  const s = size;
  const w = size * 0.22;
  return poly([[x, y - s], [x + w, y - w], [x + s, y], [x + w, y + w], [x, y + s], [x - w, y + w], [x - s, y], [x - w, y - w]], '#FFFFFF', { opacity });
}

// ── Brilliant cuts (sapphire, ruby) ──────────────────────────────────────────

/**
 * A brilliant cut seen from above: a table, eight star facets, eight kites and sixteen
 * girdle facets. `radius(angle)` is the stone's outline (an oval, a cushion, …).
 */
function brilliant(shades: Shades, radius: (angle: number) => [number, number]): GemShape[] {
  const at = (angle: number, scale: number): Pt => {
    const [rx, ry] = radius(angle);
    return [50 + Math.cos(angle) * rx * scale, 50 + Math.sin(angle) * ry * scale];
  };
  const step = Math.PI / 4;
  const start = -Math.PI / 2;
  const outer = Array.from({ length: 16 }, (_, k) => at(start + (k * step) / 2, 1));
  const mid = Array.from({ length: 8 }, (_, k) => at(start + k * step + step / 2, 0.72));
  const table = Array.from({ length: 8 }, (_, k) => at(start + k * step, 0.47));
  const shapes: GemShape[] = [poly(outer, shades[0])];
  for (let k = 0; k < 8; k += 1) {
    const next = (k + 1) % 8;
    const prev = (k + 7) % 8;
    const g1: Pt[] = [mid[k], outer[2 * k + 1], outer[2 * k]];
    const g2: Pt[] = [mid[k], outer[(2 * k + 2) % 16], outer[2 * k + 1]];
    shapes.push(poly(g1, shade(shades, lit(g1) * 0.9 - 0.15)));
    shapes.push(poly(g2, shade(shades, lit(g2) * 0.9 + 0.1)));
    const kite: Pt[] = [table[k], mid[prev], outer[2 * k], mid[k]];
    shapes.push(poly(kite, shade(shades, lit(kite) * 0.8 + (k % 2 ? 0.1 : -0.1))));
    // Star facets catch the light from the other side, which makes the stone sparkle.
    const star: Pt[] = [table[k], table[next], mid[k]];
    shapes.push(poly(star, shade(shades, -lit(star) * 0.85 + 0.15)));
  }
  shapes.push(poly(table, shades[2]));
  // A soft reflection across the table.
  shapes.push(poly([table[7], table[0], table[1], [table[1][0] - 4, table[1][1] + 6], [table[7][0] + 2, table[7][1] + 10]], shades[4], { opacity: 0.35 }));
  // Fine lines between the facets.
  for (const shape of shapes.slice(1)) if (shape.kind === 'poly') shape.stroke = mix(shades[4], '#FFFFFF', 0.4);
  shapes.push(sparkle(33, 26, 9));
  shapes.push(sparkle(70, 70, 5, 0.75));
  return shapes;
}

// ── Step cut (emerald) ───────────────────────────────────────────────────────

/** The emerald cut: a rectangle with cut corners, three rings of step facets and a large table. */
function emeraldCut(shades: Shades): GemShape[] {
  const x0 = 20, x1 = 80, y0 = 8, y1 = 92, cut = 13;
  const outline: Pt[] = [[x0 + cut, y0], [x1 - cut, y0], [x1, y0 + cut], [x1, y1 - cut], [x1 - cut, y1], [x0 + cut, y1], [x0, y1 - cut], [x0, y0 + cut]];
  const scaled = (s: number) => outline.map(([x, y]): Pt => [50 + (x - 50) * s, 50 + (y - 50) * (s * 0.94 + 0.06 * s * s)]);
  const rings = [1, 0.84, 0.69, 0.56].map(scaled);
  const shapes: GemShape[] = [poly(outline, shades[0])];
  for (let r = 0; r < rings.length - 1; r += 1) {
    for (let i = 0; i < 8; i += 1) {
      const j = (i + 1) % 8;
      const quad: Pt[] = [rings[r][i], rings[r][j], rings[r + 1][j], rings[r + 1][i]];
      // Each ring catches the light from the opposite side to the one around it.
      const b = lit(quad) * (r % 2 ? -0.75 : 0.9) + (r === 1 ? 0.1 : -0.05);
      shapes.push(poly(quad, shade(shades, b), { stroke: mix(shades[4], '#FFFFFF', 0.35) }));
    }
  }
  const table = rings[rings.length - 1];
  shapes.push(poly(table, shades[2], { stroke: mix(shades[4], '#FFFFFF', 0.35) }));
  // A band of light across the table.
  shapes.push(poly([[table[7][0], table[7][1] + 4], [table[0][0] + 6, table[0][1]], [table[1][0] - 4, table[1][1]], [table[6][0] + 2, table[6][1] - 18]], shades[4], { opacity: 0.4 }));
  shapes.push(sparkle(28, 18, 9));
  shapes.push(sparkle(72, 80, 5, 0.7));
  return shapes;
}

// ── Raw crystals (amethyst) ──────────────────────────────────────────────────

/** One hexagonal crystal point standing on (bx, by), `w` wide and `h` tall, tilted by `tilt` degrees. */
function crystal(shades: Shades, bx: number, by: number, w: number, h: number, tilt: number): GemShape[] {
  const a = (tilt * Math.PI) / 180;
  const p = (x: number, y: number): Pt => [bx + x * Math.cos(a) - y * Math.sin(a), by + x * Math.sin(a) + y * Math.cos(a)];
  const half = w / 2;
  const shoulder = -h * 0.62;
  const L = p(-half, shoulder), CL = p(-half * 0.38, shoulder + w * 0.1), CR = p(half * 0.38, shoulder + w * 0.1), R = p(half, shoulder);
  const tip = p(0, -h);
  const bL = p(-half, 0), bCL = p(-half * 0.38, w * 0.08), bCR = p(half * 0.38, w * 0.08), bR = p(half, 0);
  return [
    poly([L, CL, bCL, bL], shades[1]),
    poly([CL, CR, bCR, bCL], shades[3]),
    poly([CR, R, bR, bCR], shades[0]),
    poly([tip, L, CL], shades[2]),
    poly([tip, CL, CR], shades[4]),
    poly([tip, CR, R], shades[1]),
    // A thin edge of light down the front face.
    poly([CL, p(-half * 0.2, shoulder + w * 0.1), p(-half * 0.2, w * 0.08), bCL], '#FFFFFF', { opacity: 0.35 }),
  ];
}

function amethystCluster(shades: Shades): GemShape[] {
  const rock: Pt[] = [[10, 86], [22, 76], [40, 80], [60, 77], [80, 79], [92, 88], [80, 95], [50, 97], [20, 95]];
  return [
    ...crystal(shades, 28, 84, 18, 50, -24),
    ...crystal(shades, 72, 84, 18, 52, 22),
    ...crystal(shades, 50, 88, 24, 82, 0),
    poly(rock, '#5B4A6E'),
    poly([[10, 86], [22, 76], [40, 80], [60, 77], [80, 79], [92, 88], [50, 86]], '#7C6A92'),
    sparkle(44, 20, 8),
  ];
}

// ── Round brilliant from the side (diamond) ──────────────────────────────────

function diamondProfile(shades: Shades): GemShape[] {
  const girdleY = 38;
  const top = [26, 42.7, 57.3, 74].map((x): Pt => [x, 14]);
  const girdle = [6, 28, 50, 72, 94].map((x): Pt => [x, girdleY]);
  const culet: Pt = [50, 94];
  const shapes: GemShape[] = [];
  // The crown: a zigzag of triangles between the table's edge and the girdle.
  const row: Pt[] = [girdle[0], top[0], girdle[1], top[1], girdle[2], top[2], girdle[3], top[3], girdle[4]];
  for (let i = 0; i < row.length - 2; i += 1) {
    const tri = [row[i], row[i + 1], row[i + 2]];
    const fromLeft = (tri[0][0] + tri[1][0] + tri[2][0]) / 3 / 100;
    shapes.push(poly(tri, shade(shades, (i % 2 ? 0.55 : 0.15) - fromLeft * 0.9)));
  }
  // The pavilion: long facets down to the point, each split in two.
  for (let i = 0; i < 4; i += 1) {
    const a = girdle[i], b = girdle[i + 1];
    const m: Pt = [(a[0] + b[0]) / 2, girdleY];
    const fromLeft = (a[0] + b[0]) / 200;
    shapes.push(poly([a, m, culet], shade(shades, 0.35 - fromLeft * 1.3)));
    shapes.push(poly([m, b, culet], shade(shades, -0.05 - fromLeft * 1.1 + (i === 1 ? 0.6 : 0))));
  }
  shapes.push(poly([girdle[0], girdle[4], [94, girdleY + 2.4], [6, girdleY + 2.4]], shades[1]));
  for (const shape of shapes) if (shape.kind === 'poly') shape.stroke = '#FFFFFF';
  shapes.push(sparkle(78, 16, 11));
  shapes.push(sparkle(30, 56, 6, 0.8));
  return shapes;
}

// ── Obsidian ─────────────────────────────────────────────────────────────────

function obsidianShard(): GemShape[] {
  const outline: Pt[] = [[46, 5], [74, 16], [93, 44], [84, 74], [62, 95], [30, 92], [9, 68], [13, 32]];
  const centre: Pt = [44, 46];
  const shades: Shades = ['#08080C', '#15151E', '#262634', '#3E3D52', '#6E6A8A'];
  const shapes: GemShape[] = [];
  outline.forEach((p, i) => {
    const q = outline[(i + 1) % outline.length];
    const tri = [centre, p, q];
    shapes.push(poly(tri, shade(shades, lit(tri, centre) * 0.8 - 0.25), { stroke: '#4A4860' }));
  });
  // The glassy curved breaks that obsidian is known for, and its sharp shine.
  shapes.push(poly([[20, 34], [44, 12], [40, 22], [24, 40]], '#B8B4D8', { opacity: 0.55 }));
  shapes.push(poly([[52, 60], [80, 48], [76, 56], [56, 66]], '#8E88B8', { opacity: 0.35 }));
  shapes.push(poly([[30, 78], [46, 70], [44, 74], [33, 82]], '#9C96C4', { opacity: 0.3 }));
  shapes.push(sparkle(36, 22, 7, 0.9));
  return shapes;
}

// ── Pearl ────────────────────────────────────────────────────────────────────

function pearl(): GemShape[] {
  return [
    { kind: 'circle', cx: 52, cy: 55, r: 40, fill: '#000000', opacity: 0.12 },
    {
      kind: 'circle', cx: 50, cy: 50, r: 40, fill: '#EDE6F0',
      gradient: { kind: 'radial', cx: 0.36, cy: 0.32, r: 0.78, stops: [[0, '#FFFFFF'], [0.35, '#F7F1F6'], [0.7, '#E4D8E6'], [1, '#B9A9C2']] },
    },
    // The pink and green shimmer at the edge (its "orient").
    { kind: 'circle', cx: 62, cy: 66, r: 16, fill: '#F2C9DC', opacity: 0.2 },
    { kind: 'circle', cx: 30, cy: 64, r: 10, fill: '#CFE9E0', opacity: 0.16 },
    { kind: 'circle', cx: 37, cy: 33, r: 8, fill: '#FFFFFF', opacity: 0.6 },
    { kind: 'circle', cx: 33, cy: 29, r: 4, fill: '#FFFFFF' },
  ];
}

// ── Medals (bronze, silver, gold) ────────────────────────────────────────────

function medal(shades: Shades): GemShape[] {
  const shapes: GemShape[] = [
    { kind: 'circle', cx: 52, cy: 54, r: 44, fill: '#000000', opacity: 0.14 },
    { kind: 'circle', cx: 50, cy: 50, r: 44, fill: shades[1] },
  ];
  // The milled rim, lit around its edge.
  const n = 32;
  for (let i = 0; i < n; i += 1) {
    const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2;
    const quad: Pt[] = [[50 + Math.cos(a0) * 44, 50 + Math.sin(a0) * 44], [50 + Math.cos(a1) * 44, 50 + Math.sin(a1) * 44], [50 + Math.cos(a1) * 36, 50 + Math.sin(a1) * 36], [50 + Math.cos(a0) * 36, 50 + Math.sin(a0) * 36]];
    shapes.push(poly(quad, shade(shades, lit(quad) * 0.9 + (i % 2 ? 0.08 : -0.08))));
  }
  shapes.push({
    kind: 'circle', cx: 50, cy: 50, r: 36, fill: shades[2],
    gradient: { kind: 'linear', x1: 0.15, y1: 0.1, x2: 0.85, y2: 0.95, stops: [[0, shades[4]], [0.45, shades[3]], [1, shades[1]]] },
  });
  // A raised five-pointed star, each arm with a lit and a shaded half.
  const outer = 26, inner = 11;
  for (let k = 0; k < 5; k += 1) {
    const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
    const tip: Pt = [50 + Math.cos(a) * outer, 50 + Math.sin(a) * outer];
    const left: Pt = [50 + Math.cos(a - Math.PI / 5) * inner, 50 + Math.sin(a - Math.PI / 5) * inner];
    const right: Pt = [50 + Math.cos(a + Math.PI / 5) * inner, 50 + Math.sin(a + Math.PI / 5) * inner];
    const half1: Pt[] = [[50, 50], left, tip];
    const half2: Pt[] = [[50, 50], tip, right];
    shapes.push(poly(half1, shade(shades, lit(half1) * 0.9 + 0.15)));
    shapes.push(poly(half2, shade(shades, lit(half2) * 0.9 - 0.25)));
  }
  shapes.push(sparkle(30, 26, 8, 0.85));
  return shapes;
}

// ── The leagues ──────────────────────────────────────────────────────────────

const SHADES = {
  bronze: ['#4A2410', '#7E4220', '#B8733C', '#DDA06A', '#F7D3AC'],
  silver: ['#454D5C', '#7A8497', '#AEB8C9', '#D9DFEA', '#F7F9FC'],
  gold: ['#6E4500', '#A87200', '#E2AA12', '#FFD54F', '#FFF4C2'],
  sapphire: ['#04164F', '#0A2C8C', '#1550C8', '#4F8BF0', '#B9D4FF'],
  ruby: ['#4A0016', '#8A0326', '#C8103E', '#F0476F', '#FFC2D1'],
  emerald: ['#023A24', '#06623C', '#0F9A5E', '#45D08F', '#BDF6DA'],
  amethyst: ['#3A1A72', '#5B2FA6', '#8352D6', '#B08AF0', '#E6D6FF'],
  diamond: ['#5F8FA8', '#9CC8DC', '#CFEFFA', '#EAF9FF', '#FFFFFF'],
} satisfies Record<string, Shades>;

/** What each league's badge is, for its label. */
export const GEM_NAMES = ['bronze medal', 'silver medal', 'gold medal', 'sapphire', 'ruby', 'emerald', 'amethyst', 'pearl', 'obsidian', 'diamond'] as const;

/**
 * The gems go live with Apex Wrapped (owner, 2026-12-12: "the gem badges should be updated at
 * the badges of the connect page when Apex wrapped is live on Dec 16"). Until then the live app
 * keeps the old emoji badges; a pull request's preview shows the gems at once.
 */
export const GEMS_LIVE_FROM = new Date(2026, 11, 16).getTime();
export const gemsLive = (now: number, preview = false) => preview || now >= GEMS_LIVE_FROM;

/** The badges the live app showed before the gems (until Dec 16). */
export const OLD_LEAGUE_EMOJI = ['🥉', '🥈', '🥇', '💙', '❤️', '💚', '💜', '🤍', '🖤', '💎'] as const;

const cache = new Map<number, GemShape[]>();

/** The badge of a league (0 Bronze … 9 Diamond); out-of-range tiers are clamped. */
export function leagueGem(tier: number): GemShape[] {
  const t = Math.max(0, Math.min(GEM_NAMES.length - 1, Math.round(Number.isFinite(tier) ? tier : 0)));
  const hit = cache.get(t);
  if (hit) return hit;
  const shapes = ((): GemShape[] => {
    switch (t) {
      case 0: return medal(SHADES.bronze);
      case 1: return medal(SHADES.silver);
      case 2: return medal(SHADES.gold);
      case 3: return brilliant(SHADES.sapphire, () => [34, 44]);
      case 4: return brilliant(SHADES.ruby, (a) => {
        // A cushion: a rounded square (superellipse).
        const n = 3.2;
        const c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a));
        const r = 42 / Math.pow(Math.pow(c, n) + Math.pow(s, n), 1 / n);
        return [r, r];
      });
      case 5: return emeraldCut(SHADES.emerald);
      case 6: return amethystCluster(SHADES.amethyst);
      case 7: return pearl();
      case 8: return obsidianShard();
      default: return diamondProfile(SHADES.diamond);
    }
  })();
  cache.set(t, shapes);
  return shapes;
}

const esc = (s: string) => s.replace(/[^#A-Za-z0-9.]/g, '');

/** The badge as SVG text (for drawing on a canvas). `id` keeps gradient names unique. */
export function leagueGemSvg(tier: number, size: number, id = 'gem'): string {
  const prefix = id.replace(/[^A-Za-z0-9]/g, '') || 'gem';
  const defs: string[] = [];
  const body = leagueGem(tier).map((shape, i) => {
    const opacity = shape.opacity === undefined ? '' : ` fill-opacity="${shape.opacity}"`;
    if (shape.kind === 'circle') {
      let fill = esc(shape.fill);
      if (shape.gradient) {
        const g = shape.gradient;
        const stops = g.stops.map(([o, c]) => `<stop offset="${o}" stop-color="${esc(c)}"/>`).join('');
        const gid = `${prefix}g${i}`;
        defs.push(g.kind === 'radial'
          ? `<radialGradient id="${gid}" cx="${g.cx}" cy="${g.cy}" r="${g.r}">${stops}</radialGradient>`
          : `<linearGradient id="${gid}" x1="${g.x1}" y1="${g.y1}" x2="${g.x2}" y2="${g.y2}">${stops}</linearGradient>`);
        fill = `url(#${gid})`;
      }
      return `<circle cx="${shape.cx}" cy="${shape.cy}" r="${shape.r}" fill="${fill}"${opacity}/>`;
    }
    const stroke = shape.stroke ? ` stroke="${esc(shape.stroke)}" stroke-opacity="0.3" stroke-width="0.6" stroke-linejoin="round"` : '';
    return `<polygon points="${shape.points.join(' ')}" fill="${esc(shape.fill)}"${opacity}${stroke}/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">${defs.length ? `<defs>${defs.join('')}</defs>` : ''}${body}</svg>`;
}
