// The feed in grate-apex-7 (owner, 2026-12-18). The server side (api/_feed-home.mjs) is played against
// in-memory stand-ins for the main project and grate-apex-7; the app side is checked by reading the source
// (the switch is off by default, so the feed stays in the main project until it is turned on).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import {
  copyPost,
  createFriendsPost,
  endFriendship,
  moveAuthorPosts,
  openPrivate,
  FEED_ACCOUNT_VARIABLES,
  feedHomeAccount,
  feedHomeIsSeven,
  friendsOf,
  handleFeedAction,
  moveFeed,
  writeFeedUser,
} from '../api/_feed-home.mjs';
import { deleteFromProject } from '../server/account-deletion.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');

/** A stand-in for api/_admin-rest.mjs's db: documents by path with raw `fields`, queries with order and limit. */
function fakeProject(seed = {}, { pageSize = 50 } = {}) {
  const docs = new Map(Object.entries(seed).map(([path, data]) => [path, { data: structuredClone(data), fields: { __raw: structuredClone(data) } }]));
  const refOf = (path) => ({
    id: path.split('/').pop(),
    path,
    parent: { parent: path.split('/').length > 2 ? refOf(path.split('/').slice(0, -2).join('/')) : null },
    collection: (name) => collectionOf(`${path}/${name}`),
    get: async () => {
      const found = docs.get(path);
      return { exists: Boolean(found), id: path.split('/').pop(), ref: refOf(path), fields: found?.fields ?? null, data: () => (found ? structuredClone(found.data) : undefined) };
    },
    set: async (data, precondition) => {
      if (precondition?.exists === false && docs.has(path)) throw Object.assign(new Error('exists'), { code: 9 });
      docs.set(path, { data: structuredClone(data), fields: { __raw: structuredClone(data) } });
    },
    update: async (changes) => {
      const found = docs.get(path);
      if (!found) throw new Error('not found');
      for (const [key, value] of Object.entries(changes)) {
        const parts = key.split('.');
        const last = parts.pop();
        const target = parts.reduce((current, part) => (current[part] ??= {}), found.data);
        if (value?.__inc) target[last] = (target[last] ?? 0) + value.__inc;
        else target[last] = value;
      }
    },
    delete: async () => { docs.delete(path); },
  });
  const childrenOf = (path) => [...docs.keys()].filter((key) => key.startsWith(`${path}/`) && key.slice(path.length + 1).split('/').length === 1).sort();
  const asDoc = (key) => ({ id: key.split('/').pop(), ref: refOf(key), fields: docs.get(key).fields, data: () => structuredClone(docs.get(key).data) });
  const millis = (value) => (value instanceof Date ? value.getTime() : Number(value) || 0);
  const queryOf = (path, keep) => {
    const state = { order: null, max: null };
    const self = {
      orderBy: (field, dir = 'asc') => { state.order = { field, dir }; return self; },
      limit: (n) => { state.max = n; return self; },
      get: async () => {
        let keys = childrenOf(path).filter((key) => keep(docs.get(key).data));
        if (state.order) {
          const sign = state.order.dir === 'desc' ? -1 : 1;
          keys = keys.sort((a, b) => sign * (millis(docs.get(a).data[state.order.field]) - millis(docs.get(b).data[state.order.field])));
        }
        if (state.max) keys = keys.slice(0, state.max);
        return { docs: keys.map(asDoc) };
      },
    };
    return self;
  };
  const collectionOf = (path) => ({
    id: path.split('/').pop(),
    path,
    where: (field, op, value) => queryOf(path, (data) => (op === '>' ? millis(data[field]) > millis(value) : data[field] === value)),
    orderBy: (field, dir) => queryOf(path, () => true).orderBy(field, dir),
    list: async (max = 1000) => {
      const keys = childrenOf(path).slice(0, Math.min(pageSize * 100, max));
      return { docs: keys.map(asDoc), nextPageToken: null };
    },
  });
  return {
    docs,
    db: {
      doc: refOf,
      collection: collectionOf,
      createMissing: async (items) => {
        let created = 0;
        for (const item of items) {
          if (docs.has(item.path)) continue;
          const raw = item.fields ? item.fields.__raw : item.data;
          docs.set(item.path, { data: structuredClone(raw), fields: { __raw: structuredClone(raw) } });
          created += 1;
        }
        return created;
      },
    },
  };
}

