import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Card } from '@/components/ui/interactive';
import { List, ListRow } from '@/components/ui/list';
import { SectionHeader } from '@/components/ui/screen';
import { SegmentedControl } from '@/components/ui/segmented-control';
import type { Tile } from '@/components/ui/tile-grid';
import { TIME_CHOICES, type TimeChoice, timePicks } from '@/data/time-picks';

/** "How long do you have?": picks two of the practice tiles below that fit the time (data/time-picks.ts). */
export function TimePicker({ tiles }: { tiles: readonly Tile[] }) {
  const [choice, setChoice] = useState<TimeChoice>('few');
  const picks = timePicks(choice, tiles);
  return (
    <Card style={styles.card}>
      <SectionHeader title="How long do you have?" subtitle="Choose, and start something that fits." style={styles.heading} />
      <SegmentedControl label="Time you have" options={TIME_CHOICES} value={choice} onChange={setChoice} />
      <View style={styles.list}>
        <List accessibilityLabel="Practice that fits">
          {picks.map((tile) => <ListRow key={tile.id} title={tile.title} detail={tile.detail} meta={tile.badge} onPress={tile.onPress} />)}
        </List>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: 12 },
  heading: { marginBottom: 0 },
  // The rows' hover reaches 12 px past the list on each side.
  list: { paddingHorizontal: 12 },
});
