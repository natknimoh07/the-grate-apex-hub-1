// Chats and groups in grate-apex-6 (owner, 2026-12-17). The server side (api/_chat-home.mjs) is played
// against in-memory stand-ins for the main project and grate-apex-6; the app side is checked by reading
// the source (the switch is off by default, so chats stay in the main project until it is turned on).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import {
  addGroupMember,
  areFriends,
  CHAT_ACCOUNT_VARIABLES,
  chatHomeAccount,
  chatHomeIsSix,
  createGroup,
  chatFriendship,
  handleChatAction,
  moveChats,
  openChat,
} from '../api/_chat-home.mjs';
import { deleteFromProject } from '../server/account-deletion.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');

/** A stand-in for api/_admin-rest.mjs's db: documents by path, raw `fields` kept as given. */
function fakeProject(seed = {}, { pageSize = 2 } = {}) {
  const docs = new Map(Object.entries(seed).map(([path, data]) => [path, { data: structuredClone(data), fields: { __raw: structuredClone(data) } }]));
  const refOf = (path) => ({
    id: path.split('/').pop(),
    path,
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
        if (value?.__remove) target[last] = target[last].filter((item) => !value.__remove.includes(item));
        else if (value?.__delete) delete target[last];
        else target[last] = value;
      }
      found.fields = { __raw: structuredClone(found.data) };
    },
    delete: async () => { docs.delete(path); },
  });
  const childrenOf = (path) => [...docs.keys()].filter((key) => key.startsWith(`${path}/`) && key.slice(path.length + 1).split('/').length === 1).sort();
  const collectionOf = (path) => ({
    id: path.split('/').pop(),
    path,
    where: (field, op, value) => {
      const millis = (item) => (item instanceof Date ? item.getTime() : Number(item) || 0);
      const keep = (data) => (op === 'array-contains' ? (data[field] ?? []).includes(value) : op === '>' ? millis(data[field]) > millis(value) : data[field] === value);
      const state = { order: null, max: null };
      const self = {
        orderBy: (orderField, dir = 'asc') => { state.order = { field: orderField, sign: dir === 'desc' ? -1 : 1 }; return self; },
        limit: (n) => { state.max = n; return self; },
        get: async () => {
          let keys = childrenOf(path).filter((key) => keep(docs.get(key).data));
          if (state.order) keys = keys.sort((a, b) => state.order.sign * (millis(docs.get(a).data[state.order.field]) - millis(docs.get(b).data[state.order.field])));
          if (state.max) keys = keys.slice(0, state.max);
          return { docs: keys.map((key) => ({ id: key.split('/').pop(), ref: refOf(key), fields: docs.get(key).fields, data: () => structuredClone(docs.get(key).data) })) };
        },
      };
      return self;
    },
    list: async (max = 1000, start) => {
      const keys = childrenOf(path);
      const from = start ? Number(start) : 0;
      const slice = keys.slice(from, from + Math.min(pageSize, max));
      const next = from + slice.length < keys.length ? String(from + slice.length) : null;
      return { docs: slice.map((key) => ({ id: key.split('/').pop(), fields: docs.get(key).fields, data: () => structuredClone(docs.get(key).data) })), nextPageToken: next };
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
          docs.set(item.path, { data: structuredClone(item.fields.__raw), fields: structuredClone(item.fields) });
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
  'follows/a_b': { follower: 'a' },
  'follows/b_a': { follower: 'b' },
  'follows/a_c': { follower: 'a' }, // c does not follow back
  'chats/a_b': { members: ['a', 'b'], lastText: 'hi', lastAt: 5, lastFrom: 'b', seen: { a: 1 } },
  'chats/a_b/messages/m1': { from: 'a', text: 'hello', createdAt: 1 },
  'chats/a_b/messages/m2': { from: 'b', text: 'hi', createdAt: 2 },
  'chats/a_b/messages/m3': { from: 'a', text: 'again', createdAt: 3 },
  'friendStreaks/a_b': { covered: ['2026-12-01'] },
  'chats/b_x': { members: ['b', 'x'], lastText: 'not mine' },
  'chats/b_x/messages/n1': { from: 'x', text: 'private', createdAt: 1 },
  'groups/g1': { ownerUid: 'a', memberUids: ['a', 'b'], members: { a: 'ann', b: 'ben' }, name: 'Study' },
  'groups/g1/messages/gm1': { authorUid: 'a', authorName: 'ann', text: 'welcome', createdAt: 1 },
  'groups/g1/stumpAnswers/gm1_b': { from: 'b', to: 'a', stump: 'gm1' },
  'groups/g2': { ownerUid: 'x', memberUids: ['x'], members: { x: 'xo' }, name: 'Other' },
});

test('the switch is off unless the setting says grate-apex-6', () => {
  assert.equal(chatHomeIsSix({}), false);
  assert.equal(chatHomeIsSix({ EXPO_PUBLIC_CHAT_HOME: 'main' }), false);
  assert.equal(chatHomeIsSix({ EXPO_PUBLIC_CHAT_HOME: ' grate-apex-6 ' }), true);
});

test('the service account is found under the owner\'s name and the other spellings', () => {
  assert.equal(CHAT_ACCOUNT_VARIABLES[0], 'GRATEAPEX_6_SERVICE_ACCOUNT');
  const saved = Object.fromEntries(CHAT_ACCOUNT_VARIABLES.map((name) => [name, process.env[name]]));
  try {
    for (const name of CHAT_ACCOUNT_VARIABLES) delete process.env[name];
    assert.equal(chatHomeAccount(), null);
    process.env.GRATEAPEX_6_SERVICE_ACCOUNT = JSON.stringify({ client_email: 'x@y.iam.gserviceaccount.com', private_key: 'k' });
    assert.equal(chatHomeAccount().client_email, 'x@y.iam.gserviceaccount.com');
  } finally {
    for (const [name, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
});

test('a chat can be opened only between friends who follow each other', async () => {
  const main = fakeProject(mainSeed());
  const home = fakeProject();
  assert.equal(await areFriends(main.db, 'a', 'b'), true);
  assert.equal(await areFriends(main.db, 'a', 'c'), false);
  const opened = await openChat({ mainDb: main.db, homeDb: home.db, uid: 'b', friendId: 'a' });
  assert.equal(opened.id, 'a_b');
  assert.deepEqual(home.docs.get('chats/a_b').data.members, ['a', 'b']);
  assert.equal(home.docs.get('chats/a_b').data.lastFrom, 'b');
  assert.equal(home.docs.get('chats/a_b').data.names.b, 'ben');
  await assert.rejects(openChat({ mainDb: main.db, homeDb: home.db, uid: 'a', friendId: 'c' }), /follow you back/);
  await assert.rejects(openChat({ mainDb: main.db, homeDb: home.db, uid: 'a', friendId: 'a' }));
  await assert.rejects(openChat({ mainDb: main.db, homeDb: home.db, uid: 'a', friendId: '../x' }));
  assert.equal(home.docs.has('chats/a_c'), false);
  // Opening again keeps the chat as it is.
  home.docs.get('chats/a_b').data.lastText = 'kept';
  await openChat({ mainDb: main.db, homeDb: home.db, uid: 'a', friendId: 'b' });
  assert.equal(home.docs.get('chats/a_b').data.lastText, 'kept');
});

test('a group is made with names from the main project, and only friends are added by its owner', async () => {
  const main = fakeProject(mainSeed());
  const home = fakeProject();
  const made = await createGroup({ mainDb: main.db, homeDb: home.db, uid: 'a', name: ' Anatomy ', description: 'x', memberUids: ['b', 'c', 'a', 'b'] });
  const group = home.docs.get(`groups/${made.id}`).data;
  assert.equal(group.ownerUid, 'a');
  assert.deepEqual(group.memberUids, ['a', 'b']);
  assert.deepEqual(group.members, { a: 'ann', b: 'ben' });
  assert.deepEqual(made.failed, ['c']);
  assert.equal(group.name, 'Anatomy');
  await assert.rejects(createGroup({ mainDb: main.db, homeDb: home.db, uid: 'a', name: 'x', description: '', memberUids: [] }), /2–40/);
  // Only the owner adds, one at a time, never past 20.
  await assert.rejects(addGroupMember({ mainDb: main.db, homeDb: home.db, uid: 'b', groupId: made.id, friendId: 'c' }), /owner/);
  await assert.rejects(addGroupMember({ mainDb: main.db, homeDb: home.db, uid: 'a', groupId: made.id, friendId: 'c' }), /follow you back/);
  home.docs.get(`groups/${made.id}`).data.memberUids = Array.from({ length: 20 }, (_, i) => `u${i}`).concat([]).slice(0, 19).concat(['a']);
  await assert.rejects(addGroupMember({ mainDb: main.db, homeDb: home.db, uid: 'a', groupId: made.id, friendId: 'b' }), /20 members/);
});

test('the move copies my chats and groups with their messages, and nothing of other people', async () => {
  const main = fakeProject(mainSeed());
  const home = fakeProject();
  let result = await moveChats({ mainDb: main.db, homeDb: home.db, uid: 'a' });
  while (!result.done) result = await moveChats({ mainDb: main.db, homeDb: home.db, uid: 'a' });
  const copied = [...home.docs.keys()].filter((key) => key !== 'chatMoves/a' && !key.startsWith('chatCopies/')).sort();
  assert.deepEqual(copied, [
    'chats/a_b', 'chats/a_b/messages/m1', 'chats/a_b/messages/m2', 'chats/a_b/messages/m3',
    'friendStreaks/a_b',
    'groups/g1', 'groups/g1/messages/gm1', 'groups/g1/stumpAnswers/gm1_b',
  ]);
  assert.equal(home.docs.get('chatMoves/a').data.done, true);
  assert.deepEqual(home.docs.get('chats/a_b').fields, main.docs.get('chats/a_b').fields, 'copied exactly');
  // Once done, asking again costs nothing and changes nothing.
  assert.deepEqual(await moveChats({ mainDb: main.db, homeDb: home.db, uid: 'a' }), { done: true });
});

test('a chat copied whole for one member is not read again in full for the next (2026-12-23)', async () => {
  const main = fakeProject(mainSeed());
  const home = fakeProject();
  let result = await moveChats({ mainDb: main.db, homeDb: home.db, uid: 'a' });
  while (!result.done) result = await moveChats({ mainDb: main.db, homeDb: home.db, uid: 'a' });
  assert.equal(home.docs.get('chatCopies/chats_a_b').data.done, true);
  // An older app version left one more message in the main project after the copy.
  main.docs.set('chats/a_b/messages/m4', { data: { from: 'b', text: 'late', createdAt: 4 }, fields: { __raw: { from: 'b', text: 'late', createdAt: 4 } } });
  const listed = [];
  const realCollection = main.db.collection;
  main.db.collection = (path) => {
    const collection = realCollection(path);
    return { ...collection, list: (...args) => { listed.push(path); return collection.list(...args); } };
  };
  result = await moveChats({ mainDb: main.db, homeDb: home.db, uid: 'b' });
  while (!result.done) result = await moveChats({ mainDb: main.db, homeDb: home.db, uid: 'b' });
  assert.ok(!listed.includes('chats/a_b/messages'), 'the shared chat is not listed again');
  assert.ok(listed.includes('chats/b_x/messages'), "b's other chat is copied in full the first time");
  assert.ok(home.docs.has('chats/a_b/messages/m4'), 'the newer message arrives');
  assert.equal(new Date(home.docs.get('chatCopies/chats_a_b').data.newest).getTime(), 4);
});

test('the move never overwrites what is already in grate-apex-6, and carries on after a stop', async () => {
  const main = fakeProject(mainSeed());
  const home = fakeProject({ 'chats/a_b': { members: ['a', 'b'], lastText: 'newer, sent on grate-apex-6', lastAt: 99, lastFrom: 'a' }, 'chats/a_b/messages/new1': { from: 'a', text: 'sent here', createdAt: 50 } });
  // A clock that runs out after the first chat, so the move has to be called again.
  let tick = 0;
  const now = () => (tick += 5000);
  let calls = 0;
  let result;
  do {
    result = await moveChats({ mainDb: main.db, homeDb: home.db, uid: 'b', budgetMs: 6000, now });
    calls += 1;
  } while (!result.done && calls < 20);
  assert.equal(result.done, true);
  assert.ok(calls > 1, 'it took more than one step');
  assert.equal(home.docs.get('chats/a_b').data.lastText, 'newer, sent on grate-apex-6');
  assert.ok(home.docs.has('chats/a_b/messages/new1'));
  assert.ok(home.docs.has('chats/a_b/messages/m1'));
  assert.ok(home.docs.has('groups/g1'));
  assert.ok(home.docs.has('chats/b_x/messages/n1'), 'b is in chats/b_x too');
});

test('the actions say 503 when grate-apex-6 is not connected, and make a sign-in token otherwise', async () => {
  const saved = Object.fromEntries(CHAT_ACCOUNT_VARIABLES.map((name) => [name, process.env[name]]));
  try {
    for (const name of CHAT_ACCOUNT_VARIABLES) delete process.env[name];
    const none = await handleChatAction({ action: 'chat-token', mainAdmin: fakeProject(), uid: 'a', body: {} });
    assert.equal(none.status, 503);
  } finally {
    for (const [name, value] of Object.entries(saved)) if (value !== undefined) process.env[name] = value;
  }
  const main = fakeProject(mainSeed());
  const home = fakeProject();
  const homeAdmin = { db: home.db, auth: { createCustomToken: async (uid) => `token-for-${uid}` } };
  const token = await handleChatAction({ action: 'chat-token', mainAdmin: main, uid: 'a', body: {}, homeAdmin });
  assert.deepEqual(token, { status: 200, body: { customToken: 'token-for-a' } });
  const open = await handleChatAction({ action: 'chat-open', mainAdmin: main, uid: 'a', body: { friendId: 'c' }, homeAdmin });
  assert.equal(open.status, 403);
  const ok = await handleChatAction({ action: 'chat-open', mainAdmin: main, uid: 'a', body: { friendId: 'b' }, homeAdmin });
  assert.deepEqual(ok, { status: 200, body: { id: 'a_b' } });
});

test('deleting an account clears my chats and groups in grate-apex-6 and leaves other people\'s', async () => {
  const project = fakeProject({
    'chatMoves/a': { done: true },
    'chats/a_b': { members: ['a', 'b'] },
    'chats/a_b/messages/m1': { from: 'a', text: 'mine' },
    'chats/a_b/messages/m2': { from: 'b', text: 'theirs' },
    'groups/g1': { ownerUid: 'x', memberUids: ['a', 'x'], members: { a: 'ann', x: 'xo' } },
    'groups/g1/messages/gm1': { authorUid: 'a', text: 'mine' },
    'groups/g1/messages/gm2': { authorUid: 'x', text: 'theirs' },
    'groups/g2': { ownerUid: 'a', memberUids: ['a'], members: { a: 'ann' } },
    'groups/g2/messages/gm9': { authorUid: 'a', text: 'mine' },
  });
  project.db.recursiveDelete = async (ref) => { for (const key of [...project.docs.keys()]) if (key === ref.path || key.startsWith(`${ref.path}/`)) project.docs.delete(key); };
  const FieldValue = { delete: () => ({ __delete: true }), arrayRemove: (...values) => ({ __remove: values }) };
  await deleteFromProject({ db: project.db, FieldValue, name: 'grate-apex-6' }, 'a');
  const left = [...project.docs.keys()].sort();
  assert.ok(!left.includes('chatMoves/a'));
  assert.ok(!left.includes('chats/a_b/messages/m1'));
  assert.ok(left.includes('chats/a_b/messages/m2'));
  assert.ok(!left.some((key) => key.startsWith('groups/g2')), 'a group I own is deleted');
  assert.ok(!left.includes('groups/g1/messages/gm1'));
  assert.ok(left.includes('groups/g1/messages/gm2'));
  assert.deepEqual(project.docs.get('groups/g1').data.memberUids, ['x']);
});

test('the app uses grate-apex-6 only when the setting says so, and every chat call goes through chatDb', () => {
  const home = read('src/data/chat-home.ts');
  assert.match(home, /EXPO_PUBLIC_CHAT_HOME === 'grate-apex-6'/);
  assert.match(home, /CHAT_ON_GRATE_APEX_6 \? grateApex6Db : db/);
  for (const file of ['src/data/chat.ts', 'src/data/friend-streak-store.ts', 'src/data/stumps.ts']) {
    const source = read(file);
    assert.doesNotMatch(source, /(?:doc|collection)\(db, '(?:chats|groups|friendStreaks)'/, `${file} must use chatDb`);
    assert.match(source, /chatDb/);
  }
  // group-chat.ts keeps `db` only in the two branches that run when chats are still in the main project.
  const groups = read('src/data/group-chat.ts');
  assert.equal((groups.match(/(?:doc|collection)\(db, 'groups'/g) ?? []).length, 2);
  assert.match(groups, /chatDb/);
  // community.ts keeps `db` only in the branches that run when chats are still in the main project.
  const community = read('src/data/community.ts');
  const direct = community.match(/(?:doc|collection)\(db, '(?:chats|groups)'/g) ?? [];
  assert.equal(direct.length, 3, 'only the three main-project branches (create group, invite, open chat) use db');
  assert.match(community, /serverChat<\{ id: string \}>\('chat-open'/);
});

test('the server hands out the chat actions only after the main sign-in was checked', () => {
  const battle = read('api/battle.mjs');
  assert.ok(battle.indexOf('verifyIdToken') < battle.indexOf('CHAT_ACTIONS.has(body.action)'));
  assert.match(read('api/delete-account.mjs'), /'grate-apex-6', chatHomeAccount/);
  assert.match(read('api/poll.mjs'), /chatHomeIsSix\(\)/);
  assert.match(read('api/push.mjs'), /chatRead\(`chats\/\$\{chatId\}`/);
});

test('the grate-apex-6 rules let only members in, and the server alone make chats, groups and the move marker', () => {
  const rules = read('firestore.grate-apex-6.rules');
  assert.match(rules, /match \/chats\/\{cid\}[\s\S]*?allow create: if false;/);
  assert.match(rules, /match \/groups\/\{gid\}[\s\S]*?allow create: if false;/);
  assert.match(rules, /authorName == get\(.*groups\/\$\(gid\)\)\.data\.members\[request\.auth\.uid\]/);
  assert.match(rules, /match \/\{document=\*\*\} \{\s+allow read, write: if false;/);
  assert.doesNotMatch(rules, /documents\/follows|exists\(/, 'the main project\'s follows cannot be read from here');
});

test('a chat is closed when the two stop following each other, and reopened when they are friends again', async () => {
  const main = fakeProject(mainSeed());
  const home = fakeProject({ 'chats/a_b': { members: ['a', 'b'], lastText: 'hi', lastFrom: 'a' } });
  // Still friends: nothing changes.
  assert.deepEqual(await chatFriendship({ mainDb: main.db, homeDb: home.db, uid: 'a', otherId: 'b' }), { closed: false, exists: true });
  assert.equal(home.docs.get('chats/a_b').data.closed, undefined);
  // b stops following a (the follow document is gone from the main project).
  main.docs.delete('follows/b_a');
  assert.deepEqual(await chatFriendship({ mainDb: main.db, homeDb: home.db, uid: 'a', otherId: 'b' }), { closed: true, exists: true });
  assert.equal(home.docs.get('chats/a_b').data.closed, true);
  // Opening it later (even from an older app that never told the server) closes it too, and keeps it readable.
  const opened = await openChat({ mainDb: main.db, homeDb: home.db, uid: 'b', friendId: 'a' });
  assert.deepEqual(opened, { id: 'a_b', closed: true });
  // They follow each other again.
  main.docs.set('follows/b_a', { data: { follower: 'b', followee: 'a' }, fields: {} });
  assert.deepEqual(await openChat({ mainDb: main.db, homeDb: home.db, uid: 'a', friendId: 'b' }), { id: 'a_b', closed: false });
  assert.equal(home.docs.get('chats/a_b').data.closed, false);
  // No chat yet: nothing to close.
  assert.deepEqual(await chatFriendship({ mainDb: main.db, homeDb: home.db, uid: 'a', otherId: 'c' }), { closed: false, exists: false });
});
