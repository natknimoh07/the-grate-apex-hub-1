// "Find it" on the 3D models: which parts can be asked, with three other parts of the same model that
// can really be seen and tapped at the same time (tried here in a browser, part by part).
// A part is asked only in a topic whose lessons name it; its explanation is a sentence of that lesson.
//   node --import ./tests/register.mjs scripts/drill-models/finds.mjs   → src/data/anatomy-drills/finds.ts
import fs from 'node:fs';
import http from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const { DRILL_SCENES } = await import('@/data/anatomy-drills/scenes');
const { DRILL_VISUALS } = await import('@/data/anatomy-drills/visuals');
const { builtTopics } = await import('@/data/topics');
const { stripMarks } = await import('@/data/lesson-marks');

const ROOT = path.resolve(import.meta.dirname, '../..');
// Scenes a topic uses beyond those of its drills.
const EXTRA = { 'general-anatomy': ['skull', 'thorax'], 'upper-limb': ['shoulder-back'], 'head-and-neck': ['skull', 'tears'], neuroanatomy: ['brain-areas'], 'respiratory-system-gross': ['larynx'] };
// Names that say too little to be asked, or that cover another part of the same model.
const NOT_ASKED = /\bother\b|^heart$|^rib$|^vertebra|\bbones?$|region|^lumbar vert/i;

const norm = (text) => stripMarks(String(text ?? '')).toLowerCase().normalize('NFKD').replace(/[̀-ͯ’']/g, '').replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').replace(/([a-z]{3,})s\b/g, '$1').trim();
const sentencesOf = (chunk) => [...(chunk.teach ?? []), ...(chunk.paragraphs ?? []), ...(chunk.keyPoints ?? [])]
  .flatMap((text) => stripMarks(text).split(/\n+/))
  .flatMap((line) => line.replace(/^\s*(?:[-•]|\d+\.)\s+/, '').split(/(?<=[.!?])\s+(?=[A-Z])/))
  .map((line) => line.trim())
  .filter((line) => line.length >= 40 && line.length <= 230 && /[.!]$/.test(line) && /^[A-Z][a-z]/.test(line) && !/[a-z)] (The|A) /.test(line) && !/^(why|organ|coats|laterally|posterior|anterior|inside|unpaired branches|below this|above this|in front, it)\b/i.test(line) && !/^(this|it|they|these|its|he|she|that|those|both|here|so|but|and|then)\b/i.test(line) && !/slide|picture|figure/i.test(line));

/** The lesson that says most about a part, and its clearest sentence naming it. */
function lessonFor(topic, name) {
  const key = norm(name);
  let best = null;
  for (const lesson of topic.lessons) {
    let count = 0;
    let line = null;
    for (const chunk of lesson.chunks) {
      const text = ` ${norm([chunk.title, ...(chunk.teach ?? []), ...(chunk.paragraphs ?? []), ...(chunk.keyPoints ?? []), ...(chunk.terms ?? []).map((term) => `${term.term} ${term.meaning}`)].join(' . '))} `;
      count += text.split(` ${key} `).length - 1;
      for (const sentence of sentencesOf(chunk)) {
        const at = ` ${norm(sentence)} `.indexOf(` ${key} `);
        if (at < 0) continue;
        const score = at + sentence.length / 4;
        if (!line || score < line.score) line = { score, sentence };
      }
    }
    if (count && (!best || (line ? 1 : 0) > (best.line ? 1 : 0) || (Boolean(line) === Boolean(best.line) && count > best.count))) best = { lessonId: lesson.id, count, line: line?.sentence ?? '' };
  }
  return best;
}

const server = http.createServer((request, response) => {
  const file = path.join(ROOT, 'public', decodeURIComponent(request.url.split('?')[0]));
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) return response.writeHead(404).end();
  response.writeHead(200, { 'content-type': file.endsWith('.html') ? 'text/html' : file.endsWith('.js') ? 'text/javascript' : 'application/octet-stream' });
  fs.createReadStream(file).pipe(response);
});
await new Promise((done) => server.listen(0, done));

// What each topic could ask, scene by scene.
const wanted = new Map(); // scene → [{ topicId, ref, name, lessonId, line }]
for (const { topic } of builtTopics) {
  const visuals = DRILL_VISUALS[topic.id];
  if (!visuals) continue;
  const scenes = new Set([...Object.values(visuals).flatMap((group) => Object.values(group)).map((visual) => visual.scene).filter(Boolean), ...(EXTRA[topic.id] ?? [])]);
  const seen = new Set();
  for (const scene of scenes) {
    for (const [ref, name] of Object.entries(DRILL_SCENES[scene].parts)) {
      if (NOT_ASKED.test(name) || seen.has(norm(name))) continue;
      const lesson = lessonFor(topic, name);
      if (!lesson) continue;
      seen.add(norm(name));
      wanted.set(scene, [...(wanted.get(scene) ?? []), { topicId: topic.id, ref, name, ...lesson }]);
    }
  }
}

