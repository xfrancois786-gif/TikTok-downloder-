// middlewares/rateLimit.js — per-IP token bucket using KV.
// FAILS CLOSED: if the KV CACHE binding is missing or unavailable, requests
// are rejected (503) rather than allowed through unrate-limited.
export async function rateLimit(env, ip, limit = 200, windowSec = 60) {
  if (!env.CACHE) {
    return { ok: false, error: 'Rate limiter unavailable', retry: 0 };
  }
  try {
    const key = `rl:${ip}`;
    const cur = (await env.CACHE.get(key, 'json')) || { count: 0, reset: Date.now() + windowSec * 1000 };
    if (Date.now() > cur.reset) {
      cur.count = 0;
      cur.reset = Date.now() + windowSec * 1000;
    }
    cur.count += 1;
    await env.CACHE.put(key, JSON.stringify(cur), { expirationTtl: windowSec });
    if (cur.count > limit) return { ok: false, retry: Math.ceil((cur.reset - Date.now()) / 1000) };
    return { ok: true };
  } catch {
    return { ok: false, error: 'Rate limiter unavailable', retry: 0 };
  }
}

export function clientIp(request) {
  return request.headers.get('cf-connecting-ip') || 'unknown';
}