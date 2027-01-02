import { useLayoutEffect, useRef } from 'react';

import { embedUrl } from '@/data/apex-explained';

// Plays a YouTube lesson inside the page (web). The caller mounts it only when the
// student taps play, so nothing from YouTube loads until then.
export function YoutubePlayer({ id, title, start = 0, end = 0 }: { id: string; title: string; start?: number; end?: number }) {
  const frame = useRef<HTMLIFrameElement>(null);
  // A page the learner leaves stays mounted but hidden (FreezeWhenBlurred), and hiding it runs this
  // clean-up: without the pause the video's sound carried on over the next page.
  useLayoutEffect(() => {
    const player = frame.current;
    return () => player?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: '' }), 'https://www.youtube-nocookie.com');
  }, [id, start, end]);
  return (
    <iframe
      ref={frame}
      key={`${id}-${start}-${end}`}
      src={embedUrl(id, start, end)}
      title={title}
      // A clicked video keeps the keyboard, so the page's shortcuts (notes) were not heard. The page gets
      // it back once the pointer leaves the video; until then the player's own keys work.
      onMouseLeave={() => { if (!document.fullscreenElement) frame.current?.blur(); }}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
      style={{ width: '100%', aspectRatio: '16 / 9', border: 0, borderRadius: 14, backgroundColor: '#000', display: 'block' }}
    />
  );
}