const browser = await chromium.launch();
// The size of a phone's picture: what can be tapped there can be tapped anywhere.
const context = await browser.newContext({ viewport: { width: 340, height: 270 }, reducedMotion: 'reduce' });
const found = {};
const dropped = [];
const queue = [...wanted.entries()];
await Promise.all([0, 1, 2, 3].map(async () => {
  const page = await context.newPage();
  while (queue.length) {
    const [scene, items] = queue.shift();
    await page.goto(`http://localhost:${server.address().port}/sim3d/drill.html?still=1&scene=${scene}`);
    await page.waitForFunction(() => window.__drill, null, { timeout: 40000 });
    const results = await page.evaluate(async ({ asked, names, bad }) => {
      const { THREE, parts, camera, renderer, scene: world } = window.__drill;
      const notAsked = new RegExp(bad, 'i');
      renderer.setAnimationLoop(null); // only the quick pictures below are needed
      const W = 170, H = 135; // half the picture's size
      const target = new THREE.WebGLRenderTarget(W, H);
      const pixels = new Uint8Array(W * H * 4);
      /** How many pixels of each part a finger could land on (half-size pixels, so 24 is about 10 × 10). */
      const tappable = (keys) => {
        const before = Object.values(parts).map((part) => [part.mesh, part.mesh.material, part.mesh.visible]);
        for (const part of Object.values(parts)) part.mesh.visible = false;
        keys.forEach((key, i) => { parts[key].mesh.visible = true; parts[key].mesh.material = new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(i === 0 ? 1 : 0, i === 1 || i === 3 ? 1 : 0, i === 2 || i === 3 ? 1 : 0), side: THREE.DoubleSide, toneMapped: false }); });
        renderer.setRenderTarget(target);
        renderer.clear();
        renderer.render(world, camera);
        renderer.readRenderTargetPixels(target, 0, 0, W, H, pixels);
        renderer.setRenderTarget(null);
        for (const [mesh, material, visible] of before) { mesh.material = material; mesh.visible = visible; }
        const count = Object.fromEntries(keys.map((key) => [key, 0]));
        for (let i = 0; i < pixels.length; i += 4) {
          const r = pixels[i] > 128, g = pixels[i + 1] > 128, b = pixels[i + 2] > 128;
          const at = r ? 0 : g && b ? 3 : g ? 1 : b ? 2 : -1;
          if (at >= 0) count[keys[at]]++;
        }
        return count;
      };
      const out = [];
      for (const ref of asked) {
        const here = parts[ref].label;
        const others = Object.keys(names).filter((key) => key !== ref && names[key] !== names[ref] && parts[key] && !notAsked.test(names[key])).sort((a, b) => parts[a].label.distanceTo(here) - parts[b].label.distanceTo(here));
        const chosen = others.slice(0, 3);
        let next = 3;
        let ok = false;
        for (let tries = 0; tries < 9 && chosen.length === 3; tries++) {
          postMessage({ type: 'grateapex-drill', tap: [ref, ...chosen], quiet: true, view: { focus: [ref, ...chosen], zoom: 0.85 } }, location.origin);
          await new Promise((done) => setTimeout(done, 5)); // the page has now moved its camera
          camera.updateMatrixWorld();
          const seen = tappable([ref, ...chosen]);
          if ((seen[ref] || 0) < 24) break; // the part itself is hidden or too small
          const hidden = chosen.findIndex((key) => (seen[key] || 0) < 24);
          if (hidden < 0) { ok = true; break; }
          if (next >= others.length) break;
          chosen[hidden] = others[next++];
        }
        // Something close in front of it can hide the part: try it with parts further away.
        out.push(ok ? chosen : null);
      }
      return out;
    }, { asked: items.map((item) => item.ref), names: DRILL_SCENES[scene].parts, bad: NOT_ASKED.source });
    items.forEach((item, i) => {
      if (results[i]) (found[item.topicId] ??= []).push({ scene, item, wrong: results[i] });
      else dropped.push(`${item.topicId} ${scene}.${item.ref}`);
    });
  }
}));
await browser.close();
server.close();

const q = (value) => JSON.stringify(value);
const topics = Object.keys(DRILL_VISUALS).filter((id) => found[id]);
const lines = topics.map((id) => {
  const rows = found[id].sort((a, b) => (a.scene + a.item.ref < b.scene + b.item.ref ? -1 : 1)).map(({ scene, item, wrong }) => `    [${q(scene)}, ${q([item.ref, ...wrong])}, ${q(item.lessonId)}, ${q(item.line)}],`);
  return `  ${q(id)}: [\n${rows.join('\n')}\n  ],`;
});
fs.writeFileSync(path.join(ROOT, 'src/data/anatomy-drills/finds.ts'), `// GENERATED by scripts/drill-models/finds.mjs — do not edit by hand.
// "Find it" on the 3D models, by topic: the scene, the part to find with three others that can be seen
// and tapped at the same time, the lesson that teaches it, and that lesson's own sentence about it
// ('' when it has no sentence that stands on its own).
export type ModelFind = readonly [scene: string, refs: readonly string[], lessonId: string, line: string];

export const MODEL_FINDS: Readonly<Record<string, readonly ModelFind[]>> = {
${lines.join('\n')}
};
`);
console.log(topics.map((id) => `${id}: ${found[id].length}`).join('\n'));
console.log(`left out (hidden or too small): ${dropped.length}\n${dropped.join(', ')}`);
