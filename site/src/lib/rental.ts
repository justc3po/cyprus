// Car rental section: the list of pages, the Localrent widget settings and the numbers from the search snapshot
// (src/data/rental.json, collected through the Localrent connector; see scripts/rental/README.md).
import raw from "../data/rental.json";
import { prefix, fmt, BY_SLUG, type Lang, type Place } from "./climate";
import { D, LANGS, LI, type Lang as L } from "../i18n";
import type { RentDict, St } from "../i18n/rent/en";

/* ---------- dictionaries ---------- */
const mods = import.meta.glob<Record<string, RentDict>>("../i18n/rent/[a-z][a-z].ts", { eager: true });
export const R = {} as Record<Lang, RentDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) R[code] = mod[`rent${code[0].toUpperCase()}${code[1]}`];
}
/** Languages the rental section exists in (a language needs both the site and the rental dictionary). */
export const RENT_LANGS = LANGS.filter((l) => R[l.code]).map((l) => l.code);

/* ---------- snapshot ---------- */
export interface Car { id: number; name: string; year: number | null; seats: number | null; transmission: string | null; pricePerDay: number; priceTotal: number; deposit: number | null; creditCard: boolean; cashDeposit: boolean; freeCancel: boolean; cityDelivery: boolean; photo: string | null; placeId: number | null; insurance: string | null }
interface CountFrom { count: number | null; from: number | null }
interface CityData {
  id: number; name: string; count: number; minDay: number;
  counts: Record<"noDeposit" | "noCreditCard" | "automatic" | "manual" | "freeCancel" | "cityDelivery", CountFrom | null>;
  classes: Record<string, CountFrom | null>;
  months: { month: number; pickup: string; count: number | null; minDay: number | null }[];
  cars: Car[];
  airport?: { placeId: number; name: string; count: number; minDay: number; cars: Car[]; counts?: Record<string, CountFrom | null>; priceGrid?: Grid; quartiles?: Quart; depositGrid?: Grid };
  stats?: Stats;
}
/** Counts of offers at thresholds: price grid = offers at or under €X a day, deposit grid = deposit at or under €X,
 *  year grid = cars of year Y or newer. */
type Grid = Record<string, number | null>;
interface Quart { p25: number | null; median: number | null; p75: number | null }
interface Stats {
  priceGrid: Grid; quartiles: Quart; depositGrid: Grid; yearGrid: Grid;
  insurance: { cdw: number | null; superCdw: number | null; full: number | null }; unlimitedMileage: number | null;
  manual: { count: number | null; median: number | null }; automatic: { count: number | null; median: number | null };
  compact: { count: number | null; median: number | null };
  august: { count: number | null; priceGrid: Grid; quartiles: Quart };
}
const SNAP = raw as unknown as { fetched: string; window: { pickup: string; dropoff: string; days: number }; currency: string; cities: Record<string, CityData> };
export const FETCHED = SNAP.fetched;
export const WINDOW = SNAP.window;
export const CITIES = SNAP.cities;

/* ---------- pages ---------- */
export type Kind = "hub" | "city" | "airport" | "landing" | "guide" | "method";
/** Pages without snapshot numbers of their own (guides and the methodology). */
export const isInfo = (p: { kind: Kind }) => p.kind === "guide" || p.kind === "method";
export interface RentPage {
  slug: string; kind: Kind;
  /** key in the snapshot (cities) */
  city?: string;
  /** weather place page to link to */
  place?: string;
  widget?: { city: number; placeIds?: number[]; filters?: string };
}
const WIDGET_COUNTRY = 117;
/** Localrent partner id of the site owner (partner.localrent.com, Dec 2026) */
export const AFFILIATE = "19883";
export { WIDGET_COUNTRY };
const CITY_SLUGS = ["larnaca", "paphos", "limassol", "ayia-napa", "protaras", "nicosia"];
export const RENT_PAGES: RentPage[] = [
  { slug: "", kind: "hub", widget: { city: CITIES.larnaca?.id ?? 136221 } },
  ...CITY_SLUGS.filter((c) => CITIES[c]).map((c): RentPage => ({ slug: c, kind: "city", city: c, place: c, widget: { city: CITIES[c].id } })),
  ...["larnaca", "paphos"].filter((c) => CITIES[c]?.airport).map((c): RentPage => ({ slug: `${c}-airport`, kind: "airport", city: c, place: c, widget: { city: CITIES[c].id, placeIds: [CITIES[c].airport!.placeId] } })),
  // no deposit: the widget opens on Larnaca Airport (most arrivals land there), pickup and return at the same place
  { slug: "no-deposit", kind: "landing", widget: { city: CITIES.larnaca?.id ?? 136221, placeIds: CITIES.larnaca?.airport ? [CITIES.larnaca.airport.placeId] : undefined, filters: "without_deposit%5B0%5D=without_extra" } },
  { slug: "no-credit-card", kind: "landing", widget: { city: CITIES.larnaca?.id ?? 136221, filters: "no_credit_card=true" } },
  { slug: "automatic", kind: "landing", widget: { city: CITIES.larnaca?.id ?? 136221, filters: "gearbox%5B0%5D=automatic" } },
  { slug: "driving-in-cyprus", kind: "guide" },
  { slug: "north-cyprus", kind: "guide" },
  { slug: "methodology", kind: "method" },
];
/** A price in euros the way the language writes it: "€12.59" in English, "12,59 €" in German, whole euros above €20. */
export const money = (v: number | null | undefined, lang: Lang) => v == null ? "—" : new Intl.NumberFormat(LI[lang].locale, { style: "currency", currency: "EUR", minimumFractionDigits: v < 20 && v % 1 ? 2 : 0, maximumFractionDigits: v < 20 ? 2 : 0 }).format(v);
export const urlRent = (lang: Lang, slug = "") => `${prefix(lang)}/car-rental/${slug ? `${slug}/` : ""}`;

