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
async function learner(name, { experience = 'originate', theme = 'christmas', studied = true } = {}) {
  const email = `${name}@example.com`, password = 'emulator-only-password';
  const r = await fetch('http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signUp?key=test', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, password, returnSecureToken: true }) });
  const uid = (await r.json()).localId;
  await seed(`users/${uid}`, {
    username: name, usernameLower: name, displayName: 'Ama Serwaa', email, experience, onboardingDone: true, xp: 900,
    terms_accepted: true, privacy_acknowledged: true, grateapex_academic_selection: { classId: 'HB2', semester: 1 }, hall: 'HB2', semester: 1, classLocked: true,
    preferences: { appearance: 'dark', legacy_theme: theme, theme_family: 'legacy' }, createdAt: new Date('2026-10-01'),
  });
  await seed(`usernames/${name}`, { uid });
  if (studied) await seed(`progress/${uid}/completions/blood-coagulation-and-fibrinolysis-1`, { completedAt: Date.now() - 3_600_000, xp: 20 });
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
  page.on('request', (r) => { if (r.url().includes('/images/christmas/')) asked.add(r.url().split('/').pop()); });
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
  for (const [name, go, wait = 4000, act] of shots) {
    if (go) await page.goto(BASE + go, { waitUntil: 'load' });
    await page.waitForTimeout(wait);
    if (act) await act(page);
    const state = await page.evaluate(() => {
      const box = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round); };
      const film = document.querySelector('[data-xmas="scene"] video');
      const pages = [...document.querySelectorAll('[data-xmas="page"]')];
      return {
        at: location.pathname, scene: box(document.querySelector('[data-xmas="scene"]')), film: film ? { box: box(film), paused: film.paused, t: +film.currentTime.toFixed(1), shown: getComputedStyle(film).opacity, error: film.error?.message } : null,
        backgrounds: pages.length, lively: pages.map((p) => p.hasAttribute('data-lively')), snow: document.querySelectorAll('[data-xmas="snow"]').length, sideways: document.documentElement.scrollWidth - innerWidth,
      };
    });
    await page.screenshot({ path: `out/${name}.png` });
    console.log(name, JSON.stringify(state));
  }
  console.log('  Christmas files asked for:', [...asked].sort().join(', ') || 'none');
  await context.close();
}

const PHONE = { width: 390, height: 844 }, LAPTOP = { width: 1366, height: 768 };
const dismiss = async (page) => { for (const label of [/not now/i, /^close$/i, /^got it$/i, /^later$/i, /maybe later/i]) { const b = page.getByRole('button', { name: label }).first(); if (await b.isVisible().catch(() => false)) await b.click({ timeout: 1500 }).catch(() => {}); } await page.waitForTimeout(600); };
const down = (y) => (page) => page.evaluate((to) => { for (const e of document.querySelectorAll('div')) if (e.scrollHeight > e.clientHeight + 40 && /auto|scroll/.test(getComputedStyle(e).overflowY) && e.clientHeight > 300 && e.getBoundingClientRect().width > 0) e.scrollTop = to; }, y).then(() => page.waitForTimeout(700));

try {
  const ama = await learner('ama_test'), kofi = await learner('kofi_test', { experience: 'originals' }), esi = await learner('esi_test', { theme: 'ocean' }), yaw = await learner('yaw_test', { studied: false });
  const now = Date.now();
  const posts = [['Merry Christmas everyone! Finished Physiology of Blood this morning, then rice and stew.', 12, 4], ['Who is doing past questions tonight? I have two hours before church.', 7, 9], ['The new Apex Challenge humbled me today.', 21, 3]];
  for (const [i, [text, likes, replies]] of posts.entries()) await seed(`posts/post${i}`, { authorUid: kofi.uid, authorName: 'kofi_test', text, createdAt: new Date(now - (i + 1) * 1_800_000), likeCount: likes, replyCount: replies, visibility: 'everyone' });

  const LESSON = '/learn/lesson?lesson=blood-coagulation-and-fibrinolysis-1';
  await visit(ama, PHONE, [
    ['phone-1-feed', null, 1000, dismiss], ['phone-2-feed-wave', '/', 9000], ['phone-3-feed-down', null, 200, down(420)], ['phone-4-study', '/learn', 5000], ['phone-5-lesson', LESSON, 7000], ['phone-6-lesson-down', null, 200, down(700)],
    ['phone-7-explore', '/explore', 4000], ['phone-8-connect', '/social', 4000], ['phone-9-you', '/profile', 4000], ['phone-10-themes', '/settings?section=themes', 5000, down(560)], ['phone-11-quiz', '/learn/quiz?lesson=blood-coagulation-and-fibrinolysis-1&attempt=1', 6000],
  ]);
  await visit(ama, LAPTOP, [['laptop-1-feed', null, 1000, dismiss], ['laptop-2-feed-wave', '/', 9000], ['laptop-3-study', '/learn', 5000], ['laptop-4-lesson', LESSON, 6000], ['laptop-5-themes', '/settings?section=themes', 5000, down(500)]]);
  await visit(kofi, PHONE, [['legacy-1-feed', null, 1000, dismiss], ['legacy-2-feed', '/', 8000], ['legacy-3-study', '/learn', 5000], ['legacy-4-lesson', LESSON, 6000]]);
  await visit(kofi, LAPTOP, [['legacy-5-laptop', '/', 9000]]);
  await visit(ama, PHONE, [['still-1-feed', '/', 4000]], { reduced: true });
  await visit(esi, PHONE, [['other-1-feed', '/', 5000]]);
  await visit(yaw, PHONE, [['locked-1-feed', '/', 7000]]);
} catch (error) {
  console.log('STOPPED', error);
} finally {
  console.log('page errors:', problems.length ? '\n' + problems.join('\n') : 'none');
  await browser.close();
  process.exit(0);
}
