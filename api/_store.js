// Visitor moods in Upstash Redis, over its REST API. The database's keys come from Vercel's environment variables.
const crypto = require('crypto');
const env = end => Object.entries(process.env).find(([k, v]) => v && end.some(e => k.endsWith(e)))?.[1];
const url = env(['KV_REST_API_URL', 'REDIS_REST_URL']), token = env(['KV_REST_API_TOKEN', 'REDIS_REST_TOKEN']);

async function run(...commands) {
  const r = await fetch(url + '/multi-exec', { method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }, body: JSON.stringify(commands) });
  if (!r.ok) throw new Error('store answered ' + r.status);
  return (await r.json()).map(x => { if (x.error) throw new Error(x.error); return x.result; });
}
// Upstash returns a hash as [field, value, field, value, ...]
const pairs = a => Array.from({ length: (a || []).length / 2 }, (_, i) => [a[2 * i], JSON.parse(a[2 * i + 1])]);
// Counts recent requests from one address. Only a scrambled form of the address is kept, for ten minutes.
async function tooMany(req, name, most) {
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  const key = `v1:rate:${name}:` + crypto.createHmac('sha256', token).update(ip).digest('hex').slice(0, 24);
  const [n] = await run(['INCR', key], ['EXPIRE', key, '600', 'NX']);
  return n > most;
}
module.exports = { ready: Boolean(url && token), run, pairs, tooMany, crypto };
