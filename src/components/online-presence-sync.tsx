import { useEffect } from 'react';
import { AppState, Platform } from 'react-native';

import { usePrivacyPreferences } from '@/data/settings';
import { useAuth } from '@/hooks/use-auth';
import { writePresence } from '@/data/presence-store';
import { PRESENCE_EVERY_MS } from '@/lib/presence';

/**
 * Keeps presence fresh while the app is open, and clears it when it backgrounds:
 * `appActiveAt` (always; turns a sent message's ✓ into ✓✓ delivered) and, only
 * when "Show when I'm online and last seen" is on, `isOnline` and `lastSeen`.
 */
export function OnlinePresenceSync() {
  const { user } = useAuth();
  const { shareOnlineStatus } = usePrivacyPreferences();
  const profileLoaded = user?.profileLoaded ?? false;

  useEffect(() => {
    if (!user || !profileLoaded) return;
    let foreground =
      Platform.OS !== 'web' || (typeof document !== 'undefined' && document.visibilityState === 'visible');
    const update = async () => {
      try {
        const now = Date.now();
        // In grate-apex-5 (the main project only when that is not reachable): data/presence-store.ts.
        await writePresence(user.id, {
          isOnline: shareOnlineStatus && foreground,
          lastSeen: shareOnlineStatus ? now : null,
          ...(foreground ? { appActiveAt: now } : {}),
        });
      } catch {}
    };
    void update();
    // Every 3 minutes (was 45 s): each write is also a read for everyone watching this
    // profile (own app, open chats, battles), and Firebase's free plan has 50,000 a day.
    // Opening or leaving the app still writes at once.
    const timer = setInterval(() => { if (foreground) void update(); }, PRESENCE_EVERY_MS);
    const appState = AppState.addEventListener('change', (state) => {
      foreground = state === 'active';
      void update();
    });
    const visibility = () => {
      foreground = document.visibilityState === 'visible';
      void update();
    };
    if (Platform.OS === 'web' && typeof document !== 'undefined')
      document.addEventListener('visibilitychange', visibility);
    return () => {
      clearInterval(timer);
      appState.remove();
      if (Platform.OS === 'web' && typeof document !== 'undefined')
        document.removeEventListener('visibilitychange', visibility);
      void writePresence(user.id, { isOnline: false }).catch(() => {});
    };
  }, [user?.id, profileLoaded, shareOnlineStatus]);

  return null;
}
