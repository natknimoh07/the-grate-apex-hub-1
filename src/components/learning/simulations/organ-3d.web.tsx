import { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

import type { Organ3DProps } from './organ-3d-types';
import { useGraphView } from './graphics/graph-view';
import { litParts } from './organ-labels';
import { CompactPicture } from './organ-stage';
import { OrganStill } from './organ-still';

// The real 3D organ (from the atlas models) moving with the simulation: the viewer page
// public/sim3d/organ.html runs in a frame and is moved by messages (OrganFrame). Learners can
// turn it with a finger or the mouse. A still picture of the same organ, moved by the same
// message, shows first: until the model has loaded, and on small screens until the learner
// asks for 3D (the model is about 5 MB, then kept by the browser).
export function Organ3D({ scene, frame, label, height = 280 }: Organ3DProps) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const { only } = useGraphView(); // the graph alone is being explained: hidden, but kept loaded
  const compact = useContext(CompactPicture);
  const beside = compact === 'beside' || compact === 'beside-tall';
  const { width } = useWindowDimensions();
  const [asked, setAsked] = useState(width >= 700 && !beside);
  const [ready, setReady] = useState(false);
  const ref = useRef<HTMLIFrameElement>(null);
  const message = useMemo(() => JSON.stringify({ type: 'grateapex-organ', ...frame }), [frame]);
  const src = `/sim3d/organ.html?scene=${encodeURIComponent(scene)}`;
  const tall = compact === 'beside' ? Math.min(height, 86) : compact === 'beside-tall' ? 186 : compact ? Math.min(height, compact === 'tight' ? 118 : 200) : height;
  const lit = litParts(frame);

  useEffect(() => {
    if (!asked) return;
    const send = () => ref.current?.contentWindow?.postMessage(message, window.location.origin);
    send();
    // the page may still be loading: say it again shortly
    const t = setTimeout(send, 600);
    return () => clearTimeout(t);
  }, [message, asked, ready]);

  useEffect(() => {
    if (!asked) return;
    const listen = (event: MessageEvent) => {
      if (event.origin === window.location.origin && event.source === ref.current?.contentWindow && event.data?.type === 'grateapex-organ-ready') setReady(true);
    };
    window.addEventListener('message', listen);
    return () => window.removeEventListener('message', listen);
  }, [asked]);

  return (
    <View style={[styles.wrap, only && { display: 'none' }]}>
      <View style={[styles.box, { height: tall }]} accessible={!asked || !ready} accessibilityRole="image" accessibilityLabel={label}>
        {asked && ready ? null : <OrganStill scene={scene} frame={frame} height={tall - 2} close={Boolean(compact)} fill={beside} />}
        {asked ? (
          <iframe
            ref={ref}
            src={src}
            title={label}
            style={{ position: 'absolute', inset: 0, border: 0, width: '100%', height: '100%', display: 'block', background: 'transparent', opacity: ready ? 1 : 0 }}
          />
        ) : null}
        {asked && ready ? null : (
          <a href="/atlas/ATTRIBUTION.md" target="_blank" rel="noopener noreferrer" style={{ position: 'absolute', right: 6, bottom: 3, fontSize: beside ? 8 : 9, ...(beside ? { right: 3, bottom: 2, padding: '0 3px', borderRadius: 4, backgroundColor: colors.surface } : null), fontFamily: 'system-ui, sans-serif', color: colors.textTertiary, textDecoration: 'none' }}>
            Z-Anatomy, CC BY-SA
          </a>
        )}
      </View>
      {beside ? null : <View style={styles.foot}>
        <Text style={styles.lit}>{lit.length ? `Lit up now: ${lit.join(', ')}` : ' '}</Text>
        {!asked ? <Button label="Turn it in 3D" size="sm" variant="ghost" onPress={() => setAsked(true)} /> : !ready ? <Text style={styles.hint}>Loading the 3D model…</Text> : null}
      </View>}
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    wrap: { gap: 2 },
    box: { borderRadius: 12, overflow: 'hidden', backgroundColor: colors.surfaceMuted, borderWidth: 1, borderColor: colors.border },
    foot: { flexDirection: 'row', minHeight: 34, alignItems: 'center', justifyContent: 'space-between', gap: 8 },
    lit: { fontSize: 13, lineHeight: 18, fontWeight: '700', color: colors.textSecondary, flex: 1, minWidth: 0 },
    hint: { fontSize: 12, color: colors.textTertiary },
  });
