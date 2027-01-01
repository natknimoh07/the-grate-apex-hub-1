// What a team video is about, at the top of its page (owner, 2027-01-01): the title, then the start of
// its description. A tap opens the whole description. It takes the same two lines as every other
// page's top, so the page below never changes height between swipes.
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Interactive } from '@/components/ui/interactive';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import type { ReelVideo } from '@/data/reel-videos';
import { useThemedStyles } from '@/hooks/use-theme';

export function ReelAbout({ video }: { video: ReelVideo }) {
  const styles = useThemedStyles(createStyles);
  const [open, setOpen] = useState(false);
  if (!video.about) {
    return (
      <View style={styles.who}>
        <Text style={styles.name} numberOfLines={1}>From the GrAte Apex team</Text>
        <Text style={styles.line} numberOfLines={1}>{video.title}</Text>
      </View>
    );
  }
  return (
    <>
      <Interactive onPress={() => setOpen(true)} accessibilityRole="button" accessibilityLabel={`About this video: ${video.title}`} style={styles.who}>
        <Text style={styles.name} numberOfLines={1}>{video.title}</Text>
        <View style={styles.row}>
          <Text style={[styles.line, styles.start]} numberOfLines={1}>{video.about}</Text>
          <Text style={styles.more}>more</Text>
        </View>
      </Interactive>
      <Sheet visible={open} onClose={() => setOpen(false)} title={video.title} subtitle="From the GrAte Apex team">
        <Text style={styles.about}>{video.about}</Text>
      </Sheet>
    </>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    who: { flex: 1, minWidth: 0, minHeight: 44, justifyContent: 'center', alignItems: 'stretch' },
    name: { fontSize: 15.5, lineHeight: 21, fontWeight: '700', color: colors.text },
    line: { fontSize: 13, lineHeight: 18, color: colors.textSecondary },
    row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    start: { flexShrink: 1, minWidth: 0 },
    more: { fontSize: 13, lineHeight: 18, fontWeight: '800', color: colors.primaryText },
    about: { fontSize: 15.5, lineHeight: 24, color: colors.text, paddingBottom: 8 },
  });
}
