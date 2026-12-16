import raw from "../data/climate.json";
import { D, LANGS, LI, PLACE_NAMES, type Lang } from "../i18n";

export type { Lang };
/** Dictionary per language (src/i18n). */
export { D as T };
export type Metric = "tx" | "tn" | "sea" | "rd" | "pr" | "rh" | "uv";

export interface Sea { k: string; en: string; ru: string; x: number; y: number; m: (number | null)[] }
interface PlaceRaw { slug: string; en: string; ru: string; el: string; tr: string; x: number; y: number; alt: number; coast: number; kind: 1 | 2 | 3; sea: string; m: number[][]; uv: number[] }

export interface Place extends Omit<PlaceRaw, "sea"> { i: number; seaKey: string }

const RAW = raw as unknown as {
  W: number; H: number; LAT1: number; sc: number; d: string;
  places: PlaceRaw[]; sea: Sea[]; period: string; seaPeriod: string; uvPeriod: string; stations: string[];
};

export const MAP = { W: RAW.W, H: RAW.H, d: RAW.d };
export const PERIOD = RAW.period;
export const SEA_PERIOD = RAW.seaPeriod;
export const UV_PERIOD = RAW.uvPeriod;
export const SEA_POINTS = RAW.sea;
const SEA = Object.fromEntries(RAW.sea.map((s) => [s.k, s]));

// Clean OSM spellings: «Агиос - Георгиос» → «Агиос Георгиос», «« Епископи »» → «Епископи».
const tidy = (s: string) => s.replace(/\s+-\s+/g, " ").replace(/«\s+/g, "«").replace(/\s+»/g, "»").replace(/\s{2,}/g, " ").trim();
export const PLACES: Place[] = RAW.places.map(({ sea, ...r }, i) => ({ ...r, en: tidy(r.en), ru: tidy(r.ru), el: tidy(r.el), tr: tidy(r.tr), i, seaKey: sea }));
export const BY_SLUG = new Map(PLACES.map((p) => [p.slug, p]));
export const placeByName = (en: string) => PLACES.find((p) => p.en === en);

export const MONTH_SLUGS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

const COL = { tx: 0, tn: 1, pr: 2, rd: 3, rh: 4, wind: 5, hot: 6, frost: 7 } as const;
/** Typical value of a metric for a place in month m (0–11), already moved to the place's height and calibrated to station normals. */
export function val(p: Place, m: number, k: Metric | "hot" | "frost" | "wind"): number | null {
  if (k === "sea") return SEA[p.seaKey]?.m[m] ?? null;
  if (k === "uv") return p.uv[m];
  return p.m[m][COL[k]];
}
export const seaPoint = (p: Place) => SEA[p.seaKey];
export const latOf = (p: Place) => RAW.LAT1 - p.y / RAW.sc;
// Inverse of the map projection in scripts/climate/outline.py (LON0 = 32.20, k = cos 35.1°).
const LON0 = 32.2, KX = Math.cos((35.1 * Math.PI) / 180);
export const lonOf = (p: { x: number }) => LON0 + p.x / (KX * RAW.sc);
export const latOfXY = (p: { y: number }) => RAW.LAT1 - p.y / RAW.sc;

/** Hours from sunrise to sunset on the 15th of the month. */
export function daylight(lat: number, m: number) {
  const doy = [15, 46, 74, 105, 135, 166, 196, 227, 258, 288, 319, 349][m];
  const dec = (23.44 * Math.sin(((2 * Math.PI) / 365) * (doy - 81)) * Math.PI) / 180;
  const h = Math.acos(Math.max(-1, Math.min(1, -Math.tan((lat * Math.PI) / 180) * Math.tan(dec))));
  return (24 * h) / Math.PI;
}

