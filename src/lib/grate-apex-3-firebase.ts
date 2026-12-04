import { getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

import { app as grateApexApp, auth as grateApexAuth, db as grateApexDb } from '@/lib/firebase';

const appDataBackupConfig = {
  apiKey: process.env.EXPO_PUBLIC_GRATE_APEX_3_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_GRATE_APEX_3_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_GRATE_APEX_3_FIREBASE_PROJECT_ID,
  appId: process.env.EXPO_PUBLIC_GRATE_APEX_3_FIREBASE_APP_ID,
  messagingSenderId: process.env.EXPO_PUBLIC_GRATE_APEX_3_FIREBASE_MESSAGING_SENDER_ID,
};

export const grateApex3FirebaseConfigured = Boolean(
  appDataBackupConfig.apiKey
    && appDataBackupConfig.authDomain
    && appDataBackupConfig.projectId
    && appDataBackupConfig.appId,
);

const appDataBackupApp = grateApex3FirebaseConfigured
  ? getApps().find((candidate) => candidate.name === 'grateapex-app-data-backup')
    ?? initializeApp(appDataBackupConfig, 'grateapex-app-data-backup')
  : grateApexApp;

export const grateApex3Auth = grateApex3FirebaseConfigured ? getAuth(appDataBackupApp) : grateApexAuth;
export const grateApex3Db = grateApex3FirebaseConfigured ? getFirestore(appDataBackupApp) : grateApexDb;