const mainSeed = () => ({
  'users/a': { username: 'ann' },
  'users/b': { username: 'ben' },
  'users/c': { username: 'cy' },
  'follows/a_b': { follower: 'a', followee: 'b' },
  'follows/b_a': { follower: 'b', followee: 'a' },
  'follows/a_c': { follower: 'a', followee: 'c' }, // c does not follow back
  'blocks/a_c': { blocker: 'a', blocked: 'c' },
  'posts/p1': { authorUid: 'a', authorName: 'ann', title: 'Old', body: 'old post', createdAt: new Date(1000), likeCount: 1, replyCount: 1, visibility: 'everyone' },
  'posts/p1/likes/b': { username: 'ben' },
  'posts/p1/replies/r1': { authorUid: 'b', authorName: 'ben', body: 'nice' },
  'posts/p2': { authorUid: 'b', authorName: 'ben', title: 'Newer', body: 'newer post', createdAt: new Date(2000), likeCount: 0, replyCount: 0, visibility: 'everyone' },
  'posts/p3': { authorUid: 'a', authorName: 'ann', title: '', body: '', createdAt: new Date(3000), visibility: 'friends' },
  'posts/p3/private/content': { title: 'Friends only', body: 'secret words' },
});

test('the switch is off unless the setting says grate-apex-7', () => {
  assert.equal(feedHomeIsSeven({}), false);
  assert.equal(feedHomeIsSeven({ EXPO_PUBLIC_FEED_HOME: 'main' }), false);
  assert.equal(feedHomeIsSeven({ EXPO_PUBLIC_FEED_HOME: ' grate-apex-7 ' }), true);
});

