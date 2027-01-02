// The private access code (owner, 2027-01-02). The code itself must never be written here: the repository is public.
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { CLASS_CODE_HASH, classCodeHash, cleanClassCode, isClassCode } from '../src/data/class-code.ts';
import { ACADEMIC_TRIAL_DAYS, academicTrialMetadata, classCodeMetadata, firstIncompleteClassBefore, readAcademicTrial } from '../src/data/class-curriculum.ts';

test('a wrong or empty code is refused, and capitals, spaces and the dash do not matter', async () => {
  assert.equal(await isClassCode(''), false);
  assert.equal(await isClassCode(' - '), false);
  assert.equal(await isClassCode('WRONG-CODE'), false);
  assert.equal(await isClassCode(CLASS_CODE_HASH), false);
  assert.equal(cleanClassCode(' abcd-efgh '), 'ABCDEFGH');
  assert.equal(await classCodeHash('abcd efgh'), await classCodeHash('ABCD-EFGH'));
});

test('without the code, a later class still waits for the class before it', () => {
  assert.ok(firstIncompleteClassBefore({ classId: 'HB3', semester: 1 }, { classId: 'HB2', semester: 1 }, {}));
  assert.equal(readAcademicTrial({}).active, false);
});

test('the right code opens the classes for good, even after a used-up trial', () => {
  const old = academicTrialMetadata(Date.now() - (ACADEMIC_TRIAL_DAYS + 1) * 86400000);
  assert.equal(readAcademicTrial(old).active, false);
  assert.equal(readAcademicTrial(classCodeMetadata()).active, true);
  assert.equal(readAcademicTrial({ ...old, ...classCodeMetadata() }).active, true);
  assert.equal(readAcademicTrial({ grateapex_class_code: 'an old code' }).active, false);
});
