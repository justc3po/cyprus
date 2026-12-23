// Restaurant statistics from OpenStreetMap: the numbers behind /restaurants/statistics/, the "in numbers" block of
// each town hub and /data/cyprus-restaurants-osm.csv. Counts come from src/data/food-stats.json, made by
// scripts/food/osm-stats.py (data © OpenStreetMap contributors, ODbL). Texts: i18n/foodstats/<lang>.ts.
// The page exists only when every language of the restaurant section has a statistics dictionary.
import DATA from "../data/food-stats.json";
import { fmt, BASE, type Lang } from "./climate";
import { D, LI, type Lang as L } from "../i18n";
import type { FoodStatsDict } from "../i18n/foodstats/en";

const mods = import.meta.glob<Record<string, FoodStatsDict>>("../i18n/foodstats/[a-z][a-z].ts", { eager: true });
export const FS = {} as Partial<Record<Lang, FoodStatsDict>>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) FS[code] = mod[`stats${code[0].toUpperCase()}${code[1]}`];
}

export type Family = keyof typeof DATA.south.cuisine;
export interface Counts {
  places: number; restaurant: number; cafe: number; fastFood: number; bar: number; other: number;
  withCuisine: number; cuisine: Record<Family, number>; chain: number; cafeChain: number;
  hours: number; website: number; phone: number; cuisineTagged: number;
}
export interface Area extends Counts { key: string; name: string; hub: string | null; relations: number[] }

export const OSM_DATE = DATA.osmBase.slice(0, 10);
export const SOUTH = DATA.south as Counts;
export const NORTH = DATA.north as Counts;
export const ISLAND = DATA.island as Counts;
export const AREAS: Area[] = Object.entries(DATA.areas).map(([key, a]) => ({ key, ...(a as unknown as Omit<Area, "key">) }));
export const AREA_BY_HUB = new Map(AREAS.filter((a) => a.hub).map((a) => [a.hub!, a]));
export const TOP_BRANDS = DATA.topBrands as { name: string; n: number; kind: "cafe" | "restaurant" | "fastFood" | "bar" | "other" }[];
export const GUIDE = DATA.guideCheck as { found: number; listed: number; byTown: Record<string, number[]> };
/** Cuisine families, largest first in the south. */
export const FAMILIES = (Object.keys(SOUTH.cuisine) as Family[]).sort((a, b) => SOUTH.cuisine[b] - SOUTH.cuisine[a]);
/** A share is shown only when it rests on at least this many places. */
export const MIN_N = 20;

export const share = (n: number, of: number) => (of >= MIN_N ? (100 * n) / of : null);
/** Derived figures of an area (or of the south). */
export const derive = (c: Counts) => ({
  perCafe: c.cafe ? c.restaurant / c.cafe : null,
  barPct: share(c.bar, c.places),
  chainPct: share(c.chain, c.places),
  cafeChainPct: share(c.cafeChain, c.cafe),
  localPct: share(c.cuisine.local, c.withCuisine),
  seafoodPct: share(c.cuisine.seafood, c.withCuisine),
  hoursPct: share(c.hours, c.places),
  websitePct: share(c.website, c.places),
  cuisinePct: share(c.cuisineTagged, c.places),
});
export const pct = (v: number | null, lang: Lang) => (v == null ? "—" : `${fmt(v, lang, 0)}%`);
export const num = (v: number, lang: Lang) => new Intl.NumberFormat(LI[lang].locale).format(v);
export const csvUrl = `${BASE}/data/cyprus-restaurants-osm.csv`;
export const OSM_COPYRIGHT = "https://www.openstreetmap.org/copyright";

/** Keys of the areas in the texts (V.a) by key of src/data/food-stats.json. */
export const AREA_KEY: Record<string, keyof import("../i18n/foodstats/en").V["a"]> = {
  "ayia-napa": "napa", protaras: "protaras", larnaca: "larnaca", nicosia: "nicosia", strovolos: "strovolos", limassol: "limassol",
  "east-limassol": "eastLimassol", paphos: "paphos", akamas: "akamas", latchi: "latchi", troodos: "troodos",
};
const RESORTS = ["ayia-napa", "protaras", "akamas", "latchi"];
/** The OSM date for running text: without the final "г." (ru) or "." (hu), which would double the sentence's full stop. */
export const dateOf = (lang: Lang) => new Intl.DateTimeFormat(LI[lang].locale, { day: "numeric", month: "long", year: "numeric" }).format(new Date(OSM_DATE)).replace(/\s*г\.$|\.$/, "");
export const areaName = (a: Area, lang: Lang) => FS[lang]!.areas[AREA_KEY[a.key]];
const dec1 = (v: number | null, lang: Lang) => (v == null ? "—" : fmt(v, lang, 1));

/** Every number of the statistics texts, formatted for the language. */
export function vals(lang: Lang): import("../i18n/foodstats/en").V {
  const fig = (c: Counts) => {
    const d = derive(c);
    return {
      places: num(c.places, lang), restaurant: num(c.restaurant, lang), cafe: num(c.cafe, lang), bar: num(c.bar, lang), fastFood: num(c.fastFood, lang),
      perCafe: dec1(d.perCafe, lang), barPct: pct(d.barPct, lang), chainPct: pct(d.chainPct, lang), cafeChainPct: pct(d.cafeChainPct, lang),
      localPct: pct(d.localPct, lang), local: num(c.cuisine.local, lang), withCuisine: num(c.withCuisine, lang), seafoodPct: pct(d.seafoodPct, lang),
    };
  };
  const sd = derive(SOUTH);
  const rc = RESORTS.map((k) => Math.round(derive(AREAS.find((a) => a.key === k)!).chainPct ?? 0));
  const top = [...AREAS].sort((a, b) => b.restaurant - a.restaurant).slice(0, 3).map((a) => `${areaName(a, lang)} (${num(a.restaurant, lang)})`);
  const lim = GUIDE.byTown.limassol ?? [0, 0];
  return {
    date: dateOf(lang), island: num(ISLAND.places, lang), islandRestaurants: num(ISLAND.restaurant, lang),
    s: { ...fig(SOUTH), hoursPct: pct(sd.hoursPct, lang), websitePct: pct(sd.websitePct, lang), cuisinePct: pct(sd.cuisinePct, lang) },
    n: fig(NORTH),
    a: Object.fromEntries(AREAS.map((a) => [AREA_KEY[a.key], fig(a)])) as import("../i18n/foodstats/en").V["a"],
    resortChains: `${fmt(Math.min(...rc), lang)}–${fmt(Math.max(...rc), lang)}%`,
    topRestaurants: new Intl.ListFormat(LI[lang].locale, { type: "conjunction" }).format(top),
    brands: TOP_BRANDS.map((b) => ({ name: b.name, n: num(b.n, lang) })),
    guide: { found: num(GUIDE.found, lang), listed: num(GUIDE.listed, lang), limassolFound: num(lim[0], lang), limassolListed: num(lim[1], lang) },
  };
}
