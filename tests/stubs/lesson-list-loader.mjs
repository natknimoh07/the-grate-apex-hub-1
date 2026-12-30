// For tests of the HB1 lesson list (data/legacy-study.ts): the database never answers, nothing is saved
// on the device, and Firebase is not needed.
import { resolve as alias } from '../alias-loader.mjs';

const STUBS = {
  '@react-native-async-storage/async-storage': new URL('../emulator/async-storage-stub.mjs', import.meta.url).href,
  '@/lib/firebase': new URL('./firebase-lib.mjs', import.meta.url).href,
  'firebase/firestore': new URL('./firestore-down.mjs', import.meta.url).href,
};
export async function resolve(specifier, context, next) {
  if (STUBS[specifier]) return { url: STUBS[specifier], shortCircuit: true };
  return alias(specifier, context, next);
}
