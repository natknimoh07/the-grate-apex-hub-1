// "I WON": the picture shared from a battle's results (owner, 2026-12-27). Web only, drawn on a canvas
// like the other share cards (lib/share-card.ts sends it).
import { Platform } from 'react-native';

import type { WinCard } from '@/data/battle-win-rules';
import { LIVE_SITE_LABEL } from '@/lib/live-site';

const S = 1080;
const FONT = '"IBM Plex Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const GOLD = '#FDC00A';
const MUTED = '#A9BCF0';

/** A picture from another address: without its permission to be drawn, initials are used instead. */
function face(src: string | null): Promise<HTMLImageElement | null> {
  if (!src) return Promise.resolve(null);
  return new Promise((resolve) => {
    const image = new Image();
    const timer = setTimeout(() => resolve(null), 6_000);
    const done = (value: HTMLImageElement | null) => { clearTimeout(timer); resolve(value); };
    if (!src.startsWith('data:')) image.crossOrigin = 'anonymous';
    image.onload = () => done(image);
    image.onerror = () => done(null);
    image.src = src;
  });
}

export async function drawWinPicture(card: WinCard, pictures: readonly (string | null)[]): Promise<Blob | null> {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const [images] = await Promise.all([Promise.all(pictures.map(face)), document.fonts?.ready.catch(() => undefined)]);

  const glow = ctx.createRadialGradient(S / 2, 330, 40, S / 2, 420, 760);
  glow.addColorStop(0, '#1B2C7A');
  glow.addColorStop(1, '#050B24');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, S, S);
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 10;
  ctx.strokeRect(24, 24, S - 48, S - 48);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  /** One centred line, made smaller until it fits. */
  const words = (text: string, x: number, y: number, size: number, color: string, weight = 700, width = S - 140) => {
    let fit = size;
    do ctx.font = `${weight} ${fit}px ${FONT}`; while (ctx.measureText(text).width > width && (fit -= 2) > 18);
    ctx.fillStyle = color;
    ctx.fillText(text, x, y, width);
  };

  words('GRATE APEX · XP BATTLE', S / 2, 120, 34, GOLD);
  words(card.headline, S / 2, 270, 140, '#FFFFFF', 900);

  const sides = card.sides.length;
  const middle = sides === 2 ? [290, 790] : [200, 540, 880];
  let at = 0;
  card.sides.forEach((side, i) => {
    const several = side.names.length > 1;
    const r = several || sides > 2 ? 78 : 110;
    side.names.forEach((name, j) => {
      const x = middle[i] + (several ? (j ? r + 8 : -r - 8) : 0);
      const y = 450;
      const image = images[at];
      at += 1;
      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = '#1436B8';
      ctx.fill();
      ctx.clip();
      if (image) {
        const part = Math.min(image.naturalWidth, image.naturalHeight);
        ctx.drawImage(image, (image.naturalWidth - part) / 2, (image.naturalHeight - part) / 2, part, part, x - r, y - r, r * 2, r * 2);
      } else words(name.replace('@', '').slice(0, 1).toUpperCase(), x, y + r * 0.36, r, '#FFFFFF', 800);
      ctx.restore();
      ctx.beginPath();
      ctx.arc(x, y, r + 5, 0, Math.PI * 2);
      ctx.strokeStyle = i === 0 ? GOLD : '#5B6BA8';
      ctx.lineWidth = i === 0 ? 10 : 5;
      ctx.stroke();
    });
    const width = sides === 2 ? 440 : 300;
    words(side.names.join(' and '), middle[i], 625, 36, '#FFFFFF', 700, width);
    words(side.score, middle[i], 745, 108, i === 0 ? GOLD : MUTED, 900, width);
  });
  if (sides === 2) words('VS', S / 2, 465, 54, MUTED, 900);

  words(card.course, S / 2, 830, 36, MUTED, 600);
  if (card.brag) words(card.brag, S / 2, 885, 36, GOLD, 700);
  words(card.dare, S / 2, 960, 46, '#FFFFFF', 800);
  words(LIVE_SITE_LABEL, S / 2, 1016, 28, MUTED, 600);
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}
