import raw from "../data/climate.json";

export type Lang = "en" | "ru";
export type Metric = "tx" | "tn" | "sea" | "rd" | "pr" | "rh";

interface Sea { k: string; en: string; ru: string; x: number; y: number; m: (number | null)[] }
interface PlaceRaw { slug: string; en: string; ru: string; el: string; tr: string; x: number; y: number; alt: number; coast: number; kind: 1 | 2 | 3; sea: string; m: number[][] }

export interface Place extends Omit<PlaceRaw, "sea"> { i: number; seaKey: string }

const D = raw as unknown as {
  W: number; H: number; LAT1: number; sc: number; d: string;
  places: PlaceRaw[]; sea: Sea[]; period: string; seaPeriod: string; stations: string[];
};

export const MAP = { W: D.W, H: D.H, d: D.d };
export const PERIOD = D.period;
export const SEA_PERIOD = D.seaPeriod;
export const SEA_POINTS = D.sea;
const SEA = Object.fromEntries(D.sea.map((s) => [s.k, s]));

// Clean OSM spellings: «Агиос - Георгиос» → «Агиос Георгиос», «« Епископи »» → «Епископи».
const tidy = (s: string) => s.replace(/\s+-\s+/g, " ").replace(/«\s+/g, "«").replace(/\s+»/g, "»").replace(/\s{2,}/g, " ").trim();
export const PLACES: Place[] = D.places.map(({ sea, ...r }, i) => ({ ...r, en: tidy(r.en), ru: tidy(r.ru), el: tidy(r.el), tr: tidy(r.tr), i, seaKey: sea }));
export const BY_SLUG = new Map(PLACES.map((p) => [p.slug, p]));
export const placeByName = (en: string) => PLACES.find((p) => p.en === en);

export const MONTH_SLUGS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

const COL = { tx: 0, tn: 1, pr: 2, rd: 3, rh: 4, wind: 5, hot: 6, frost: 7 } as const;
/** Typical value of a metric for a place in month m (0–11), already moved to the place's height and calibrated to station normals. */
export function val(p: Place, m: number, k: Metric | "hot" | "frost" | "wind"): number | null {
  if (k === "sea") return SEA[p.seaKey]?.m[m] ?? null;
  return p.m[m][COL[k]];
}
export const seaPoint = (p: Place) => SEA[p.seaKey];
export const latOf = (p: Place) => D.LAT1 - p.y / D.sc;
// Inverse of the map projection in scripts/climate/outline.py (LON0 = 32.20, k = cos 35.1°).
const LON0 = 32.2, KX = Math.cos((35.1 * Math.PI) / 180);
export const lonOf = (p: { x: number }) => LON0 + p.x / (KX * D.sc);
export const latOfXY = (p: { y: number }) => D.LAT1 - p.y / D.sc;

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

