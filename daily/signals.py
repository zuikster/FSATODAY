"""Print today's figures for every signal in the exhibition, as JSON.

Usage: python3 -I signals.py [YYYY-MM-DD]      (default: today in New York)
Needs: pip install ephem.  All sources are free and need no key.
A source that fails is reported as {"error": ...}; the others still print.
"""
import csv, io, json, os, sys, time, zipfile, datetime as dt, urllib.request
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from zoneinfo import ZoneInfo

HERE = os.path.dirname(os.path.abspath(__file__))
NEWS = os.path.join(HERE, 'news_mood.json')
NY = ZoneInfo('America/New_York')
DAY = dt.date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else dt.datetime.now(NY).date()


def get(url, tries=3):
    for n in range(tries):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'fsa-exhibition/1.0', 'Accept': 'application/json' if 'usdm' in url else '*/*'})
            return urllib.request.urlopen(req, timeout=60).read()
        except Exception:
            if n == tries - 1:
                raise
            time.sleep(4)


def fred(series, title, unit, keep=8, years=2):
    """Latest value, the ones before it, and how the latest compares with the last `years` years."""
    start = DAY - dt.timedelta(days=365 * years)
    text = get(f'https://fred.stlouisfed.org/graph/fredgraph.csv?id={series}&cosd={start}&coed={DAY}').decode()
    rows = [(r[0], float(r[1])) for r in list(csv.reader(io.StringIO(text)))[1:] if len(r) > 1 and r[1] not in ('', '.')]
    last = rows[-1]
    before = rows[:-1]
    lower = next((d for d, v in reversed(before) if v < last[1]), None)
    higher = next((d for d, v in reversed(before) if v > last[1]), None)
    return dict(title=title, unit=unit, latest=dict(date=last[0], value=last[1]),
                change=round(last[1] - before[-1][1], 4), recent=rows[-keep:],
                last_time_lower=lower or f'not since {rows[0][0]}', last_time_higher=higher or f'not since {rows[0][0]}',
                url=f'https://fred.stlouisfed.org/series/{series}')


def weather():
    f = json.loads(get('https://api.weather.gov/alerts/active?status=actual'))['features']
    p = [x['properties'] for x in f]
    top = sorted((x for x in p if x['severity'] in ('Extreme', 'Severe')), key=lambda x: x['severity'])
    return dict(title='Active National Weather Service alerts right now', total=len(p),
                counts=Counter(x['event'] for x in p).most_common(15),
                extreme=[f"{x['event']}: {x['areaDesc'][:140]} | {x['headline']}" for x in top if x['severity'] == 'Extreme'][:12],
                note='Find the day\'s main weather story in the news as well, and cite it.', url='https://www.weather.gov/alerts')


def drought():
    a = DAY - dt.timedelta(days=370)
    u = ('https://usdmdataservices.unl.edu/api/USStatistics/GetDroughtSeverityStatisticsByAreaPercent'
         f'?aoi=us&startdate={a.month}/{a.day}/{a.year}&enddate={DAY.month}/{DAY.day}/{DAY.year}&statisticsType=1')
    r = [x for x in json.loads(get(u)) if x['areaOfInterest'] == 'CONUS']
    r.sort(key=lambda x: x['mapDate'], reverse=True)
    pick = lambda x: dict(map_date=x['mapDate'][:10], in_drought=x['d1'], severe_or_worse=x['d2'], exceptional=x['d4'])
    return dict(title='Percent of the lower 48 states in drought (D1 to D4)', recent=[pick(x) for x in r[:6]], year_ago=pick(r[-1]),
                note='New map every Thursday, for conditions on the Tuesday before.', url='https://droughtmonitor.unl.edu/')


def sky():
    import ephem
    noon = dt.datetime.combine(DAY, dt.time(12), NY)
    loc = lambda e: ephem.to_timezone(e, NY).strftime('%Y-%m-%d %H:%M New York time')
    ny = ephem.Observer(); ny.lat, ny.lon = '40.7128', '-74.0060'
    def length(day):
        ny.date = ephem.Date(dt.datetime.combine(day, dt.time(12), NY).astimezone(dt.timezone.utc).replace(tzinfo=None))
        s = ephem.Sun(); return (ny.next_setting(s) - ny.previous_rising(s)) * 1440
    now = ephem.Date(noon.astimezone(dt.timezone.utc).replace(tzinfo=None))
    today = length(DAY)
    out = dict(title='The sky', moon_lit_percent=round(ephem.Moon(now).phase), last_full=loc(ephem.previous_full_moon(now)),
               next_full=loc(ephem.next_full_moon(now)), last_new=loc(ephem.previous_new_moon(now)), next_new=loc(ephem.next_new_moon(now)),
               new_york_daylight=f'{int(today//60)} h {round(today%60)} min', daylight_change_seconds=round((today - length(DAY - dt.timedelta(1))) * 60),
               moon_url='https://aa.usno.navy.mil/data/MoonPhases')
    try:
        k = json.loads(get('https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json'))
        top = {}
        for r in k:
            top[r['time_tag'][:10]] = max(top.get(r['time_tag'][:10], 0), float(r['Kp']))
        out['strongest_kp_by_utc_day'] = top
        out['solar_note'] = 'Kp 5 = minor geomagnetic storm (G1), 6 = moderate (G2), 7 = strong (G3), 8 = severe (G4), 9 = extreme (G5).'
        out['solar_url'] = 'https://www.swpc.noaa.gov/products/planetary-k-index'
    except Exception as e:
        out['solar_error'] = str(e)
    return out


