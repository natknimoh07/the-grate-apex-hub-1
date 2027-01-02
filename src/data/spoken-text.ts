// What the voice says for words selected in a note or a lesson. Pure.
import { listItem } from '@/data/note-format';

const SMALL: Record<string, string> = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '', '⁻': '', '₊': '', '₋': '' };
// Not I, V, X or IV: those are also a word, letters and "intravenous".
const ROMAN: Record<string, string> = { II: '2', III: '3', VI: '6', VII: '7', VIII: '8', IX: '9', XI: '11', XII: '12' };

export function spokenText(text: string): string {
  return text
    .split('\n')
    .map((line) => line.trim().slice(listItem(line.trim())?.prefix.length ?? 0))
    // A line that ends without a full stop is still a sentence of its own.
    .map((line, i, all) => (i < all.length - 1 && /[\p{L}\p{N})]$/u.test(line) ? `${line}.` : line))
    .join(' ')
    .replace(/[₀-₉⁰¹²³⁴-⁹⁺⁻₊₋]/g, (sign) => SMALL[sign] ?? '')
    .replace(/\s*(?:→|⟶|->)\s*/g, ' to ')
    .replace(/↑\s*/g, ' increased ')
    .replace(/↓\s*/g, ' decreased ')
    .replace(/\b(?:II|III|VI|VII|VIII|IX|XI|XII)\b/g, (n) => ROMAN[n])
    .replace(/\s+/g, ' ')
    .trim();
}