/* ---------- words ---------- */
export const T = {
  en: {
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    monthName: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    monthIn: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    metrics: { tx: "Day", tn: "Night", sea: "Sea", rd: "Rain days", pr: "Rainfall", rh: "Humidity" } as Record<Metric, string>,
    units: { tx: "°C", tn: "°C", sea: "°C", rd: "days", pr: "mm", rh: "%" } as Record<Metric, string>,
    kind: ["", "Village", "Town", "City"],
    alt: (a: number) => `${a} m above sea level`,
    coast: "on the coast",
    inland: (k: number) => `${k} km from the sea`,
    stat: { tx: "by day", tn: "at night", sea: "sea", rd: "rain days", dl: "hours of daylight" },
    seaAt: (n: string) => `sea at ${n}`,
    best: "Best months", beach: "Beach", hike: "Hiking", sights: "Sightseeing", none: "none",
    feel: { hot: "hot", vwarm: "summer-warm", warm: "warm", mild: "mild", cool: "cool", cold: "cold" },
    homeTitle: "Cyprus weather by month",
    homeH1: "Cyprus weather: now and by month",
    homeLead: "Typical day and night temperature, sea temperature and rain for every town and village in Cyprus.",
    monthTitle: (m: string) => `Cyprus weather in ${m}`,
    placeTitle: (n: string) => `${n} weather: now and by month`,
    mapLabel: (m: string) => `Map of Cyprus, typical weather in ${m}`,
    search: "Find a town or village", go: "Open",
    places: (n: number) => `${n} towns and villages`,
    table: (m: string) => `Resorts and towns in ${m}`,
    cols: ["Place", "Day °C", "Night °C", "Sea °C", "Rain days", "Rainfall, mm", "Days ≥35 °C"],
    yearCols: ["Month", "Day °C", "Night °C", "Sea °C", "Rain days", "Rainfall, mm", "Daylight, h"],
    byMonth: "Month by month", allMonths: "All months", allPlaces: "All towns and villages",
    nearby: "Nearby", prev: "Previous month", next: "Next month",
    islandRow: ["Month", "Coast, day °C", "Coast, night °C", "Sea °C", "Nicosia, day °C", "Troodos, day °C", "Rain days on the coast"],
    swim: (m: string) => `Where the sea is warmest in ${m}`,
    warmest: (m: string) => `Warmest places in ${m}`,
    source: (p: string, s: string) => `Air: daily data for ${p} from the ECMWF reanalysis and forecast archive via Open-Meteo, on a 0.2° grid (about 20 km), moved to each place's own height (−0.65 °C per 100 m). Night temperature and rain are calibrated to the long-term normals of 8 Cyprus Meteorological Service stations (Paphos, Polis, Limassol, Larnaca, Paralimni, Athalassa, Saittas, Prodromos). Sea: Open-Meteo Marine, ${s}, 13 points along the coast. Places: OpenStreetMap contributors. These are typical values for the month, not a forecast.`,
    weather: "Weather", home: "Cyprus",
  },
  ru: {
    months: ["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"],
    monthName: ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"],
    monthIn: ["январе", "феврале", "марте", "апреле", "мае", "июне", "июле", "августе", "сентябре", "октябре", "ноябре", "декабре"],
    metrics: { tx: "День", tn: "Ночь", sea: "Море", rd: "Дни с дождём", pr: "Осадки", rh: "Влажность" } as Record<Metric, string>,
    units: { tx: "°C", tn: "°C", sea: "°C", rd: "дн.", pr: "мм", rh: "%" } as Record<Metric, string>,
    kind: ["", "Деревня", "Город", "Город"],
    alt: (a: number) => `${a} м над уровнем моря`,
    coast: "на побережье",
    inland: (k: number) => `${k} км до моря`,
    stat: { tx: "днём", tn: "ночью", sea: "море", rd: "дней с дождём", dl: "светлых часов" },
    seaAt: (n: string) => `море: ${n}`,
    best: "Лучшие месяцы", beach: "Пляж", hike: "Походы", sights: "Экскурсии", none: "нет",
    feel: { hot: "жарко", vwarm: "по-летнему тепло", warm: "тепло", mild: "мягко", cool: "прохладно", cold: "холодно" },
    homeTitle: "Погода на Кипре по месяцам",
    homeH1: "Погода на Кипре сейчас и по месяцам",
    homeLead: "Обычная температура днём и ночью, температура моря и дожди в каждом городе и деревне Кипра.",
    monthTitle: (m: string) => `Погода на Кипре в ${m}`,
    placeTitle: (n: string) => `${n}: погода сейчас и по месяцам`,
    mapLabel: (m: string) => `Карта Кипра, обычная погода в ${m}`,
    search: "Найти город или деревню", go: "Открыть",
    places: (n: number) => `Городов и деревень: ${n}`,
    table: (m: string) => `Курорты и города в ${m}`,
    cols: ["Место", "День °C", "Ночь °C", "Море °C", "Дней с дождём", "Осадки, мм", "Дней ≥35 °C"],
    yearCols: ["Месяц", "День °C", "Ночь °C", "Море °C", "Дней с дождём", "Осадки, мм", "Светлых часов"],
    byMonth: "По месяцам", allMonths: "Все месяцы", allPlaces: "Все города и деревни",
    nearby: "Рядом", prev: "Предыдущий месяц", next: "Следующий месяц",
    islandRow: ["Месяц", "Побережье, день °C", "Побережье, ночь °C", "Море °C", "Никосия, день °C", "Троодос, день °C", "Дней с дождём на побережье"],
    swim: (m: string) => `Где море теплее всего в ${m}`,
    warmest: (m: string) => `Самые тёплые места в ${m}`,
    source: (p: string, s: string) => `Воздух: ежедневные данные за ${p} годы из реанализа и архива прогнозов ECMWF через Open-Meteo, сетка 0,2° (около 20 км), с поправкой на высоту каждого места (−0,65 °C на 100 м). Ночная температура и осадки откалиброваны по многолетним нормам 8 станций метеослужбы Кипра (Пафос, Полис, Лимасол, Ларнака, Паралимни, Аталасса, Саиттас, Продромос). Море: Open-Meteo Marine, ${s} годы, 13 точек вдоль побережья. Места: участники OpenStreetMap. Это обычные значения для месяца, а не прогноз.`,
    weather: "Погода", home: "Кипр",
  },
};

