import { useEffect, useRef, useState } from 'react';

/** The device asks for less data, so films stay on the server. */
export const savingData = () => typeof navigator !== 'undefined' && (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

/**
 * A silent looping film behind the Feed's header: it plays only while it is on screen.
 * `refused` turns true where films may not start by themselves (iPhone's Low Power Mode) or fail to load.
 */
export function useSilentFilm(still: boolean) {
  const film = useRef<HTMLVideoElement>(null);
  const [refused, setRefused] = useState(savingData);
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    const node = film.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    node.muted = true; // React leaves the attribute out, and only silent films may start by themselves
    let onScreen = false;
    const follow = () => {
      if (!onScreen || document.hidden) {
        node.pause();
        return;
      }
      node.play().catch((reason: { name?: string } | undefined) => {
        if (reason?.name === 'NotAllowedError') setRefused(true);
      });
    };
    // Also fires when the Feed itself is hidden behind another page, and when it comes back.
    const watcher = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      follow();
    });
    watcher.observe(node);
    document.addEventListener('visibilitychange', follow);
    return () => {
      watcher.disconnect();
      document.removeEventListener('visibilitychange', follow);
    };
  }, [still, refused]);

  return {
    refused,
    moving,
    props: {
      ref: film,
      muted: true,
      loop: true,
      playsInline: true,
      disablePictureInPicture: true,
      preload: 'auto',
      tabIndex: -1,
      onPlaying: () => setMoving(true),
      onError: () => setRefused(true),
    } as const,
  };
}
