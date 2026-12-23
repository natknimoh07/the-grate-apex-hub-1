// Pictures of what the drills show, to look at before publishing (nothing is written in the project).
//   node scripts/drill-models/check.cjs <out folder> [topic[:drill] …]
// One sheet per 12 drills: each 3D drill with its answer shown (red = hit, blue numbers = order).
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../..');
const [out, ...only] = process.argv.slice(2);
if (!out) throw new Error('Say where the pictures go.');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.glb': 'model/gltf-binary' };
const visuals = JSON.parse(execFileSync('node', ['--disable-warning=MODULE_TYPELESS_PACKAGE_JSON', '--import', './tests/register.mjs', '-e', "const {DRILL_VISUALS}=await import('@/data/anatomy-drills/visuals');const {DRILL_SCENES}=await import('@/data/anatomy-drills/scenes');console.log(JSON.stringify({v:DRILL_VISUALS,s:DRILL_SCENES}))"], { cwd: ROOT, maxBuffer: 1e8 }));
const list = (value) => (value === null || value === undefined ? [] : Array.isArray(value) ? value.flatMap(list) : [value]);

const jobs = [];
for (const [topic, kinds] of Object.entries(visuals.v)) {
  for (const [kind, items] of Object.entries(kinds)) {
    for (const [id, v] of Object.entries(items)) {
      if (!v.scene || (only.length && !only.includes(topic) && !only.includes(`${topic}:${id}`))) continue;
      const names = (refs) => Object.fromEntries(list(refs).map((ref) => [ref, ref.startsWith('@') ? ref : visuals.s[v.scene].parts[ref] ?? ref]));
      const state = { hide: v.hide, solid: v.solid, view: { focus: v.focus, dir: v.dir, zoom: v.zoom }, quiet: kind !== 'layers' };
      if (kind === 'layers') state.badges = Object.fromEntries(v.steps.flatMap((step, i) => list(step).map((ref) => [ref, String(i + 1)])));
      if (kind === 'cases') Object.assign(state, { glow: list(v.hit), names: names([v.hit, v.wrong]), mark: v.mark, tap: list(v.wrong) });
      if (kind === 'why') Object.assign(state, { picked: v.show, names: names(v.show) });
      jobs.push({ scene: v.scene, label: `${topic} · ${kind} · ${id}`, state, order: jobs.length });
    }
  }
}
jobs.sort((a, b) => (a.scene < b.scene ? -1 : a.scene > b.scene ? 1 : 0)); // one page load per scene
const groups = Object.values(Object.groupBy(jobs, (job) => job.scene));

const server = http.createServer((request, response) => {
  const file = path.join(ROOT, 'public', decodeURIComponent(request.url.split('?')[0]));
  if (!file.startsWith(path.join(ROOT, 'public')) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return response.writeHead(404).end();
  response.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(response);
});

(async () => {
  await new Promise((done) => server.listen(0, done));
  const base = `http://localhost:${server.address().port}`;
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 440, height: 340 }, reducedMotion: 'reduce' });
  const shots = [];
  await Promise.all([0, 1, 2, 3].map(async () => {
    const page = await context.newPage();
    page.on('pageerror', (error) => console.error(String(error)));
    while (groups.length) {
      const group = groups.shift();
      await page.goto(`${base}/sim3d/drill.html?still=1&scene=${group[0].scene}`);
      await page.waitForFunction(() => window.__drill, null, { timeout: 40000 });
      for (const job of group) {
        await page.evaluate(({ state, label }) => new Promise((done) => {
          document.body.style.background = '#fff';
          const note = document.getElementById('msg');
          note.style.cssText = 'display:block;padding:3px;color:#000;font-weight:700;font-size:12px;text-align:left';
          note.textContent = label;
          postMessage({ type: 'grateapex-drill', ...state }, location.origin);
          setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(done)), 60);
        }), job);
        shots.push({ order: job.order, png: (await page.screenshot()).toString('base64') });
      }
    }
  }));
  shots.sort((a, b) => a.order - b.order);
  fs.mkdirSync(out, { recursive: true });
  const sheet = await browser.newPage({ viewport: { width: 1540, height: 100 } });
  for (let i = 0, n = 1; i < shots.length; i += 12, n++) {
    await sheet.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(4,385px)">${shots.slice(i, i + 12).map((shot) => `<img width="385" src="data:image/png;base64,${shot.png}">`).join('')}`);
    await sheet.screenshot({ path: path.join(out, `drills-${n}.png`), fullPage: true });
  }
  console.log(`${shots.length} drills in ${out}`);
  await browser.close();
  server.close();
})().catch((error) => { console.error(error); process.exit(1); });
