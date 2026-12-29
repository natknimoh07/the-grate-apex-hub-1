import type { ReelVideo } from '@/data/reel-videos';

export type ReelVideoPageProps = {
  video: ReelVideo;
  /** The height of one page. */
  height: number;
  /** On screen, with nothing open on top. */
  active: boolean;
  /** On screen or one swipe away: only then is it downloaded. */
  near: boolean;
  sound: boolean;
  onSound: (on: boolean) => void;
  /** Only a signed-in learner can like. */
  signedIn: boolean;
  onShare: () => void;
  /** Double tapped: show the big heart. */
  onHeart?: () => void;
};

/** Team videos are shown on the web app only (question-reel.tsx adds no video pages elsewhere). */
export function ReelVideoPage(_props: ReelVideoPageProps) {
  return null;
}