/* ---------- numbers for the texts ---------- */
const pct = (n: number | null | undefined, of: number) => (n == null || !of ? "—" : `${Math.round((100 * n) / of)}%`);
const sum = (xs: (number | null | undefined)[]) => xs.reduce<number>((a, b) => a + (b ?? 0), 0);
/** Snapshot numbers for a page: one town, one airport, or the whole island (all towns together). */
export function statsFor(lang: Lang, p: RentPage): St {
  const f = (v: number | null | undefined) => fmt(v ?? null, lang, v != null && v < 20 ? 2 : 0).replace(/[.,]00$/, "");
  const towns = p.city ? [CITIES[p.city]] : Object.values(CITIES);
  if (p.kind === "airport" && p.city) {
    const a = CITIES[p.city].airport!;
    const c = (k: string) => a.counts?.[k]?.count;
    return { count: a.count, from: f(a.minDay), noDeposit: pct(c("noDeposit"), a.count), noCard: pct(c("noCreditCard"), a.count), automatic: pct(c("automatic"), a.count), freeCancel: pct(CITIES[p.city].counts.freeCancel?.count, CITIES[p.city].count) };
  }
  // Shares come from all towns' offers together; the number of cars for the whole island is the largest single
  // town search, because companies deliver across the island and the same car appears in several towns.
  const offers = sum(towns.map((t) => t.count));
  const count = Math.max(...towns.map((t) => t.count));
  const k = (key: keyof CityData["counts"]) => sum(towns.map((t) => t.counts[key]?.count));
  const months = monthsFor(p);
  const priced = months.filter((m) => m.from != null);
  const low = priced.length ? priced.reduce((a, b) => (b.from! < a.from! ? b : a)) : undefined;
  const high = priced.length ? priced.reduce((a, b) => (b.from! > a.from! ? b : a)) : undefined;
  return {
    count, from: f(Math.min(...towns.map((t) => t.minDay))),
    noDeposit: pct(k("noDeposit"), offers), noCard: pct(k("noCreditCard"), offers), automatic: pct(k("automatic"), offers), freeCancel: pct(k("freeCancel"), offers),
    low: low && { m: low.m, from: f(low.from) }, high: high && { m: high.m, from: f(high.from) },
  };
}
/** Cheapest price per day and number of cars by month (island: cheapest town, total cars). */
export function monthsFor(p: RentPage) {
  const towns = p.city ? [CITIES[p.city]] : Object.values(CITIES);
  return [...Array(12).keys()].map((m) => {
    // A month counts only when enough companies have published prices for it: far-ahead months come back with a
    // handful of offers and an inflated cheapest price (fewer than a quarter of the town's usual offers → no price).
    const rows = towns.map((t) => ({ r: t.months.find((x) => x.month === m), max: Math.max(...t.months.map((x) => x.count ?? 0)) }))
      .filter((x) => x.r && (x.r.count ?? 0) >= 0.25 * x.max).map((x) => x.r!) as CityData["months"];
    const prices = rows.map((r) => r.minDay).filter((v): v is number => v != null);
    // Island: the largest town search, not the sum (the same cars are offered in several towns).
    return { m, count: rows.length ? Math.max(...rows.map((r) => r.count ?? 0)) : null, from: prices.length ? Math.min(...prices) : null };
  });
}
/** Cars and counts by class (island: summed over towns, cheapest town price). */
export function classesFor(p: RentPage) {
  const towns = p.city ? [CITIES[p.city]] : Object.values(CITIES);
  return ["compact", "family", "suv", "premium", "minivan", "cabriolet"].map((k) => {
    const rows = towns.map((t) => t.classes[k]).filter((x): x is CountFrom => !!x);
    const prices = rows.map((r) => r.from).filter((v): v is number => v != null);
    return { k, count: Math.max(0, ...rows.map((r) => r.count ?? 0)), from: prices.length ? Math.min(...prices) : null };
  }).filter((r) => r.count > 0);
}
/** Cars to show in the grid: distinct models, cheapest first. */
export function carsFor(p: RentPage, n = 12): Car[] {
  const pool = p.kind === "airport" && p.city ? CITIES[p.city].airport!.cars
    : p.city ? CITIES[p.city].cars : Object.values(CITIES).flatMap((t) => t.cars);
  const filt = p.slug === "no-deposit" ? (c: Car) => c.deposit === 0 : p.slug === "no-credit-card" ? (c: Car) => !c.creditCard : p.slug === "automatic" ? (c: Car) => c.transmission === "automatic" : () => true;
  const seen = new Set<string>();
  return pool.filter(filt).sort((a, b) => a.pricePerDay - b.pricePerDay).filter((c) => (seen.has(c.name) ? false : (seen.add(c.name), true))).slice(0, n);
}

