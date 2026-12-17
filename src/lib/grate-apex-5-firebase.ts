// grate-apex-5: online status (owner, 2026-12-17). Used by src/data/presence-store.ts: the app signs
// in here with a custom token from the server (action grate-apex-5-client-token of /api/battle) and
// keeps one document per learner, presence/{uid}. Until the EXPO_PUBLIC_GRATE_APEX_5_FIREBASE_*
// values are set, these exports fall back to the main project (and the presence store then
// uses the learner's profile there, as before), so importing this file never breaks anything.
import { getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

import { app as grateApexApp, auth as grateApexAuth, db as grateApexDb } from '@/lib/firebase';

const grateApex5Config = {
  apiKey: process.env.EXPO_PUBLIC_GRATE_APEX_5_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_GRATE_APEX_5_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_GRATE_APEX_5_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_GRATE_APEX_5_FIREBASE_STORAGE_BUCKET,
  appId: process.env.EXPO_PUBLIC_GRATE_APEX_5_FIREBASE_APP_ID,
  messagingSenderId: process.env.EXPO_PUBLIC_GRATE_APEX_5_FIREBASE_MESSAGING_SENDER_ID,
};

export const grateApex5FirebaseConfigured = Boolean(
  grateApex5Config.apiKey
    && grateApex5Config.authDomain
    && grateApex5Config.projectId
    && grateApex5Config.appId,
);

const grateApex5App = grateApex5FirebaseConfigured
  ? getApps().find((candidate) => candidate.name === 'grateapex-5')
    ?? initializeApp(grateApex5Config, 'grateapex-5')
  : grateApexApp;

export const grateApex5Auth = grateApex5FirebaseConfigured ? getAuth(grateApex5App) : grateApexAuth;
export const grateApex5Db = grateApex5FirebaseConfigured ? getFirestore(grateApex5App) : grateApexDb;
