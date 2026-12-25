import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const DIST = process.env.DIST, PORT = 8100, BASE = `http://localhost:${PORT}`;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.wasm': 'application/wasm' };
const isFile = (p) => fs.existsSync(p) && fs.statSync(p).isFile();
http.createServer((req, res) => {
  const p = decodeURIComponent(req.url.split('?')[0]);
  const file = [path.join(DIST, p), path.join(DIST, p + '.html'), path.join(DIST, p, 'index.html')].find(isFile) ?? path.join(DIST, '+not-found.html');
  const size = fs.statSync(file).size, head = { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream', 'accept-ranges': 'bytes' };
  const range = /bytes=(\d*)-(\d*)/.exec(req.headers.range ?? '');
  if (range) {
    const a = Number(range[1] || 0), b = range[2] ? Number(range[2]) : size - 1;
    res.writeHead(206, { ...head, 'content-range': `bytes ${a}-${b}/${size}`, 'content-length': b - a + 1 });
    return fs.createReadStream(file, { start: a, end: b }).pipe(res);
  }
  res.writeHead(200, { ...head, 'content-length': size });
  fs.createReadStream(file).pipe(res);
}).listen(PORT);

const FS = 'http://127.0.0.1:8085/v1/projects/grate-apex/databases/(default)/documents';
const enc = (v) => v === null ? { nullValue: null } : v instanceof Date ? { timestampValue: v.toISOString() } : typeof v === 'boolean' ? { booleanValue: v } : typeof v === 'number' ? (Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v }) : typeof v === 'string' ? { stringValue: v } : Array.isArray(v) ? { arrayValue: { values: v.map(enc) } } : { mapValue: { fields: Object.fromEntries(Object.entries(v).map(([k, x]) => [k, enc(x)])) } };
async function seed(doc, data) {
  const r = await fetch(`${FS}/${doc}`, { method: 'PATCH', headers: { 'content-type': 'application/json', authorization: 'Bearer owner' }, body: JSON.stringify({ fields: Object.fromEntries(Object.entries(data).map(([k, v]) => [k, enc(v)])) }) });
  if (!r.ok) throw new Error(`${doc}: ${r.status} ${await r.text()}`);
}
async function learner(name, { experience = 'originate', theme = 'desert', appearance = null, lively = true, day = null } = {}) {
  const email = `${name}@example.com`, password = 'emulator-only-password';
  const r = await fetch('http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signUp?key=test', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, password, returnSecureToken: true }) });
  const uid = (await r.json()).localId;
  await seed(`users/${uid}`, {
    username: name, usernameLower: name, displayName: 'Ama Serwaa', email, experience, onboardingDone: true, xp: 9000,
    terms_accepted: true, privacy_acknowledged: true, grateapex_academic_selection: { classId: 'HB2', semester: 1 }, hall: 'HB2', semester: 1, classLocked: true,
    preferences: { appearance: appearance ?? 'dark', legacy_theme: theme, theme_family: appearance ? 'newer' : 'legacy', ...(lively === null ? {} : { lively_themes: lively }) }, createdAt: new Date('2026-10-01'),
  });
  await seed(`usernames/${name}`, { uid });
  await seed(`progress/${uid}/completions/blood-coagulation-and-fibrinolysis-1`, { completedAt: Date.now() - 3_600_000, xp: 9000 });
  // One study on a special day opens its theme for good.
  if (day) await seed(`progress/${uid}/completions/blood-coagulation-and-fibrinolysis-2`, { completedAt: new Date(`${day}T10:00:00Z`).getTime(), xp: 20 });
  return { email, password, uid };
}

