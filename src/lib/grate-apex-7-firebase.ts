// grate-apex-7: the feed (owner, 2026-12-18: "grateapex-7 for the feed"). Set up and empty: nothing in the
// app uses it yet (posts, comments, likes and stories still live in the main project). When the feed
// moves, the app signs in here with a custom token from the server, like grate-apex-5 and -6.
// Until the EXPO_PUBLIC_GRATE_APEX_7_FIREBASE_* values are set, these exports fall back to the main
// project, so importing this file never breaks anything.
import { getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

import { app as grateApexApp, auth as grateApexAuth, db as grateApexDb } from '@/lib/firebase';
import { firestoreWithBrowserCopy } from '@/lib/firestore-browser-copy';

const grateApex7Config = {
  apiKey: process.env.EXPO_PUBLIC_GRATE_APEX_7_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_GRATE_APEX_7_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_GRATE_APEX_7_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_GRATE_APEX_7_FIREBASE_STORAGE_BUCKET,
  appId: process.env.EXPO_PUBLIC_GRATE_APEX_7_FIREBASE_APP_ID,
  messagingSenderId: process.env.EXPO_PUBLIC_GRATE_APEX_7_FIREBASE_MESSAGING_SENDER_ID,
};

export const grateApex7FirebaseConfigured = Boolean(
  grateApex7Config.apiKey
    && grateApex7Config.authDomain
    && grateApex7Config.projectId
    && grateApex7Config.appId,
);

const grateApex7App = grateApex7FirebaseConfigured
  ? getApps().find((candidate) => candidate.name === 'grateapex-7')
    ?? initializeApp(grateApex7Config, 'grateapex-7')
  : grateApexApp;

export const grateApex7Auth = grateApex7FirebaseConfigured ? getAuth(grateApex7App) : grateApexAuth;
export const grateApex7Db = grateApex7FirebaseConfigured ? firestoreWithBrowserCopy(grateApex7App, 'grateapex_7_memory_until') : grateApexDb;
