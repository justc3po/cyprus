#!/usr/bin/env python3
"""Restaurant statistics from OpenStreetMap -> src/data/food-stats.json (aggregates only).

Usage: python3 scripts/food/osm-stats.py [cache_dir]   (default cache: research/osm, not committed)
  1. Downloads (once, if missing) every food and drink place in Cyprus (places.overpass) and the administrative
     boundaries with their outlines (bounds.overpass) from the Overpass API.
  2. Puts each place in its district / municipality / community cluster (point in polygon, OSM outlines).
  3. Counts by area: kinds of place, cuisines of restaurants, chains (brand tag), how complete the entries are,
     and how many restaurants of our own guide (src/data/restaurants) are on the map.
Data (c) OpenStreetMap contributors, ODbL 1.0. Only counts are written; no names or coordinates of places.
"""
import json, os, re, sys, glob, time, unicodedata, urllib.request, urllib.parse
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(os.path.dirname(HERE))
CACHE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(SITE, "research", "osm")
OUT = os.path.join(SITE, "src", "data", "food-stats.json")
API = "https://overpass-api.de/api/interpreter"

def fetch(query_file, out):
    if os.path.exists(out):
        return
    q = open(os.path.join(HERE, query_file)).read()
    wait = 20
    for _ in range(7):
        req = urllib.request.Request(API, data=urllib.parse.urlencode({"data": q}).encode(), headers={"User-Agent": "cyprus-guide-stats/1.0"})
        try:
            body = urllib.request.urlopen(req, timeout=900).read()
            if body[:1] == b"{":
                open(out, "wb").write(body); return
        except Exception as e:  # busy server: back off and retry
            print("retry:", e)
        time.sleep(wait); wait *= 2
    sys.exit(f"Overpass did not answer for {query_file}")

os.makedirs(CACHE, exist_ok=True)
fetch("places.overpass", os.path.join(CACHE, "food.json"))
fetch("bounds.overpass", os.path.join(CACHE, "bounds.json"))
FOOD = json.load(open(os.path.join(CACHE, "food.json")))
BOUNDS = json.load(open(os.path.join(CACHE, "bounds.json")))["elements"]

# ---- areas: OSM relation ids (2024 municipalities and community clusters) ----
NORTH_DISTRICTS = {3264494, 10090475, 10090538, 10090539, 11974176, 11974267}
SOUTH_DISTRICTS = {2087229, 2087230, 3263729, 3264382, 3264447}
AREAS = {  # key: (English name, relation ids, our restaurant town hub or None)
    "ayia-napa": ("Ayia Napa", [17728783], "ayia-napa"),
    "protaras": ("Paralimni–Deryneia (Protaras)", [17728784], None),
    "larnaca": ("Larnaca", [17728788], None),
    "nicosia": ("Nicosia", [17716182], "nicosia"),
    "strovolos": ("Strovolos", [17732262], None),
    "limassol": ("Limassol", [17716603], "limassol"),
    "east-limassol": ("East Limassol (Germasogeia, Agios Tychonas)", [17716602], None),
    "paphos": ("Paphos", [533386], "paphos"),
    "akamas": ("Akamas (Peyia, Coral Bay)", [17728786], None),
    "latchi": ("Polis Chrysochous (Polis, Latchi)", [17728787], "latchi"),
    "troodos": ("Troodos villages", [19730863, 19730862, 18006224, 18006225, 18006221], "troodos"),
}

def edges(rel):
    es = []
    for m in rel.get("members", []):
        if m.get("type") == "way" and "geometry" in m:
            g = m["geometry"]
            es += [(a["lon"], a["lat"], b["lon"], b["lat"]) for a, b in zip(g, g[1:])]
    return es

def inside(x, y, es):
    c = False
    for x1, y1, x2, y2 in es:
        if (y1 > y) != (y2 > y) and x < x1 + (y - y1) * (x2 - x1) / (y2 - y1):
            c = not c
    return c

POLY = {}
for r in BOUNDS:
    es = edges(r)
    if es:
        xs = [e[0] for e in es] + [e[2] for e in es]; ys = [e[1] for e in es] + [e[3] for e in es]
        POLY[r["id"]] = ((min(xs), min(ys), max(xs), max(ys)), es)
need = SOUTH_DISTRICTS | NORTH_DISTRICTS | {i for _, ids, _ in AREAS.values() for i in ids}
missing = need - POLY.keys()
if missing:
    sys.exit(f"boundaries missing from bounds.json: {missing}")

def within(x, y, rid):
    (a, b, c, d), es = POLY[rid]
    return a <= x <= c and b <= y <= d and inside(x, y, es)

KIND = {"restaurant": "restaurant", "cafe": "cafe", "fast_food": "fastFood", "bar": "bar", "pub": "bar", "biergarten": "bar", "ice_cream": "other", "food_court": "other"}
places = []
for e in FOOD["elements"]:
    t = e["tags"]
    x, y = (e["center"]["lon"], e["center"]["lat"]) if "center" in e else (e["lon"], e["lat"])
    places.append({"x": x, "y": y, "t": t, "kind": KIND[t["amenity"]]})

# The same place drawn twice (a point and a building) counts once: same name and kind within 40 m.
seen, uniq = set(), []
for p in places:
    n = (p["t"].get("name") or "").strip().lower()
    k = (n, p["kind"], round(p["x"] / 0.0005), round(p["y"] / 0.0004)) if n else None
    if k and k in seen:
        continue
    if k: seen.add(k)
    uniq.append(p)
dupes = len(places) - len(uniq)
places = uniq

for p in places:
    p["south"] = any(within(p["x"], p["y"], r) for r in SOUTH_DISTRICTS)
    p["north"] = not p["south"] and any(within(p["x"], p["y"], r) for r in NORTH_DISTRICTS)
    p["areas"] = [k for k, (_, ids, _) in AREAS.items() if p["south"] and any(within(p["x"], p["y"], r) for r in ids)]

