// When a project's free daily allowance is used up (2026-12-19) the bell and feed sign-ins and the admin
// screens keep working with what they already know, instead of failing outright.
import assert from 'node:assert/strict';
import test from 'node:test';

import { AdminToolsError, handleAdminAction, requireAdmin } from '../api/_admin-tools.mjs';
import { syncAdmin } from '../api/_alerts-home.mjs';
import { isQuotaError } from '../api/_admin-rest.mjs';
import { writeFeedUser } from '../api/_feed-home.mjs';

const quota = () => Object.assign(new Error('Quota exceeded.'), { code: 'RESOURCE_EXHAUSTED' });

/** A stand-in project; `reads` / `writes` false make every read / write answer "Quota exceeded". */
function project(seed = {}, { reads = true, writes = true } = {}) {
  const docs = new Map(Object.entries(seed).map(([path, data]) => [path, structuredClone(data)]));
  const log = [];
  const refOf = (path) => ({
    path,
    get: async () => { if (!reads) throw quota(); return { exists: docs.has(path), data: () => structuredClone(docs.get(path)) }; },
    set: async (data) => { if (!writes) throw quota(); log.push(`set ${path}`); docs.set(path, structuredClone(data)); },
    delete: async () => { if (!writes) throw quota(); log.push(`delete ${path}`); docs.delete(path); },
  });
  return { docs, log, db: { doc: refOf } };
}

test('quota errors are recognised', () => {
  assert.ok(isQuotaError(quota()));
  assert.ok(isQuotaError(new Error('POST https://firestore.googleapis.com/... failed (429)')));
  assert.ok(!isQuotaError(new Error('Permission denied')));
});

test('an admin is still known when the main project has no reads left', async () => {
  const main = project({}, { reads: false });
  const copy = project({ 'admins/boss': { at: 1 } });
  await requireAdmin(main.db, 'boss', { copyDb: copy.db });
  await assert.rejects(requireAdmin(main.db, 'ann', { copyDb: copy.db }), (error) => error instanceof AdminToolsError && error.status === 403);
});

test('another kind of error is not hidden', async () => {
  const main = { doc: () => ({ get: async () => { throw new Error('boom'); } }) };
  await assert.rejects(requireAdmin(main, 'boss', { copyDb: project().db }), /boom/);
});

test('the admin screens say a project is out of allowance, not a vague failure', async () => {
  const main = project({}, { reads: false });
  const result = await handleAdminAction({ action: 'admin-health', mainAdmin: main, uid: 'boss', body: {}, copyDb: { doc: () => ({ get: async () => { throw quota(); } }) } });
  assert.equal(result.status, 503);
  assert.match(result.body.error, /allowance|free reads/);
});

test('the bell signs in when main has no reads left, keeping the copy it has', async () => {
  const main = project({}, { reads: false });
  const home = project({ 'admins/boss': { at: 1 } });
  assert.equal(await syncAdmin({ mainDb: main.db, homeDb: home.db, uid: 'boss' }), true);
  assert.equal(await syncAdmin({ mainDb: main.db, homeDb: home.db, uid: 'ann' }), false);
  assert.deepEqual(home.log, [], 'nothing was written or deleted');
});

test('the bell signs in when grate-apex-8 has no writes left', async () => {
  const main = project({ 'admins/boss': { at: 1 } });
  const home = project({}, { writes: false });
  assert.equal(await syncAdmin({ mainDb: main.db, homeDb: home.db, uid: 'boss' }), true);
});

test('the feed signs in with the saved name when main has no reads left', async () => {
  const main = project({}, { reads: false });
  const home = project({ 'feedUsers/a': { username: 'ann' } });
  assert.equal(await writeFeedUser({ mainDb: main.db, homeDb: home.db, uid: 'a' }), 'ann');
});

test('the feed signs in when grate-apex-7 has no writes left', async () => {
  const main = project({ 'users/a': { username: 'ann' } });
  const home = project({}, { writes: false });
  assert.equal(await writeFeedUser({ mainDb: main.db, homeDb: home.db, uid: 'a' }), 'ann');
});

test('with no saved name and no reads, the feed sign-in still fails (nothing to go on)', async () => {
  const main = project({}, { reads: false });
  const home = project();
  await assert.rejects(writeFeedUser({ mainDb: main.db, homeDb: home.db, uid: 'a' }), /Quota/);
});
