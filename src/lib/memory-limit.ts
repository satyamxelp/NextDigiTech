/* A small rate limit for running without a database. Counts reset when the server restarts. */
const hits = new Map<string, { until: number; count: number }>();

export function allowInMemory(key: string, max: number, windowSeconds: number, now = Date.now()): boolean {
  if (hits.size > 5000) {
    for (const [name, entry] of hits) if (entry.until < now) hits.delete(name);
  }
  const entry = hits.get(key);
  if (!entry || entry.until < now) {
    hits.set(key, { until: now + windowSeconds * 1000, count: 1 });
    return true;
  }
  entry.count += 1;
  return entry.count <= max;
}
