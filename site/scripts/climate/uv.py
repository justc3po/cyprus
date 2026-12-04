"""Typical midday UV index by month for every place: adds `uv` (12 values) to src/data/climate.json.

Source: CAMS (Copernicus Atmosphere Monitoring Service) global forecast via the Open-Meteo Air Quality API, hourly
UV index 2023–2025 (its history starts in autumn 2022). For each month: the mean of the daily maximum, i.e. the
usual midday peak. GFS UV in the Open-Meteo weather archive peaks at ~8.5 in a Cyprus summer, well below the 10–11
that stations and climate tables show; CAMS gives 10–11.

Places take the nearest point of a 0.2° grid, corrected for height: clear-sky UV grows about 7% per 1000 m.

Usage: python3 uv.py [cache_dir]   (downloads are cached; re-running only recomputes)
"""
import json, math, os, sys, time, urllib.request, urllib.error
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "..", "..", "src", "data", "climate.json")
CACHE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "uv-cache")
START, END = "2023-01-01", "2025-12-31"
PER_KM = 0.07

D = json.load(open(DATA))
LON0, KX = 32.2, math.cos(math.radians(35.1))
lat_of = lambda p: D["LAT1"] - p["y"] / D["sc"]
lon_of = lambda p: LON0 + p["x"] / (KX * D["sc"])
node = lambda la, lo: (round(la * 5) / 5, round(lo * 5) / 5)

def get(url):
    for _ in range(20):
        try:
            return json.load(urllib.request.urlopen(url, timeout=120))
        except urllib.error.HTTPError as e:
            print("HTTP", e.code, e.read()[:200], flush=True); time.sleep(90)
        except Exception as e:
            print("ERR", e, flush=True); time.sleep(10)
    raise SystemExit("failed " + url)

os.makedirs(CACHE, exist_ok=True)
nodes = sorted({node(lat_of(p), lon_of(p)) for p in D["places"]})
print(len(nodes), "grid points", flush=True)
UV = {}
for la, lo in nodes:
    fn = os.path.join(CACHE, f"{la}_{lo}.json")
    if not os.path.exists(fn):
        url = (f"https://air-quality-api.open-meteo.com/v1/air-quality?latitude={la}&longitude={lo}"
               f"&start_date={START}&end_date={END}&hourly=uv_index&timezone=Asia/Nicosia")
        json.dump(get(url), open(fn, "w")); time.sleep(2)
    r = json.load(open(fn))
    day = defaultdict(list)
    for t, u in zip(r["hourly"]["time"], r["hourly"]["uv_index"]):
        if u is not None: day[t[:10]].append(u)
    month = defaultdict(list)
    for d, us in day.items():
        if len(us) >= 20: month[int(d[5:7]) - 1].append(max(us))
    UV[(la, lo)] = ([sum(month[m]) / len(month[m]) for m in range(12)], r.get("elevation", 0) or 0)

for p in D["places"]:
    vals, elev = UV[node(lat_of(p), lon_of(p))]
    k = 1 + PER_KM * (p["alt"] - max(0, elev)) / 1000
    p["uv"] = [round(v * k, 1) for v in vals]
D["uvPeriod"] = "2023–2025"
json.dump(D, open(DATA, "w"), ensure_ascii=False, separators=(",", ":"))
jul = sorted(p["uv"][6] for p in D["places"])
print("July UV across places: min", jul[0], "median", jul[len(jul) // 2], "max", jul[-1])
