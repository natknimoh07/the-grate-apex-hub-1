// The private access code that opens every class without finishing the one before (owner, 2027-01-02).
// This repository is public, so the code itself must never be written here, in a test or in a commit:
// only its fingerprint is kept. A new code needs a new fingerprint (run classCodeHash on it), and
// that also closes the classes again for everyone who used the old one.
export const CLASS_CODE_HASH = '33de122884adb70abd4660efc058a06c148d4aebd1ba343b6ea8638b110c0266';

const SALT = 'grateapex-class-code-v1';
const ROUNDS = 200_000; // slow on purpose, so the code cannot be guessed from its fingerprint

/** Capitals, spaces and the dash do not matter when typing the code. */
export const cleanClassCode = (typed: string) => typed.toUpperCase().replace(/[^A-Z0-9]/g, '');

export async function classCodeHash(typed: string): Promise<string> {
  const words = new TextEncoder();
  const key = await globalThis.crypto.subtle.importKey('raw', words.encode(cleanClassCode(typed)), 'PBKDF2', false, ['deriveBits']);
  const bits = await globalThis.crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: words.encode(SALT), iterations: ROUNDS }, key, 256);
  return [...new Uint8Array(bits)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function isClassCode(typed: string): Promise<boolean> {
  return cleanClassCode(typed).length > 0 && (await classCodeHash(typed)) === CLASS_CODE_HASH;
}
