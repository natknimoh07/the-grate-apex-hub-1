// The video library (data/video-library.ts): every video once, with its maker, its subject and its lessons.
import assert from 'node:assert/strict';
import { it } from 'node:test';

const { APEX_VIDEOS } = await import('@/data/apex-explained');
const { CHANNEL_LESSON_VIDEOS, CHANNEL_VIDEOS } = await import('@/data/channel-videos');
const { libraryVideo, libraryVideos, videosBy, videoSubjects, watchNext } = await import('@/data/video-library');
const { findLesson } = await import('@/data/curriculum');

it('has every video once; other teachers’ videos name their channel and ours do not', () => {
  assert.equal(libraryVideos().length, APEX_VIDEOS.length + CHANNEL_VIDEOS.length);
  assert.equal(new Set(libraryVideos().map((video) => video.id)).size, libraryVideos().length);
  assert.ok(videosBy('teachers').every((video) => video.channel));
  assert.ok(videosBy('ours').every((video) => !video.channel));
  assert.equal(libraryVideo('nope'), undefined);
});

it('every video goes with a lesson, and is under the subject of that lesson', () => {
  for (const video of libraryVideos()) {
    assert.ok(video.lessonIds.length, video.title);
    const lesson = video.lessonIds.map(findLesson).find(Boolean);
    if (lesson && video.channel) assert.equal(video.subject, lesson.topic.subject, video.title);
  }
  assert.equal(libraryVideo('gggC9vctvBQ').subject, 'biochemistry');
  assert.equal(libraryVideo('Jk_9IhHVOTk').subject, 'physiology');
  assert.equal(libraryVideo('WFQLFHbMMaM').subject, 'anatomy');
  assert.equal(videoSubjects('teachers').reduce((sum, subject) => sum + subject.count, 0), CHANNEL_VIDEOS.length);
  assert.ok(Object.keys(CHANNEL_LESSON_VIDEOS).length > 0);
});

it('what to watch next is the same subject and never the video itself', () => {
  for (const video of libraryVideos()) {
    const next = watchNext(video);
    assert.ok(next.every((item) => item.id !== video.id && item.subject === video.subject), video.title);
    assert.equal(new Set(next.map((item) => item.id)).size, next.length);
  }
});
