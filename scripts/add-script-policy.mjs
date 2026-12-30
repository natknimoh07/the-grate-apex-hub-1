// Script protection (owner, 2026-12-24): every page of the app says which scripts may run on it, so a
// script slipped into the page by somebody else is refused by the browser. Runs at the end of the build
// (vercel.json): node scripts/add-script-policy.mjs [folder]
//
// Allowed: our own files, the services listed below, and the few small scripts written inside the page
// itself, each by its fingerprint. The fingerprints are worked out from the built page, so changing one
// of those scripts (src/app/+html.tsx) needs nothing here. ADDING A NEW OUTSIDE SERVICE DOES: put its
// address in SCRIPT_HOSTS, or its script will not load. The atlas, 3D models and games are pages of
// their own (public/) and are left as they are.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export const SCRIPT_HOSTS = [
  'https://static.cloudflareinsights.com', // Cloudflare Web Analytics
  'https://www.googletagmanager.com', // Google Analytics for Firebase
  'https://apis.google.com', // Google sign-in
  'https://www.google.com/recaptcha/', // Firebase Auth's robot check
  'https://www.gstatic.com/recaptcha/',
];

const INLINE = /<script\b(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/gi;
const MARK = '<meta http-equiv="Content-Security-Policy"';

export function withScriptPolicy(html) {
  if (html.includes(MARK)) return html;
  const prints = [...new Set([...html.matchAll(INLINE)].filter((found) => found[1]).map((found) => `'sha256-${createHash('sha256').update(found[1], 'utf8').digest('base64')}'`))];
  const meta = `${MARK} content="script-src 'self' ${[...SCRIPT_HOSTS, ...prints].join(' ')}"/>`;
  // First in the head: a policy only covers what comes after it.
  const out = html.replace(/<head([^>]*)>/i, (head) => `${head}${meta}`);
  if (out === html) throw new Error('This page has no <head>, so it could not be given a script policy.');
  return out;
}

/** Writes which commit this build is into the page, so a crash can be matched to a release. */
export function withRelease(html, commit) {
  if (!/^[a-f0-9]{7,40}$/.test(commit ?? '') || html.includes('<meta name="app-release"')) return html;
  return html.replace(/<head([^>]*)>/i, (head) => `${head}<meta name="app-release" content="${commit.slice(0, 8)}"/>`);
}

function pages(folder) {
  return readdirSync(folder, { withFileTypes: true }).flatMap((item) => {
    const path = join(folder, item.name);
    return item.isDirectory() ? pages(path) : item.name.endsWith('.html') ? [path] : [];
  });
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  let count = 0;
  for (const path of pages(process.argv[2] ?? 'dist')) {
    const html = readFileSync(path, 'utf8');
    if (!html.includes('/_expo/static/js/')) continue; // not a page of the app
    writeFileSync(path, withScriptPolicy(withRelease(html, process.env.VERCEL_GIT_COMMIT_SHA)));
    count += 1;
  }
  if (!count) throw new Error('No pages of the app were found to protect.');
  console.log(`Script policy added to ${count} pages.`);
}
