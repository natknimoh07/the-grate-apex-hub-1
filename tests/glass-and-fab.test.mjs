// The floating layers (owner, 2026-12-23): the AI button that shrinks while scrolling down, the lesson
// timer that returns with the floating Back, and the glass that must stay readable in every theme.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const { nextFabCompact } = await import('@/data/fab-rules');
const { GLASS_STEPS, glassTint, throughGlass } = await import('@/data/glass-rules');
const { contrastRatio } = await import('@/data/contrast');
const { themeColorsFor } = await import('@/data/theme-colors');
const { THEME_CATALOG } = await import('@/data/theme-catalog');

const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('the AI button shrinks on scrolling down and grows back on scrolling up or at the top', () => {
  const run = (ys, max = 5000) => ys.reduce((state, y) => nextFabCompact(state, y, max), { y: 0, compact: false }).compact;
  assert.equal(run([]), false, 'at rest');
  assert.equal(run([30]), false, 'still at the top');
  assert.equal(run([400]), true, 'scrolling down');
  assert.equal(run([400, 395]), true, 'finger jitter');
  assert.equal(run([400, 380]), false, 'scrolling up');
  assert.equal(run([400, 396, 391]), false, 'a slow scroll up counts');
  assert.equal(run([400, 380, 420]), true, 'down again');
  assert.equal(run([400, 20]), false, 'back at the top');
  assert.equal(run([1000, 1060, 1000], 1000), true, 'the bounce at the end of the page is not scrolling up');
});

test('an unchanged scroll keeps the same object, so nothing is drawn again', () => {
  const state = { y: 400, compact: true };
  assert.equal(nextFabCompact(state, 404, 5000), state);
});

test('glass text reaches WCAG AA over white and over black, in every theme', () => {
  for (const experience of ['originals', 'originate']) {
    for (const entry of THEME_CATALOG) {
      const schemes = entry.family === 'newer' ? (entry.id === 'system' ? ['light', 'dark'] : [entry.id]) : ['dark'];
      for (const scheme of schemes) {
        const colors = themeColorsFor(experience, scheme, entry.family === 'legacy' ? entry.id : 'dark', entry.family);
        for (const inks of [[colors.text], [colors.text, colors.textSecondary], [colors.primaryText], [colors.successText]]) {
          const { color, step } = glassTint(colors, inks);
          assert.ok(GLASS_STEPS.includes(step));
          if (step === 100) continue; // a solid surface: tests/readability.test.mjs covers it
          for (const behind of ['#ffffff', '#000000']) for (const ink of inks) {
            const ratio = contrastRatio(ink, throughGlass(color, step, behind));
            assert.ok(ratio >= 4.5, `${experience} ${entry.name} ${scheme}: ${ratio.toFixed(2)} over ${behind}`);
          }
        }
      }
    }
  }
});

test('every glass step has its rule, only where blur is supported', () => {
  const css = read('src/components/ui/ui-css.ts');
  assert.match(css, /@supports/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /GLASS_STEPS/);
});

test('the lesson timer registers for the top right corner, and Screen draws it with the floating Back', () => {
  assert.match(read('src/components/learning/focus-timer-chip.tsx'), /useRegisterCorner\(floatingTimer\)/);
  assert.match(read('src/components/ui/screen.tsx'), /<FloatingBack [^>]*corner=/);
});

test('Study has no Apex AI tile, only the button; LAMLA is not on the topic page', () => {
  const study = read('src/app/learn/index.tsx');
  assert.doesNotMatch(study, /id: 'chat'/);
  assert.doesNotMatch(study, /Open Apex AI/);
  assert.match(study, /<ApexAiFab \/>/);
  assert.match(read('src/app/learn/chat.tsx'), /\/learn\/tutor/, 'the voice tutor is reachable from Apex AI');
  assert.doesNotMatch(read('src/components/learning/topic-screen.tsx'), /LAMLA|topicSummary/i);
  for (const page of ['src/app/learn/lesson.tsx', 'src/app/learn/hb-lesson.tsx']) assert.match(read(page), /LAMLA/);
});
