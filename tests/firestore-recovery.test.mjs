import assert from 'node:assert/strict';
import { test } from 'node:test';
import { safeToReloadFor } from '../src/data/firestore-recovery-rules.ts';

test('reloads after a broken Firebase copy only where nothing is in progress', () => {
  for (const path of ['/', '/login', '/learn', '/learn/', '/explore', '/profile', '/settings', '/social', '/games'])
    assert.equal(safeToReloadFor(path), true, path);
  for (const path of ['/learn/quiz', '/learn/lesson', '/learn/hb-practice', '/social/battle', '/social/chat', '/games/pathway-lab', '/learn/apex'])
    assert.equal(safeToReloadFor(path), false, path);
});
