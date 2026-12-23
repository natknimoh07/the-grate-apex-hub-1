// The Spotter's topics, times and 3D stations (owner, 2026-12-23).
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { ensureDrillQuestions, modelStations } from '../src/data/anatomy-drills/index.ts';
import { DRILL_SCENES } from '../src/data/anatomy-drills/scenes.ts';
import { getQuestion, getTopic } from '../src/data/curriculum.ts';
import { examCovers, spotterStations, spotterTopics } from '../src/data/exam-practice.ts';
import { examQuery, examTitle, parseExam, SPOTTER_MAX_SECONDS, SPOTTER_MIN_SECONDS, spotterKey, stationTime, stepStationTime } from '../src/data/exam-practice-rules.ts';
import { hb1MicroSpotterQuestions, micrographTopic } from '../src/data/hb1-micro-spotter.ts';
import { HB2_MICRO_PICTURES } from '../src/data/hb2-micro-pictures.ts';
import { modelSceneOf, needsDrillPicture } from '../src/data/questions.ts';

const link = (values) => parseExam((name) => (values[name] === undefined ? undefined : String(values[name])));
const base = { kind: 'spotter', subject: 'anatomy', size: 20, seconds: 45 };

describe('spotter settings', () => {
  it('keep the topics, the kind of station and any time in range in the quiz link', () => {
    for (const exam of [base, { ...base, seconds: 120, topics: ['cardiovascular-system-gross'] }, { ...base, seconds: 105, topics: ['upper-limb', 'histology'], stations: '3d' }])
      assert.deepEqual(link(examQuery(exam)), exam);
  });
  it('ignore a broken link', () => {
    assert.deepEqual(link({ exam: 'spotter', subject: 'anatomy', size: 20, seconds: 9999, topics: '../x,,', stations: 'video' }), base);
  });
  it('step the time in 15 seconds, within limits', () => {
    assert.equal(stepStationTime(45, 1), 60);
    assert.equal(stepStationTime(50, 1), 60);
    assert.equal(stepStationTime(50, -1), 45);
    assert.equal(stepStationTime(SPOTTER_MIN_SECONDS, -1), SPOTTER_MIN_SECONDS);
    assert.equal(stepStationTime(SPOTTER_MAX_SECONDS, 1), SPOTTER_MAX_SECONDS);
    assert.deepEqual([45, 60, 120, 90].map(stationTime), ['45 seconds', '1 minute', '2 minutes', '1 min 30 s']);
  });
  it('give each choice of topics its own memory, whatever order they were tapped in', () => {
    assert.equal(spotterKey(base), 'spotter:anatomy');
    assert.equal(spotterKey({ ...base, topics: ['b', 'a'] }), spotterKey({ ...base, topics: ['a', 'b'] }));
    assert.notEqual(spotterKey({ ...base, topics: ['a'] }), spotterKey({ ...base, topics: ['a'], stations: '3d' }));
  });
});

describe('spotter stations', () => {
  it('stay inside the topics picked, and the title says which', () => {
    const exam = { ...base, topics: ['cardiovascular-system-gross'] };
    const stations = spotterStations(exam, true);
    assert.ok(stations.length > 200);
    assert.ok(stations.every((station) => station.topicId === 'cardiovascular-system-gross' && station.question.topicId === station.topicId));
    assert.equal(examTitle(exam, examCovers(exam)), 'Spotter · Cardiovascular System');
  });
  it('list every topic that has stations once, and count them all', () => {
    const all = spotterStations(base, true);
    const topics = spotterTopics('anatomy', all);
    assert.equal(topics.reduce((sum, topic) => sum + topic.count, 0), all.length);
    assert.equal(new Set(topics.map((topic) => topic.id)).size, topics.length);
    for (const id of ['organology', 'general-anatomy', 'cardiovascular-system-gross', 'histology']) assert.ok(topics.some((topic) => topic.id === id), id);
  });
  it('leave the 3D ones out where they cannot be drawn', () => {
    assert.ok(spotterStations(base, false).every((station) => !modelSceneOf(station.question)));
    assert.ok(spotterStations({ ...base, stations: '3d' }, true).every((station) => modelSceneOf(station.question)));
  });
  it('ask each 3D part once, by naming it or by tapping it, and never without its model', () => {
    ensureDrillQuestions();
    const stations = spotterStations({ ...base, stations: '3d' }, true).map((station) => station.question);
    const parts = stations.map((question) => { const on = question.model ?? question.find; return `${question.topicId}:${on.scene}:${on.refs[0]}`; });
    assert.equal(new Set(parts).size, parts.length);
    assert.ok(stations.some((question) => question.model) && stations.some((question) => question.find));
    for (const question of stations) {
      const on = question.model ?? question.find;
      assert.deepEqual(on.refs.map((ref) => DRILL_SCENES[on.scene].parts[ref]), question.options, question.id);
      assert.ok(needsDrillPicture(question), question.id);
      assert.equal(getQuestion(question.id)?.id, question.id);
      if (question.model) assert.ok(!question.options.some((name) => question.prompt.includes(name)), `${question.id} gives its answer away`);
    }
    assert.equal(modelStations('embryology').length, 0);
  });
  it('put each micrograph in the topic whose lessons show it', () => {
    const shown = new Map();
    for (const [lesson, sections] of Object.entries(HB2_MICRO_PICTURES))
      for (const [, picture] of JSON.stringify(sections).matchAll(/hb1-micro\/([\w-]+)\.jpg/g)) shown.set(picture, [...(shown.get(picture) ?? []), lesson.replace(/-\d+$/, '')]);
    for (const question of hb1MicroSpotterQuestions()) {
      const topic = micrographTopic(question.id);
      assert.ok(getTopic(topic), topic);
      const lessons = shown.get(question.id.slice(6));
      if (lessons) assert.ok(lessons.includes(topic), `${question.id} is shown in ${lessons} but filed under ${topic}`);
    }
  });
});
