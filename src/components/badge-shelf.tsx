import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { badgeArt, RewardArt } from '@/components/reward-art';
import { SectionHeader } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { localDay } from '@/data/learning/weakest';
import { useMonthlyBadges } from '@/data/monthly-badge';
import { BADGE_QUESTS, badgeShelf, badgeYear, FIRST_BADGE_MONTH, emblemOf, monthName, monthOf, questsInMonth } from '@/data/monthly-badge-rules';
import { useThemedStyles } from '@/hooks/use-theme';

/** The year's twelve monthly badges on Achievements: earned ones in colour, those still to come faded, a missed month behind a padlock. */
export function BadgeShelf() {
  const styles = useThemedStyles(createStyles);
  const record = useMonthlyBadges();
  const [today] = useState(localDay);
  const year = badgeYear(today);
  const month = monthOf(today);
  return (
    <View style={styles.section}>
      <SectionHeader title={`Monthly badges ${year}`} subtitle={`Finish ${BADGE_QUESTS} daily quests in a month to keep its badge.${month < FIRST_BADGE_MONTH ? ` The first one starts in ${monthName(FIRST_BADGE_MONTH)}.` : ''}`} />
      <View style={styles.shelf}>
        {badgeShelf(year).map((key) => {
          const earned = Boolean(record.earned[key]);
          const note = earned ? 'Earned' : key === month ? `${questsInMonth(record, key)} of ${BADGE_QUESTS}` : '';
          return (
            <View key={key} style={styles.place} accessible accessibilityLabel={`${monthName(key)} badge, ${emblemOf(key)}${note ? `: ${note}` : ', not earned'}`}>
              <View style={!earned && key >= month ? styles.coming : null}>
                <RewardArt name={badgeArt(key, earned || key >= month)} size={84} />
              </View>
              <Text style={[styles.name, earned && styles.earned]}>{monthName(key)}</Text>
              {note ? <Text style={styles.note}>{note}</Text> : null}
            </View>
          );
        })}
      </View>
      {/* The licence asks for this credit wherever the organs are shown. */}
      <Text style={styles.note}>3D organs: Z-Anatomy, from BodyParts3D, CC BY-SA 4.0.</Text>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    section: { gap: 10 },
    shelf: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 8 },
    coming: { opacity: 0.45 },
    place: { flexBasis: '33.33%', flexGrow: 0, maxWidth: 132, alignItems: 'center', gap: 2, paddingVertical: 8 },
    name: { fontSize: 13, color: colors.textSecondary },
    earned: { fontWeight: '700', color: colors.text },
    note: { fontSize: 12, color: colors.textSecondary },
  });
}
