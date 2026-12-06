// Draft the pins of practical figures from Windows OCR (ocr.ps1), then draw check images.
// Usage: node scripts/gross-atlas/figures/draft.mjs <ocr.json> <out-dir> <index> [<index> …]
// (indexes are 1-based positions in the OCR file). Writes <out-dir>/drafts.json and
// <out-dir>/check/<index>.jpg. The drafts are only a start: every label and pin is checked
// by eye and corrected in specs.json before build.mjs uses it.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const [ocrFile, outDir, ...picks] = process.argv.slice(2);
const ocr = JSON.parse(readFileSync(ocrFile, 'utf8').replace(/^﻿/, ''));
mkdirSync(path.join(outDir, 'check'), { recursive: true });

/** Join OCR lines that are one label printed on two lines (stacked, left-aligned or centred). */
function labels(lines) {
  const kept = lines.filter((line) => (line.text.match(/[A-Za-z]/g) ?? []).length >= 3);
  const groups = [];
  for (const line of [...kept].sort((a, b) => a.y - b.y)) {
    const group = groups.find((g) => {
      const last = g.at(-1);
      const gap = line.y - (last.y + last.h);
      const sameColumn = Math.abs(line.x - last.x) < last.h * 1.5 || Math.abs((line.x + line.w / 2) - (last.x + last.w / 2)) < last.h * 1.5;
      return gap >= -2 && gap < Math.max(last.h, line.h) * 0.6 && sameColumn;
    });
    if (group) group.push(line); else groups.push([line]);
  }
  return groups.map((group) => {
    const x = Math.min(...group.map((l) => l.x)), y = Math.min(...group.map((l) => l.y));
    const x2 = Math.max(...group.map((l) => l.x + l.w)), y2 = Math.max(...group.map((l) => l.y + l.h));
    return { text: group.map((l) => l.text).join(' '), box: [x, y, x2 - x, y2 - y], lines: group.map((l) => ({ text: l.text, box: [l.x, l.y, l.w, l.h] })) };
  });
}

/** Leader lines start on the side of the label that faces the picture. */
function pinFor([x, y, w, h], width, height) {
  if (x + w < width * 0.5) return [x + w + 4, y + h / 2];
  if (x > width * 0.5) return [x - 4, y + h / 2];
  return y < height / 2 ? [x + w / 2, y + h + 4] : [x + w / 2, y - 4];
}

const drafts = [];
const jobs = [];
for (const pick of picks) {
  const image = ocr[Number(pick) - 1];
  image.path = image.path?.value ?? image.path;
  const spots = labels(image.lines).map((label, i) => ({ n: i + 1, text: label.text, box: label.box, lines: label.lines, pin: pinFor(label.box, image.width, image.height).map(Math.round) }));
  drafts.push({ index: Number(pick), src: image.path, width: image.width, height: image.height, spots });
  jobs.push({ src: image.path, out: path.resolve(outDir, 'check', `${pick}.jpg`), crop: null, maxSide: 1000, check: true, spots });
}
writeFileSync(path.join(outDir, 'drafts.json'), `${JSON.stringify(drafts, null, 1)}\n`);
writeFileSync(path.join(outDir, 'jobs.json'), JSON.stringify(jobs));
execFileSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.resolve('scripts/gross-atlas/figures/draw.ps1'), '-Jobs', path.resolve(outDir, 'jobs.json')], { stdio: 'inherit' });
for (const draft of drafts) console.log(`#${draft.index} ${draft.width}x${draft.height}: ${draft.spots.map((s) => `${s.n}=${s.text}`).join(' | ')}`);
