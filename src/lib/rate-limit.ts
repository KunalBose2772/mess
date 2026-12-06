/**
 * Tiny in-memory rate limiter for public form endpoints.
 * Good enough for a single Node process; resets on restart.
 */
const hits = new Map<string, number[]>();

export function rateLimited(request: Request, { max = 5, windowMs = 10 * 60 * 1000 } = {}): boolean {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'local';
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);

  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= windowMs)) hits.delete(key);
    }
  }
  return recent.length > max;
}