def cuisines(t):
    return {c.strip().lower() for c in t.get("cuisine", "").split(";") if c.strip()}

FAMILY = {
    "local": {"greek", "cypriot", "regional", "local", "meze", "taverna", "greek_cypriot"},
    "seafood": {"seafood", "fish"},
    "italian": {"italian", "pizza", "italian_pizza", "pasta"},
    "asian": {"asian", "chinese", "japanese", "sushi", "thai", "vietnamese", "korean", "ramen", "noodle", "dim_sum", "poke", "indonesian", "filipino"},
    "indian": {"indian", "nepalese", "pakistani", "sri_lankan"},
    "grill": {"grill", "barbecue", "steak_house", "steak", "souvlaki"},
    "burger": {"burger", "american"},
    "middleEast": {"lebanese", "turkish", "kebab", "arab", "syrian", "middle_eastern", "armenian", "persian"},
    "mediterranean": {"mediterranean"},
    "international": {"international", "european", "fusion"},
}

def stats(ps):
    n = len(ps)
    k = Counter(p["kind"] for p in ps)
    rest = [p for p in ps if p["kind"] == "restaurant"]
    rc = [p for p in rest if cuisines(p["t"])]
    fam = {f: sum(1 for p in rc if cuisines(p["t"]) & vals) for f, vals in FAMILY.items()}
    chain = lambda xs: sum(1 for p in xs if p["t"].get("brand") or p["t"].get("brand:wikidata"))
    cafes = [p for p in ps if p["kind"] == "cafe"]
    has = lambda *keys: sum(1 for p in ps if any(p["t"].get(key) for key in keys))
    return {
        "places": n, "restaurant": k["restaurant"], "cafe": k["cafe"], "fastFood": k["fastFood"], "bar": k["bar"], "other": k["other"],
        "withCuisine": len(rc), "cuisine": fam,
        "chain": chain(ps), "cafeChain": chain(cafes),
        "hours": has("opening_hours"), "website": has("website", "contact:website", "url"), "phone": has("phone", "contact:phone"),
        "cuisineTagged": sum(1 for p in ps if cuisines(p["t"])),
    }

south = [p for p in places if p["south"]]
out = {
    "osmBase": FOOD["osm3s"]["timestamp_osm_base"],
    "dupesMerged": dupes,
    "island": stats(places), "south": stats(south), "north": stats([p for p in places if p["north"]]),
    "areas": {k: {"name": name, "hub": hub, "relations": ids, **stats([p for p in south if k in p["areas"]])} for k, (name, ids, hub) in AREAS.items()},
}

# Cuisine values of restaurants in the south, as tagged (top 15).
out["topCuisines"] = [{"tag": c, "n": n} for c, n in Counter(c for p in south if p["kind"] == "restaurant" for c in cuisines(p["t"])).most_common(15)]
# Chains with the most places in the south (brand tag), with the kind of place they mostly are.
brands = Counter(); bkind = {}
for p in south:
    b = p["t"].get("brand")
    if b:
        brands[b] += 1; bkind.setdefault(b, Counter())[p["kind"]] += 1
out["topBrands"] = [{"name": b, "n": n, "kind": bkind[b].most_common(1)[0][0]} for b, n in brands.most_common(12)]

# How complete is the map: restaurants of our guide found on OSM in the same area (name words match).
def norm(s):
    s = unicodedata.normalize("NFKD", s.lower()); s = "".join(c for c in s if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9α-ω]+", " ", s).strip()
STOP = {"the", "restaurant", "tavern", "taverna", "bar", "and", "by", "at", "limassol", "paphos", "latchi", "cyprus", "fish", "meze", "beach"}
# Matches checked by hand on 2026-12-22: these automatic hits are other places with a shared word (False), and this
# miss is the same place under a joined-up name (True).
BY_HAND = {"Fish House": False, "Taverna Napa": False, "Gazebo Mare": False, "Fat Fish": False, "Yialos Beach Grill House": False,
           "Wanax Mediterranean Tapas Bar": True}
check = {}
for f in glob.glob(os.path.join(SITE, "src", "data", "restaurants", "*", "*.json")):
    if os.path.basename(f).startswith("_"):
        continue
    town = os.path.basename(os.path.dirname(f)); d = json.load(open(f))
    words = [w for w in norm(d["name"].split("(")[0]).split() if len(w) > 2 and w not in STOP][:2] or norm(d["name"]).split()[:1]
    area = next(k for k, v in AREAS.items() if v[2] == town)
    near = {"limassol": {"limassol", "east-limassol"}, "latchi": {"latchi", "akamas"}}.get(town, {area})
    pool = [p for p in south if near & set(p["areas"])]
    # the first distinctive word of the name, as a whole word, in the OSM name of a place in the same area
    hit = next((p["t"].get("name") for p in pool if words[0] in norm(" ".join(p["t"].get(k, "") for k in ("name", "name:en", "name:el", "old_name"))).split()), None)
    hit = BY_HAND.get(d["name"], hit)
    if os.environ.get("SHOW_MATCHES"):
        print(f"  {town:10} {d['name'][:34]:34} -> {hit}")
    c = check.setdefault(town, [0, 0]); c[0] += bool(hit); c[1] += 1
out["guideCheck"] = {"found": sum(v[0] for v in check.values()), "listed": sum(v[1] for v in check.values()), "byTown": check}

json.dump(out, open(OUT, "w"), ensure_ascii=False, indent=1)
print(f"{OUT}: {len(places)} places ({dupes} duplicates merged), south {len(south)}; guide on map {out['guideCheck']}")
