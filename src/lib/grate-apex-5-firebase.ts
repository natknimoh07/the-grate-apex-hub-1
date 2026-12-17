// grate-apex-5 is for online status (presence), set up and empty (owner, 2026-12-17).
// Nothing in the app reads or writes it yet. When it gets a job, the app signs in here with a
// custom token from the server (like grate-apex-4) and the server writes with its service account
// (GRATE_APEX_5_SERVICE_ACCOUNT). Until the EXPO_PUBLIC_GRATE_APEX_5_FIREBASE_* values are set,
// these exports fall back to the main project, so importing this file never breaks anything.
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
