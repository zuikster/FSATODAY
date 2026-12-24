// POST /api/moderate {do: 'list' | 'approve' | 'delete', key, id}   with "Authorization: Bearer <MODERATOR_KEY>"
const { ready, run, pairs, tooMany, crypto } = require('./_store.js');
const same = (a, b) => crypto.timingSafeEqual(crypto.createHash('sha256').update(a).digest(), crypto.createHash('sha256').update(b).digest());

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const secret = process.env.MODERATOR_KEY || '';
  if (!ready || secret.length < 12) return res.status(503).json({ error: 'Not set up: connect the database, and set MODERATOR_KEY to at least 12 characters.' });
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  try {
    if (!same(String(req.headers.authorization || ''), 'Bearer ' + encodeURIComponent(secret))) {
      return (await tooMany(req, 'key', 10)) ? res.status(429).json({ error: 'Too many tries. Wait ten minutes.' }) : res.status(401).json({ error: 'That is not the key.' });
    }
    const { do: act, key, id } = req.body || {};
    if (act === 'approve') {
      const [entry] = await run(['HGET', 'v1:wait', String(key)]);
      if (entry) await run(['HSET', 'v1:ok:' + JSON.parse(entry).id, String(key), entry], ['HDEL', 'v1:wait', String(key)]);
    } else if (act === 'delete') {
      await run(['HDEL', 'v1:wait', String(key)], ['HDEL', 'v1:ok:' + String(id), String(key)]);
    } else if (act !== 'list') return res.status(400).json({ error: 'unknown action' });
    const [waiting, ids] = await run(['HGETALL', 'v1:wait'], ['SMEMBERS', 'v1:photos']);
    const shown = ids.length ? await run(...ids.map(i => ['HGETALL', 'v1:ok:' + i])) : [];
    const list = a => pairs(a).map(([key, v]) => ({ key, ...v }));
    return res.json({ waiting: list(waiting).sort((a, b) => a.at - b.at), shown: shown.flatMap(list).sort((a, b) => b.at - a.at).slice(0, 300) });
  } catch (e) {
    console.error(e.message);
    return res.status(500).json({ error: 'The database did not answer.' });
  }
};
