// Learners choose when to update (owner, 2026-11-10: "the app has been updating multiple times, real
// time users may find it annoying … include a popup or option where the user chooses to download the
// new updates … and a short easy to understand message … so the user knows what the update is about").
// - public/whats-new.json: short, plain notes, newest first (add one when you push something learners notice)
// - nothing reloads the app by itself: only the learner's "Update now" (applyAppUpdate)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const { parseUpdateNotes, notesSince, noteDay, MAX_TITLE, MAX_POINTS, MAX_POINT, FALLBACK_NOTE } = await import('@/data/app-update-rules');

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const raw = JSON.parse(read('public/whats-new.json'));

describe('what is new in each update', () => {
  it('has short, plain notes, newest first', () => {
    const notes = parseUpdateNotes(raw);
    assert.ok(notes.length > 0, 'public/whats-new.json has no updates');
    assert.equal(notes.length, raw.updates.length, 'an entry in public/whats-new.json is malformed (id, date YYYY-MM-DD, title, 1–3 points)');
    assert.equal(new Set(notes.map((note) => note.id)).size, notes.length, 'two updates share an id');
    for (const [index, entry] of raw.updates.entries()) {
      assert.ok(entry.title.length <= MAX_TITLE, `"${entry.title}": a title of at most ${MAX_TITLE} characters`);
      assert.ok(entry.points.length >= 1 && entry.points.length <= MAX_POINTS, `"${entry.title}": 1 to ${MAX_POINTS} points`);
      for (const point of entry.points) {
        assert.ok(point.length <= MAX_POINT, `"${point}": at most ${MAX_POINT} characters`);
        // Learners read these: no file names, code or commit words.
        assert.doesNotMatch(point, /\.(tsx?|mjs|json)\b|`|commit|refactor|src\//i, `"${point}" reads like a developer note`);
      }
      if (index > 0) assert.ok(entry.date <= raw.updates[index - 1].date, `"${entry.title}" is older than the update after it: newest first`);
    }
  });

  it('shows only what the new version adds', () => {
    const note = (id, date = '2026-11-10') => ({ id, date, title: id, points: ['A point.'] });
    const live = [note('c'), note('b'), note('a', '2026-11-09')];
    assert.deepEqual(notesSince(live, [note('b'), note('a')]).map((item) => item.id), ['c']);
    assert.deepEqual(notesSince(live, []).map((item) => item.id), ['c', 'b', 'a']);
    assert.deepEqual(notesSince(live, live), [], 'no notes: the popup says "Small fixes and improvements."');
    assert.equal(FALLBACK_NOTE, 'Small fixes and improvements.');
    assert.deepEqual(parseUpdateNotes({ updates: [{ id: 'x' }, note('ok')] }).map((item) => item.id), ['ok'], 'a broken entry is left out, not shown');
    assert.deepEqual(parseUpdateNotes(null), []);
    assert.equal(noteDay('2026-11-10'), '10 Nov');
  });

  it('"Update now" replaces the service worker\'s saved pages before reloading', () => {
    // The worker (public/sw.js) answers a page load with its saved copy first and refreshes it only for
    // the next load, so a bare reload kept the old version and the same popup (owner, 2026-12-05).
    const store = read('src/data/app-update.ts');
    assert.match(store, /Promise\.race\(\[replaceSavedPages\(\), waited\]\)\.finally\(\(\) => window\.location\.reload\(\)\)/, 'the reload waits for the saved pages to be replaced, but never longer than APPLY_WAIT_MS');
    assert.match(store, /name\.startsWith\('grateapex-pwa-'\)/, 'only the app cache is touched');
    assert.doesNotMatch(store, /grateapex-offline/, 'offline study material is never deleted');
    assert.match(store, /cache: 'no-store'/, 'the replacement comes from the network, not the browser cache');
    const sw = read('public/sw.js');
    assert.match(sw, /const CACHE_PREFIX = 'grateapex-pwa-'/, 'the prefix used in app-update.ts is the worker\'s own');
  });

  it('a page that cannot load its chunk after a deploy updates itself once instead of crashing', () => {
    // Crash report 2026-12-05: "AsyncRequireError: Loading module …/lesson-<hash>.js failed" on /learn/lesson.
    const store = read('src/data/app-update.ts');
    const pattern = /const MISSING_PIECE = (\/.+\/i);/.exec(store);
    assert.ok(pattern, 'the missing-piece pattern is in app-update.ts');
    const regex = eval(pattern[1]);
    for (const text of [
      'AsyncRequireError Loading module https://grateapex.vercel.app/_expo/static/js/web/lesson-df96055c7b4ef8cab3342566c4ed139f.js failed.',
      'ChunkLoadError Loading chunk 7 failed',
      'TypeError Failed to fetch dynamically imported module: https://x/y.js',
    ]) assert.match(text, regex);
    for (const text of ['TypeError Cannot read properties of undefined', 'Error Network request failed']) assert.doesNotMatch(text, regex, 'other crashes still show the error screen');
    // Once only: no reload loop for a page that keeps failing.
    assert.match(store, /RECOVER_GAP_MS = 2 \* 60_000/);
    assert.match(store, /if \(Date\.now\(\) - last < RECOVER_GAP_MS\) return false;/);
    assert.match(store, /\} catch \{\r?\n    return false;/, 'no remembered attempt, no reload');
    // The crash screen uses it, and its Reload button replaces saved pages too.
    const boundary = read('src/components/crash-boundary.tsx');
    assert.match(boundary, /isMissingPieceError\(error\) && recoverFromMissingPiece\(\)/);
    assert.match(boundary, /applyAppUpdate\(\)/);
    assert.doesNotMatch(boundary, /location\.reload/, 'only applyAppUpdate reloads');
  });

  it('the service worker saves every chunk of a version and keeps only two versions', () => {
    // Owner, 2026-12-06: "app fails to download after updates". The app loads each page on demand; the worker saved
    // only the pages already opened, so a saved page asked the server for chunks a deploy had removed. And every
    // deploy added another 12 MB entry script to the cache until storage was full.
    const sw = read('public/sw.js');
    assert.match(sw, /async function filesOfEntry/, 'the chunk list is read from the entry script');
    assert.match(sw, /await saveOneByOne\(cache, chunks\)/, 'every chunk the entry names is saved with the page');
    // Owner, 2026-12-06: "when I tap Biochemistry nothing opens". Saving all of a new version at once filled the
    // phone's connection and the tapped page waited behind it: one file at a time, low priority, not on slow links.
    assert.match(sw, /for \(const file of files\)/, 'saved one file at a time');
    assert.match(sw, /priority: 'low'/, 'at low priority');
    assert.match(sw, /if \(pages && !slowConnection\(\)\)/, 'page chunks are not saved ahead on a slow connection');
    assert.match(sw, /\{ pages: false \}/, 'install saves only what the start page needs');
    assert.match(sw, /async function pruneOldVersions/, 'versions no saved page uses are removed');
    assert.match(sw, /saveShell\(request, response\.clone\(\), cached \? cached\.clone\(\) : null\)/, 'the version the learner was on is kept');
    assert.match(sw, /storage full: the script is still used this time/, 'a full cache never stops a script from loading');
    assert.match(sw, /CACHE_NAME = 'grateapex-pwa-v(1[5-9]|[2-9]\d)'/, 'the cache name was raised so phones drop the old saved pages');
    // The start-up screen's Try again clears the saved pages when the download failed (a bare reload serves the same stale page).
    const html = read('src/app/+html.tsx');
    assert.match(html, /kind === 'failed' \? 'repair' : 'reload'/);
    assert.match(html, /n\.indexOf\('grateapex-pwa-'\) === 0/, 'only the app cache is cleared');
  });

  it('never reloads the app by itself', () => {
    const watcher = read('src/components/app-update-watcher.tsx');
    assert.doesNotMatch(watcher, /location\.reload/, 'the watcher must offer the update, not reload');
    assert.match(watcher, /onPress=\{applyAppUpdate\}/, '"Update now" installs it');
    assert.match(watcher, /loading=\{update\.applying\}/, 'the button shows that it is working');
    assert.match(watcher, /label="Later"/);
    const store = read('src/data/app-update.ts');
    assert.equal(store.match(/location\.reload/g)?.length, 1, 'only applyAppUpdate reloads');
    // (\r?\n: files checked out on Windows have CRLF line endings.)
    assert.match(store, /export function applyAppUpdate\(\) \{[\s\S]*?location\.reload\(\)/);
    // A new service worker only asks for a check.
    const html = read('src/app/+html.tsx');
    const onChange = html.slice(html.indexOf('const onControllerChange'), html.indexOf('const checkForUpdate'));
    assert.ok(onChange.length > 0 && !/reload/.test(onChange), 'a new service worker must not reload the page');
    assert.match(onChange, /grateapex:update-check/);
    assert.match(read('src/data/app-update.ts'), /UPDATE_CHECK_EVENT = 'grateapex:update-check'/);
    // The option in Settings.
    assert.match(read('src/app/settings.tsx'), /<AppUpdatesRow \/>/);
  });

  it('offers an update at most once a day per device (2026-12-23: each Update now restarts the app and its Firebase reads)', () => {
    const watcher = read('src/components/app-update-watcher.tsx');
    assert.match(watcher, /OFFER_EVERY_MS = 24 \* 60 \* 60_000/);
    assert.match(watcher, /if \(offeredFor\.current === null && offeredRecently\(\)\) return;/, 'not offered again within a day');
    assert.match(watcher, /update\.ready && offered && !open && !later/, 'the chip only when offered');
    assert.match(watcher, /shownFor\.current === null/, 'the popup once a visit');
  });
});