/* ---------- colour scales ---------- */
export const SCALES: Record<Metric, { min: number; max: number; stops: [number, string][] }> = {
  tx: { min: 0, max: 40, stops: [[-2, "#2b3f8c"], [6, "#3f7fbf"], [12, "#5fb3c7"], [17, "#9fd3a8"], [22, "#f0d878"], [27, "#f4a259"], [32, "#e2603f"], [38, "#9e2340"]] },
  tn: { min: 0, max: 40, stops: [[-2, "#2b3f8c"], [6, "#3f7fbf"], [12, "#5fb3c7"], [17, "#9fd3a8"], [22, "#f0d878"], [27, "#f4a259"], [32, "#e2603f"], [38, "#9e2340"]] },
  sea: { min: 16, max: 29, stops: [[16, "#3f6fb5"], [19, "#4f9fc4"], [22, "#6fc7bd"], [25, "#e8d27a"], [28, "#f29b55"]] },
  rd: { min: 0, max: 14, stops: [[0, "#efe7cf"], [2, "#bfdbe6"], [5, "#6fa8d6"], [9, "#3a6db5"], [14, "#22337a"]] },
  pr: { min: 0, max: 200, stops: [[0, "#efe7cf"], [20, "#bfdbe6"], [60, "#6fa8d6"], [120, "#3a6db5"], [220, "#22337a"]] },
  /* WHO UV index bands: low <3, moderate 3–5, high 6–7, very high 8–10, extreme 11+ */
  uv: { min: 0, max: 12, stops: [[1, "#8cc97b"], [3, "#f2d64b"], [6, "#f4a259"], [8.5, "#e2603f"], [11, "#9b5fc0"]] },
  rh: { min: 40, max: 85, stops: [[40, "#efd9a6"], [55, "#cfe0b5"], [65, "#8cc7bd"], [75, "#4f97ad"], [85, "#2f5f8a"]] },
};
export function colorFor(metric: Metric, v: number | null) {
  if (v == null) return "#9aa7ad";
  const stops = SCALES[metric].stops;
  if (v <= stops[0][0]) return stops[0][1];
  for (let i = 1; i < stops.length; i++) {
    if (v <= stops[i][0]) {
      const [a, ca] = stops[i - 1], [b, cb] = stops[i], t = (v - a) / (b - a);
      const p = (c: string) => [1, 3, 5].map((j) => parseInt(c.slice(j, j + 2), 16));
      const A = p(ca), B = p(cb);
      return "#" + A.map((x, j) => Math.round(x + (B[j] - x) * t).toString(16).padStart(2, "0")).join("");
    }
  }
  return stops[stops.length - 1][1];
}
export function legendGradient(metric: Metric) {
  const s = SCALES[metric];
  return "linear-gradient(90deg," + s.stops.map(([v, c]) => `${c} ${Math.max(0, Math.min(100, ((v - s.min) / (s.max - s.min)) * 100)).toFixed(0)}%`).join(",") + ")";
}

/* ---------- names ---------- */
/** A place's own name in a language, before telling apart places that share a name. */
function baseName(p: Place, lang: Lang) {
  if (lang === "en") return p.en;
  if (lang === "ru") return p.ru || p.en;
  if (lang === "el") return p.el || p.en;
  return D[lang].names.places[p.slug] ?? PLACE_NAMES[lang]?.[p.slug] ?? p.en;
}
/** Sea point name: Russian and English come with the data, other languages from their dictionary. */
export const seaName = (s: Sea, lang: Lang) => (lang === "ru" ? s.ru : lang === "en" ? s.en : D[lang].names.sea[s.k] ?? s.en);

/* Places that share a name (four villages called Agios Georgios…) get the nearest main town in brackets, per language,
 * so every page has its own title and H1: "Agios Georgios (Paphos)". Same town twice → height added as well. */
