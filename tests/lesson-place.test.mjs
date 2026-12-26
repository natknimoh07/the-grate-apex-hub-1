import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const { continueWith, openingSection, PLACES_KEPT, placeKey, scrollTarget, withoutLesson, withPlace } = await import('../src/data/lesson-place-rules.ts');
const place = (over = {}) => ({ tab: 'read', section: 2, read: 2, y: 900, height: 3000, at: 1, ...over });

test('the page returns to the same part, whatever its height is now', () => {
  assert.equal(scrollTarget(place(), 3000), 900);
  assert.equal(scrollTarget(place(), 6000), 1800);
  assert.equal(scrollTarget(place({ y: 60 }), 3000), 0);
  assert.equal(scrollTarget(place({ height: 0 }), 3000), 0);
});

test('the reader opens on the section of the last visit', () => {
  assert.equal(openingSection(place({ section: 1, read: 4 }), 4, 6), 1, 'even one already read');
  assert.equal(openingSection(undefined, 3, 6), 3);
  assert.equal(openingSection(undefined, 6, 6), 5);
  assert.equal(openingSection(place({ section: 2, read: 2 }), 5, 6), 5, 'read further on another device');
  assert.equal(openingSection(place({ section: 9, read: 9 }), 2, 4), 3, 'the lesson is shorter now');
});

test('Continue opens the part used last', () => {
  assert.equal(continueWith({}), 'open');
  assert.equal(continueWith({ reader: place({ at: 5 }), steps: { at: 3 } }), 'reader');
  assert.equal(continueWith({ reader: place({ at: 5 }), steps: { at: 9 } }), 'learn');
  assert.equal(continueWith({ reader: place({ at: 5 }), lesson: place({ tab: 'summary', at: 8 }) }), 'summary');
});

test('only the newest places are kept, and a finished lesson is forgotten', () => {
  let places = {};
  for (let i = 0; i < PLACES_KEPT + 5; i += 1) places = withPlace(places, placeKey('reader', `l${i}`), place({ at: i }));
  assert.equal(Object.keys(places).length, PLACES_KEPT);
  assert.equal(places['reader:l0'], undefined);
  places = withPlace(places, 'lesson:l50', place({ at: 999 }));
  places = withoutLesson(places, 'l50');
  assert.equal(places['reader:l50'], undefined);
  assert.equal(places['lesson:l50'], undefined);
});

test('the place never touches the database', () => {
  for (const file of ['src/data/lesson-place.ts', 'src/data/lesson-place-rules.ts', 'src/hooks/use-lesson-place.ts']) {
    assert.doesNotMatch(readFileSync(file, 'utf8'), /firebase|firestore|account-sync|saveSynced/i, file);
  }
});
