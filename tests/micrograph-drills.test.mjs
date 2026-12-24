// Micrograph drills (owner, 2026-12-23): data/micrographs and how the quiz engine and Spotter use them.
import assert from 'node:assert/strict';
import { closeSync, existsSync, openSync, readSync } from 'node:fs';
import { describe, it } from 'node:test';

import { getQuestion, findLesson } from '../src/data/curriculum.ts';
import { examCovers, spotterStations } from '../src/data/exam-practice.ts';
import { examQuery, examTitle, parseExam } from '../src/data/exam-practice-rules.ts';
import { hb1MicroSpotterQuestions, micrographTopic } from '../src/data/hb1-micro-spotter.ts';
import {
  ANOTHER_PART, comeBack, ensureMicrographQuestions, getMicrograph, labelSpot, leavesOf, MICRO_DRILLS, MICRO_SETS, MICROGRAPHS,
  micrographQuestions, microSetsFor, nearestTissues, partAt, PARTS, pathTo, picturesOf, setOfTissue, TISSUES,
} from '../src/data/micrographs/index.ts';
import { needsDrillPicture } from '../src/data/questions.ts';

const link = (values) => parseExam((name) => (values[name] === undefined ? undefined : String(values[name])));

/** Width and height from a JPEG's own header. */
function jpegSize(path) {
  const file = openSync(path, 'r');
  const bytes = Buffer.alloc(200000);
  const length = readSync(file, bytes, 0, bytes.length, 0);
  closeSync(file);
  for (let at = 2; at < length; ) {
    const marker = bytes[at + 1];
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return [bytes.readUInt16BE(at + 7), bytes.readUInt16BE(at + 5)];
    at += 2 + bytes.readUInt16BE(at + 2);
  }
  return null;
}

describe('micrographs', () => {
  it('have a file of the stated size, a known tissue, three clues and a note', () => {
    assert.equal(new Set(MICROGRAPHS.map((picture) => picture.id)).size, MICROGRAPHS.length);
    for (const picture of MICROGRAPHS) {
      const path = `public${picture.src}`;
      assert.ok(existsSync(path), path);
      assert.deepEqual(jpegSize(path), [picture.width, picture.height], picture.id);
      assert.ok(TISSUES[picture.tissue], `${picture.id}: ${picture.tissue}`);
      assert.equal(picture.clues.length, 3, picture.id);
      assert.ok(picture.note, picture.id);
    }
  });
  it('mark named parts, inside the picture', () => {
    for (const picture of MICROGRAPHS) {
      assert.equal(new Set(picture.marks.map((mark) => mark.part)).size, picture.marks.length, picture.id);
      for (const mark of picture.marks) {
        assert.ok(PARTS[mark.part]?.name && PARTS[mark.part].tell, `${picture.id}: ${mark.part}`);
        for (const spot of mark.at) for (const n of 'line' in spot ? spot.line : spot.slice(0, 2)) assert.ok(n >= -1 && n <= 101, `${picture.id}: ${mark.part} is off the picture`);
      }
    }
  });
});

describe('tissue sets', () => {
  it('hold every tissue once, each with a picture and a way down the ladder', () => {
    const leaves = MICRO_SETS.flatMap((set) => leavesOf(set.key));
    assert.deepEqual([...leaves].sort(), Object.keys(TISSUES).sort());
    for (const tissue of leaves) {
      assert.ok(MICROGRAPHS.some((picture) => picture.tissue === tissue), `${tissue} has no picture`);
      const { key } = setOfTissue(tissue);
      let at = key;
      for (const option of pathTo(key, tissue)) at = at.options[option].to;
      assert.equal(at, tissue);
      assert.ok(!nearestTissues(setOfTissue(tissue), tissue).includes(tissue));
    }
  });
  it('cover all four Microanatomy topics', () => {
    for (const topic of ['histology', 'cardiovascular-system-micro', 'respiratory-system-micro', 'gastrointestinal-system-micro']) assert.ok(microSetsFor(topic).length, topic);
  });
});

