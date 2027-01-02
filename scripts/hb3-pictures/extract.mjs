// Pulls every picture out of HB3 lecture decks, with the slide (or page) it is on, so each one can be
// looked at and placed in a lesson with its own note (as HB2's build-deck-pictures.mjs did).
// Usage: node scripts/hb3-pictures/extract.mjs <out folder> <deck id>=<deck file> [...]
// Writes <out>/<deck id>/s<slide>-<n>.<ext> and <out>/<deck id>/list.tsv (file, slide, width, height, bytes).
// Pictures smaller than 140 px or 6 KB (logos, bullets) and repeats of the same bytes (a logo on every
// slide) are skipped. PDFs go through pdfimages; PowerPoint files are read from ppt/media via each slide's
// relationships. The decks are only read, never changed.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { basename, extname, join } from 'node:path';

const [out, ...decks] = process.argv.slice(2);
const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { maxBuffer: 1 << 30, ...opts });

function size(buf) {
  if (buf[0] === 0x89 && buf[1] === 0x50) return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const m = buf[i + 1];
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)];
      i += 2 + buf.readUInt16BE(i + 2);
    }
  }
  if (buf.toString('ascii', 0, 2) === 'BM') return [buf.readInt32LE(18), Math.abs(buf.readInt32LE(22))];
  if (buf.toString('ascii', 0, 3) === 'GIF') return [buf.readUInt16LE(6), buf.readUInt16LE(8)];
  return [0, 0];
}

for (const spec of decks) {
  const at = spec.indexOf('=');
  const id = spec.slice(0, at), file = spec.slice(at + 1);
  const dir = join(out, id);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const seen = new Set();
  const rows = [];
  const keep = (buf, slide, ext) => {
    const [w, h] = size(buf);
    const hash = createHash('sha1').update(buf).digest('hex');
    if (seen.has(hash)) return;
    seen.add(hash);
    if (buf.length < 6000 || (w && Math.max(w, h) < 140)) return;
    const n = rows.filter((r) => r[1] === slide).length + 1;
    const name = `s${slide}-${n}${ext}`;
    writeFileSync(join(dir, name), buf);
    rows.push([name, slide, w, h, buf.length]);
  };
  if (extname(file).toLowerCase() === '.pdf') {
    const tmp = join(dir, '_raw');
    mkdirSync(tmp);
    run('pdfimages', ['-all', '-p', file, join(tmp, 'p')]);
    for (const n of readdirSync(tmp).sort()) {
      const m = n.match(/^p-(\d+)-\d+\.(\w+)$/);
      if (!m || !['png', 'jpg', 'jpeg'].includes(m[2])) continue;
      keep(readFileSync(join(tmp, n)), +m[1], m[2] === 'png' ? '.png' : '.jpg');
    }
    rmSync(tmp, { recursive: true, force: true });
  } else {
    const names = run('unzip', ['-Z1', file]).toString().split(/\r?\n/);
    const slides = names.filter((n) => /^ppt\/slides\/slide\d+\.xml$/.test(n)).map((n) => +n.match(/(\d+)\.xml$/)[1]).sort((a, b) => a - b);
    for (const s of slides) {
      let rels = '';
      try { rels = run('unzip', ['-p', file, `ppt/slides/_rels/slide${s}.xml.rels`]).toString(); } catch { continue; }
      const xml = run('unzip', ['-p', file, `ppt/slides/slide${s}.xml`]).toString();
      const used = new Set([...xml.matchAll(/r:(?:embed|link)="([^"]+)"/g)].map((m) => m[1]));
      for (const m of rels.matchAll(/<Relationship [^>]*Id="([^"]+)"[^>]*Target="\.\.\/media\/([^"]+)"/g)) {
        if (!used.has(m[1])) continue;
        const ext = extname(m[2]).toLowerCase();
        if (!['.png', '.jpg', '.jpeg', '.gif', '.bmp'].includes(ext)) continue;
        keep(run('unzip', ['-p', file, `ppt/media/${m[2]}`]), s, ext === '.jpeg' ? '.jpg' : ext);
      }
    }
  }
  writeFileSync(join(dir, 'list.tsv'), rows.map((r) => r.join('\t')).join('\n') + '\n');
  console.log(`${id}: ${rows.length} pictures from ${basename(file)}`);
}
