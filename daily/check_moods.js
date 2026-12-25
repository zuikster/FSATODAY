// Runs the site with a stand-in database and tests the visitor moods end to end.   NODE_PATH=... node check_moods.js OUTDIR
const http = require('http'), fs = require('fs'), path = require('path'), pup = require('puppeteer-core');
const home = path.resolve(__dirname, '..'), out = process.argv[2], bad = [], ok = (t, v) => { if (!v) bad.push(t); };
const H = {}, S = {}, N = {}, redis = c => { const [op, k, f, v] = c; switch (op) {
  case 'INCR': return N[k] = (N[k] || 0) + 1; case 'EXPIRE': return 1; case 'HLEN': return Object.keys(H[k] || {}).length;
  case 'HSET': (H[k] ||= {})[f] = v; return 1; case 'HGET': return H[k]?.[f] ?? null; case 'HDEL': { const h = H[k]?.[f] ? 1 : 0; delete H[k]?.[f]; return h; }
  case 'HGETALL': return Object.entries(H[k] || {}).flat(); case 'SADD': (S[k] ||= new Set).add(f); return 1; case 'SMEMBERS': return [...(S[k] || [])]; } throw Error(op); };
const body = r => new Promise(d => { let s = ''; r.on('data', c => s += c).on('end', () => d(s)); });
const db = http.createServer(async (q, r) => { r.end(JSON.stringify(JSON.parse(await body(q)).map(c => ({ result: redis(c) })))); });
const web = http.createServer(async (q, r) => {
  const u = new URL(q.url, 'http://x'), m = u.pathname.match(/^\/api\/(moods|moderate)$/);
  if (m) { q.query = Object.fromEntries(u.searchParams); const t = await body(q); try { q.body = JSON.parse(t); } catch { q.body = undefined; } r.status = c => (r.statusCode = c, r); r.json = j => r.end(JSON.stringify(j)); return require(home + '/api/' + m[1] + '.js')(q, r); }
  const f = path.join(home, u.pathname === '/' ? 'index.html' : u.pathname); if (!fs.existsSync(f)) return r.writeHead(404).end();
  r.setHeader('Content-Type', { '.html': 'text/html', '.js': 'text/javascript', '.jpg': 'image/jpeg' }[path.extname(f)] || 'text/plain'); r.end(fs.readFileSync(f));
});
(async () => {
  await new Promise(d => db.listen(0, '127.0.0.1', d)); await new Promise(d => web.listen(0, '127.0.0.1', d));
  Object.assign(process.env, { KV_REST_API_URL: 'http://127.0.0.1:' + db.address().port, KV_REST_API_TOKEN: 'stand-in', MODERATOR_KEY: 'stand-in moderator' });
  const at = 'http://127.0.0.1:' + web.address().port, id = JSON.parse(fs.readFileSync(home + '/photos.json'))[0];
  const post = (p, b, ip = '1.1.1.1', h = {}) => fetch(at + '/api/' + p, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-forwarded-for': ip, ...h }, body: JSON.stringify(b) });
  ok('unknown photo refused', (await post('moods', { id: '../x', mood: 'calm' })).status === 404); ok('empty mood refused', (await post('moods', { id, mood: ' ' })).status === 400);
  ok('markup refused', (await post('moods', { id, mood: '<b>x</b>' })).status === 400); ok('link refused', (await post('moods', { id, mood: 'calm', comment: 'see http://x.y' })).status === 400);
  await post('moods', { id, mood: 'calm', website: 'spam' }); ok('robot field stores nothing', !H['v1:wait']);
  const codes = []; for (let i = 0; i < 8; i++) codes.push((await post('moods', { id, mood: 'calm' }, '2.2.2.2')).status); ok('limit per visitor ' + codes, codes.filter(c => c === 200).length === 6 && codes[7] === 429);
  ok('nothing shown before approval', (await (await fetch(at + '/api/moods?id=' + id)).json()).moods.length === 0); H['v1:wait'] = {};
  ok('moderation needs the key', (await post('moderate', { do: 'list' })).status === 401); ok('no key in the clear', !JSON.stringify(N).includes('2.2.2.2'));
  const b = await pup.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] }), g = await b.newPage(), wait = t => new Promise(r => setTimeout(r, t));
  g.on('pageerror', e => bad.push('page error: ' + e.message)); await g.setViewport({ width: 1366, height: 800 }); await g.goto(at); await wait(900);
  await g.click('#info'); await wait(300); ok('Info says what is stored', await g.$eval('#kept', e => !e.hidden)); await g.click('#shut'); await wait(300);
  await g.click('.f:not(.gone) img'); await wait(1000); ok('form is there', await g.$eval('#views', e => !e.hidden));
  await g.type('#mood', 'Homesick h'); await g.type('#note', '<img src=x onerror=alert(1)> She holds the doll like luggage.'); ok('typing h keeps the buttons', await g.$eval('#ui', e => !e.hidden));
  await g.click('#say button'); await wait(500); ok('waits for approval', /approved/.test(await g.$eval('#told', e => e.textContent)));
  const m = await b.newPage(); await m.goto(at + '/moderate.html'); await m.type('#key', 'wrong key here'); await m.click('#in button'); await wait(300); ok('wrong key message', /not the key/.test(await m.$eval('#say', e => e.textContent)));
  await m.type('#key', 'stand-in moderator'); await m.click('#in button'); await wait(400); ok('one waiting', await m.$eval('#w', e => e.textContent) === 'Waiting: 1'); await m.screenshot({ path: out + '/moderate.png' });
  await m.click('#waiting button'); await wait(400); ok('approved', await m.$eval('#s', e => e.textContent) === 'On the site: 1');
  await g.bringToFront(); await g.click('#next'); await wait(300); await g.click('#prev'); await wait(900); ok('shown beside the AI mood', /homesick h/.test(await g.$eval('#seen', e => e.textContent)) && await g.$('#said img') === null); await g.$eval('#say button', e => e.scrollIntoView({ block: 'end' })); await wait(200); await g.screenshot({ path: out + '/views.png' });
  await g.setViewport({ width: 390, height: 780, isMobile: true, hasTouch: true }); await g.reload(); await wait(900); await g.$eval('.f:not(.gone) img', e => e.click()); await wait(1000); await g.$eval('#say button', e => e.scrollIntoView({ block: 'center' })); await wait(200); await g.screenshot({ path: out + '/views-phone.png' }); ok('phone fits', await g.evaluate(() => document.documentElement.scrollWidth <= 390));
  await m.bringToFront(); await m.click('#shown button'); await wait(400); ok('deleted', !Object.keys(H['v1:ok:' + Object.keys(H).find(k => k.startsWith('v1:ok'))?.slice(6)] || {}).length);
  process.env.COMMENTS = 'open'; ok('open mode shows at once', (await (await post('moods', { id, mood: 'calm' }, '3.3.3.3')).json()).shown === true);
  await b.close(); console.log(bad.length ? 'FAILED: ' + bad.join('; ') : 'PASS visitor moods'); process.exit(bad.length ? 1 : 0);
})();
