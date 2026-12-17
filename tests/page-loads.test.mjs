import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');

// Owner, 2026-12-06: "when I tap Biochemistry on Study nothing opens", "tap Show in Settings and nothing shows".
describe('a tapped page always opens or says why not', () => {
  it('a stalled page download is tried again and shown as "Opening…"', () => {
    const loads = read('src/lib/page-loads.ts');
    assert.match(loads, /__loadBundleAsync/, 'wraps the loader the router uses for every page');
    assert.match(loads, /searchParams\.set\('retry', '1'\)/, 'a second download around the stalled one');
    assert.match(loads, /Promise\.race\(\[first, second\]\)/, 'whichever arrives first opens the page');
    const layout = read('src/app/_layout.tsx');
    assert.match(layout, /^installPageLoadWatch\(\);$/m, 'installed when the app starts, before any page opens');
    assert.match(layout, /<PageLoadingNotice \/>/);
    const notice = read('src/components/page-loading-notice.tsx');
    assert.match(notice, /Try again/);
  });

  it('a download that fails outright is tried again, and a page that updates itself is not emailed (2026-12-08)', () => {
    const loads = read('src/lib/page-loads.ts');
    assert.match(loads, /load\(path\)\)\.catch\(\(\) => downloadAgain\(path\)\)/);
    const boundary = read('src/components/crash-boundary.tsx');
    assert.ok(boundary.indexOf('recoverFromMissingPiece()') < boundary.indexOf("reportCrash(error, 'page'"), 'recovery is tried before reporting');
  });

  it('getting pages ready in the background is never shown and stays off slow connections', () => {
    const warm = read('src/lib/warm-pages.ts');
    assert.match(warm, /loadQuietly\(\(\) => node\.loadRoute/);
    assert.match(warm, /if \(slowConnection\(\)\) return;/);
  });

  it('touch screens never ignore taps while a page scrolls', () => {
    // A finger moves a little while tapping; the scroll it caused made the page ignore that tap.
    const scrolling = read('src/lib/web-scrolling.ts');
    assert.match(scrolling, /@media \$\{MOUSE\} \{\n  \[\$\{SCROLLING\}\] > \* \{ pointer-events: none; \}/);
    assert.match(scrolling, /if \(!mouse\?\.matches\) return;/);
  });
});

// Crash reports 2026-12-08 to 12-11: "Loading module …/index-<hash>.js failed" kept coming after the app had already
// updated itself, mostly from phones whose connection dropped. Those are told to check the connection, not emailed.
describe('a page piece that still fails after updating', () => {
  it('is put down to the connection when it cannot be downloaded', async () => {
    const { missingPieceCause, missingPieceAddress } = await import('@/lib/missing-piece');
    const error = new Error('Loading module https://grateapex.vercel.app/_expo/static/js/web/index-fbde9eed.js failed.');
    assert.equal(missingPieceAddress(error), 'https://grateapex.vercel.app/_expo/static/js/web/index-fbde9eed.js');
    assert.equal(missingPieceAddress(new Error('Loading module /_expo/static/js/web/lesson-1.js failed.')), '/_expo/static/js/web/lesson-1.js');
    let asked = '';
    const fetcher = (status) => async (url) => { asked = url; return { ok: status === 200, status }; };
    assert.equal(await missingPieceCause(error, { online: false, fetcher: fetcher(200) }), 'connection');
    assert.equal(await missingPieceCause(error, { fetcher: async () => { throw new TypeError('Load failed'); } }), 'connection');
    assert.equal(await missingPieceCause(error, { fetcher: () => new Promise(() => {}), timeoutMs: 20 }), 'connection');
    assert.equal(await missingPieceCause(error, { fetcher: fetcher(200) }), 'loads-now');
    assert.match(asked, /index-fbde9eed\.js\?check=\d+$/, 'a fresh address, never a saved copy');
    assert.equal(await missingPieceCause(error, { fetcher: fetcher(404) }), 'missing');
  });

  it('only a piece the server no longer has is emailed', () => {
    const boundary = read('src/components/crash-boundary.tsx');
    assert.match(boundary, /if \(cause === 'missing'\) reportCrash\(error, 'page'/);
    assert.match(boundary, /Check your internet, then tap Try again/);
  });
});
