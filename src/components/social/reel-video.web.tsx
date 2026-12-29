// One of the team's short videos between two full-screen questions (owner, 2026-12-29). It plays by
// itself with the sound off, which is all a phone's browser allows, and stops when swiped away.
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { savingData } from '@/components/atmosphere/use-silent-film';
import type { ReelVideoPageProps } from '@/components/social/reel-video';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { useReelLikes } from '@/data/reel-likes';
import { reelVideoStill, reelVideoUrl } from '@/data/reel-videos';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

const FILM: CSSProperties = { display: 'block', width: '100%', height: '100%', objectFit: 'contain' };

export function ReelVideoPage({ video, height, active, near, sound, onSound, signedIn, onShare, onHeart }: ReelVideoPageProps) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const film = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const { likes, problem, like } = useReelLikes(video.id, near && signedIn);
  const liked = likes?.mine ?? false;
  const lastTap = useRef(0);
  const [state, setState] = useState<'stopped' | 'playing' | 'ended' | 'failed'>('stopped');
  /** Stopped by a tap: it stays stopped until the next tap. */
  const stopped = useRef(reduceMotion || savingData());

  function play() {
    const element = film.current;
    if (!element) return;
    element.muted = !sound;
    void element.play().catch(() => {
      // An iPhone allows sound only from a tap on this very video.
      if (element.muted) return;
      element.muted = true;
      onSound(false);
      void element.play().catch(() => undefined);
    });
  }
  useEffect(() => {
    if (active && !stopped.current) play();
    else film.current?.pause();
    // The sound has its own effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
  useEffect(() => { if (film.current) film.current.muted = !sound; }, [sound]);
  // Another app or tab in front: the browser may go on playing the sound.
  useEffect(() => {
    const change = () => {
      if (document.hidden) film.current?.pause();
      else if (active && !stopped.current && !film.current?.ended) void film.current?.play().catch(() => undefined);
    };
    document.addEventListener('visibilitychange', change);
    return () => document.removeEventListener('visibilitychange', change);
  }, [active]);

  function tap() {
    // Double tap likes, as on a question. The first tap paused it, so it goes on playing.
    const now = Date.now();
    if (signedIn && state !== 'failed' && now - lastTap.current < 320) {
      lastTap.current = 0;
      stopped.current = false;
      play();
      onHeart?.();
      if (!liked) void like(true);
      return;
    }
    lastTap.current = now;
    if (state === 'failed') { film.current?.load(); setState('stopped'); }
    stopped.current = state === 'playing';
    if (state === 'playing') film.current?.pause(); else play();
  }
  function toggleSound() {
    // Set here too, inside the tap, which an iPhone needs.
    if (film.current) film.current.muted = sound;
    onSound(!sound);
  }

  const label = state === 'playing' ? 'Pause' : state === 'ended' ? 'Watch again' : state === 'failed' ? 'Try again' : 'Play';
  return (
    <View style={[styles.page, { height }]}>
      <video
        ref={film}
        src={near ? reelVideoUrl(video) : undefined}
        poster={reelVideoStill(video)}
        preload={near && !savingData() ? 'auto' : 'none'}
        playsInline
        muted
        aria-label={video.title}
        onPlay={() => setState('playing')}
        onPause={() => setState((now) => (now === 'playing' ? 'stopped' : now))}
        onEnded={() => setState('ended')}
        onError={() => { if (near) setState('failed'); }}
        style={FILM}
      />
      <Interactive onPress={tap} accessibilityRole="button" accessibilityLabel={`${label}: ${video.title}`} style={styles.cover}>
        {state === 'playing' ? null : (
          <View style={styles.pill}>
            {state === 'ended' || state === 'failed' ? null : <Icon name="play" size={20} color={colors.onPrimary} filled />}
            <Text style={styles.pillText}>{label}</Text>
          </View>
        )}
        {state === 'failed' ? <Text style={styles.problem}>The video did not load. Check your connection, or swipe up to carry on.</Text> : null}
      </Interactive>
      <View style={styles.rail} pointerEvents="box-none">
        {problem ? <Text style={styles.problem}>Your like was not saved. Try again.</Text> : null}
        {signedIn ? (
          <Interactive onPress={() => void like(!liked)} accessibilityRole="button" accessibilityState={{ selected: liked }} accessibilityLabel={`${liked ? 'Unlike' : 'Like'} this video${likes ? `, ${likes.count} like${likes.count === 1 ? '' : 's'}` : ''}`} style={styles.railButton}>
            <Icon name="heart" size={24} color={liked ? colors.error : colors.text} filled={liked} />
            <Text style={styles.railText}>{likes ? String(likes.count) : 'Like'}</Text>
          </Interactive>
        ) : null}
        <Interactive onPress={onShare} accessibilityRole="button" accessibilityLabel="Share this video" style={styles.railButton}>
          <Icon name="share" size={24} color={colors.text} />
          <Text style={styles.railText}>Share</Text>
        </Interactive>
      </View>
      <Interactive onPress={toggleSound} accessibilityRole="button" accessibilityLabel={sound ? 'Turn the sound off' : 'Turn the sound on'} style={styles.sound}>
        <Icon name={sound ? 'volume' : 'volumeOff'} size={20} color={colors.onPrimary} />
        {sound ? null : <Text style={styles.pillText}>Tap for sound</Text>}
      </Interactive>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    page: { overflow: 'hidden' },
    cover: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', gap: 12 },
    pill: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 48, paddingHorizontal: 20, borderRadius: 24, backgroundColor: colors.primary },
    pillText: { fontSize: 15, fontWeight: '700', color: colors.onPrimary },
    problem: { maxWidth: 280, padding: 12, borderRadius: 12, fontSize: 14, lineHeight: 20, textAlign: 'center', color: colors.text, backgroundColor: colors.surfaceElevated },
    rail: { position: 'absolute', right: 14, bottom: 64, alignItems: 'flex-end', gap: 10 },
    railButton: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceElevated },
    railText: { fontSize: 11, lineHeight: 14, color: colors.text },
    sound: { position: 'absolute', right: 14, bottom: 10, minHeight: 44, minWidth: 44, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 12, borderRadius: 22, backgroundColor: colors.primary },
  });
}