/** All town offers together: the base of the island-wide shares (each town is its own search). */
export const OFFERS = Object.values(CITIES).reduce((a, c) => a + c.count, 0);
/** One row per town for the comparison table: raw numbers, shares in whole percent. */
export function townRows() {
  const share = (n: number | null | undefined, of: number) => (n == null || !of ? null : Math.round((100 * n) / of));
  return CITY_SLUGS.filter((c) => CITIES[c]).map((slug) => {
    const c = CITIES[slug];
    return { slug, count: c.count, from: c.minDay, median: c.stats?.quartiles.median ?? null, depositHalf: c.stats ? halfAtMost(c.stats.depositGrid, c.count) : null, noDeposit: share(c.counts.noDeposit?.count, c.count), noCard: share(c.counts.noCreditCard?.count, c.count), automatic: share(c.counts.automatic?.count, c.count), freeCancel: share(c.counts.freeCancel?.count, c.count) };
  });
}
export const TOWN_SLUGS = CITY_SLUGS.filter((c) => CITIES[c]);

/* ---------- typical prices, deposits, car age ---------- */
const keys = (g: Grid) => Object.keys(g).map(Number).sort((a, b) => a - b);
const addGrids = (gs: Grid[]) => { const o: Grid = {}; for (const g of gs) for (const [k, v] of Object.entries(g)) o[k] = (o[k] ?? 0) + (v ?? 0); return o; };
/** A quantile from a price grid when the exact one is not known (several towns together): linear between the two
 *  grid prices around it, starting from the cheapest price. Whole euros. */
