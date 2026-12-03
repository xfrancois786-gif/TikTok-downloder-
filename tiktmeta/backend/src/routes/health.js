// routes/health.js
import { json } from '../utils/response.js';

export async function health(request, env) {
  return json({
    ok: true,
    service: 'tiktmeta-api',
    time: new Date().toISOString(),
  });
}