const browser = await chromium.launch({ channel: 'chrome', args: ['--autoplay-policy=no-user-gesture-required'] });
const problems = [];
async function visit(who, size, shots, { reduced = false } = {}) {
  const phone = size.width < 900;
  const context = await browser.newContext({ viewport: size, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone, reducedMotion: reduced ? 'reduce' : 'no-preference', timezoneId: 'Africa/Accra', locale: 'en-GB', serviceWorkers: 'block' });
  const page = await context.newPage();
  const asked = new Set();
  // Nothing leaves this machine: only the app's own files and the test database.
  await page.route('**/*', (route) => (/^(https?|wss?):\/\/(localhost|127\.0\.0\.1)[:/]/.test(route.request().url()) || !/^https?:/.test(route.request().url()) ? route.continue() : route.abort()));
  page.on('request', (r) => { if (r.url().includes('/images/lively/')) asked.add(r.url().split('/').pop()); });
  page.on('pageerror', (e) => problems.push(`${who.email} ${size.width}: ${e.message}`));
  await page.goto(`${BASE}/login`, { waitUntil: 'load' });
  const id = page.locator('input:not([type=password]):not([type=checkbox])').first();
  await id.waitFor({ timeout: 90_000 });
  await id.fill(who.email);
  await page.locator('input[type=password]').first().fill(who.password);
  await page.locator('input[type=password]').first().press('Enter');
  await page.waitForTimeout(1500);
  if (page.url().includes('/login')) await page.getByRole('button', { name: /^sign in$/i }).last().click().catch(() => {});
  await page.waitForURL((u) => !u.pathname.startsWith('/login'), { timeout: 60_000 }).catch(() => problems.push(`${who.email}: still on ${page.url()}`));
  await page.waitForTimeout(6000);
  for (const [name, go, wait = 4000, act, keep] of shots) {
    if (go) await page.goto(BASE + go, { waitUntil: 'load' });
    await page.waitForTimeout(wait);
    if (!keep) await dismiss(page);
    if (act) await act(page);
    const state = await page.evaluate(() => {
      const box = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round); };
      const film = document.querySelector('[data-lively-scene] video');
const pages = [];
      return {
        at: location.pathname, scene: box(document.querySelector('[data-lively-scene]')), page: document.querySelector('[data-lively-page]')?.dataset.livelyPage, film: film ? { box: box(film), paused: film.paused, t: +film.currentTime.toFixed(1), shown: getComputedStyle(film).opacity, error: film.error?.message } : null,
        backgrounds: pages.length, lively: pages.map((p) => p.hasAttribute('data-lively')), snow: document.querySelectorAll('[data-lively-drift]').length, sideways: document.documentElement.scrollWidth - innerWidth,
      };
    });
    await page.screenshot({ path: `out/${name}.png` });
    console.log(name, JSON.stringify(state));
  }
  console.log('  Lively files asked for:', [...asked].sort().join(', ') || 'none');
  await context.close();
}

const press = (name) => (page) => page.getByRole('radio', { name }).first().click().then(() => page.waitForTimeout(2500)).catch((e) => console.log('no', name, e.message.slice(0, 90)));
const PHONE = { width: 390, height: 844 }, LAPTOP = { width: 1366, height: 768 };
const dismiss = async (page) => { for (const label of [/not now/i, /^close$/i, /^got it$/i, /^later$/i, /maybe later/i]) { const b = page.getByRole('button', { name: label }).first(); if (await b.isVisible().catch(() => false)) await b.click({ timeout: 1500 }).catch(() => {}); } await page.waitForTimeout(600); };
const down = (y) => (page) => page.evaluate((to) => { for (const e of document.querySelectorAll('div')) if (e.scrollHeight > e.clientHeight + 40 && /auto|scroll/.test(getComputedStyle(e).overflowY) && e.clientHeight > 300 && e.getBoundingClientRect().width > 0) e.scrollTop = to; }, y).then(() => page.waitForTimeout(700));

try {
  const kofi = await learner('kofi_test', { experience: 'originals', theme: 'independence', day: '2026-03-06' }), ama = await learner('ama_test', { theme: 'eidfitr', day: '2026-03-20' }), esi = await learner('esi_test', { theme: 'valentine', day: '2026-02-14' }), yaw = await learner('yaw_test', { theme: 'dark' }), abena = await learner('abena_test', { theme: 'eidfitr', day: '2026-03-20', lively: false });
  const LESSON = '/learn/lesson?lesson=blood-coagulation-and-fibrinolysis-1', QUIZ = '/learn/quiz?lesson=blood-coagulation-and-fibrinolysis-1&attempt=1';
  await visit(ama, PHONE, [['a1-feed', '/', 9000], ['a2-connect', '/social', 5000], ['a3-study', '/learn', 5000], ['a4-explore', '/explore', 5000], ['a5-you', '/profile', 5000], ['a6-lesson', LESSON, 6000], ['a7-quiz', QUIZ, 6000], ['a8-settings', '/settings', 4000]]);
  await visit(ama, LAPTOP, [['b1-study', '/learn', 5000], ['b2-connect', '/social', 5000]]);
  await visit(kofi, PHONE, [['c1-study', '/learn', 5000], ['c2-explore', '/explore', 5000]]);
  await visit(esi, PHONE, [['d1-study', '/learn', 5000], ['d2-you', '/profile', 5000]]);
  await visit(yaw, PHONE, [['e1-study', '/learn', 5000], ['e2-explore', '/explore', 5000]]);
  await visit(abena, PHONE, [['f1-plain-study', '/learn', 5000]]);
} catch (error) {
  console.log('STOPPED', error);
} finally {
  console.log('page errors:', problems.length ? '\n' + problems.join('\n') : 'none');
  await browser.close();
  process.exit(0);
}
