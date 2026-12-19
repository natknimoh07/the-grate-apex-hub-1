// Admin tools (owner, 2026-12-19): removing a post or comment, the project health check, reading what a
// learner's report is about, and the wiring (the report email, the settings rows, the remove buttons).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import {
  AdminToolsError,
  handleAdminAction,
  health,
  HEALTH_PROJECTS,
  moderate,
  probeProject,
  requireAdmin,
} from '../api/_admin-tools.mjs';
import { ticketTarget } from '../src/data/admin-tools.ts';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');

/** A stand-in project: documents by path; recursiveDelete takes subcollections too. */
function fakeProject(seed = {}) {
  const docs = new Map(Object.entries(seed).map(([path, data]) => [path, structuredClone(data)]));
  const refOf = (path) => ({
    id: path.split('/').pop(),
    path,
    get: async () => ({ exists: docs.has(path), data: () => structuredClone(docs.get(path)), ref: refOf(path) }),
    set: async (data) => { docs.set(path, structuredClone(data)); },
    update: async (changes) => { docs.set(path, { ...docs.get(path), ...changes }); },
    delete: async () => { docs.delete(path); },
  });
  return {
    docs,
    db: {
      doc: refOf,
      recursiveDelete: async (ref) => { for (const key of [...docs.keys()]) if (key === ref.path || key.startsWith(`${ref.path}/`)) docs.delete(key); },
    },
  };
}

const seedMain = () => ({
  'admins/boss': { at: 1 },
  'posts/post123': { authorUid: 'ann', title: 'Old copy' },
  'posts/post123/replies/c1': { authorUid: 'ben', body: 'rude' },
});
const seedFeed = () => ({
  'posts/post123': { authorUid: 'ann', title: 'Hello', replyCount: 2 },
  'posts/post123/replies/c1': { authorUid: 'ben', body: 'rude' },
  'posts/post123/replies/c2': { authorUid: 'cy', body: 'fine' },
  'posts/post123/likes/ben': { username: 'ben' },
});

test('only an admin may use the tools', async () => {
  const main = fakeProject(seedMain());
  await requireAdmin(main.db, 'boss');
  await assert.rejects(requireAdmin(main.db, 'ann'), (error) => error instanceof AdminToolsError && error.status === 403);
  const refused = await handleAdminAction({ action: 'admin-moderate', mainAdmin: main, uid: 'ann', body: { kind: 'post', postId: 'post123' }, feedAdmin: null });
  assert.equal(refused.status, 403);
  assert.ok(main.docs.has('posts/post123'), 'nothing was removed');
});

test('removing a post removes it, with its comments and likes, from the feed and the older copy, and is logged', async () => {
  const main = fakeProject(seedMain());
  const feed = fakeProject(seedFeed());
  const result = await moderate({ mainAdmin: main, feedAdmin: feed, uid: 'boss', body: { kind: 'post', postId: 'post123' } });
  assert.deepEqual(result, { removed: 2, authorUid: 'ann' });
  assert.deepEqual([...feed.docs.keys()], []);
  assert.ok(![...main.docs.keys()].some((key) => key.startsWith('posts/')));
  const log = [...main.docs.entries()].find(([key]) => key.startsWith('moderationLog/'))?.[1];
  assert.equal(log.by, 'boss');
  assert.equal(log.kind, 'post');
  assert.equal(log.author, 'ann');
  await assert.rejects(moderate({ mainAdmin: main, feedAdmin: feed, uid: 'boss', body: { kind: 'post', postId: 'post123' } }), /already gone/);
});

test('removing a comment keeps the post and counts the comment off', async () => {
  const main = fakeProject(seedMain());
  const feed = fakeProject(seedFeed());
  const result = await moderate({ mainAdmin: main, feedAdmin: feed, uid: 'boss', body: { kind: 'comment', postId: 'post123', commentId: 'c1' } });
  assert.deepEqual(result, { removed: 2, authorUid: 'ben' });
  assert.ok(!feed.docs.has('posts/post123/replies/c1'));
  assert.ok(feed.docs.has('posts/post123/replies/c2'), 'the other comment stays');
  assert.equal(feed.docs.get('posts/post123').replyCount, 1);
  assert.ok(feed.docs.has('posts/post123'));
});

test('bad requests are refused', async () => {
  const main = fakeProject(seedMain());
  await assert.rejects(moderate({ mainAdmin: main, feedAdmin: null, uid: 'boss', body: { kind: 'post', postId: '../x' } }), /Bad request/);
  await assert.rejects(moderate({ mainAdmin: main, feedAdmin: null, uid: 'boss', body: { kind: 'user', postId: 'post123' } }), /Bad request/);
  await assert.rejects(moderate({ mainAdmin: main, feedAdmin: null, uid: 'boss', body: { kind: 'comment', postId: 'post123', commentId: '../c' } }), /Bad request/);
});

