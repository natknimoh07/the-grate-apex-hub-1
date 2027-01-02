import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/text';

import { ApexCoinButton } from '@/components/apex-coin-button';
import { ChristmasFeedScene, ChristmasFeedSpace } from '@/components/atmosphere/christmas-scene';
import { LivelyFeedScene, LivelyFeedSpace } from '@/components/atmosphere/lively-scene';
import { useChristmasTheme } from '@/components/atmosphere/use-christmas-theme';
import { useLivelyTheme } from '@/components/atmosphere/use-lively-theme';
import { ContinueWhereYouLeftOff } from '@/components/learning/quiz-in-progress-card';
import { ApexHighYieldBeacon } from '@/components/learning/apex-high-yield-beacon';
import { LogoMark } from '@/components/logo-mark';
import { SocialActivityFeed } from '@/components/social/social-activity-feed';
import { CommunityPostsFeed } from '@/components/social/community-posts-feed';
import { FeedWelcome } from '@/components/social/feed-welcome';
import { NotificationBell } from '@/components/notifications';
import { IconButton } from '@/components/ui/icon-button';
import { setFindOpen } from '@/components/quick-find-store';
import { Screen } from '@/components/ui/screen';
import { Type, type ThemeColors } from '@/constants/theme';
import { withAlpha } from '@/data/experience-style';
import { useThemedStyles } from '@/hooks/use-theme';
import { isHighYieldPromoActive } from '@/data/high-yield-promo';
// Feed is the social front door: people's stories and posts. Course progress,
// planning and review live in Study; rank and goals in You.
export default function HomeScreen() {
  const styles = useThemedStyles(createStyles);
  // The Christmas theme: Santa rides past behind the header (data/christmas-theme.ts).
  const christmas = useChristmasTheme();
  // A lively theme: its own moving scene there (data/lively-themes.ts).
  const lively = useLivelyTheme();

  return (
    <Screen width="wide" underMenu>
      {christmas ? <ChristmasFeedScene /> : null}
      {lively ? <LivelyFeedScene scene={lively} /> : null}
      <View style={styles.feedColumn}>
      <View style={styles.header}>
        <View style={[styles.brand, lively && styles.onScene, lively && styles.brandOnScene]}>
          <LogoMark height={30} />
        </View>
        <View style={[styles.headerActions, lively && styles.onScene]}>
          <IconButton icon="search" label="Find anything" onPress={() => setFindOpen(true)} />
          <NotificationBell />
          <ApexCoinButton />
          <IconButton icon="settings" label="Settings" onPress={() => router.push('/settings')} />
        </View>
      </View>
      {christmas ? <ChristmasFeedSpace /> : null}
      {lively ? <LivelyFeedSpace scene={lively} /> : null}

      <ContinueWhereYouLeftOff />
      <FeedWelcome />

      {/* Feed is people's posts: stories and community posts only. Rank is in
          You, "Your week" in Study, personal goals in Study and You. */}
      {/* Stories across the top, posts down the middle. No column at the side: suggested people
          come between the posts (owner, 2027-01-01). */}
      <View style={styles.socialFeed}>
        <SocialActivityFeed showActivity={false}>
          {isHighYieldPromoActive() ? (
            <View style={styles.promo}>
              <ApexHighYieldBeacon
                title="Preparing for your midsems…"
                description="Try past questions on Apex High Yield to see what has been asked before."
                actionLabel="Find past questions"
              />
            </View>
          ) : null}
          <CommunityPostsFeed />
        </SocialActivityFeed>
      </View>

      <Text style={styles.motto}>Reach the Apex of GrAteness</Text>
      </View>
    </Screen>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
    brand: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    headerActions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    // Over a lively theme's picture, bright or dark: the logo and buttons keep the page's own colour behind them.
    onScene: { backgroundColor: withAlpha(colors.background, 0.82), borderRadius: 14 },
    brandOnScene: { paddingHorizontal: 10 },
    feedColumn: { width: '100%', maxWidth: 760, alignSelf: 'center' },
    promo: { marginBottom: 18 },
    socialFeed: { width: '100%' },
    motto: { textAlign: 'center', ...Type.overline, letterSpacing: 1.6, color: colors.textTertiary, marginTop: 28 },
  });
}
