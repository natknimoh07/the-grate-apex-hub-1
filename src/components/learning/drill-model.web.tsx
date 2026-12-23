// The 3D model of an Anatomy drill: public/sim3d/drill.html in a frame, told what to show by messages
// (drill-model-types.ts). Wide screens load it straight away; phones ask first, and once a learner has
// said yes it opens by itself for the rest of the visit.
import { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { DRILL_MODEL_REVISION, DRILL_SCENES } from '@/data/anatomy-drills/scenes';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

import type { DrillModelProps } from './drill-model-types';

export const DRILL_MODELS = true;
let saidYes = false;
const PHONE = 700;

const megabytes = (kb: number) => (kb >= 950 ? `${(kb / 1024).toFixed(1)} MB` : `${Math.max(50, Math.round(kb / 50) * 50)} KB`);

/** Downloads a coming station's model, so its clock starts at once. On phones only after the learner has opened one. */
export function prefetchDrillModel(scene: string) {
  if (!DRILL_SCENES[scene] || !(saidYes || window.innerWidth >= PHONE)) return;
  void fetch(`/sim3d/drills/${scene}.glb?m=${encodeURIComponent(DRILL_MODEL_REVISION)}`).then((answer) => answer.blob()).catch(() => undefined);
}

export function DrillModel({ scene, state, onTap, onReady }: DrillModelProps) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const { width } = useWindowDimensions();
  const about = DRILL_SCENES[scene];
  const [asked, setAsked] = useState(() => saidYes || width >= PHONE);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const frame = useRef<HTMLIFrameElement>(null);
  const tapped = useRef(onTap);
  const loaded = useRef(onReady);
  useEffect(() => { tapped.current = onTap; loaded.current = onReady; });
  const message = useMemo(
    () => JSON.stringify({ type: 'grateapex-drill', ...state, colors: { primary: colors.primary, surface: colors.surface, text: colors.text, border: colors.border } }),
    [state, colors]
  );

  useEffect(() => {
    if (ready) frame.current?.contentWindow?.postMessage(message, window.location.origin);
  }, [message, ready]);

  useEffect(() => {
    if (!asked) return;
    const listen = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return;
      const type = event.data?.type;
      if (type === 'grateapex-drill-ready') { setReady(true); loaded.current?.(); }
      else if (type === 'grateapex-drill-failed') setFailed(true);
      else if (type === 'grateapex-drill-tap' && typeof event.data.ref === 'string') tapped.current?.(event.data.ref);
    };
    window.addEventListener('message', listen);
    return () => window.removeEventListener('message', listen);
  }, [asked]);

  if (!about) return null;
  if (!asked) {
    return (
      <View style={[styles.box, styles.ask]}>
        <Icon name="grid" size={20} color={colors.textTertiary} />
        <Text style={styles.askText}>{about.label}</Text>
        <Button label={`Open the 3D model (${megabytes(about.kb)})`} size="sm" variant="secondary" onPress={() => { saidYes = true; setAsked(true); }} />
      </View>
    );
  }
  return (
    <View style={[styles.box, { height: width >= PHONE ? 380 : 300 }]}>
      <iframe
        key={attempt}
        ref={frame}
        src={`/sim3d/drill.html?scene=${encodeURIComponent(scene)}&m=${encodeURIComponent(DRILL_MODEL_REVISION)}`}
        title={about.label}
        style={{ position: 'absolute', inset: 0, border: 0, width: '100%', height: '100%', display: 'block', background: 'transparent' }}
      />
      {failed ? (
        <View style={[StyleSheet.absoluteFill, styles.ask, styles.cover]}>
          <Text style={styles.askText}>The 3D model could not load. Check your internet.</Text>
          <Button label="Try again" size="sm" variant="secondary" onPress={() => { setFailed(false); setReady(false); setAttempt((n) => n + 1); }} />
        </View>
      ) : null}
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    box: { borderRadius: 12, overflow: 'hidden', backgroundColor: colors.surfaceMuted, borderWidth: 1, borderColor: colors.border },
    ask: { alignItems: 'center', justifyContent: 'center', gap: 10, padding: 18 },
    cover: { backgroundColor: colors.surfaceMuted },
    askText: { fontSize: 13.5, lineHeight: 19, textAlign: 'center', color: colors.textSecondary },
  });
