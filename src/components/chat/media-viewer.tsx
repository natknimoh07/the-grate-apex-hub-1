import { Image } from 'expo-image';
import { useState } from 'react';
import { Linking, Modal, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { VideoPlayer } from '@/components/ui/video-player';
import { ZoomPane } from '@/components/ui/zoom-pane';
import { type ThemeColors } from '@/constants/theme';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { useCloseOnBack } from '@/lib/close-on-back';
import type { Media } from '@/lib/media';

/** A chat's photos and videos full screen, inside the app: pinch to zoom, arrows for the others. */
export function MediaViewer({ items, start, onClose }: { items: readonly Media[]; start: number; onClose: () => void }) {
  const [index, setIndex] = useState(start);
  const styles = useThemedStyles(createStyles);
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  useCloseOnBack(true, onClose);
  const item = items[index];
  if (!item) return null;
  const room = Math.max(240, height - insets.top - insets.bottom - 220);
  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <View style={[styles.page, { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 8 }]}>
        <View style={styles.bar}>
          <Round icon="close" label="Close" onPress={onClose} />
          <Text style={styles.count}>{items.length > 1 ? `${index + 1} of ${items.length}` : ''}</Text>
          <Round icon="download" label="Open the original to save it" onPress={() => void Linking.openURL(item.url)} />
        </View>
        <View style={styles.stage}>
          {item.t === 'video' ? (
            <VideoPlayer key={item.url} url={item.url} height={room} autoPlay />
          ) : (
            <ZoomPane key={item.url}>
              <Image source={{ uri: item.url }} style={{ width: '100%', height: room }} contentFit="contain" accessibilityLabel="Photo" />
            </ZoomPane>
          )}
        </View>
        <View style={styles.bar}>
          {index > 0 ? <Round icon="chevronLeft" label="Previous" onPress={() => setIndex(index - 1)} /> : <View style={styles.gap} />}
          {index < items.length - 1 ? <Round icon="chevronRight" label="Next" onPress={() => setIndex(index + 1)} /> : <View style={styles.gap} />}
        </View>
      </View>
    </Modal>
  );
}

function Round({ icon, label, onPress }: { icon: IconName; label: string; onPress: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  return (
    <Interactive onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={styles.round}>
      <Icon name={icon} size={20} color={colors.text} />
    </Interactive>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    page: { flex: 1, backgroundColor: colors.background, paddingHorizontal: 10, gap: 8 },
    bar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    count: { color: colors.text, fontSize: 13 },
    stage: { flex: 1, justifyContent: 'center' },
    round: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceMuted },
    gap: { width: 44, height: 44 },
  });
}
