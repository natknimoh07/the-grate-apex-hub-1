// grate-apex-8: bell notifications and question reports (owner, 2026-12-19). The app uses it when the Vercel
// setting EXPO_PUBLIC_ALERTS_HOME is "grate-apex-8" (src/data/alerts-home.ts): it signs in here with a custom
// token from the server, like grate-apex-5, -6 and -7.
// Until the EXPO_PUBLIC_GRATE_APEX_8_FIREBASE_* values are set, these exports fall back to the main
// project, so importing this file never breaks anything.
import { getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

import { app as grateApexApp, auth as grateApexAuth, db as grateApexDb } from '@/lib/firebase';
import { firestoreWithBrowserCopy } from '@/lib/firestore-browser-copy';

const grateApex8Config = {
  apiKey: process.env.EXPO_PUBLIC_GRATE_APEX_8_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_GRATE_APEX_8_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_GRATE_APEX_8_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_GRATE_APEX_8_FIREBASE_STORAGE_BUCKET,
  appId: process.env.EXPO_PUBLIC_GRATE_APEX_8_FIREBASE_APP_ID,
  messagingSenderId: process.env.EXPO_PUBLIC_GRATE_APEX_8_FIREBASE_MESSAGING_SENDER_ID,
};

export const grateApex8FirebaseConfigured = Boolean(
  grateApex8Config.apiKey
    && grateApex8Config.authDomain
    && grateApex8Config.projectId
    && grateApex8Config.appId,
);

const grateApex8App = grateApex8FirebaseConfigured
  ? getApps().find((candidate) => candidate.name === 'grateapex-8')
    ?? initializeApp(grateApex8Config, 'grateapex-8')
  : grateApexApp;

export const grateApex8Auth = grateApex8FirebaseConfigured ? getAuth(grateApex8App) : grateApexAuth;
export const grateApex8Db = grateApex8FirebaseConfigured ? firestoreWithBrowserCopy(grateApex8App, 'grateapex_8_memory_until') : grateApexDb;
