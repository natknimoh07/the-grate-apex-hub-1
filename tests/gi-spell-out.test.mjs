// Gastrointestinal Physiology: short forms spelled out and slide pictures placed (owner, 2026-12-07).
// - the first use of a short form in a reading section gets its meaning in brackets, and only once
// - a short form the text already explains is not explained twice
// - every GI slide picture exists, has its size, sits in a real section and has a short note
import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { describe, it } from 'node:test';

const { spellOutChunk } = await import('@/data/topics/gastrointestinal-physiology/spell-out');
const { GI_SLIDE_PICTURES } = await import('@/data/gi-slide-pictures');
const { builtTopics } = await import('@/data/topics');

const chunk = (paragraphs) => ({ title: 'T', paragraphs });

describe('GI spelled-out short forms', () => {
  it('explains the first use only', () => {
    const out = spellOutChunk(chunk(['**CCK** is a hormone.', 'CCK acts on the gallbladder.']));
    assert.match(out.paragraphs[0], /CCK \(cholecystokinin\)/);
    assert.equal(out.paragraphs[1], 'CCK acts on the gallbladder.');
  });

  it('does not repeat an explanation the text already gives', () => {
    for (const text of ['cholecystokinin (CCK) acts here.', 'CCK (cholecystokinin) acts here.', '**cholecystokinin (CCK)** acts.']) {
      assert.equal(spellOutChunk(chunk([text])).paragraphs[0], text);
    }
  });

  it('does not take "(I cells)" for an explanation', () => {
    assert.match(spellOutChunk(chunk(['CCK (I cells) acts.'])).paragraphs[0], /CCK \(cholecystokinin\) \(I cells\)/);
  });

  it('leaves the ion inside a longer form to its own entry', () => {
    const out = spellOutChunk(chunk(['The Na⁺/K⁺-ATPase pumps.'])).paragraphs[0];
    assert.match(out, /Na⁺\/K⁺-ATPase \(the sodium–potassium pump\)/);
    assert.doesNotMatch(out, /sodium ion/);
  });
});

describe('GI slide pictures', () => {
  const topic = builtTopics.find((built) => built.topic.id === 'gastrointestinal-physiology').topic;

  it('sit in real sections', () => {
    for (const [lessonId, sections] of Object.entries(GI_SLIDE_PICTURES)) {
      const lesson = topic.lessons.find((l) => l.id === lessonId);
      assert.ok(lesson, `unknown lesson ${lessonId}`);
      const titles = new Set(lesson.chunks.map((c) => c.title));
      for (const title of Object.keys(sections)) assert.ok(titles.has(title), `${lessonId}: no section "${title}"`);
    }
  });

  it('have a file, a size, a caption and a short note', () => {
    for (const sections of Object.values(GI_SLIDE_PICTURES)) {
      for (const pictures of Object.values(sections)) {
        for (const picture of pictures) {
          const file = `public${picture.src}`;
          assert.ok(existsSync(file), `missing ${file}`);
          assert.ok(statSync(file).size < 400_000, `${file} is large`);
          assert.ok(picture.width > 0 && picture.height > 0 && picture.caption && picture.credit, picture.src);
          assert.ok(!picture.note || picture.note.length <= 600, `${picture.src}: note too long`);
          assert.ok(picture.slide, `${picture.src}: no slide number`);
        }
      }
    }
  });
});
