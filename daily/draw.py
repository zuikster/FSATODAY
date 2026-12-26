"""Draw photographs at random from the FSA/OWI negatives at the Library of Congress.

python3 -I draw.py draw WORKDIR          random pages -> WORKDIR/pool.json, small images, numbered contact sheets
python3 -I draw.py draw X-spare           the same, from kept pages only, without asking loc.gov
python3 -I draw.py get WORKDIR N N ...   the chosen numbers at full size -> exhibition img/, their records printed

Needs: pip install pillow.  loc.gov allows 20 requests a minute; going over blocks us for an hour, so keep the pauses.
When loc.gov fails, pages kept from earlier draws in spare/ are used instead.
Left out: photographs already shown, untitled ones, and any without "No known restrictions".
"""
import glob, json, os, random, re, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw

HOME = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://www.loc.gov/collections/fsa-owi-black-and-white-negatives/?fo=json&c=25&at=results,pagination'
YEARS = range(1935, 1944)
GAP = 4


def curl(url, out=None):
    r = subprocess.run(['curl', '-sS', '-m', '150'] + (['-o', out] if out else []) + [url], capture_output=True)
    return r.stdout


def used():
    days = [json.load(open(f)) for f in glob.glob(f'{HOME}/days/*.json')]
    first = set(re.findall(r'\b2017\d{6}\b', ''.join(open(f).read() for f in glob.glob(f'{HOME}/old/*.js'))))  # shown in earlier versions
    return first | {p['id'] for d in days for s in d['sets'] for p in s} | {d[k]['id'] for d in days for k in ('thisday', 'rejected') if d.get(k)}


def draw(work):
    os.makedirs(f'{work}/small', exist_ok=True)
    plan = list(YEARS) + random.sample(list(YEARS)[1:], 5)
    random.shuffle(plan)

    def page(a):
        n, year = a
        time.sleep(n * GAP)
        top = 60 if year == 1935 else 300
        try:
            sp = random.randint(1, top)
            found = json.loads(curl(f'{BASE}&dates={year}&sp={sp}'))['results']
            os.makedirs(f'{HOME}/spare', exist_ok=True)
            json.dump(found, open(f'{HOME}/spare/{year}-{sp}.json', 'w'), ensure_ascii=False)
            return found
        except Exception:
            print('no answer for', year, file=sys.stderr)
            return []
    with ThreadPoolExecutor(3) as e:
        pages = [p for p in e.map(page, enumerate([] if work.endswith('-spare') else plan)) if p]
    if len(pages) < 8:
        kept = glob.glob(f'{HOME}/spare/*.json')
        print('using kept pages', file=sys.stderr)
        pages += [json.load(open(f)) for f in random.sample(kept, min(14 - len(pages), len(kept)))]
    found = [r for p in pages for r in p]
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
