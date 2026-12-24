// A practice set can ask a question as true/false ("…:tf") or typed ("…:type").
// For memory it is still the same question. Matching rounds keep their own id.
export const baseQuestionId = (id: string) => id.replace(/:(type|tf)$/, '');