test('the service account is found under the owner\'s name and the other spellings', () => {
  assert.equal(FEED_ACCOUNT_VARIABLES[0], 'GRATEAPEX_7_SERVICE_ACCOUNT');
  const saved = Object.fromEntries(FEED_ACCOUNT_VARIABLES.map((name) => [name, process.env[name]]));
  try {
    for (const name of FEED_ACCOUNT_VARIABLES) delete process.env[name];
    assert.equal(feedHomeAccount(), null);
    process.env.GRATEAPEX_7_SERVICE_ACCOUNT = JSON.stringify({ client_email: 'x@y.iam.gserviceaccount.com', private_key: 'k' });
    assert.equal(feedHomeAccount().client_email, 'x@y.iam.gserviceaccount.com');
  } finally {
    for (const [name, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
});

test('my friends are the people who follow me and whom I follow, plus me', async () => {
  const main = fakeProject(mainSeed());
  assert.deepEqual((await friendsOf(main.db, 'a')).sort(), ['a', 'b']);
  assert.deepEqual((await friendsOf(main.db, 'c')).sort(), ['c']);
});

test('signing in records my current username where the rules can read it', async () => {
  const main = fakeProject(mainSeed());
  const home = fakeProject();
  assert.equal(await writeFeedUser({ mainDb: main.db, homeDb: home.db, uid: 'a' }), 'ann');
  assert.equal(home.docs.get('feedUsers/a').data.username, 'ann');
  await assert.rejects(writeFeedUser({ mainDb: main.db, homeDb: home.db, uid: 'zed' }), /username/);
});

test('a friends-only post is made by the server, with its shell, its words and who may open it', async () => {
  const main = fakeProject(mainSeed());
  const home = fakeProject();
  const made = await createFriendsPost({ mainDb: main.db, homeDb: home.db, uid: 'a', body: { title: 'Revision tips', body: 'Start early', media: [{ t: 'image', url: 'https://res.cloudinary.com/x.jpg' }, { t: 'image', url: 'javascript:alert(1)' }] } });
  const shell = home.docs.get(`posts/${made.id}`).data;
  assert.equal(shell.title, '');
  assert.equal(shell.body, '');
  assert.equal(shell.visibility, 'friends');
  assert.equal(shell.authorName, 'ann', 'the name comes from the main project, not from the app');
  assert.equal(shell.authorUid, 'a');
  const words = home.docs.get(`posts/${made.id}/private/content`).data;
  assert.equal(words.title, 'Revision tips');
  assert.equal(words.media.length, 1, 'only https pictures are kept');
  assert.deepEqual(home.docs.get(`posts/${made.id}/private/viewers`).data.uids.sort(), ['a', 'b']);
  await assert.rejects(createFriendsPost({ mainDb: main.db, homeDb: home.db, uid: 'a', body: { title: 'x', body: 'y' } }), /3 characters/);
});

test('one post is copied with its likes, comments and private words, and never over a post already there', async () => {
  const main = fakeProject(mainSeed());
  const home = fakeProject({ 'posts/p1': { title: 'Edited on grate-apex-7', authorUid: 'a' } });
  const cache = new Map();
  await copyPost({ mainDb: main.db, homeDb: home.db, postId: 'p1', friendsCache: cache });
  assert.equal(home.docs.get('posts/p1').data.title, 'Edited on grate-apex-7');
  assert.ok(home.docs.has('posts/p1/likes/b') && home.docs.has('posts/p1/replies/r1'));
  await copyPost({ mainDb: main.db, homeDb: home.db, postId: 'p3', friendsCache: cache });
  assert.equal(home.docs.get('posts/p3/private/content').data.body, 'secret words');
  assert.deepEqual(home.docs.get('posts/p3/private/viewers').data.uids.sort(), ['a', 'b']);
});

test('the move copies the newest posts and every block once, then my posts, then newer posts', async () => {
  const main = fakeProject(mainSeed());
  const home = fakeProject();
  let clock = Date.parse('2026-12-24T09:00:00Z');
  const now = () => clock;
  assert.deepEqual(await moveFeed({ mainDb: main.db, homeDb: home.db, uid: 'a', now }), { done: true });
  for (const path of ['posts/p1', 'posts/p2', 'posts/p3', 'posts/p1/likes/b', 'blocks/a_c', 'feedMoves/global', 'feedMoves/a']) assert.ok(home.docs.has(path), `${path} is copied`);
  assert.equal(home.docs.get('feedMoves/global').data.done, true);
  assert.equal(home.docs.get('feedMoves/global').data.latest, 3000);
  // A post made in the main project by an older app version reaches the new feed at the next look,
  // which is at most every hour for everybody together (2026-12-31; 10 minutes before).
  main.docs.set('posts/p4', { data: { authorUid: 'c', authorName: 'cy', title: 'From an old app', body: 'hello there', createdAt: new Date(5000), visibility: 'everyone' }, fields: { __raw: { authorUid: 'c', authorName: 'cy', title: 'From an old app', body: 'hello there', createdAt: new Date(5000), visibility: 'everyone' } } });
  clock += 30 * 60_000;
  await moveFeed({ mainDb: main.db, homeDb: home.db, uid: 'a', now });
  assert.ok(!home.docs.has('posts/p4'), 'not looked for within the hour');
  clock += 31 * 60_000;
  await moveFeed({ mainDb: main.db, homeDb: home.db, uid: 'b', now });
  assert.ok(home.docs.has('posts/p4'));
  assert.equal(home.docs.get('feedMoves/global').data.latest, 5000);
  // Asking again changes nothing.
  const before = home.docs.size;
  clock += 61 * 60_000;
  await moveFeed({ mainDb: main.db, homeDb: home.db, uid: 'a', now });
  assert.equal(home.docs.size, before);
});

test('the move carries on after a stop', async () => {
  const main = fakeProject(mainSeed());
  const home = fakeProject();
  let tick = 0;
  const now = () => (tick += 1000);
  let calls = 0;
  let result;
  do {
    result = await moveFeed({ mainDb: main.db, homeDb: home.db, uid: 'a', budgetMs: 3500, now });
    calls += 1;
  } while (!result.done && calls < 30);
  assert.equal(result.done, true);
  assert.ok(calls > 1, 'it took more than one step');
  for (const path of ['posts/p1', 'posts/p2', 'posts/p3']) assert.ok(home.docs.has(path));
});

test('the actions say 503 when grate-apex-7 is not connected, and make a token and username record otherwise', async () => {
  const saved = Object.fromEntries(FEED_ACCOUNT_VARIABLES.map((name) => [name, process.env[name]]));
  try {
    for (const name of FEED_ACCOUNT_VARIABLES) delete process.env[name];
    assert.equal((await handleFeedAction({ action: 'feed-token', mainAdmin: fakeProject(), uid: 'a', body: {} })).status, 503);
  } finally {
    for (const [name, value] of Object.entries(saved)) if (value !== undefined) process.env[name] = value;
  }
  const main = fakeProject(mainSeed());
  const home = fakeProject();
  const homeAdmin = { db: home.db, auth: { createCustomToken: async (uid) => `token-for-${uid}` } };
  const token = await handleFeedAction({ action: 'feed-token', mainAdmin: main, uid: 'a', body: {}, homeAdmin });
  assert.deepEqual(token, { status: 200, body: { customToken: 'token-for-a' } });
  assert.equal(home.docs.get('feedUsers/a').data.username, 'ann');
  const made = await handleFeedAction({ action: 'feed-friends-post', mainAdmin: main, uid: 'a', body: { title: 'Hello there', body: 'Friends only post' }, homeAdmin });
  assert.equal(made.status, 200);
  assert.ok(home.docs.has(`posts/${made.body.id}/private/viewers`));
});

test('deleting an account clears my posts, blocks and records in grate-apex-7, and leaves other people\'s', async () => {
  const project = fakeProject({
    'feedUsers/a': { username: 'ann' },
    'feedMoves/a': { done: true },
    'blocks/a_c': { blocker: 'a', blocked: 'c' },
    'blocks/b_a': { blocker: 'b', blocked: 'a' },
    'posts/p1': { authorUid: 'a', title: 'mine' },
    'posts/p1/likes/b': { username: 'ben' },
    'posts/p2': { authorUid: 'b', title: 'theirs' },
  });
  project.db.recursiveDelete = async (ref) => { for (const key of [...project.docs.keys()]) if (key === ref.path || key.startsWith(`${ref.path}/`)) project.docs.delete(key); };
  project.db.collectionGroup = () => ({ where: () => ({ get: async () => ({ docs: [] }) }) });
  const FieldValue = { delete: () => ({}), increment: (n) => ({ __inc: n }), arrayRemove: () => ({}) };
  await deleteFromProject({ db: project.db, FieldValue, name: 'grate-apex-7', username: 'ann' }, 'a');
  const left = [...project.docs.keys()].sort();
  assert.deepEqual(left, ['blocks/b_a', 'posts/p2']);
});

test('the app uses grate-apex-7 only when the setting says so, and every feed call goes through feedDb', () => {
  const home = read('src/data/feed-home.ts');
  assert.match(home, /EXPO_PUBLIC_FEED_HOME === 'grate-apex-7'/);
  assert.match(home, /FEED_ON_GRATE_APEX_7 \? grateApex7Db : db/);
  for (const file of ['src/data/community.ts', 'src/data/stumps.ts', 'src/data/polls.ts', 'src/data/social.ts']) {
    const source = read(file);
    assert.doesNotMatch(source, /(?:doc|collection)\(db, 'posts'/, `${file} must use feedDb for posts`);
  }
  const community = read('src/data/community.ts');
  assert.match(community, /serverFeed<\{ id: string; content: DocumentData \}>\('feed-friends-post'/);
  assert.match(community, /setDoc\(doc\(feedDb, 'blocks'/, 'a block is also written where the feed\'s rules look it up');
});

test('the server hands out the feed actions only after the main sign-in was checked', () => {
  const battle = read('api/battle.mjs');
  assert.ok(battle.indexOf('verifyIdToken') < battle.indexOf('FEED_ACTIONS.has(body.action)'));
  assert.match(read('api/delete-account.mjs'), /'grate-apex-7', feedHomeAccount/);
  assert.match(read('api/poll.mjs'), /feedHomeIsSeven\(\)/);
  assert.match(read('api/push.mjs'), /feedRead\(`posts\/\$\{postId\}`/);
});

test('the grate-apex-7 rules compare names with the server\'s record, keep friends-only posts to the server and never read the main project', () => {
  const rules = read('firestore.grate-apex-7.rules');
  assert.match(rules, /authorName == myName\(\)/);
  assert.match(rules, /get\('visibility', 'everyone'\) == 'everyone'/);
  assert.match(rules, /match \/feedUsers\/\{uid\} \{\s+allow read, write: if false;/);
  assert.match(rules, /match \/\{document=\*\*\} \{\s+allow read, write: if false;/);
  assert.doesNotMatch(rules, /documents\/follows|documents\/users\//, 'follows and users live in the main project');
});

test('a friend made after a friends-only post asks to open it, and is let in only if they are friends now and not blocked', async () => {
  const main = fakeProject(mainSeed());
  const home = fakeProject();
  const made = await createFriendsPost({ mainDb: main.db, homeDb: home.db, uid: 'a', body: { title: 'Revision tips', body: 'Start early' } });
  // c is not a friend of a: refused.
  await assert.rejects(openPrivate({ mainDb: main.db, homeDb: home.db, uid: 'c', postId: made.id }), /Only friends/);
  // c and a become friends later (and c was never blocked).
  main.docs.delete('blocks/a_c');
  main.docs.set('follows/c_a', { data: { follower: 'c', followee: 'a' }, fields: {} });
  const opened = await openPrivate({ mainDb: main.db, homeDb: home.db, uid: 'c', postId: made.id });
  assert.equal(opened.content.body, 'Start early');
  assert.ok(home.docs.get(`posts/${made.id}/private/viewers`).data.uids.includes('c'));
  // A block stops it, whatever the follows say.
  main.docs.set('follows/z_a', { data: { follower: 'z', followee: 'a' }, fields: {} });
  main.docs.set('follows/a_z', { data: { follower: 'a', followee: 'z' }, fields: {} });
  main.docs.set('blocks/a_z', { data: { blocker: 'a', blocked: 'z' }, fields: {} });
  await assert.rejects(openPrivate({ mainDb: main.db, homeDb: home.db, uid: 'z', postId: made.id }), /Only friends/);
  // A public post has no private words.
  home.docs.set('posts/pub', { data: { authorUid: 'a', visibility: 'everyone' }, fields: {} });
  await assert.rejects(openPrivate({ mainDb: main.db, homeDb: home.db, uid: 'b', postId: 'pub' }), /not be found/);
});

test('when two friends stop being friends each is taken off the other\'s friends-only posts', async () => {
  const main = fakeProject(mainSeed());
  const home = fakeProject();
  const mine = await createFriendsPost({ mainDb: main.db, homeDb: home.db, uid: 'a', body: { title: 'From ann', body: 'Only for friends' } });
  const theirs = await createFriendsPost({ mainDb: main.db, homeDb: home.db, uid: 'b', body: { title: 'From ben', body: 'Also for friends' } });
  // Still friends: nothing is removed.
  assert.deepEqual(await endFriendship({ mainDb: main.db, homeDb: home.db, uid: 'a', otherId: 'b' }), { removed: 0 });
  main.docs.delete('follows/b_a');
  assert.deepEqual(await endFriendship({ mainDb: main.db, homeDb: home.db, uid: 'a', otherId: 'b' }), { removed: 2 });
  assert.ok(!home.docs.get(`posts/${mine.id}/private/viewers`).data.uids.includes('b'));
  assert.ok(!home.docs.get(`posts/${theirs.id}/private/viewers`).data.uids.includes('a'));
  assert.ok(home.docs.get(`posts/${mine.id}/private/viewers`).data.uids.includes('a'), 'the author keeps their own');
});

test('one author\'s older posts are copied on request, once', async () => {
  const main = fakeProject(mainSeed());
  const home = fakeProject();
  const args = { mainDb: main.db, homeDb: home.db, authorId: 'a', timeUp: () => false, friendsCache: new Map() };
  assert.equal(await moveAuthorPosts(args), true);
  assert.ok(home.docs.has('posts/p1') && home.docs.has('posts/p3') && !home.docs.has('posts/p2'));
  assert.equal(home.docs.get('feedMoves/a').data.done, true);
  const before = home.docs.size;
  assert.equal(await moveAuthorPosts(args), true);
  assert.equal(home.docs.size, before);
});

test('the app asks the server for a friend made later, copies a profile\'s posts on request, and tells it when friends part', () => {
  const community = read('src/data/community.ts');
  assert.match(community, /serverFeed<\{ content: DocumentData \}>\('feed-private'/);
  assert.match(community, /serverFeed\('feed-author'/);
  assert.match(community, /friendshipEnded\(blockedId\)/);
  const social = read('src/data/social.ts');
  assert.equal((social.match(/friendshipEnded\(/g) ?? []).length, 2, 'unfollow and remove');
  const ended = read('src/data/friendship-ended.ts');
  assert.match(ended, /'chat-friendship'/);
  assert.match(ended, /'feed-friendship'/);
});

test('the username record is written only when it is missing or changed, and a post\'s view records are not copied', async () => {
  const main = fakeProject(mainSeed());
  const home = fakeProject();
  let writes = 0;
  const countedSet = home.db.doc;
  home.db.doc = (path) => {
    const ref = countedSet(path);
    const set = ref.set;
    ref.set = async (...args) => { if (path.startsWith('feedUsers/')) writes += 1; return set(...args); };
    return ref;
  };
  await writeFeedUser({ mainDb: main.db, homeDb: home.db, uid: 'a' });
  await writeFeedUser({ mainDb: main.db, homeDb: home.db, uid: 'a' });
  await writeFeedUser({ mainDb: main.db, homeDb: home.db, uid: 'a' });
  assert.equal(writes, 1, 'three sign-ins, one write');
  main.docs.set('users/a', { data: { username: 'annie' }, fields: { __raw: { username: 'annie' } } });
  await writeFeedUser({ mainDb: main.db, homeDb: home.db, uid: 'a' });
  assert.equal(writes, 2, 'a changed name is written');
  assert.equal(home.docs.get('feedUsers/a').data.username, 'annie');
  // Views: the post is copied with its likes and comments but not its hundreds of view records.
  main.docs.set('posts/p1/views/b', { data: { at: 1 }, fields: { __raw: { at: 1 } } });
  main.docs.set('posts/p1/views/c', { data: { at: 2 }, fields: { __raw: { at: 2 } } });
  await copyPost({ mainDb: main.db, homeDb: home.db, postId: 'p1', friendsCache: new Map() });
  assert.ok(home.docs.has('posts/p1/likes/b'));
  assert.ok(![...home.docs.keys()].some((key) => key.includes('/views/')), 'no view records copied');
});

test('the apps carry on when the copy step fails, so a used-up allowance cannot make a feature unusable', () => {
  for (const file of ['src/data/feed-home.ts', 'src/data/chat-home.ts', 'src/data/alerts-home.ts']) {
    const source = read(file);
    assert.match(source, /carrying on|carry on/i, file);
    assert.doesNotMatch(source, /is still being moved\. Try again/, `${file} must not fail when the copy is slow`);
  }
});

test('a move stopped by a used-up allowance keeps what it copied, so it is not read again (2026-12-27)', async () => {
  const main = fakeProject({ 'posts/p1': { authorUid: 'a', createdAt: 1 }, 'posts/p2': { authorUid: 'a', createdAt: 2 } });
  const home = fakeProject();
  let fail = true;
  const read = [];
  const mainDb = {
    ...main.db,
    doc: (path) => {
      read.push(path);
      if (fail && path === 'posts/p2') throw new Error('runQuery failed (429)');
      return main.db.doc(path);
    },
  };
  const args = { mainDb, homeDb: home.db, authorId: 'a', timeUp: () => false, friendsCache: new Map() };
  await assert.rejects(moveAuthorPosts(args), /429/);
  assert.deepEqual(home.docs.get('feedMoves/a').data.copied, ['p1']);
  fail = false;
  read.length = 0;
  assert.equal(await moveAuthorPosts(args), true);
  assert.equal(read.includes('posts/p1'), false);
  assert.equal(home.docs.has('posts/p2'), true);
});
