/**
 * True when an explanation is empty or only names where the fact is in the
 * lecture ("Slide 17.", "2026 slide 5.", "NA slide 25; NB22 slide 11.",
 * "Slide 44 (figure)."), so it explains nothing. On its own here, so the
 * full-screen questions can use it without loading the explanations.
 */
export function pointsOnlyAtSlide(explanation: string | null | undefined): boolean {
  const rest = (explanation ?? '')
    .replace(/\b(?:[A-Z]{1,5}\d{0,3}\s+)?(?:slides?|pages?|p\.)\s*(?:text|figures?|diagram|table|title|picture|notes?)?\s*[\d\s,;–\-&]*(?:and\s*\d+)?/gi, ' ')
    .replace(/\b(?:figures?|diagram|table|text|and|see|the|lecture|notes?|picture|image|title|legend|on|of|in)\b/gi, ' ')
    .replace(/[\s.,;:()&–\-\d]+/g, '');
  return rest === '';
}
