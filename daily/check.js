// Opens the exhibition in Chrome and tests it.  NODE_PATH=<dir with puppeteer-core>/node_modules node check.js OUTDIR [YYYY-MM-DD ...]
// Dates limit the layout test (default: the newest day). Prints PASS or the problems, and saves screenshots to OUTDIR.
const pup = require('puppeteer-core'), path = require('path'), fs = require('fs');
const [out, ...only] = process.argv.slice(2), home = path.resolve(__dirname, '..');
const keys = fs.readdirSync(home + '/days').map(f => f.slice(0, 10)).sort(), test = only.length ? only : keys.slice(-1);
(async () => {
  const bad = [], b = await pup.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const g = await b.newPage(), wait = t => new Promise(r => setTimeout(r, t)), url = 'file://' + home + '/index.html';
  g.on('pageerror', e => bad.push('page error: ' + e.message)); g.on('requestfailed', r => bad.push('missing: ' + r.url()));
  await g.setViewport({ width: 1366, height: 800 }); await g.goto(url); await wait(1300); await g.screenshot({ path: out + '/set1.png' });
  await g.click('#refresh'); await wait(1300); await g.screenshot({ path: out + '/set2.png' });
  await g.hover('.f:not(.gone) img'); await wait(100); if (await g.$eval('#hint', e => e.hidden)) bad.push('no label over a picture'); await g.screenshot({ path: out + '/hover.png' });
  await g.mouse.move(700, 4); await wait(100); if (!await g.$eval('#hint', e => e.hidden)) bad.push('label stays after leaving the picture');
  await g.click('.f:not(.gone) img', { count: 2, delay: 20 }); await wait(500); if (await g.$eval('#full', e => e.hidden) || !await g.$eval('#near', e => e.hidden)) bad.push('double click did not open full screen');
  await g.screenshot({ path: out + '/full.png' }); await g.mouse.click(600, 400); await wait(500); if (!await g.$eval('#full', e => e.hidden)) bad.push('full screen did not close');
  await g.click('#thisday'); await wait(900); await g.screenshot({ path: out + '/thisday.png' });
  if (!/^(On this day|This month), /.test(await g.$eval('#line', e => e.textContent)) || !await g.$eval('#next', e => e.hidden)) bad.push('On this day did not open');
  await g.click('#thisday'); await wait(100); if (!await g.$eval('#near', e => e.hidden)) bad.push('On this day did not close');
  if (await g.$('#rejected:not([hidden])')) {
    await g.click('#rejected'); await wait(900); await g.screenshot({ path: out + '/rejected.png' });
    if (!/^Rejected, /.test(await g.$eval('#line', e => e.textContent)) || !await g.$eval('#context', e => e.textContent)) bad.push('Rejected did not open');
    await g.click('#thisday'); await wait(100); if (await g.$eval('#context', e => e.textContent)) bad.push('Rejected text stayed on another picture');
    await g.click('#thisday');
  }
  await g.click('#info'); await wait(100); await g.screenshot({ path: out + '/info.png' }); if (!await g.$('#about:not([hidden]) a[href="https://yurenev.com"]')) bad.push('info page did not open');
  await g.keyboard.press('Escape'); if (!await g.$eval('#about', e => e.hidden)) bad.push('info page did not close');
  await g.click('.f:not(.gone) img'); await wait(1200); if (await g.$eval('#near', e => e.hidden)) bad.push('one click did not open the story');
  await g.click('#big', { count: 2, delay: 20 }); await wait(500); if (await g.$eval('#full', e => e.hidden)) bad.push('double click in the story did not open full screen');
  await g.keyboard.press('Escape'); await wait(500); if (!await g.$eval('#full', e => e.hidden) || await g.$eval('#near', e => e.hidden)) bad.push('Esc from full screen should return to the story'); await g.screenshot({ path: out + '/story.png' });
  await g.keyboard.press('h'); await wait(100); if (!await g.$eval('#ui', e => e.hidden)) bad.push('buttons did not hide');
  await g.keyboard.press('Escape'); await g.mouse.click(700, 5); if (await g.$eval('#ui', e => e.hidden)) bad.push('buttons did not come back');
  for (const [width, height] of [[1366, 800], [1000, 700], [1920, 1000]]) {
    await g.setViewport({ width, height });
    for (const d of test) for (const s of [0, 1]) {
      const r = await g.evaluate(async (d, s) => {
        const $ = i => document.getElementById(i), [y, m, n] = d.split('-').map(Number), want = new Date(y, m - 1, 1).toLocaleString('en-US', { month: 'long' }) + ' ' + y;
        $('date').click(); for (let i = 0; i < 600 && $('mon').textContent !== want; i++) (new Date($('mon').textContent + ' 1').valueOf || 0, new Date($('mon').textContent.replace(' ', ' 1, ')) > new Date(y, m - 1, 1)) ? $('pm').click() : $('nm').click();
        [...document.querySelectorAll('#grid button')].find(b => b.textContent == n).click(); if (s) $('refresh').click();
        await new Promise(r => setTimeout(r, 780));
        const q = [...document.querySelectorAll('.f')].map(e => e.getBoundingClientRect()), hit = [];
        q.forEach((a, i) => q.forEach((b, j) => { if (i < j && Math.min(a.right, b.right) > Math.max(a.left, b.left) && Math.min(a.bottom, b.bottom) > Math.max(a.top, b.top)) hit.push(i + '/' + j) }));
        return { n: q.length, hit, over: q.some(a => a.bottom > innerHeight + 12 || a.right > innerWidth + 12) };
      }, d, s);
      if (r.n !== 3 || r.hit.length || r.over) bad.push(`${d} set ${s + 1} at ${width}x${height}: ${JSON.stringify(r)}`);
    }
  }
  await g.setViewport({ width: 390, height: 780, isMobile: true, hasTouch: true }); await g.goto(url); await wait(1300); await g.screenshot({ path: out + '/phone.png' }); await g.tap('#info'); await wait(200); await g.screenshot({ path: out + '/phone-info.png' });
  if (await g.evaluate(() => document.documentElement.scrollWidth > 390)) bad.push('phone scrolls sideways');
  await b.close(); console.log(bad.length ? bad.join('\n') : 'PASS ' + test.join(' ')); process.exit(bad.length ? 1 : 0);
})();
