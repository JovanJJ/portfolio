const windowMs = 10 * 60 * 1000;
const attempts = new Map<string, { count: number; expires: number }>();

export function takeContactAttempt(source: string, now = Date.now()) {
  for (const [key, entry] of attempts) {
    if (entry.expires <= now) attempts.delete(key);
  }

  const entry = attempts.get(source);
  if (entry) {
    if (entry.count >= 5) return false;
    entry.count += 1;
  } else {
    if (attempts.size >= 1_000) return false;
    attempts.set(source, { count: 1, expires: now + windowMs });
  }
  return true;
}