/* Places that share a name (four villages called Agios Georgios…) get the nearest main town in brackets, per language,
 * so every page has its own title and H1: "Agios Georgios (Paphos)". Same town twice → height added as well. */
const HUBS: { en: string; ru: string; lat: number; lon: number }[] = [
  { en: "Paphos", ru: "Пафос", lat: 34.776, lon: 32.424 }, { en: "Limassol", ru: "Лимасол", lat: 34.684, lon: 33.044 },
  { en: "Larnaca", ru: "Ларнака", lat: 34.918, lon: 33.63 }, { en: "Nicosia", ru: "Никосия", lat: 35.17, lon: 33.36 },
  { en: "Famagusta", ru: "Фамагуста", lat: 35.12, lon: 33.94 }, { en: "Kyrenia", ru: "Кирения", lat: 35.34, lon: 33.32 },
  { en: "Polis", ru: "Полис", lat: 35.036, lon: 32.427 }, { en: "Troodos", ru: "Троодос", lat: 34.922, lon: 32.88 },
];
const LABEL: Record<Lang, Map<Place, string>> = { en: new Map(), ru: new Map() };
for (const lang of ["en", "ru"] as Lang[]) {
  const groups = new Map<string, Place[]>();
  for (const p of PLACES) { const k = lang === "ru" ? p.ru : p.en; groups.set(k, [...(groups.get(k) ?? []), p]); }
  for (const [name, ps] of groups) {
    if (ps.length < 2) continue;
    const hub = (p: Place) => HUBS.reduce((a, b) => (Math.hypot(b.lat - latOf(p), (b.lon - lonOf(p)) * 0.82) < Math.hypot(a.lat - latOf(p), (a.lon - lonOf(p)) * 0.82) ? b : a))[lang];
    const first = ps.map((p) => `${name} (${hub(p)})`);
    ps.forEach((p, i) => LABEL[lang].set(p, first.filter((x) => x === first[i]).length > 1 ? `${name} (${hub(p)}, ${p.alt} ${lang === "ru" ? "м" : "m"})` : first[i]));
  }
}
/** Display name of a place in a language; unique across the site (see LABEL). */
export const nm = (p: Place, lang: Lang) => LABEL[lang].get(p) ?? (lang === "ru" ? p.ru : p.en);
export const fmt = (v: number | null, lang: Lang, d = 0) =>
  v == null || !Number.isFinite(v) ? "—" : lang === "ru" ? v.toFixed(d).replace(".", ",").replace("-", "−") : v.toFixed(d).replace("-", "−");

/* ---------- URLs ---------- */
/** Site base path ("" at the domain root, "/cyprus" when hosted under a sub-path). */
export const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
export const prefix = (lang: Lang) => BASE + (lang === "ru" ? "/ru" : "");
export const urlHome = (lang: Lang) => `${prefix(lang)}/weather/`;
export const urlMonth = (lang: Lang, m: number) => `${prefix(lang)}/weather/${MONTH_SLUGS[m]}/`;
export const urlPlace = (lang: Lang, p: Place) => `${prefix(lang)}/weather/${p.slug}/`;

