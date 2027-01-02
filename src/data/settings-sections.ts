// The parts of the Settings page: their group, icon and one-line description, in the order shown.
// Settings draws them (src/app/settings.tsx), its filter searches them, and "Find anything" opens
// one directly (/settings?section=<id>). Pure: tests/find-and-parts.test.mjs.
import type { IconName } from '@/components/ui/icon';

export type SettingsSectionInfo = {
  id: string;
  title: string;
  icon: IconName;
  detail: string;
  /** Other words a learner may type for it. */
  words: string;
};

export const SETTINGS_GROUPS: readonly { title: string; sections: readonly SettingsSectionInfo[] }[] = [
  {
    title: 'You',
    sections: [
      { id: 'profile', title: 'Profile', icon: 'profile', detail: 'The name others see', words: 'display name change edit' },
      { id: 'privacy', title: 'Privacy', icon: 'lock', detail: 'Activity, online status, read receipts, blocked people', words: 'last seen blue ticks discoverable hide block unblock' },
      { id: 'notifications', title: 'Notifications', icon: 'bell', detail: 'What reaches you, how often and quiet hours', words: 'reminders push alerts sound daily limit pop-up popup card feature suggestions' },
    ],
  },
  {
    title: 'Look and layout',
    sections: [
      { id: 'interface', title: 'Interface', icon: 'grid', detail: 'OrigiNate or Legacy', words: 'originate legacy change look experience' },
      { id: 'themes', title: 'Themes', icon: 'sparkle', detail: 'Colours, light and dark, plain or lively', words: 'moving scene animated background lively plain dark mode light mode night colour color appearance system' },
      { id: 'text-size', title: 'Font size and zoom', icon: 'search', detail: 'Make text or the whole app larger', words: 'bigger smaller text letters accessibility' },
      { id: 'navigation', title: 'Navigation', icon: 'sidebar', detail: 'Keep the menu in view or hide it', words: 'sidebar tab bar auto hide menu' },
    ],
  },
  {
    title: 'Studying',
    sections: [
      { id: 'easy-reading', title: 'Easy reading', icon: 'book', detail: 'Lesson notes with headings, tables and flow charts', words: 'notes read simple words clear style mode old new summary lesson flowchart' },
      { id: 'quiz', title: 'Quiz experience', icon: 'challenge', detail: 'What happens after an answer', words: 'bounce animation questions' },
      { id: 'sounds', title: 'Sounds and vibration', icon: 'volume', detail: 'Chimes and buzzes when you answer', words: 'mute silent haptic audio' },
      { id: 'offline', title: 'Offline study', icon: 'download', detail: 'Keep a class on this device', words: 'download no internet data save' },
    ],
  },
  {
    title: 'Help and about',
    sections: [
      { id: 'help', title: 'Help', icon: 'info', detail: 'App updates and the introduction', words: 'update version tour replay support whats new' },
      { id: 'install', title: 'Install on your devices', icon: 'plus', detail: 'iPhone, Android and computers', words: 'home screen app apk android iphone windows mac' },
      { id: 'share', title: 'Share the app', icon: 'share', detail: 'Invite a classmate', words: 'invite friend link power-up' },
      { id: 'about', title: 'About us', icon: 'heart', detail: 'Who makes GrAte Apex Hub', words: 'team people developers' },
      { id: 'legal', title: 'Legal', icon: 'book', detail: 'Terms and Privacy Policy', words: 'terms conditions policy data' },
    ],
  },
  {
    title: 'Account',
    sections: [
      { id: 'account', title: 'Account', icon: 'profile', detail: 'Switch account, sign out or delete account', words: 'switch change another google log out logout signout email remove erase reset progress' },
    ],
  },
];

export const SETTINGS_SECTIONS: readonly SettingsSectionInfo[] = SETTINGS_GROUPS.flatMap((group) => group.sections);
