const fs = require('fs');
const path = require('path');
const JSZip = require('jszip');

// The Anatomy lectures sit unpacked in content/Anatomy-20261003T001157Z-1-002/. The Drive download zip they came
// in was deleted on 2026-12-19 (every file in it was already in this folder), so this reads the files directly.
// Paths below are relative to that folder, exactly as they were inside the zip.
const ROOT = path.join(__dirname, '..', 'content', 'Anatomy-20261003T001157Z-1-002');

async function extractPptx(member, outFile) {
  const file = path.join(ROOT, member);
  if (!fs.existsSync(file)) { console.log('File not found:', member); return; }
  const innerZip = await JSZip.loadAsync(fs.readFileSync(file));
  const slideFiles = Object.keys(innerZip.files).filter(f => f.match(/ppt\/slides\/slide\d+\.xml$/));
  slideFiles.sort((a, b) => {
    const na = parseInt(a.match(/\d+/)[0]);
    const nb = parseInt(b.match(/\d+/)[0]);
    return na - nb;
  });
  let out = '';
  for (const sf of slideFiles) {
    const xml = await innerZip.file(sf).async('string');
    const texts = [];
    let m;
    const re = /<a:t>([\s\S]*?)<\/a:t>/g;
    while ((m = re.exec(xml))) {
      const t = m[1]
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .trim();
      if (t) texts.push(t);
    }
    const num = sf.match(/slide(\d+)/)[1];
    if (texts.length) out += 'SLIDE ' + num + ': ' + texts.join(' | ') + '\n';
    else out += 'SLIDE ' + num + ': [image-only]\n';
  }
  fs.writeFileSync(outFile, out);
  console.log('Wrote', outFile, '(' + slideFiles.length + ' slides)');
}

// Every file under ROOT, as a path relative to ROOT with forward slashes (the same shape as a zip member).
function listFiles(dir) {
  const found = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...listFiles(full));
    else found.push(path.relative(ROOT, full).split(path.sep).join('/'));
  }
  return found;
}

(async () => {
  await extractPptx('Anatomy/Gross/Cardiovascular/Cardiovascular System Gross 1.pptx', 'cvs-gross-1.txt');
  // Also list ALL slide/PDF files in the folder for reference (the file keeps its old name, anatomy-zip-files.txt)
  const allFiles = listFiles(ROOT)
    .filter(f => f.endsWith('.pptx') || f.endsWith('.ppt') || f.endsWith('.pptm') || f.endsWith('.pdf'))
    .sort();
  fs.writeFileSync('anatomy-zip-files.txt', allFiles.join('\n'));
  console.log('All slide/pdf files:', allFiles.length);
})().catch(e => { console.error(e); process.exit(1); });
