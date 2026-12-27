// Where the arrow touches a part too thin to shade, in % of the picture: 'part x y' (see ../tips.ts).
export default {
  jvp: [
    'a 21.5 18.1',
    'c 36.8 48.4',
    'v 71.8 54.2',
  ],
  'starling-curves': [
    'shock 78.2 64.4',
  ],
  'limb-leads': [
    'lead-i 50.6 24.3',
    'lead-ii 41.2 54',
    'lead-iii 67.6 54',
  ],
  'chest-leads': [
    'v2 51.7 88.2',
    'v3 60.9 86.5',
    'v5 71.8 79.3',
    'v6 74.1 73.7',
  ],
  ecg: [
    'p 20.5 64.9',
    't 68.6 60.8',
    'u 84.9 65.2',
  ],
} as Record<string, string[]>;
