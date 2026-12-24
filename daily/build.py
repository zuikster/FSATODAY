"""Check every day in ../days/*.json and write ../days.js.   python3 -I build.py      (needs pillow)"""
import datetime, glob, json, os, sys
from PIL import Image

HOME = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FIELDS = 's id when cap alt where who story mood why photographer bio credit'.split()
days, bad, seen, week = {}, [], {}, {}
for f in sorted(glob.glob(f'{HOME}/days/*.json')):
    key = os.path.basename(f)[:-5]; day = json.load(open(f)); t = datetime.date.fromisoformat(key)
    opening = f'Today, {t:%A}, {t:%B} {t.day}, {t.year}, '
    for k, s in day['signals'].items():
        if not s['line'].startswith(opening): bad.append(f'{key} {k}: line must open with "{opening}"')
        if not s.get('src') or not s.get('url', '').startswith('https://'): bad.append(f'{key} {k}: source missing')
    if len(day['sets']) != 2 or any(len(s) != 3 for s in day['sets']): bad.append(f'{key}: needs two sets of three')
    td, rj = day.get('thisday') or {}, day.get('rejected') or {}
    if rj:
        week.setdefault(t.isocalendar()[:2], []).append(key)
        if rj.get('rejected') is not True: bad.append(f'{key}: rejected picture needs "rejected": true')
    if not td: bad.append(f'{key}: no "On this day" picture')
    if td and td.get('exact') and not td.get('when', '').startswith(f'{t:%B} {t.day}, '): bad.append(f'{key}: exact, but dated {td.get("when")}')
    for p in [p for s in day['sets'] for p in s] + [x for x in (td, rj) if x]:
        fields = [x for x in FIELDS if (p is not td and p is not rj) or x not in ('s', 'story', 'mood', 'why')]
        bad += [f"{key} {p.get('id')}: no {x}" for x in fields if not p.get(x)]
        if p is not td and p is not rj and p['s'] not in day['signals']: bad.append(f"{key} {p['id']}: unknown signal {p['s']}")
        if p['id'] in seen: bad.append(f"{key} {p['id']}: already shown on {seen[p['id']]}")
        seen[p['id']] = key
        try:
            p['w'], p['h'] = Image.open(f"{HOME}/img/{p['id']}.jpg").size
        except Exception:
            bad.append(f"{key} {p['id']}: image missing")
    days[key] = day
bad += [f'more than two rejected pictures in one week: {w}' for w in week.values() if len(w) > 2]
if bad:
    sys.exit('\n'.join(bad))
open(f'{HOME}/days.js', 'w').write('// Written by daily/build.py from days/*.json.\nconst DAYS=' + json.dumps(days, ensure_ascii=False, indent=1) + ';\n')
json.dump(sorted(seen), open(f'{HOME}/photos.json', 'w'))
print(len(days), 'days,', len(seen), 'photographs. days.js written.')
