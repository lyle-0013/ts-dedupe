/** Remove duplicates while keeping first-seen order. Zero dependencies. */
export function dedupe<T>(items: T[], key: (x: T) => unknown = (x) => x): T[] {
  const seen = new Set<unknown>(); const out: T[] = [];
  for (const x of items) { const k = key(x); if (!seen.has(k)) { seen.add(k); out.push(x); } }
  return out;
}
