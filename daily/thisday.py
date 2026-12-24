"""Find FSA/OWI photographs dated to a calendar day, in any year.

python3 -I thisday.py WORKDIR [YYYY-MM-DD]     -> WORKDIR/thisday.json and thisday0.png ... ; prints what it found
Most of the archive is dated only by month, so many days have no exact match. Then it offers pictures from the same month.
Copy the chosen one with:  python3 -I thisday.py WORKDIR get N
Uses 4 to 7 loc.gov requests, 4 seconds apart (limit 20 a minute, shared with draw.py: do not run both at once).
"""
import datetime, json, os, random, re, sys, time, urllib.parse
from concurrent.futures import ThreadPoolExecutor
from zoneinfo import ZoneInfo
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from draw import BASE, GAP, HOME, curl, used

SHORT = 'Jan. Feb. Mar. Apr. May June July Aug. Sept. Oct. Nov. Dec.'.split()


def search(words):
    time.sleep(GAP)
    try:
        return json.loads(curl(BASE.replace('c=25', 'c=100') + '&q=' + urllib.parse.quote_plus(f'"{words}"')))['results']
    except Exception:
        print('no answer for', words, file=sys.stderr)
        return []


def keep(results, pattern, skip):
    out = {}
    for r in results:
        i, it = r['id'].rstrip('/').split('/')[-1], r.get('item') or {}
        urls = [u.split('#')[0] for u in r.get('image_url', [])]
        big = next((u for u in urls if u.endswith('v.jpg')), None)
        if i in skip or not big or 'ntitled' in r['title'] or 'No known restrictions' not in str(it.get('rights_information')):
            continue
        if not re.search(pattern, f"{it.get('date')} {it.get('title')}", re.I):
            continue
        call = it.get('call_number') or ''; call = call[0] if isinstance(call, list) else call
        out[i] = dict(id=i, title=it.get('title'), date=it.get('date'), by=(it.get('creators') or [{}])[0].get('title'),
                      call=call.split('[')[0].replace('- ', '-').strip(), large=big)
    return list(out.values())


def main(work, day):
    os.makedirs(f'{work}/day', exist_ok=True)
    s, full = SHORT[day.month - 1], f'{day:%B}'
    names = '|'.join({re.escape(s.rstrip('.')), full})
    words = [f'{s} {day.day}', f'{full} {day.day}'] + {(12, 24): ['Christmas Eve'], (12, 25): ['Christmas Day'], (12, 31): ["New Year's Eve"], (1, 1): ["New Year's Day"], (7, 4): ['Fourth of July']}.get((day.month, day.day), [])
    exact = keep([r for w in words for r in search(w)], rf"\b({names})\.? {day.day}\b" + ''.join(rf'|^(?=.{{0,12}}\b({names})\b).*{re.escape(w)}' for w in words[2:]), used())
    found, kind = exact, 'exact'
    if not exact:
        kind = 'month'
        found = keep([r for y in random.sample(range(1936, 1944), 3) for r in search(f'{y} {s}')], rf'\b({names})\b', used())
    random.shuffle(found); found = found[:48]
    json.dump(found, open(f'{work}/thisday.json', 'w'), indent=1, ensure_ascii=False)
    with ThreadPoolExecutor(6) as e:
        list(e.map(lambda p: curl(p['large'], f"{work}/day/{p['id']}.jpg"), found))
    for k in range(0, len(found), 24):
        sheet = Image.new('L', (1920, 1320), 255); d = ImageDraw.Draw(sheet)
        for j, p in enumerate(found[k:k + 24]):
            try:
                m = Image.open(f"{work}/day/{p['id']}.jpg").convert('L')
            except Exception:
                continue
            m.thumbnail((312, 300)); x, y = j % 6 * 320, j // 6 * 330
            sheet.paste(m, (x, y)); d.text((x + 3, y + 304), f'{k + j} (above)', fill=0)
        sheet.save(f'{work}/thisday{k // 24}.png')
    print(f'{len(found)} pictures,', 'dated to this exact day' if kind == 'exact' else 'none dated to the day, so these are from the same month')
    for n, p in enumerate(found):
        print(n, p['id'], '|', p['date'], '|', p['by'], '|', p['call'], '|', p['title'])


if __name__ == '__main__':
    if sys.argv[2:3] == ['get']:
        p = json.load(open(f'{sys.argv[1]}/thisday.json'))[int(sys.argv[3])]
        open(f"{HOME}/img/{p['id']}.jpg", 'wb').write(open(f"{sys.argv[1]}/day/{p['id']}.jpg", 'rb').read())
        print(json.dumps(p, indent=1, ensure_ascii=False))
    else:
        main(sys.argv[1], datetime.date.fromisoformat(sys.argv[2]) if len(sys.argv) > 2 else datetime.datetime.now(ZoneInfo('America/New_York')).date())