/* ---------- reading of the numbers ---------- */
function feel(lang: Lang, tx: number) {
  const f = T[lang].feel;
  return tx >= 32 ? f.hot : tx >= 27 ? f.vwarm : tx >= 22 ? f.warm : tx >= 17 ? f.mild : tx >= 11 ? f.cool : f.cold;
}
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
  const R = lang === "ru", t = T[lang];
  const tx = val(p, m, "tx")!, tn = val(p, m, "tn")!, rd = val(p, m, "rd")!, pr = val(p, m, "pr")!;
  const sea = val(p, m, "sea"), hot = val(p, m, "hot")!, frost = val(p, m, "frost")!, s = seaPoint(p);
  const where = nm(p, lang), mon = t.monthIn[m], f = (v: number, d = 0) => fmt(v, lang, d);
  const out: string[] = [];
  out.push(R ? `${where} в ${mon}: днём ${feel(lang, tx)}, около ${f(tx)} °C, ночью ${f(tn)} °C.`
             : `In ${mon}, ${where} is ${feel(lang, tx)} by day at about ${f(tx)} °C, and ${f(tn)} °C at night.`);
  if (hot >= 3) out.push(R ? `Примерно ${f(hot)} дней за месяц жарче 35 °C, в середине дня лучше быть в тени.` : `About ${f(hot)} days a month go above 35 °C, so plan the middle of the day in the shade.`);
  if (frost >= 1) out.push(R ? `Бывают заморозки: около ${f(frost)} ночей ниже нуля.` : `Expect frost on about ${f(frost)} nights.`);
  else if (tn < 8) out.push(R ? `Ночи холодные, нужна тёплая куртка.` : `Nights are cold, so pack a warm jacket.`);
  if (rd < 0.5) out.push(R ? `Дождей почти не бывает.` : `It almost never rains.`);
  else if (rd < 2) out.push(R ? `Дождь редкий: в среднем ${f(rd, 1)} дня за месяц.` : `Rain is rare: ${f(rd, 1)} wet days in a typical month.`);
  else out.push(R ? `Дожди идут примерно ${f(rd)} дней за месяц, всего около ${f(pr)} мм.` : `Expect rain on about ${f(rd)} days, ${f(pr)} mm in total.`);
  if (s && sea != null) {
    const near = p.coast <= 3, sn = R ? s.ru : s.en;
    const q = sea >= 25 ? (R ? "очень тёплое" : "bath-warm") : sea >= 22 ? (R ? "комфортное для купания" : "comfortable for swimming")
      : sea >= 19 ? (R ? "освежающее, для закалённых" : "refreshing, for hardy swimmers") : (R ? "холодное для купания" : "too cold for most swimmers");
    out.push(R ? `${near ? "Море" : `Ближайшее море (${sn}, ${f(p.coast)} км)`}: ${f(sea)} °C, ${q}.`
               : `${near ? "The sea" : `The nearest sea (${sn}, ${f(p.coast)} km away)`} is ${f(sea)} °C, ${q}.`);
  }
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
    nicosia: nic ? val(nic, m, "tx") : null, mountains: mtn ? val(mtn, m, "tx") : null,
  };
}
export function islandStory(m: number, lang: Lang) {
  const R = lang === "ru", t = T[lang], i = islandMonth(m), f = (v: number | null, d = 0) => fmt(v, lang, d);
  const mon = t.monthIn[m];
  const rain = (i.rd ?? 0) < 0.5 ? (R ? "дождей почти не бывает" : "it almost never rains") : R ? `дождь идёт в среднем ${f(i.rd)} дн. за месяц` : `it rains on ${f(i.rd)} days on average`;
  return R
    ? `В ${mon} на побережье Кипра днём обычно ${f(i.tx)} °C, ночью ${f(i.tn)} °C. Море около ${f(i.sea)} °C, ${rain}. В Никосии днём ${f(i.nicosia)} °C, в горах Троодос ${f(i.mountains)} °C.`
    : `In ${mon} the Cyprus coast is typically ${f(i.tx)} °C by day and ${f(i.tn)} °C at night. The sea is about ${f(i.sea)} °C and ${rain}. Nicosia reaches ${f(i.nicosia)} °C by day, the Troodos mountains ${f(i.mountains)} °C.`;
}

export function nearestPlaces(p: Place, n = 8) {
  return PLACES.filter((q) => q !== p).sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y)).slice(0, n);
}

/** Compact per-place values for the client-side layer switch: [tx, tn, rd, pr, rh] × 12 months, plus sea by point. */
export function clientData() {
  const r1 = (v: number | null) => (v == null ? null : Math.round(v * 10) / 10);
  return {
    p: PLACES.map((p) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((m) => [r1(val(p, m, "tx")), r1(val(p, m, "tn")), r1(val(p, m, "rd")), r1(val(p, m, "pr")), r1(val(p, m, "rh"))])),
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
