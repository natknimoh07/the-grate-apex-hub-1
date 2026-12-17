// The grate-apex-5 project (online status). The owner named the Vercel setting
// GRATEAPEX_5_FIREBASE_SERVICE_ACCOUNT (2026-12-17); the other spellings are accepted too.
import { serviceAccount } from './_admin.mjs';

export const PRESENCE_ACCOUNT_VARIABLES = [
  'GRATEAPEX_5_FIREBASE_SERVICE_ACCOUNT',
  'GRATE_APEX_5_FIREBASE_SERVICE_ACCOUNT',
  'GRATE_APEX_5_SERVICE_ACCOUNT',
];

/** The service account for grate-apex-5, or null when none of the settings holds a usable key. */
export function presenceServiceAccount() {
  for (const variable of PRESENCE_ACCOUNT_VARIABLES) {
    const account = serviceAccount(variable);
    if (account) return account;
  }
  return null;
}