test('the health check names each project, says if it answers, and calls out a used-up allowance', async () => {
  const projects = [
    { id: 'grate-apex', name: 'Main', job: 'x', account: () => ({ ok: 1 }) },
    { id: 'grate-apex-3', name: 'Leagues', job: 'x', account: () => ({ slow: 1 }) },
    { id: 'grate-apex-4', name: 'Battles', job: 'x', account: () => ({ quota: 1 }) },
    { id: 'grate-apex-5', name: 'Online status', job: 'x', account: () => null },
  ];
  const written = [];
  const open = (account) => ({
    db: {
      doc: () => ({
        get: async () => {
          if (account.slow) await new Promise((resolve) => setTimeout(resolve, 30));
          return { exists: false };
        },
        // A used-up allowance for writes shows only when the check writes too.
        set: async (data) => {
          if (account.quota) throw new Error('Quota exceeded.');
          written.push(data);
        },
      }),
    },
  });
  const report = await health({ projects, open, env: { VERCEL_GIT_COMMIT_SHA: 'abcdef1234567890', VERCEL_ENV: 'production', EXPO_PUBLIC_FEED_HOME: 'grate-apex-7' } });
  assert.equal(report.build.commit, 'abcdef12');
  assert.deepEqual(report.switches, { chats: false, feed: true, notifications: false });
  const byId = Object.fromEntries(report.projects.map((project) => [project.id, project]));
  assert.equal(byId['grate-apex'].ok, true);
  assert.ok(byId['grate-apex-3'].ms >= 25);
  assert.equal(byId['grate-apex-4'].ok, false);
  assert.equal(byId['grate-apex-4'].quota, true);
  assert.equal(byId['grate-apex-5'].configured, false);
  assert.ok(!JSON.stringify(report).includes('private_key'), 'no secret ever leaves the server');
  assert.equal(written.length, 2, 'the two projects that answered were each written to once');
});

test('a project that never answers is reported as down, not waited for', async () => {
  const project = { id: 'grate-apex-8', name: 'x', job: 'y', account: () => ({ any: 1 }) };
  const open = () => ({ db: { doc: () => ({ get: () => new Promise(() => {}), set: async () => {} }) } });
  const result = await probeProject(project, { open, timeoutMs: 50 });
  assert.equal(result.ok, false);
  assert.match(result.error, /did not answer/i);
});

test('every Firebase project is in the health check', () => {
  assert.deepEqual(HEALTH_PROJECTS.map((project) => project.id), ['grate-apex', 'grate-apex-live', 'grate-apex-2', 'grate-apex-3', 'grate-apex-4', 'grate-apex-5', 'grate-apex-6', 'grate-apex-7', 'grate-apex-8']);
});

test('what a learner reported is read from its ticket', () => {
  assert.deepEqual(ticketTarget('Report · post abcDEF12: Spam'), { type: 'post', id: 'abcDEF12', postId: 'abcDEF12', reason: 'Spam' });
  assert.deepEqual(ticketTarget('Report · comment abcDEF12/c9X: Harassment or bullying — rude'), { type: 'comment', id: 'abcDEF12/c9X', postId: 'abcDEF12', commentId: 'c9X', reason: 'Harassment or bullying — rude' });
  assert.deepEqual(ticketTarget('Report · user u123456: Scam or fraud'), { type: 'user', id: 'u123456', reason: 'Scam or fraud' });
  assert.equal(ticketTarget('I cannot log in to my account'), null);
  // An older comment report carries only the comment's id: it can be read, but not removed from here.
  assert.deepEqual(ticketTarget('Report · comment c9X: Spam'), { type: 'comment', id: 'c9X', reason: 'Spam' });
});

test('the app, the server and the settings page are wired', () => {
  const battle = read('api/battle.mjs');
  assert.ok(battle.indexOf('verifyIdToken') < battle.indexOf('ADMIN_ACTIONS.has(body.action)'));
  const settings = read('src/app/settings.tsx');
  assert.match(settings, /\/learn\/learner-reports/);
  assert.match(settings, /\/learn\/admin-health/);
  assert.match(read('api/question-report.mjs'), /kind === 'content-report'/);
  const community = read('src/data/community.ts');
  assert.match(community, /void emailContentReport\(/);
  assert.match(read('src/components/social/community-posts-feed.tsx'), /removePostAsAdmin\(post\.id\)/);
  assert.match(read('src/components/social/community-posts-feed.tsx'), /report\('comment', selectedPost \? `\$\{selectedPost\.id\}\/\$\{comment\.id\}`/);
  const detail = read('src/components/social/post-detail.tsx');
  assert.match(detail, /Remove post \(admin\)/);
  assert.match(detail, /Remove comment \(admin\)/);
  for (const page of ['src/app/learn/learner-reports.tsx', 'src/app/learn/admin-health.tsx']) {
    assert.match(read(page), /useIsAdmin\(\)/, `${page} is for admins only`);
  }
});
