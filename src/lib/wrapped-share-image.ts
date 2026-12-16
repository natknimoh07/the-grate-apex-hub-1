// The Apex Wrapped share picture (owner, 2026-12-12: "generate a cool image for the Apex
// wrapped shared"): a phone-story-sized poster (1080 × 1920) with an aurora sky, shattered
// glass light, the GrAte Apex logo, the year in big outlined numbers, the learner's
// highlights on glass tiles and their league's gem. What goes on it is decided by
// data/wrapped-picture-rules.ts; this file only draws it, on a canvas (web only).
import { Platform } from 'react-native';

import { leagueGemSvg } from '@/data/league-gem-rules';
import type { WrappedPicture } from '@/data/wrapped-picture-rules';
import { LIVE_SITE_LABEL } from '@/lib/live-site';

const W = 1080;
const H = 1920;
const PAD = 72;
const FONT = '"IBM Plex Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const LOGO = '/icons/grateapex-512-v2.png';
const GOLD = '#F5B800';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

/** The same "random" sky for the same Wrapped. */
function seeded(seed: string) {
  let state = 2166136261;
  for (const char of seed) state = Math.imul(state ^ char.charCodeAt(0), 16777619) >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Sets the largest font (from `size` down) that fits `text` in `width`. */
function fit(ctx: CanvasRenderingContext2D, text: string, weight: number, size: number, width: number, min = 22) {
  let s = size;
  ctx.font = `${weight} ${s}px ${FONT}`;
  while (s > min && ctx.measureText(text).width > width) {
    s -= 2;
    ctx.font = `${weight} ${s}px ${FONT}`;
  }
  return s;
}

/** A frosted glass panel. */
function glass(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, tint = 'rgba(255,255,255,0.08)') {
  ctx.save();
  roundRect(ctx, x, y, w, h, 32);
  ctx.fillStyle = tint;
  ctx.fill();
  const edge = ctx.createLinearGradient(x, y, x + w, y + h);
  edge.addColorStop(0, 'rgba(255,255,255,0.45)');
  edge.addColorStop(0.5, 'rgba(255,255,255,0.08)');
  edge.addColorStop(1, 'rgba(255,255,255,0.3)');
  ctx.strokeStyle = edge;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function sky(ctx: CanvasRenderingContext2D, random: () => number) {
  ctx.fillStyle = '#050816';
  ctx.fillRect(0, 0, W, H);
  // Aurora: soft glows of light that blend into each other.
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const glows: [number, number, number, string][] = [
    [160, 260, 620, '34,211,238'],
    [980, 520, 700, '139,92,246'],
    [520, 1080, 760, '20,54,184'],
    [120, 1500, 600, '236,72,153'],
    [980, 1720, 620, '245,184,0'],
  ];
  for (const [x, y, r, rgb] of glows) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${rgb},0.55)`);
    g.addColorStop(0.5, `rgba(${rgb},0.18)`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
  // Curtains of light across the sky.
  ctx.filter = 'blur(28px)';
  const ribbons: [number, string][] = [[420, '34,211,238'], [760, '167,139,250'], [1260, '52,211,153']];
  for (const [y, rgb] of ribbons) {
    const band = ctx.createLinearGradient(0, y - 120, 0, y + 120);
    band.addColorStop(0, `rgba(${rgb},0)`);
    band.addColorStop(0.5, `rgba(${rgb},0.32)`);
    band.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = band;
    ctx.beginPath();
    ctx.moveTo(-60, y);
    ctx.bezierCurveTo(260, y - 220 + random() * 80, 700, y + 180 - random() * 80, W + 60, y - 60);
    ctx.lineTo(W + 60, y + 40);
    ctx.bezierCurveTo(720, y + 260, 280, y - 80, -60, y + 110);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  // Stars.
  for (let i = 0; i < 170; i += 1) {
    const r = random() < 0.08 ? 2.6 : 1 + random() * 1.2;
    ctx.fillStyle = `rgba(255,255,255,${0.25 + random() * 0.6})`;
    ctx.beginPath();
    ctx.arc(random() * W, random() * H, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Light breaking through glass: cracks from two points of impact and a few bright shards. */
function shatter(ctx: CanvasRenderingContext2D, random: () => number) {
  ctx.save();
  const hits: [number, number][] = [[W - 150, 250], [110, 1180]];
  for (const [hx, hy] of hits) {
    const rays = 16;
    const ends: [number, number][] = [];
    for (let i = 0; i < rays; i += 1) {
      const a = (i / rays) * Math.PI * 2 + random() * 0.3;
      const len = 260 + random() * 420;
      ends.push([hx + Math.cos(a) * len, hy + Math.sin(a) * len]);
      ctx.strokeStyle = `rgba(255,255,255,${0.12 + random() * 0.12})`;
      ctx.lineWidth = 1 + random() * 1.5;
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      // A crack zigzags a little on its way out.
      const steps = 4;
      for (let s = 1; s <= steps; s += 1) {
        const t = s / steps;
        ctx.lineTo(hx + Math.cos(a) * len * t + (random() - 0.5) * 18, hy + Math.sin(a) * len * t + (random() - 0.5) * 18);
      }
      ctx.stroke();
    }
    // Rings of cracks around the impact.
    for (const ring of [0.25, 0.5]) {
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ends.forEach(([ex, ey], i) => {
        const x = hx + (ex - hx) * ring;
        const y = hy + (ey - hy) * ring;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.stroke();
    }
    // Shards catching the light.
    for (let i = 0; i < 6; i += 1) {
      const [ax, ay] = ends[Math.floor(random() * ends.length)];
      const [bx, by] = ends[Math.floor(random() * ends.length)];
      ctx.fillStyle = `rgba(255,255,255,${0.03 + random() * 0.05})`;
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(hx + (ax - hx) * 0.5, hy + (ay - hy) * 0.5);
      ctx.lineTo(hx + (bx - hx) * 0.45, hy + (by - hy) * 0.45);
      ctx.closePath();
      ctx.fill();
    }
    const flare = ctx.createRadialGradient(hx, hy, 0, hx, hy, 90);
    flare.addColorStop(0, 'rgba(255,255,255,0.55)');
    flare.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = flare;
    ctx.fillRect(hx - 90, hy - 90, 180, 180);
  }
  ctx.restore();
}

/** The picture, as a PNG (web only). */
export async function drawWrappedPicture(pic: WrappedPicture): Promise<Blob | null> {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  if (document.fonts?.ready) await document.fonts.ready.catch(() => undefined);
  const random = seeded(`${pic.year}:${pic.hero.value}:${pic.studyType ?? ''}`);

  sky(ctx, random);
  shatter(ctx, random);
  ctx.textBaseline = 'alphabetic';

  // Header: the logo and the name.
  const logo = await loadImage(LOGO);
  if (logo) {
    ctx.save();
    ctx.shadowColor = 'rgba(245,184,0,0.6)';
    ctx.shadowBlur = 30;
    roundRect(ctx, PAD, 80, 112, 112, 28);
    ctx.fillStyle = '#1436B8';
    ctx.fill();
    ctx.restore();
    ctx.save();
    roundRect(ctx, PAD, 80, 112, 112, 28);
    ctx.clip();
    ctx.drawImage(logo, PAD, 80, 112, 112);
    ctx.restore();
  }
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 50px ${FONT}`;
  ctx.fillText('GrAte Apex', PAD + 140, 138);
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.font = `italic 400 26px ${FONT}`;
  ctx.fillText('Reach the Apex of GrAteness', PAD + 142, 176);

  // Title: APEX WRAPPED, and the year in big outlined numbers.
  const titleGradient = ctx.createLinearGradient(PAD, 0, W - PAD, 0);
  titleGradient.addColorStop(0, '#FFE27A');
  titleGradient.addColorStop(0.45, '#FF7AC6');
  titleGradient.addColorStop(1, '#5EEBFF');
  ctx.save();
  ctx.fillStyle = titleGradient;
  ctx.shadowColor = 'rgba(255,122,198,0.55)';
  ctx.shadowBlur = 36;
  fit(ctx, 'APEX WRAPPED', 900, 118, W - PAD * 2);
  ctx.fillText('APEX WRAPPED', PAD, 340);
  ctx.restore();
  ctx.save();
  ctx.font = `900 250px ${FONT}`;
  ctx.lineWidth = 5;
  ctx.strokeStyle = GOLD;
  ctx.shadowColor = 'rgba(245,184,0,0.8)';
  ctx.shadowBlur = 24;
  ctx.strokeText(String(pic.year), PAD - 6, 570);
  ctx.restore();

  // The big number.
  const heroY = 610;
  const heroH = 270;
  glass(ctx, PAD, heroY, W - PAD * 2, heroH, 'rgba(255,255,255,0.09)');
  ctx.save();
  ctx.fillStyle = '#FFFFFF';
  ctx.shadowColor = 'rgba(94,235,255,0.9)';
  ctx.shadowBlur = 40;
  fit(ctx, pic.hero.value, 900, 170, W - PAD * 2 - 100, 80);
  ctx.fillText(pic.hero.value, PAD + 48, heroY + 170);
  ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  fit(ctx, pic.hero.label, 600, 44, W - PAD * 2 - 330);
  ctx.fillText(pic.hero.label, PAD + 52, heroY + 230);
  if (pic.hero.sub) {
    ctx.font = `800 38px ${FONT}`;
    const chipW = ctx.measureText(pic.hero.sub).width + 56;
    const chipX = W - PAD - 40 - chipW;
    roundRect(ctx, chipX, heroY + 186, chipW, 66, 33);
    ctx.fillStyle = GOLD;
    ctx.fill();
    ctx.fillStyle = '#1B1400';
    ctx.fillText(pic.hero.sub, chipX + 28, heroY + 232);
  }

  // The tiles, two to a row.
  const tilesTop = heroY + heroH + 30;
  const tilesRoom = 560;
  const rows = Math.ceil(pic.tiles.length / 2);
  const gap = 26;
  const tileW = (W - PAD * 2 - gap) / 2;
  const tileH = rows ? Math.min(200, (tilesRoom - (rows - 1) * gap) / rows) : 0;
  const accents = ['#5EEBFF', '#FF7AC6', '#FFE27A', '#A78BFA', '#34D399', '#FB923C'];
  pic.tiles.forEach((tile, i) => {
    const x = PAD + (i % 2) * (tileW + gap);
    const y = tilesTop + Math.floor(i / 2) * (tileH + gap);
    glass(ctx, x, y, tileW, tileH);
    ctx.fillStyle = accents[i % accents.length];
    roundRect(ctx, x + 32, y + 30, 46, 8, 4);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    fit(ctx, tile.label.toUpperCase(), 700, 26, tileW - 64);
    ctx.fillText(tile.label.toUpperCase(), x + 32, y + 76);
    ctx.fillStyle = '#FFFFFF';
    const size = fit(ctx, tile.value, 900, Math.min(82, tileH * 0.44), tileW - 64, 40);
    ctx.fillText(tile.value, x + 32, y + 76 + size + 4);
    const valueW = ctx.measureText(tile.value).width;
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    const unitSize = fit(ctx, tile.unit, 500, 28, Math.max(60, tileW - 80 - valueW), 18);
    if (valueW + 80 + ctx.measureText(tile.unit).width <= tileW) ctx.fillText(tile.unit, x + 44 + valueW, y + 76 + size + 4);
    else ctx.fillText(tile.unit, x + 32, y + 76 + size + unitSize + 12);
  });

  // The league's gem and the study type.
  const rowY = tilesTop + (rows ? rows * tileH + (rows - 1) * gap : 0) + 30;
  const rowH = Math.max(170, Math.min(230, H - 200 - rowY));
  glass(ctx, PAD, rowY, W - PAD * 2, rowH, 'rgba(255,255,255,0.07)');
  let textX = PAD + 44;
  if (pic.league) {
    const gemSize = rowH - 40;
    const gem = await loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(leagueGemSvg(pic.league.tier, gemSize * 2, 'share'))}`);
    if (gem) {
      ctx.save();
      ctx.shadowColor = 'rgba(255,255,255,0.35)';
      ctx.shadowBlur = 30;
      ctx.drawImage(gem, PAD + 28, rowY + 20, gemSize, gemSize);
      ctx.restore();
      textX = PAD + 48 + gemSize;
    }
  }
  const textW = W - PAD - 40 - textX;
  const lines: [string, string, number, number][] = [];
  if (pic.league) lines.push([`${pic.league.name} League`.toUpperCase(), '#FFE27A', 800, 40]);
  if (pic.league && pic.league.climbed > 1) lines.push([`Climbed ${pic.league.climbed} leagues`, '#5EEBFF', 700, 32]);
  if (pic.studyType) lines.push([`Study type: ${pic.studyType}`, '#FFFFFF', 700, 36]);
  if (pic.strongest) lines.push([`Strongest: ${pic.strongest}`, 'rgba(255,255,255,0.75)', 500, 30]);
  if (!lines.length) lines.push(['Another year closer to the Apex', '#FFFFFF', 700, 38]);
  const sizes = lines.map(([text, , weight, size]) => fit(ctx, text, weight, size, textW));
  const block = sizes.reduce((s, n) => s + n * 1.35, 0);
  let ty = rowY + (rowH - block) / 2;
  lines.forEach(([text, color, weight], i) => {
    ty += sizes[i] * 1.25;
    ctx.fillStyle = color;
    ctx.font = `${weight} ${sizes[i]}px ${FONT}`;
    ctx.fillText(text, textX, ty);
    ty += sizes[i] * 0.1;
  });

  // Footer.
  ctx.fillStyle = GOLD;
  fit(ctx, 'Get your own Apex Wrapped, free', 800, 42, W - PAD * 2);
  ctx.fillText('Get your own Apex Wrapped, free', PAD, H - 110);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `600 32px ${FONT}`;
  ctx.fillText(LIVE_SITE_LABEL, PAD, H - 62);

  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), 'image/png'));
}
