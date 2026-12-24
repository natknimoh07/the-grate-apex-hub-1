const NOTE = new URL('./cheer-note.mjs', import.meta.url).href;
export async function resolve(specifier, context, next) {
  return specifier === '@/data/community' ? { url: NOTE, shortCircuit: true } : next(specifier, context);
}
