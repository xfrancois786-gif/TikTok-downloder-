// utils/response.js — shared JSON helpers.

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export function fail(e) {
  const status =
    e.code === 'NO_UPSTREAM' ? 503 :
    e.code === 'UNSUPPORTED' ? 501 :
    e.code === 'UPSTREAM_TIMEOUT' ? 504 :
    502;
  // Sanitize: never expose upstream error messages or stack traces to clients.
  const safeMessage =
    e.code === 'NO_UPSTREAM' ? 'Download service is not configured' :
    e.code === 'UNSUPPORTED' ? 'This feature is not available' :
    e.code === 'UPSTREAM_TIMEOUT' ? 'Upstream request timed out' :
    'Upstream error';
  return json({ ok: false, error: safeMessage }, status);
}