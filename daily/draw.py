"""Draw photographs at random from the FSA/OWI negatives at the Library of Congress.

python3 -I draw.py draw WORKDIR          random pages -> WORKDIR/pool.json, small images, numbered contact sheets
python3 -I draw.py get WORKDIR N N ...   the chosen numbers at full size -> exhibition img/, their records printed

Needs: pip install pillow.  loc.gov allows 20 requests a minute; going over blocks us for an hour, so keep the pauses.
Left out: photographs already shown, untitled ones, and any without "No known restrictions".
"""
import glob, json, os, random, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw

HOME = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://www.loc.gov/collections/fsa-owi-black-and-white-negatives/?fo=json&c=25&at=results,pagination'
YEARS = range(1935, 1944)
GAP = 4


def curl(url, out=None):
    r = subprocess.run(['curl', '-sS', '-m', '50'] + (['-o', out] if out else []) + [url], capture_output=True)
    return r.stdout


def used():
    days = [json.load(open(f)) for f in glob.glob(f'{HOME}/days/*.json')]
    return {p['id'] for d in days for s in d['sets'] for p in s} | {d[k]['id'] for d in days for k in ('thisday', 'rejected') if d.get(k)}


def draw(work):
    os.makedirs(f'{work}/small', exist_ok=True)
    plan = list(YEARS) + random.sample(list(YEARS)[1:], 5)
    random.shuffle(plan)

    def page(a):
        n, year = a
        time.sleep(n * GAP)
        top = 60 if year == 1935 else 300
        try:
            return json.loads(curl(f'{BASE}&dates={year}&sp={random.randint(1, top)}'))['results']
        except Exception:
            print('no answer for', year, file=sys.stderr)
            return []
    with ThreadPoolExecutor(8) as e:
        found = [r for p in e.map(page, enumerate(plan)) for r in p]
    seen, pool = used(), []
    for r in found:
        i, it = r['id'].rstrip('/').split('/')[-1], r.get('item') or {}
        urls = [u.split('#')[0] for u in r.get('image_url', [])]
        small = next((u for u in urls if u.endswith('r.jpg')), None)
        if i in seen or not small or 'ntitled' in r['title'] or 'No known restrictions' not in str(it.get('rights_information')):
            continue
        seen.add(i)
        call = it.get('call_number') or ''
        call = call[0] if isinstance(call, list) else call
        pool.append(dict(id=i, title=it.get('title') or r['title'], date=it.get('date'),
                         by=(it.get('creators') or [{}])[0].get('title'), call=call.split('[')[0].replace('- ', '-').strip(),
                         lot=call.split('LOT')[-1].split('(')[0].strip() if 'LOT' in call else None,
                         notes=[n for n in it.get('notes', []) if not n.startswith(('Transfer', 'More info', 'Temp', 'Film copy', 'Title and'))],
                         small=small, large=next((u for u in urls if u.endswith('v.jpg')), small)))
    json.dump(pool, open(f'{work}/pool.json', 'w'), indent=1, ensure_ascii=False)
    with ThreadPoolExecutor(6) as e:
        list(e.map(lambda p: curl(p['small'], f"{work}/small/{p['id']}.jpg"), pool))
    for k in range(0, len(pool), 48):
        s = Image.new('L', (1760, 1230), 255); d = ImageDraw.Draw(s)
        for j, p in enumerate(pool[k:k + 48]):
            try:
                m = Image.open(f"{work}/small/{p['id']}.jpg").convert('L')
            except Exception:
                continue
            m.thumbnail((214, 184)); x, y = j % 8 * 220, j // 8 * 205
            s.paste(m, (x, y)); d.text((x + 2, y + 186), str(k + j) + ' (above)', fill=0)
        s.save(f'{work}/sheet{k // 48}.png')
    print(len(found), 'drawn,', len(pool), 'usable. Sheets:', *sorted(glob.glob(f'{work}/sheet*.png')))
    for n, p in enumerate(pool):
        print(n, p['date'], '|', p['by'], '|', p['title'])


def get(work, numbers):
    pool = json.load(open(f'{work}/pool.json'))
    for n in numbers:
        p = pool[int(n)]; out = f"{HOME}/img/{p['id']}.jpg"
        curl(p['large'], out)
        print(json.dumps(dict(p, file=out, size=Image.open(out).size,
                              same_lot=sorted({q['title'] for q in pool if q['lot'] == p['lot'] and q is not p})[:12]), indent=1, ensure_ascii=False))


if __name__ == '__main__':
    draw(sys.argv[2]) if sys.argv[1] == 'draw' else get(sys.argv[2], sys.argv[3:])
