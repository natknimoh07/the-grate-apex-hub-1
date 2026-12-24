// For tests that run the real saving code (data/progress.ts): browser storage in memory, no Firebase.
import { resolve as alias } from '../alias-loader.mjs';

const STUBS = {
  '@react-native-async-storage/async-storage': new URL('../emulator/async-storage-stub.mjs', import.meta.url).href,
  '@/lib/firebase': new URL('./firebase-lib.mjs', import.meta.url).href,
  '@/lib/spare-store': new URL('./spare-store.mjs', import.meta.url).href,
};
export async function resolve(specifier, context, next) {
  if (STUBS[specifier]) return { url: STUBS[specifier], shortCircuit: true };
  return alias(specifier, context, next);
}
