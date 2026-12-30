// What the privacy policy promises about counting app use (owner, 2026-12-30): no names in page
// addresses, which the visit counters and crash reports read.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { chatHref, rememberedChatName, withoutName } from '../src/lib/chat-links.ts';

test('a chat link never holds a name, and the name still shows while the chat opens', () => {
  assert.equal(chatHref('friend', 'u1', 'Ama Mensah'), '/social/message?friend=u1');
  assert.equal(chatHref('group', 'g 1', 'Anatomy'), '/social/message?group=g%201');
  assert.equal(rememberedChatName('friend', 'u1'), 'Ama Mensah');
  assert.equal(rememberedChatName('group', 'g 1'), 'Anatomy');
  assert.equal(rememberedChatName('friend', 'someone-else'), null);
});

test('older addresses lose the name in a crash report', () => {
  assert.equal(withoutName('/social/message?friend=u1&name=Ama%20Mensah'), '/social/message?friend=u1');
  assert.equal(withoutName('/social/message?name=Ama'), '/social/message');
  assert.equal(withoutName('/learn/lesson?lesson=l1'), '/learn/lesson?lesson=l1');
  assert.equal(withoutName('/learn'), '/learn');
});

test('no page or notification builds a chat link with a name in it', () => {
  const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => (entry.isDirectory() ? files(join(dir, entry.name)) : [join(dir, entry.name)]));
  for (const file of ['src/app', 'src/components', 'src/data', 'src/lib', 'api', 'server'].flatMap(files).filter((name) => /\.(tsx?|mjs)$/.test(name))) {
    const text = readFileSync(file, 'utf8');
    assert.doesNotMatch(text, /social\/message\?[^'"`\n]*[&?]name=/, file);
    assert.doesNotMatch(text, /social\/message'[^\n]{0,40}params: \{[^}\n]*\bname\b/, file);
  }
});
