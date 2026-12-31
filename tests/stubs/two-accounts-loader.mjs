// For tests of two learners on one device: storage in memory, and account-sync.ts writes to accounts in memory.
import { resolve as saving } from './saving-loader.mjs';

const ACCOUNTS = new URL('./accounts-in-memory.mjs', import.meta.url).href;
export async function resolve(specifier, context, next) {
  if (specifier === 'firebase/firestore' && /\/data\/account-sync\.ts/.test(context.parentURL ?? '')) return { url: ACCOUNTS, shortCircuit: true };
  return saving(specifier, context, next);
}
