// Crop chosen slides (rendered by render.ps1 and read by ocr.ps1) to their picture plus the
// short labels around it, and write an OCR file in crop coordinates for draft.mjs.
// Usage: node scripts/gross-atlas/figures/prep-slides.mjs <deck-dir> <out.json> <slide> [<slide> …]
// <deck-dir> holds s<N>.png, shapes.json and, beside it, <deck-dir>-ocr.json.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const [deckDir, outFile, ...slides] = process.argv.slice(2);
const read = (file) => JSON.parse(readFileSync(file, 'utf8').replace(/^﻿/, ''));
const shapes = read(path.join(deckDir, 'shapes.json'));
const ocr = read(`${deckDir}-ocr.json`);
const cropDir = path.resolve(path.dirname(outFile), 'crops');
mkdirSync(cropDir, { recursive: true });

const out = [];
const jobs = [];
for (const n of slides.map(Number)) {
  const slide = shapes[n - 1];
  const page = ocr[n - 1];
  const pics = slide.pictures.length ? slide.pictures : [[0, 0, slide.width, slide.height]];
  let [x1, y1, x2, y2] = [Math.min(...pics.map((p) => p[0])), Math.min(...pics.map((p) => p[1])), Math.max(...pics.map((p) => p[0] + p[2])), Math.max(...pics.map((p) => p[1] + p[3]))];
  // Labels sit on or just around the picture; titles and bullet text are longer or farther away.
  const mx = (x2 - x1) * 0.18, my = (y2 - y1) * 0.12;
  const labels = page.lines.filter((l) => l.text.split(/\s+/).length <= 6
    && l.x + l.w > x1 - mx && l.x < x2 + mx && l.y + l.h > y1 - my && l.y < y2 + my);
  for (const l of labels) { x1 = Math.min(x1, l.x); y1 = Math.min(y1, l.y); x2 = Math.max(x2, l.x + l.w); y2 = Math.max(y2, l.y + l.h); }
  const crop = [Math.max(0, x1 - 10), Math.max(0, y1 - 10)];
  crop.push(Math.min(slide.width, x2 + 10) - crop[0], Math.min(slide.height, y2 + 10) - crop[1]);
  const file = path.join(cropDir, `${path.basename(deckDir)}-s${n}.jpg`);
  jobs.push({ src: path.resolve(deckDir, `s${n}.png`), out: file, crop, maxSide: 4000, check: false, spots: [] });
  out.push({ path: file, slide: n, deck: path.basename(deckDir), width: crop[2], height: crop[3],
    lines: labels.map((l) => ({ ...l, x: l.x - crop[0], y: l.y - crop[1] })) });
}
writeFileSync(path.join(cropDir, 'jobs.json'), JSON.stringify(jobs));
execFileSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.resolve('scripts/gross-atlas/figures/draw.ps1'), '-Jobs', path.join(cropDir, 'jobs.json')], { stdio: 'inherit' });
writeFileSync(outFile, JSON.stringify(out));
console.log(out.map((o, i) => `${i + 1}: ${o.deck} s${o.slide} ${o.width}x${o.height}, ${o.lines.length} labels`).join('\n'));
