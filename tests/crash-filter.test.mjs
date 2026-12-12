// Crash reports (2026-10-25 to 12-04): errors from browser add-ons and Google's sign-in
// internals are not emailed; the app's own errors still are.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { isNotOurCrash } = await import('@/lib/crash-filter');

describe('which crashes are emailed', () => {
  it('skips errors that are not the app\'s code', () => {
    assert.ok(isNotOurCrash({ name: 'TypeError', message: "undefined is not an object (evaluating 'window.__firefox__.reader')" }));
    assert.ok(isNotOurCrash({ name: 'ReferenceError', message: "Can't find variable: __firefox__" }));
    assert.ok(isNotOurCrash({ name: 'ReferenceError', message: "Can't find variable: EmptyRanges" }));
    assert.ok(isNotOurCrash({ name: 'Error', message: 'INTERNAL ASSERTION FAILED: Pending promise was never set' }));
    assert.ok(isNotOurCrash({ name: 'AbortError', message: 'AbortError' }));
    assert.ok(isNotOurCrash({ name: 'ReferenceError', message: "Can't find variable: SCDynimacBridge", stack: 'global code@https://grateapex.vercel.app/learn/hb-practice:1:16' }));
    assert.ok(isNotOurCrash({ name: 'UnknownError', message: 'Database deleted by request of the user' }));
    assert.ok(isNotOurCrash({
      name: 'TypeError',
      message: "Cannot read properties of undefined (reading 'getContext')",
      stack: 'at callback (https://grateapex.vercel.app/x.js:1:1)\n    at https://apis.google.com/js/api.js?onload=__iframefcb1:23:489',
    }));
  });

  it('still emails the app\'s own errors', () => {
    assert.ok(!isNotOurCrash({ name: 'TypeError', message: "Cannot read properties of undefined (reading 'length')", stack: 'at L (https://grateapex.vercel.app/x.js:1:1)' }));
    assert.ok(!isNotOurCrash({ name: 'TypeError', message: "Cannot read properties of undefined (reading 'getContext')", stack: 'at draw (https://grateapex.vercel.app/x.js:1:1)' }));
    assert.ok(!isNotOurCrash({ name: 'Error', message: 'AsyncRequireError: Loading module lesson.js failed.' }));
    assert.ok(!isNotOurCrash({ name: 'Error', message: 'FIRESTORE (13.0.0) INTERNAL ASSERTION FAILED: Unexpected state (ID: b815)' }));
  });
});