def displacement():
    r = json.loads(get(f'https://api.unhcr.org/population/v1/population/?limit=9&yearFrom={DAY.year-3}&yearTo={DAY.year}'))['items']
    return dict(title='People displaced, UN refugee agency', by_year=[{k: x[k] for k in ('year', 'refugees', 'asylum_seekers', 'idps', 'returned_refugees', 'stateless')} for x in r],
                note='Changes once or twice a year, so use it rarely and name the year. "refugees" leaves out Palestinian refugees counted by UNRWA. The current year is provisional.',
                url='https://www.unhcr.org/refugee-statistics')


def news_day(day):
    """Tone of the news GDELT collected on one UTC day, from 8 of its 96 files (one every 3 hours)."""
    def one(h):
        try:
            z = zipfile.ZipFile(io.BytesIO(get(f'https://storage.googleapis.com/data.gdeltproject.org/gdeltv2/{day:%Y%m%d}{h:02d}0000.gkg.csv.zip', 2)))
            rows = z.read(z.namelist()[0]).decode('utf8', 'replace').split('\n')
            return [float(c[15].split(',')[0]) for c in (r.split('\t') for r in rows) if len(c) > 15 and c[15]]
        except Exception:
            return []
    with ThreadPoolExecutor(4) as e:
        t = [v for part in e.map(one, range(0, 24, 3)) for v in part]
    if len(t) < 1000:
        raise RuntimeError(f'only {len(t)} stories for {day}')
    return dict(stories=len(t), mean_tone=round(sum(t) / len(t), 2), percent_negative=round(100 * sum(v < 0 for v in t) / len(t), 1))


def news():
    h = json.load(open(NEWS)) if os.path.exists(NEWS) else {}
    for back in range(8, 0, -1):
        d = DAY - dt.timedelta(back)
        if str(d) not in h:
            try:
                h[str(d)] = news_day(d)
            except Exception as e:
                print('news mood', d, e, file=sys.stderr)
    json.dump(h, open(NEWS, 'w'), indent=1, sort_keys=True)
    y = str(DAY - dt.timedelta(1))
    past = {k: v for k, v in sorted(h.items()) if k <= y}
    if y not in past:
        raise RuntimeError('no figures for yesterday')
    return dict(title='Mood of the news, GDELT', yesterday={'date': y, **past[y]}, days=dict(list(past.items())[-30:]),
                note='A sample of the stories GDELT collected in all languages that day. Below 0 is negative wording. Say "a sample of".', url='https://www.gdeltproject.org/')


JOBS = dict(
    market=lambda: fred('DJIA', 'Dow Jones Industrial Average, daily close', 'points', years=1),
    fear=lambda: fred('VIXCLS', 'VIX, Wall Street\'s fear index, daily close', 'index', years=1),
    uncertainty=lambda: fred('USEPUINDXD', 'Economic Policy Uncertainty Index, from daily newspapers (long-run average 100)', 'index', keep=14, years=1),
    jobless=lambda: fred('ICSA', 'New unemployment claims, week ending on the date', 'people', years=60),
    gas=lambda: fred('GASREGW', 'Regular gasoline, US average, weekly', 'dollars a gallon', keep=10),
    milk=lambda: fred('APU0000709112', 'Whole milk, US city average, monthly', 'dollars a gallon', years=5),
    eggs=lambda: fred('APU0000708111', 'Grade A large eggs, US city average, monthly', 'dollars a dozen', years=5),
    bread=lambda: fred('APU0000702111', 'White bread, US city average, monthly', 'dollars a pound', years=5),
    wheat=lambda: fred('PWHEAMTUSDM', 'Wheat, world price, monthly', 'dollars a metric ton', years=5),
    corn=lambda: fred('PMAIZMTUSDM', 'Corn, world price, monthly', 'dollars a metric ton', years=5),
    weather=weather, drought=drought, sky=sky, displacement=displacement, news=news)


def run(item):
    try:
        return item[0], item[1]()
    except Exception as e:
        return item[0], dict(error=f'{type(e).__name__}: {e}')


if __name__ == '__main__':
    with ThreadPoolExecutor(5) as e:
        print(json.dumps(dict(day=f'{DAY:%A}, {DAY:%B} {DAY.day}, {DAY.year}', signals=dict(e.map(run, JOBS.items()))), indent=1, ensure_ascii=False))
