// Sending a challenge (found 2026-12-24 by playing one through): both players' names, and the Battles
// popup leaving the screen when the room opens.
import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import { readFileSync } from 'node:fs';
import test from 'node:test';

/** Sends one challenge from amaamaama through the real endpoint, over an in-memory Firestore. */
async function challenge(docs, body) {
  process.env.FIRESTORE_EMULATOR_HOST = 'emulator.test';
  process.env.FIREBASE_AUTH_EMULATOR_HOST = 'emulator.test';
  const real = globalThis.fetch;
  globalThis.fetch = async (url, options = {}) => {
    const { pathname } = new URL(String(url));
    const json = (reply, status = 200) => new Response(JSON.stringify(reply), { status });
    if (pathname.startsWith('/battle-bank/')) return new Response(readFileSync(new URL(`../public${pathname}`, import.meta.url)));
    if (pathname.endsWith(':commit')) {
      const { update } = JSON.parse(options.body).writes[0];
      docs[update.name.split('/documents/')[1]] = update.fields;
      return json({});
    }
    if (pathname.endsWith(':runQuery')) return json([{}]);
    const fields = docs[pathname.split('/documents/')[1]];
    return fields ? json({ name: pathname, fields, updateTime: '2026-12-24T00:00:00Z' }) : json({ error: { status: 'NOT_FOUND', message: 'missing' } }, 404);
  };
  try {
    const { default: handler } = await import('../api/battle.mjs');
    const part = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
    const token = `${part({ alg: 'none' })}.${part({ sub: 'amaamaama', user_id: 'amaamaama', aud: 'grate-apex', iss: 'https://securetoken.google.com/grate-apex', exp: 4e9, iat: 1 })}.`;
    const out = { status: 0, reply: null };
    const res = { setHeader() {}, status(code) { out.status = code; return res; }, json(reply) { out.reply = reply; return res; } };
    await handler({
      method: 'POST',
      headers: { host: 'app.test', authorization: `Bearer ${token}` },
      body: { action: 'create', course: { kind: 'hb', id: 'med-terms', name: 'Medical terms', topicIds: [], topicNames: [] }, count: 10, difficulty: 'mixed', ...body },
    }, res);
    return out;
  } finally {
    globalThis.fetch = real;
    delete process.env.FIRESTORE_EMULATOR_HOST;
    delete process.env.FIREBASE_AUTH_EMULATOR_HOST;
  }
}

/** Four learners; `blocks` says who each of them has blocked. */
const learners = (blocks = {}) => Object.fromEntries([['amaamaama', 'ama_k'], ['kofikofi', 'kofi.b'], ['yawyawyaw', 'yaw.m'], ['efuaefua', 'efua_o']].flatMap(([uid, username]) => [
  [`battleProfiles/${uid}`, { blocked: { arrayValue: { values: (blocks[uid] ?? []).map((id) => ({ stringValue: id })) } } }],
  [`users/${uid}`, { username: { stringValue: username } }],
  ...(blocks[uid] ?? []).map((id) => [`blocks/${uid}_${id}`, { at: { integerValue: '1' } }]),
]));
const TAG = { mode: 'tag', partner: { uid: 'efuaefua' }, opponents: [{ uid: 'kofikofi' }, { uid: 'yawyawyaw' }] };

test('a challenge carries both names when the battle settings hold none', async () => {
  const { status, reply } = await challenge(learners(), { opponent: { uid: 'kofikofi' } });
  assert.equal(status, 200, JSON.stringify(reply));
  assert.deepEqual([reply.room.challenger.name, reply.room.opponent.name], ['ama_k', 'kofi.b']);
});

test('a tag team carries every real name, whatever the app claims', async () => {
  const { status, reply } = await challenge(learners(), { ...TAG, name: 'boss', names: { kofikofi: 'fake' }, partner: { uid: 'efuaefua', name: 'fake' } });
  assert.equal(status, 200, JSON.stringify(reply));
  assert.deepEqual(reply.room.names, { amaamaama: 'ama_k', efuaefua: 'efua_o', kofikofi: 'kofi.b', yawyawyaw: 'yaw.m' });
});

test('nobody is challenged by someone they blocked', async () => {
  const blocked = learners({ yawyawyaw: ['amaamaama'] });
  assert.equal((await challenge(blocked, { opponent: { uid: 'yawyawyaw' } })).status, 403);
  assert.equal((await challenge(blocked, TAG)).status, 403);
  assert.ok(!Object.keys(blocked).some((path) => path.startsWith('battleRooms/')), 'no room was made');
});

test('a page is frozen only after a popup has had time to close', () => {
  const tabs = readFileSync(new URL('../src/components/app-tabs.web.tsx', import.meta.url), 'utf8');
  assert.match(tabs, /<Freeze freeze=\{!focused && left\}>/);
  assert.match(tabs, /FREEZE_AFTER_MS = MOTION\.standard \+ 250/);
  // Until it freezes, the page just left is out of sight, and the new one never fades in over it (2026-12-24).
  assert.match(tabs, /!focused && styles\.left/);
  assert.match(tabs, /left: \{ opacity: 0, \.\.\.webStyle\(\{ visibility: 'hidden' \}\) \}/);
  assert.doesNotMatch(tabs.match(/const PAGE_ENTER = .*/)[0], /opacity/);
  // Going back to a page does not play its entrances again.
  assert.match(readFileSync(new URL('../src/components/ui/ui-css.ts', import.meta.url), 'utf8'), /addEventListener\('animationend'/);
});
