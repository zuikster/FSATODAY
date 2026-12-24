// GET /api/moods?id=PHOTO    the moods visitors saw in one photograph
// POST /api/moods {id, mood, comment}    adds one. It waits for approval unless COMMENTS=open is set.
const { ready, run, pairs, tooMany, crypto } = require('./_store.js');
const photos = new Set(require('../photos.json'));
const clean = s => String(s ?? '').normalize('NFC').replace(/[\p{C}\s]+/gu, ' ').trim();

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!ready) return res.status(503).json({ error: 'not set up' });
  try {
    if (req.method === 'GET') {
      const id = String(req.query.id);
      if (!photos.has(id)) return res.status(404).json({ error: 'no such photograph' });
      const [all] = await run(['HGETALL', 'v1:ok:' + id]);
      return res.json({ moods: pairs(all).map(([, v]) => v).sort((a, b) => b.at - a.at).slice(0, 200).map(({ mood, comment }) => ({ mood, comment })) });
    }
    if (req.method !== 'POST') return res.status(405).json({ error: 'GET or POST' });
    if (!String(req.headers['content-type']).startsWith('application/json')) return res.status(415).json({ error: 'JSON only' });
    const b = req.body || {}, id = String(b.id), mood = clean(b.mood).toLowerCase(), comment = clean(b.comment);
    if (b.website) return res.json({ shown: false }); // a hidden field that only robots fill in
    if (!photos.has(id)) return res.status(404).json({ error: 'no such photograph' });
    if (!/^[\p{L}\p{M}][\p{L}\p{M}'’ -]{0,29}$/u.test(mood) || mood.split(' ').length > 3) return res.status(400).json({ error: 'Please name the mood in one to three words.' });
    if (comment.length > 280) return res.status(400).json({ error: 'Please keep the comment under 280 characters.' });
    if (/https?:|www\.|\w\.(com|net|org|ru|io|xyz)\b/i.test(comment)) return res.status(400).json({ error: 'Please leave out links.' });
    if (await tooMany(req, 'add', 6)) return res.status(429).json({ error: 'That is a lot at once. Please try again in ten minutes.' });
    const open = process.env.COMMENTS === 'open', key = crypto.randomUUID(), [waiting, here] = await run(['HLEN', 'v1:wait'], ['HLEN', 'v1:ok:' + id]);
    if (waiting >= 1000 || here >= 1000) return res.status(429).json({ error: 'No more can be added right now.' });
    const entry = JSON.stringify({ id, mood, comment, at: Date.now() });
    await run(open ? ['HSET', 'v1:ok:' + id, key, entry] : ['HSET', 'v1:wait', key, entry], ['SADD', 'v1:photos', id]);
    return res.json({ shown: open });
  } catch (e) {
    console.error(e.message);
    return res.status(500).json({ error: 'This could not be saved. Please try again later.' });
  }
};
