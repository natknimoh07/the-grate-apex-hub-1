// Security fixes of 2026-11-10: friends-only posts keep their words out of the open post list,
// bell notes carry ids the rules can check, blocks are kept in the database, and the server
// leaves undiscoverable learners out of search. The rules themselves are checked on the local
// emulator by tests/rules/security.rules-test.mjs.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const { isFriendsShell, splitFriendsPost, withPrivateWords } = await import('@/data/private-posts');
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

describe('friends-only posts', () => {
  const post = { board: 'general', title: 'Study group tonight', body: 'Study group tonight at 7', authorUid: 'u1', visibility: 'friends', media: [{ t: 'image', url: 'https://res.cloudinary.com/x/a.jpg' }] };

  it('puts the words and pictures in the private part and leaves an empty shell', () => {
    const { shell, content } = splitFriendsPost(post);
    assert.equal(shell.title, '');
    assert.equal(shell.body, '');
    assert.ok(!('media' in shell));
    assert.equal(shell.authorUid, 'u1');
    assert.equal(shell.visibility, 'friends');
    assert.deepEqual(content, { title: post.title, body: post.body, media: post.media });
    assert.ok(isFriendsShell(shell));
  });

  it('puts the words back for someone allowed to see them', () => {
    const { shell, content } = splitFriendsPost(post);
    assert.deepEqual(withPrivateWords(shell, content), { ...post });
    assert.equal(withPrivateWords(shell, null), shell);
  });

  it('only treats empty friends-only posts as shells', () => {
    assert.ok(!isFriendsShell(post), 'an older friends-only post still has its words');
    assert.ok(!isFriendsShell({ ...post, title: '', body: '', media: undefined, visibility: 'everyone' }));
    assert.ok(!isFriendsShell(null));
  });

  it('every way of posting goes through writePost', () => {
    const source = read('src/data/community.ts');
    assert.ok(!/setDoc\(ref, \{\s*board: 'general'/.test(source.replace(/\r/g, '')), 'a post is written without writePost');
    assert.match(source, /async function writePost/);
    assert.match(source, /visiblePostData\(item\.id, item\.data\(\)\)/);
  });
});

describe('bell notes and blocking', () => {
  it('names the follow, comment and reply it is about (checked by the rules)', () => {
    const community = read('src/data/community.ts');
    assert.match(community, /`reply_\$\{postId\}_\$\{commentId\}`/);
    assert.match(community, /`comment_\$\{postId\}_\$\{commentId\}`/);
    assert.match(community, /`like_\$\{postId\}_\$\{me\.uid\}`/);
    assert.match(read('src/data/social.ts'), /'notifications', `follow_\$\{me\}`/);
  });

  it('keeps blocks in the database and offers a way to undo them', () => {
    const community = read('src/data/community.ts');
    assert.match(community, /doc\(db, 'blocks', `\$\{uid\}_\$\{blockedId\}`\)/);
    assert.match(community, /export async function unblockCommunityUser/);
    assert.match(read('src/app/settings.tsx'), /<BlockedPeople \/>/);
  });

  it('every rule the app now relies on is in firestore.grate-apex.rules', () => {
    const rules = read('firestore.grate-apex.rules');
    for (const piece of ['match /blocks/{id}', 'match /private/{part}', 'function notificationOk', 'function blockedBy', 'function loginIsMine']) {
      assert.ok(rules.includes(piece), `${piece} is missing`);
    }
  });

  it('push alerts and battles check blocks on the server', () => {
    assert.match(read('api/push.mjs'), /blocks\/\$\{uid\}_\$\{sender\}/);
    assert.match(read('api/battle.mjs'), /blocks\/\$\{opponentUid\}_\$\{uid\}/);
  });
});

describe('privacy settings and search', () => {
  it('search leaves out learners who turned off "Let students find me"', () => {
    assert.match(read('api/learners.mjs'), /if \(!discoverable\) continue;/);
  });

  it('switches that do nothing are not offered', () => {
    const settings = read('src/app/settings.tsx');
    for (const unused of ["setPrivacyPreference('profileVisibility'", "setPrivacyPreference('messagingPermission'", "setPrivacyPreference('friendRequestPermission'"]) {
      assert.ok(!settings.includes(unused), `${unused} is offered but never applied`);
    }
    assert.ok(!settings.includes('Privacy filtering is being applied'));
  });
});

describe('secrets stay out of files Expo reads', () => {
  it('the server key is never expected in .env or .env.local', () => {
    assert.ok(!read('scripts/run-reminders.mjs').includes('--env-file=.env.local'));
    assert.match(read('scripts/security/_store.mjs'), /--env-file=\.env\.server/);
  });
});

describe('security audit of 2026-12-24', () => {
  it('shows the account\'s own name in the league, whatever the app says', async () => {
    const { realUsername } = await import('../api/_real-username.mjs');
    const project = (docs, reads = []) => ({ reads, db: { doc: (path) => ({ get: async () => { reads.push(path); if (docs === 'down') throw new Error('429'); return { exists: path in docs, data: () => docs[path] }; } }) } });
    const feed = project({ 'feedUsers/u1': { username: 'ama' } });
    const main = project({ 'users/u1': { username: 'ama' }, 'users/u2': { username: 'kofi_new' } });
    const memory = new Map();
    assert.equal(await realUsername({ mainAdmin: main, feedAdmin: feed, uid: 'u1', claimed: 'ama', memory }), 'ama');
    assert.equal(main.reads.length, 0, 'the main project is not read when the names agree');
    assert.equal(await realUsername({ mainAdmin: main, feedAdmin: feed, uid: 'u1', claimed: 'ama', memory }), 'ama');
    assert.equal(feed.reads.length, 1, 'a checked name is remembered');
    assert.equal(await realUsername({ mainAdmin: main, feedAdmin: feed, uid: 'u1', claimed: 'theapexhub', memory }), 'ama');
    assert.equal(await realUsername({ mainAdmin: main, feedAdmin: project({ 'feedUsers/u2': { username: 'kofi' } }), uid: 'u2', claimed: 'kofi_new', memory: new Map() }), 'kofi_new', 'a rename shows at once');
    assert.equal(await realUsername({ mainAdmin: project('down'), feedAdmin: project('down'), uid: 'u3', claimed: 'Yaw', memory: new Map() }), 'yaw');
  });

  it('fetches question banks only from this app\'s own addresses', async () => {
    const { origin } = await import('../api/battle.mjs');
    assert.equal(origin({ headers: { 'x-forwarded-host': 'evil.example' } }), 'https://grateapex.vercel.app');
    assert.equal(origin({ headers: { host: 'localhost.evil.example' } }), 'https://grateapex.vercel.app');
    assert.equal(origin({ headers: { host: 'localhost:3000' } }), 'http://localhost:3000');
    assert.equal(origin({ headers: {} }), 'https://grateapex.vercel.app');
  });

  it('counts Live Quiz calls against the same limit as everything else', async () => {
    const { handleLiveQuiz } = await import('../api/_live-quiz.mjs');
    let status = 0;
    const res = { status(code) { status = code; return this; }, json() { return this; } };
    const admin = { auth: { verifyIdToken: async () => ({ uid: 'u1' }) } };
    await handleLiveQuiz({ req: { headers: { authorization: 'Bearer x' } }, res, admin, body: { liveAction: 'catalog' }, tooMany: () => true });
    assert.equal(status, 429);
    assert.match(read('api/battle.mjs'), /handleLiveQuiz\(\{[^}]*tooMany/);
  });

  it('names the payment or gift each coin change is for (the rules allow one each)', () => {
    const coins = read('src/data/apex-coins.ts');
    assert.match(coins, /coinEntry: `sent_\$\{giftRef\.id\}`/);
    assert.match(coins, /coinEntry: `spend_\$\{ref\}`/);
  });
});