const HUBS: { en: string; lat: number; lon: number }[] = [
  { en: "Paphos", lat: 34.776, lon: 32.424 }, { en: "Limassol", lat: 34.684, lon: 33.044 },
  { en: "Larnaca", lat: 34.918, lon: 33.63 }, { en: "Nicosia", lat: 35.17, lon: 33.36 },
  { en: "Famagusta", lat: 35.12, lon: 33.94 }, { en: "Kyrenia", lat: 35.34, lon: 33.32 },
  { en: "Polis", lat: 35.036, lon: 32.427 }, { en: "Troodos", lat: 34.922, lon: 32.88 },
];
const LABEL = {} as Record<Lang, Map<Place, string>>;
for (const { code: lang } of LANGS) {
  LABEL[lang] = new Map();
  const groups = new Map<string, Place[]>();
  for (const p of PLACES) { const k = baseName(p, lang); groups.set(k, [...(groups.get(k) ?? []), p]); }
  for (const [name, ps] of groups) {
    if (ps.length < 2) continue;
    const hub = (p: Place) => {
      const h = HUBS.reduce((a, b) => (Math.hypot(b.lat - latOf(p), (b.lon - lonOf(p)) * 0.82) < Math.hypot(a.lat - latOf(p), (a.lon - lonOf(p)) * 0.82) ? b : a));
      const hp = placeByName(h.en);
      return hp ? baseName(hp, lang) : h.en;
    };
    const first = ps.map((p) => `${name} (${hub(p)})`);
    ps.forEach((p, i) => LABEL[lang].set(p, first.filter((x) => x === first[i]).length > 1 ? `${name} (${hub(p)}, ${p.alt} ${D[lang].m})` : first[i]));
  }
}
/** Display name of a place in a language; unique across the site (see LABEL). */
export const nm = (p: Place, lang: Lang) => LABEL[lang].get(p) ?? baseName(p, lang);
/** Names of a place in every language, for search and schema alternateName. */
export const allNames = (p: Place) => [...new Set([p.en, p.ru, p.el, p.tr, ...LANGS.map((l) => baseName(p, l.code))].filter(Boolean))];
export const fmt = (v: number | null, lang: Lang, d = 0) =>
  v == null || !Number.isFinite(v) ? "—" : v.toFixed(d).replace(".", LI[lang]?.dec ?? ".").replace("-", "−");

/* ---------- URLs ---------- */
/** Site base path ("" at the domain root, "/cyprus" when hosted under a sub-path). */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
export const prefix = (lang: Lang) => BASE + (lang === "en" ? "" : `/${lang}`);
/** The portal home (all sections) and the weather section home. */
export const urlPortal = (lang: Lang) => `${prefix(lang)}/`;
export const urlHome = (lang: Lang) => `${prefix(lang)}/weather/`;
export const urlMonth = (lang: Lang, m: number) => `${prefix(lang)}/weather/${MONTH_SLUGS[m]}/`;
export const urlPlace = (lang: Lang, p: Place) => `${prefix(lang)}/weather/${p.slug}/`;

/* ---------- reading of the numbers ---------- */
/** WHO word for a UV index value, in the language's own words (the live widget uses the same list). */
export const uvLevel = (u: number, lang: Lang) => D[lang].now.uvw[u < 2.5 ? 0 : u < 5.5 ? 1 : u < 7.5 ? 2 : u < 10.5 ? 3 : 4];
const feel = (tx: number) => (tx >= 32 ? "hot" : tx >= 27 ? "vwarm" : tx >= 22 ? "warm" : tx >= 17 ? "mild" : tx >= 11 ? "cool" : "cold") as const;
export function bestMonths(p: Place) {
  const beach: number[] = [], hike: number[] = [], sights: number[] = [];
  for (let m = 0; m < 12; m++) {
    const tx = val(p, m, "tx")!, rd = val(p, m, "rd")!, sea = val(p, m, "sea");
    if (p.coast <= 15 && sea != null && sea >= 22 && tx >= 24 && tx <= 34 && rd < 2) beach.push(m);
    if (tx >= 14 && tx <= 25 && rd < 6) hike.push(m);
    if (tx >= 17 && tx <= 29 && rd < 5) sights.push(m);
  }
  return { beach, hike, sights };
}
export function story(p: Place, m: number, lang: Lang) {
  const d = D[lang].story;
  const tx = val(p, m, "tx")!, tn = val(p, m, "tn")!, rd = val(p, m, "rd")!, pr = val(p, m, "pr")!;
  const sea = val(p, m, "sea"), hot = val(p, m, "hot")!, frost = val(p, m, "frost")!, s = seaPoint(p);
  const f = (v: number, k = 0) => fmt(v, lang, k);
  const out: string[] = [d.intro(nm(p, lang), m, feel(tx), f(tx), f(tn))];
  if (hot >= 3) out.push(d.hot(f(hot)));
  if (frost >= 1) out.push(d.frost(f(frost)));
  else if (tn < 8) out.push(d.coldNights);
  if (rd < 0.5) out.push(d.noRain);
  else if (rd < 2) out.push(d.rareRain(f(rd, 1)));
  else out.push(d.rain(f(rd), f(pr)));
  const uv = val(p, m, "uv")!;
  out.push(d.uv(f(uv), uvLevel(uv, lang), uv < 3 ? 0 : uv < 6 ? 1 : 2));
  if (s && sea != null) out.push(d.sea({ near: p.coast <= 3, point: seaName(s, lang), km: f(p.coast), t: f(sea), q: sea >= 25 ? 0 : sea >= 22 ? 1 : sea >= 19 ? 2 : 3 }));
  return out.join(" ");
}

