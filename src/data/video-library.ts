// Every video in the app in one list, for the video pages (/explore/videos and /explore/watch; owner,
// 2026-12-24): our own Apex Explained videos (apex-explained.ts) and the ones by other teachers on
// YouTube (channel-videos.ts). Other teachers' videos are always shown under their channel's name.
import { APEX_SUBJECTS, APEX_VIDEOS, type ApexSubjectId, type ApexVideo, LESSON_VIDEOS } from '@/data/apex-explained';
import { CHANNEL_LESSON_VIDEOS, CHANNEL_VIDEOS } from '@/data/channel-videos';
import { findLesson } from '@/data/curriculum';

export type LibraryVideo = Partial<Pick<ApexVideo, 'length' | 'summary' | 'chapters'>> & {
  id: string;
  title: string;
  subject: ApexSubjectId;
  /** Set only for another teacher's video. */
  channel?: string;
  /** The lessons it matches, in course order. */
  lessonIds: readonly string[];
};

const isSubject = (id: string | undefined): id is ApexSubjectId => APEX_SUBJECTS.some((subject) => subject.id === id);

/** An HB2 lesson's subject comes from its topic, an HB1 lesson's from its id ("biochemistry-03"). */
function subjectOfLesson(lessonId: string): ApexSubjectId | undefined {
  const id = findLesson(lessonId)?.topic.subject ?? lessonId.replace(/-\d+$/, '');
  return isSubject(id) ? id : undefined;
}

let all: readonly LibraryVideo[] | null = null;

export function libraryVideos(): readonly LibraryVideo[] {
  all ??= [
    ...APEX_VIDEOS.map((video) => ({ ...video, lessonIds: Object.keys(LESSON_VIDEOS).filter((id) => LESSON_VIDEOS[id].videoId === video.id) })),
    ...CHANNEL_VIDEOS.map((video) => {
      const lessonIds = Object.keys(CHANNEL_LESSON_VIDEOS).filter((id) => CHANNEL_LESSON_VIDEOS[id].includes(video.id));
      return { ...video, lessonIds, subject: lessonIds.map(subjectOfLesson).find(isSubject) ?? 'anatomy' };
    }),
  ];
  return all;
}

export const libraryVideo = (id: string | undefined) => libraryVideos().find((video) => video.id === id);

export type VideoOwner = 'ours' | 'teachers';
export const ownerOf = (video: LibraryVideo): VideoOwner => (video.channel ? 'teachers' : 'ours');

export function videosBy(owner: VideoOwner, subject: ApexSubjectId | null = null) {
  return libraryVideos().filter((video) => ownerOf(video) === owner && (!subject || video.subject === subject));
}

/** The subjects that have videos by `owner`, each with how many. */
export const videoSubjects = (owner: VideoOwner) =>
  APEX_SUBJECTS.map((subject) => ({ ...subject, count: videosBy(owner, subject.id).length })).filter((subject) => subject.count > 0);

/** What to watch after this one: the same subject, the same kind of video first. */
export function watchNext(video: LibraryVideo, size = 4): LibraryVideo[] {
  const others = libraryVideos().filter((item) => item.id !== video.id && item.subject === video.subject);
  const own = others.filter((item) => ownerOf(item) === ownerOf(video));
  const here = libraryVideos().indexOf(video);
  // The ones after it first, then round to the start.
  const inOrder = [...own.filter((item) => libraryVideos().indexOf(item) > here), ...own.filter((item) => libraryVideos().indexOf(item) < here)];
  return [...inOrder, ...others.filter((item) => ownerOf(item) !== ownerOf(video))].slice(0, size);
}