describe('micrograph questions', () => {
  ensureMicrographQuestions();
  const every = MICRO_DRILLS.flatMap((drill) => micrographQuestions('all', drill.id));
  it('are unique, found by id, and feed a real idea of a real lesson', () => {
    assert.equal(new Set(every.map((question) => question.id)).size, every.length);
    for (const question of every) {
      assert.equal(getQuestion(question.id)?.id, question.id);
      const found = findLesson(question.lessonId);
      assert.ok(found?.lesson.concepts.some((concept) => concept.id === question.conceptId), `${question.id}: ${question.lessonId} ${question.conceptId}`);
      assert.ok(question.lessonId.startsWith(question.topicId), `${question.id}: ${question.lessonId} is not in ${question.topicId}`);
    }
  });
  it('have different options and one right answer', () => {
    for (const question of every) {
      assert.equal(new Set(question.options).size, question.options.length, question.id);
      assert.ok(question.options[question.answer], question.id);
      assert.ok(question.options.length >= 2, question.id);
    }
  });
  it('name it: the right tissue among three others of its set, never in the prompt', () => {
    for (const question of micrographQuestions('all', 'name')) {
      const [picture] = picturesOf(question.id);
      assert.equal(question.options[question.answer], TISSUES[picture.tissue].name);
      assert.equal(question.options.length, 4, question.id);
      assert.ok(!question.prompt.toLowerCase().includes(TISSUES[picture.tissue].name.toLowerCase()), question.id);
    }
  });
  it('same or not: two different slides, and neither answer is the safe guess', () => {
    for (const set of MICRO_SETS) {
      const pairs = micrographQuestions(set.id, 'same');
      for (const pair of pairs) {
        const [a, b] = picturesOf(pair.id);
        assert.notEqual(a.group, b.group, pair.id);
        assert.equal(pair.answer, a.tissue === b.tissue ? 0 : 1, pair.id);
      }
      const same = pairs.filter((pair) => pair.answer === 0).length / pairs.length;
      assert.ok(same >= 0.2 && same <= 0.6, `${set.id}: ${Math.round(same * 100)}% the same`);
    }
  });
  it('tap it: tapping a marked part gives that part', () => {
    for (const question of micrographQuestions('all', 'tap')) {
      const [picture] = picturesOf(question.id);
      const mark = picture.marks.find((item) => item.part === question.micro.part);
      assert.equal(question.options[question.answer], PARTS[mark.part].name);
      assert.equal(question.options.at(-1), ANOTHER_PART);
      // At least one of its places answers with the part itself (a small mark may sit on the middle of a larger one).
      const tries = mark.at.flatMap((spot) => ('line' in spot ? spot.line.flatMap((x, i) => (i % 2 ? [] : [[x, spot.line[i + 1]]])) : [[spot[0], spot[1]], [spot[0] + spot[2] * 0.8, spot[1]], [spot[0] - spot[2] * 0.8, spot[1]], [spot[0], spot[1] + spot[3] * 0.8]]));
      assert.ok(tries.some(([x, y]) => partAt(picture, x, y) === mark.part), `${question.id} cannot be tapped`);
      const [x, y] = labelSpot(mark.at[0]);
      assert.ok(x >= 0 && x <= 100 && y >= 0 && y <= 100, question.id);
    }
  });
  it('are kept off Apex and other places that only show a list of options', () => {
    for (const drill of ['work', 'same', 'tap']) assert.ok(micrographQuestions('all', drill).every(needsDrillPicture), drill);
  });
});

describe('micrograph drill links', () => {
  it('keep the set, the drill and the number of questions', () => {
    for (const exam of [{ kind: 'micro', scope: 'epithelium', drill: 'work', size: 10 }, { kind: 'micro', scope: 'all', drill: 'tap', size: 0 }, { kind: 'micro', scope: 'histology', drill: 'same' }]) assert.deepEqual(link(examQuery(exam)), exam);
    assert.equal(link({ exam: 'micro', scope: '../x', drill: 'work' }), null);
    assert.equal(link({ exam: 'micro', scope: 'all', drill: 'toString' }), null);
    const exam = { kind: 'micro', scope: 'epithelium', drill: 'name' };
    assert.equal(examTitle(exam, examCovers(exam)), 'Name it · Epithelium');
  });
});

describe('a missed tissue', () => {
  const pool = micrographQuestions('epithelium', 'name');
  const cuboidal = pool.filter((question) => picturesOf(question.id)[0].tissue === 'simple-cuboidal');
  const at = (question, correct, attemptedAt) => ({ questionId: question.id, correct, attemptedAt });
  it('comes back in a different picture', () => {
    const [again] = comeBack(pool, [at(cuboidal[0], false, 1)], 10);
    const [before] = picturesOf(cuboidal[0].id);
    assert.equal(picturesOf(again)[0].tissue, 'simple-cuboidal');
    assert.notEqual(picturesOf(again)[0].group, before.group);
  });
  it('stops coming back once it is right, and leaves room for the rest', () => {
    assert.deepEqual(comeBack(pool, [at(cuboidal[0], false, 1), at(cuboidal[1], true, 2)], 10), []);
    assert.ok(comeBack(pool, pool.map((question, i) => at(question, false, i)), 10).length <= 4);
    assert.deepEqual(comeBack(pool, [{ questionId: 'something-else', correct: false, attemptedAt: 1 }], 10), []);
  });
});

describe('the Spotter', () => {
  it('asks the clean pictures only, each in its topic', () => {
    const stations = spotterStations({ kind: 'spotter', subject: 'anatomy', size: 20, seconds: 45 }, false).filter((station) => station.question.id.startsWith('micro:'));
    assert.equal(stations.length, MICROGRAPHS.length);
    for (const { question, topicId } of stations) {
      assert.ok(getMicrograph(question.id.slice(6)), question.id);
      assert.equal(topicId, micrographTopic(question.id));
      assert.equal(topicId, setOfTissue(picturesOf(question.id)[0].tissue).topicId);
    }
  });
  it('still finds the micrographs it asked before', () => {
    for (const question of hb1MicroSpotterQuestions()) assert.equal(getQuestion(question.id)?.id, question.id);
  });
});