/* ---------- groups used on overview pages ---------- */
export const KEY_PLACES = ["Paphos", "Coral Bay", "Peyia", "Polis", "Latchi", "Limassol", "Pissouri", "Larnaca", "Ayia Napa", "Protaras", "Paralimni", "Nicosia", "Pano Platres", "Platres", "Kakopetria", "Prodromos", "Kyrenia", "Famagusta"]
  .map(placeByName).filter((p, i, a): p is Place => !!p && a.indexOf(p) === i);
export const LABELLED = ["Paphos", "Limassol", "Larnaca", "Nicosia", "Ayia Napa", "Polis", "Kyrenia", "Famagusta"].map(placeByName).filter((p): p is Place => !!p);

const coastal = PLACES.filter((p) => p.coast <= 2 && p.alt < 60);
const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
export function islandMonth(m: number) {
  const nic = placeByName("Nicosia"), mtn = placeByName("Prodromos") ?? placeByName("Pano Platres") ?? placeByName("Platres");
  return {
    tx: mean(coastal.map((p) => val(p, m, "tx")!)), tn: mean(coastal.map((p) => val(p, m, "tn")!)),
    sea: mean(SEA_POINTS.map((s) => s.m[m]).filter((v): v is number => v != null)),
    rd: mean(coastal.map((p) => val(p, m, "rd")!)),
    uv: mean(coastal.map((p) => val(p, m, "uv")!)),
    nicosia: nic ? val(nic, m, "tx") : null, mountains: mtn ? val(mtn, m, "tx") : null,
  };
}
export function islandStory(m: number, lang: Lang) {
  const i = islandMonth(m), f = (v: number | null) => fmt(v, lang);
  const uv = i.uv ?? 0;
  return D[lang].islandStory({ m, tx: f(i.tx), tn: f(i.tn), sea: f(i.sea), rd: (i.rd ?? 0) < 0.5 ? undefined : f(i.rd), nic: f(i.nicosia), mt: f(i.mountains) })
    + " " + D[lang].story.uv(f(uv), uvLevel(uv, lang), uv < 3 ? 0 : uv < 6 ? 1 : 2);
}

export function nearestPlaces(p: Place, n = 8) {
  return PLACES.filter((q) => q !== p).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y)).slice(0, n);
}

/** Compact per-place values for the client-side layer switch: [tx, tn, rd, pr, rh, uv] × 12 months, plus sea by point. */
export function clientData() {
  const r1 = (v: number | null) => (v == null ? null : Math.round(v * 10) / 10);
  return {
    p: PLACES.map((p) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((m) => [r1(val(p, m, "tx")), r1(val(p, m, "tn")), r1(val(p, m, "rd")), r1(val(p, m, "pr")), r1(val(p, m, "rh")), r1(val(p, m, "uv"))])),
    s: Object.fromEntries(SEA_POINTS.map((s) => [s.k, s.m])),
    k: PLACES.map((p) => p.seaKey),
    scales: SCALES,
  };
}

/** Small island outline for the logo, favicon and social cards: every ring of the map outline (the island is drawn
 * as several polygons), every 4th point, whole map units, moved to its own top-left corner. */
export const ISLAND_MINI = (() => {
  const rings = MAP.d.split("M").filter(Boolean).map((r) => r.replace(/Z/gi, "").split("L").map((p) => p.trim().split(/\s+/).map(Number)));
  const kept = rings.filter((r) => r.length >= 8).map((r) => r.filter((_, i) => i % 4 === 0).map(([x, y]) => [Math.round(x), Math.round(y)]));
  const all = kept.flat();
  const x0 = Math.min(...all.map((p) => p[0])), y0 = Math.min(...all.map((p) => p[1]));
  const d = kept.map((r) => "M" + r.map(([x, y]) => `${x - x0} ${y - y0}`).join("L") + "Z").join("");
  return { d, w: Math.max(...all.map((p) => p[0])) - x0, h: Math.max(...all.map((p) => p[1])) - y0, x0, y0 };
})();