function gridQuantile(g: Grid, n: number, q: number, from: number) {
  let px = from, pc = 0;
  for (const x of keys(g)) {
    const c = g[x] ?? 0;
    if (c >= q * n) return Math.round(c === pc ? x : px + ((q * n - pc) / (c - pc)) * (x - px));
    if (x > px) { px = x; pc = c; }
  }
  return null;
}
/** Smallest deposit threshold that half of the offers stay within. */
const halfAtMost = (g: Grid, n: number) => keys(g).find((x) => (g[x] ?? 0) >= n / 2) ?? null;
/** Newest model year that half of the cars reach. */
const halfFrom = (g: Grid, n: number) => [...keys(g)].reverse().find((y) => (g[y] ?? 0) >= n / 2) ?? null;
const share = (n: number | null | undefined, of: number | null | undefined) => (n == null || !of ? null : Math.round((100 * n) / of));
export interface Deep {
  n: number; from: number; p25: number | null; median: number | null; p75: number | null; under30: number | null;
  noDeposit: number | null; depositHalf: number | null; lowDeposit: number | null;
  yearHalf: number | null; newCars: number | null; full: number | null; unlimited: number | null;
  automatic: number | null; manual: number | null; august: number | null; augustRatio: number | null;
  /** airport page: the town's typical price; town page with an airport: the airport's */
  other: number | null;
}
/** Typical prices and conditions for a page: exact quantiles for one town or airport, grid-interpolated for several towns. */
export function deepFor(p: RentPage): Deep | null {
  if (p.kind === "airport" && p.city) {
    const c = CITIES[p.city], a = c.airport!;
    if (!a.priceGrid || !a.quartiles) return null;
    return { n: a.count, from: a.minDay, ...a.quartiles, under30: share(a.priceGrid["30"], a.count), noDeposit: share(a.counts?.noDeposit?.count, a.count),
      depositHalf: a.depositGrid ? halfAtMost(a.depositGrid, a.count) : null, lowDeposit: share(a.depositGrid?.["300"], a.count),
      yearHalf: null, newCars: null, full: null, unlimited: null, automatic: null, manual: null, august: null, augustRatio: null, other: c.stats?.quartiles.median ?? null };
  }
  const towns = (p.city ? [CITIES[p.city]] : Object.values(CITIES)).filter((t) => t.stats);
  if (!towns.length) return null;
  const S = (f: (s: Stats) => number | null | undefined) => towns.reduce((a, t) => a + (f(t.stats!) ?? 0), 0);
  const n = towns.reduce((a, t) => a + t.count, 0);
  const from = Math.min(...towns.map((t) => t.minDay));
  const one = towns.length === 1 ? towns[0].stats! : null;
  const pg = addGrids(towns.map((t) => t.stats!.priceGrid)), dg = addGrids(towns.map((t) => t.stats!.depositGrid)), yg = addGrids(towns.map((t) => t.stats!.yearGrid));
  const q = one ? one.quartiles : { p25: gridQuantile(pg, n, 0.25, from), median: gridQuantile(pg, n, 0.5, from), p75: gridQuantile(pg, n, 0.75, from) };
  const augN = S((s) => s.august.count);
  const augMin = Math.min(...towns.map((t) => t.months.find((m) => m.month === 7)?.minDay ?? Infinity));
  const august = one ? one.august.quartiles.median : gridQuantile(addGrids(towns.map((t) => t.stats!.august.priceGrid)), augN, 0.5, augMin);
  const med = (k: "manual" | "automatic") => one ? one[k].median : null;
  return {
    n, from, ...q, under30: share(pg["30"], n), noDeposit: share(towns.reduce((a, t) => a + (t.counts.noDeposit?.count ?? 0), 0), n),
    depositHalf: halfAtMost(dg, n), lowDeposit: share(dg["300"], n), yearHalf: halfFrom(yg, n), newCars: share(yg["2023"], n),
    full: share(S((s) => s.insurance.full), n), unlimited: share(S((s) => s.unlimitedMileage), n),
    automatic: med("automatic"), manual: med("manual"), august, augustRatio: august && q.median ? Math.round((10 * august) / q.median) / 10 : null,
    other: p.city ? CITIES[p.city].airport?.quartiles?.median ?? null : null,
  };
}

/* ---------- weather ↔ rental links ---------- */
/** The rental town nearest to a weather place (by map distance), for "Car rental near X" links. */
export function nearestRentCity(pl: Place): string | null {
  let best: string | null = null, bd = Infinity;
  for (const c of CITY_SLUGS) {
    const q = BY_SLUG.get(c);
    if (!q || !CITIES[c]) continue;
    const d = Math.hypot(q.x - pl.x, q.y - pl.y);
    if (d < bd) { bd = d; best = c; }
  }
  return best;
}
export const cityPlace = (c: string) => BY_SLUG.get(c);
/** Page title (H1) and the short name used in headings, per language. */
export function pageNames(lang: Lang, p: RentPage, placeName: (slug: string) => string) {
  const r = R[lang];
  if (p.kind === "hub") return { h1: r.hub.h1, place: D[lang].country };
  if (p.kind === "city") return { h1: r.ui.cityH1(placeName(p.city!)), place: placeName(p.city!) };
  if (p.kind === "airport") return { h1: r.airport[p.slug].name, place: r.airport[p.slug].name };
  if (p.kind === "landing") return { h1: r.landing[p.slug].name, place: D[lang].country };
  if (p.kind === "method") return { h1: r.method.name, place: D[lang].country };
  return { h1: r.guide[p.slug].name, place: D[lang].country };
}
