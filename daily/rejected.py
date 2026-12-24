"""Draw rejected negatives: ones the FSA staff refused by punching a hole in them.

python3 -I rejected.py draw WORKDIR      random pages -> WORKDIR/rejected.json and rejected0.png ...; prints records with their notes
python3 -I rejected.py get WORKDIR N     copies the chosen one into the exhibition's img/ and prints its record
Uses 4 loc.gov requests, 6 seconds apart (limit 20 a minute, shared: do not run beside draw.py or thisday.py).
"""
import json, os, random, sys, time, urllib.parse
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from draw import BASE, HOME, curl, used

NOTE = 'Negative has a hole punch made by FSA staff'
PAGES = 168  # 4,222 items at 25 a page, December 2026


def draw(work):
    os.makedirs(f'{work}/rejected', exist_ok=True)
    skip, pool, drawn = used(), {}, 0
    for n, page in enumerate(random.sample(range(1, PAGES + 1), 4)):
        time.sleep(6 if n else 0)
        try:
            results = json.loads(curl(f'{BASE}&sp={page}&q=' + urllib.parse.quote_plus(f'"{NOTE}"')))['results']
        except Exception:
            print('no answer for page', page, file=sys.stderr)
            continue
        drawn += len(results)
        for r in results:
            i, it = r['id'].rstrip('/').split('/')[-1], r.get('item') or {}
            big = next((u.split('#')[0] for u in r.get('image_url', []) if 'v.jpg' in u), None)
            if i in skip or not big or 'hole punch' not in str(it.get('notes')) or 'No known restrictions' not in str(it.get('rights_information')):
                continue
            call = it.get('call_number') or ''; call = call[0] if isinstance(call, list) else call
            pool[i] = dict(id=i, title=it.get('title'), date=it.get('date'), by=(it.get('creators') or [{}])[0].get('title'),
                           call=call.split('[')[0].replace('- ', '-').strip(), large=big, place=r.get('location'),
                           notes=[x for x in it.get('notes', []) if not x.startswith(('Transfer', 'More info', 'Temp', 'Film copy'))])
    pool = list(pool.values())
    json.dump(pool, open(f'{work}/rejected.json', 'w'), indent=1, ensure_ascii=False)
    with ThreadPoolExecutor(6) as e:
        list(e.map(lambda p: curl(p['large'], f"{work}/rejected/{p['id']}.jpg"), pool))
    for k in range(0, len(pool), 30):
        s = Image.new('L', (1920, 1600), 255); d = ImageDraw.Draw(s)
        for j, p in enumerate(pool[k:k + 30]):
            try:
                m = Image.open(f"{work}/rejected/{p['id']}.jpg").convert('L')
            except Exception:
                continue
            m.thumbnail((312, 295)); x, y = j % 6 * 320, j // 6 * 320
            s.paste(m, (x, y)); d.text((x + 3, y + 300), f'{k + j} (above)', fill=0)
        s.save(f'{work}/rejected{k // 30}.png')
    print(drawn, 'drawn,', len(pool), 'usable')
    for n, p in enumerate(pool):
        print(n, p['id'], '|', p['date'], '|', p['by'], '|', p['title'], '|', *[x for x in p['notes'] if x != NOTE + '.' and not x.startswith('Title')])


def get(work, n):
    p = json.load(open(f'{work}/rejected.json'))[int(n)]
    open(f"{HOME}/img/{p['id']}.jpg", 'wb').write(open(f"{work}/rejected/{p['id']}.jpg", 'rb').read())
    print(json.dumps(p, indent=1, ensure_ascii=False))


if __name__ == '__main__':
    draw(sys.argv[2]) if sys.argv[1] == 'draw' else get(*sys.argv[2:])
