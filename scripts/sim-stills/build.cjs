// Still pictures of the simulations' 3D organs, for phones and while the 3D model loads.
//
//   node scripts/sim-stills/build.cjs [scene …]
//
// Opens public/sim3d/organ.html in Chromium (Playwright) for every scene in scenes.js and saves
// one transparent picture per set of parts that change together ("layer") in
// public/figures/sim-stills/<scene>/, plus src/data/simulations/organ-stills.ts (sizes, which
// groups each layer belongs to, and where it turns or swells from). The app stacks the layers and
// tints, fades and scales each one with the same OrganFrame it sends to the 3D model, so the
// still moves with the controls. Rerun after changing scenes.js or the atlas models.
const fs = require('fs');
const http = require('http');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '../..');
const OUT = path.join(ROOT, 'public/figures/sim-stills');
const MANIFEST = path.join(ROOT, 'src/data/simulations/organ-stills.ts');
const WIDTH = 760;
const HEIGHT = 560;
// Normally solid groups that a simulation fades: what is behind them must be drawn too.
const FADES = { circulation: ['veins'], 'pelvic-colon': ['floor'], gut: ['stomach', 'liver'], 'gut-upper': ['stomach', 'liver'], mouth: ['stomach'] };
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.glb': 'model/gltf-binary', '.wasm': 'application/wasm' };

const server = http.createServer((req, res) => {
  const file = path.join(ROOT, 'public', decodeURIComponent(req.url.split('?')[0]));
  if (!file.startsWith(path.join(ROOT, 'public')) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

function readManifest() {
  if (!fs.existsSync(MANIFEST)) return {};
  const text = fs.readFileSync(MANIFEST, 'utf8');
  const at = text.indexOf('= {', text.indexOf('ORGAN_STILLS'));
  try { return JSON.parse(text.slice(at + 2, text.lastIndexOf('}') + 1)); } catch { return {}; }
}

// Runs in the page: returns every layer as a webp data URL with its groups and pivot.
function capture(fades) {
  const { THREE, renderer, scene, camera, groups, spec } = window.__organ;
  renderer.setAnimationLoop(null);
  const inGroups = new Map();
  scene.traverse((o) => { if (o.isMesh) inGroups.set(o, []); });
  for (const [key, group] of Object.entries(groups)) for (const o of group.meshes) inGroups.get(o)?.push(key);
  const layers = new Map();
  for (const [o, keys] of inGroups) {
    const id = keys.join('+') || 'rest';
    if (!layers.has(id)) layers.set(id, { keys, meshes: [], base: o.userData.baseOpacity });
    layers.get(id).meshes.push(o);
  }
  const seeThrough = (layer) => layer.base < 1 || layer.keys.some((key) => fades.includes(key));
  const all = [...layers.values()];
  const solid = all.filter((layer) => !seeThrough(layer));
  camera.updateMatrixWorld(true);
  const look = new THREE.Vector3();
  camera.getWorldDirection(look);
  const out = [];
  for (const [id, layer] of layers) {
    for (const other of all) {
      const on = other === layer;
      for (const o of other.meshes) {
        o.visible = on || !seeThrough(other);
        o.material.colorWrite = on;
        o.material.transparent = false;
        o.material.opacity = 1;
        o.material.depthWrite = true;
      }
    }
    renderer.render(scene, camera);
    const canvas = renderer.domElement;
    const copy = document.createElement('canvas');
    copy.width = canvas.width; copy.height = canvas.height;
    const ctx = copy.getContext('2d');
    ctx.drawImage(canvas, 0, 0);
    const data = ctx.getImageData(0, 0, copy.width, copy.height).data;
    let seen = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] > 20) seen += 1;
    if (seen < 30) continue; // hidden behind the rest from this side
    const mover = layer.keys.find((key) => groups[key].pivot && layer.meshes.some((o) => o.parent === groups[key].pivot));
    const item = { id, groups: layer.keys, base: layer.base, data: copy.toDataURL('image/webp', 0.82), order: seeThrough(layer) ? (layer.base < 0.2 ? 2 : 1) : 0 };
    if (mover) {
      const at = groups[mover].pivot.position.clone();
      groups[mover].pivot.parent.localToWorld(at);
      at.project(camera);
      const axis = (spec.groups[mover] && spec.groups[mover].axis) || 'x';
      const along = { x: look.x, y: look.y, z: look.z }[axis];
      item.mover = mover;
      item.pivot = [Math.round((at.x + 1) * 500) / 10, Math.round((1 - at.y) * 500) / 10];
      if (Math.abs(along) > 0.5) item.turn = along > 0 ? 1 : -1; // clockwise on screen when the axis points away
      if (Math.abs(look.x) > Math.abs(look.z)) item.side = 1; // seen from the side: its depth is the picture's width
    }
    out.push(item);
  }
  return out.sort((a, b) => a.order - b.order);
}

(async () => {
  const { SCENES } = await import('file://' + path.join(ROOT, 'public/sim3d/scenes.js'));
  const wanted = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(SCENES);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const found = {};
  for (const id of wanted) {
    const started = Date.now();
    const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT }, reducedMotion: 'reduce' });
    await page.goto(`${base}/sim3d/organ.html?scene=${id}`);
    await page.waitForFunction('window.__organ', null, { timeout: 110000 });
    await page.waitForTimeout(300);
    const layers = await page.evaluate(`(${capture})(${JSON.stringify(FADES[id] ?? [])})`);
    await page.close();
    fs.rmSync(path.join(OUT, id), { recursive: true, force: true });
    fs.mkdirSync(path.join(OUT, id), { recursive: true });
    let bytes = 0;
    found[id] = layers.map(({ data, order, id: key, ...layer }, index) => {
      const file = Buffer.from(data.split(',')[1], 'base64');
      bytes += file.length;
      fs.writeFileSync(path.join(OUT, id, `${index}.webp`), file);
      return layer;
    });
    console.log(id, layers.length, 'layers', Math.round(bytes / 1024), 'KB', Date.now() - started, 'ms');
  }
  await browser.close();
  server.close();
  // Faint surroundings keep the strength already chosen for the still (it is flat, so it needs
  // another one than the 3D model): only a new layer takes the model's.
  const before = readManifest();
  for (const [id, layers] of Object.entries(found)) for (const layer of layers) {
    const old = before[id]?.find((item) => item.groups.join('+') === layer.groups.join('+'));
    if (old && old.base < 1 && layer.base < 1) layer.base = old.base;
  }
  const manifest = { ...before, ...found };
  const sorted = Object.fromEntries(Object.keys(SCENES).filter((id) => manifest[id]).map((id) => [id, manifest[id]]));
  fs.writeFileSync(
    MANIFEST,
    `// Generated by scripts/sim-stills/build.cjs — do not edit by hand.\n// The layers of each 3D scene's still picture, drawn in this order: public/figures/sim-stills/<scene>/<n>.webp.\nexport type StillLayer = {\n  groups: string[]; // the scene's groups this layer belongs to (OrganFrame keys)\n  base: number; // opacity as modelled\n  mover?: string; // the group that moves it\n  pivot?: number[]; // where it swells or turns from, % of the picture\n  turn?: number; // screen direction of a positive turn\n  side?: number; // seen from the side: scale by depth, not width\n};\nexport const STILL_SIZE = [${WIDTH}, ${HEIGHT}] as const;\nexport const ORGAN_STILLS: Record<string, StillLayer[]> = ${JSON.stringify(sorted, null, 1)};\n`,
  );
})().catch((error) => { console.error(error); process.exit(1); });
