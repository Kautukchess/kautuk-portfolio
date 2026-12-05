/**
 * Fixed-window rate limit: at most `limit` hits per `windowSeconds` for one key.
 *
 * In production it counts in Upstash Redis over its REST API, so every Vercel instance shares the
 * same count (no client library: two Redis commands in one HTTP call). Without Upstash settings,
 * as in local development, it counts in this process's memory, which a serverless deploy does
 * not share between instances, so production should always set the Upstash variables.
 *
 * If Upstash cannot be reached, the hit is allowed and logged: a real enquiry is not lost to an
 * outage of the limiter.
 */

const url = process.env["UPSTASH_REDIS_REST_URL"] ?? process.env["KV_REST_API_URL"];
const token = process.env["UPSTASH_REDIS_REST_TOKEN"] ?? process.env["KV_REST_API_TOKEN"];

const memory = new Map<string, { count: number; resetAt: number }>();

function countInMemory(key: string, windowSeconds: number): number {
  const now = Date.now();
  const entry = memory.get(key);
  if (!entry || entry.resetAt <= now) {
    memory.set(key, { count: 1, resetAt: now + windowSeconds * 1000 });
    return 1;
  }
  entry.count += 1;
  return entry.count;
}

async function countInRedis(key: string, windowSeconds: number): Promise<number> {
  const res = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    // INCR the window's counter; EXPIRE ... NX starts the window only on its first hit.
    body: JSON.stringify([
      ["INCR", key],
      ["EXPIRE", key, String(windowSeconds), "NX"],
    ]),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Upstash responded ${res.status}`);
  const [incr] = (await res.json()) as [{ result?: number; error?: string }];
  if (typeof incr?.result !== "number") throw new Error(incr?.error ?? "Unexpected Upstash reply");
  return incr.result;
}

export async function rateLimit(
  key: string,
  limit: number,
  windowSeconds: number,
): Promise<{ allowed: boolean }> {
  if (!url || !token) return { allowed: countInMemory(key, windowSeconds) <= limit };
  try {
    return { allowed: (await countInRedis(key, windowSeconds)) <= limit };
  } catch (error) {
    console.error("[rate-limit] Upstash unavailable, allowing the request:", error);
    return { allowed: true };
  }
}
