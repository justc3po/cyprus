// Restaurants section: dictionaries, towns, pages and URLs. Facts and texts: src/data/restaurants/ (see data/food.ts).
// URLs: /restaurants/ (every restaurant, with town buttons), /restaurants/<town>/ (town hub), /restaurants/<town>/<slug>/ (one restaurant).
// A restaurant or a town hub is published only when it has a text in every language of the section, so a half-
// translated page never reaches the site (the SEO check needs every hreflang).
import { prefix, type Lang } from "./climate";
import { D, LANGS, type Lang as L } from "../i18n";
import type { FoodDict, RestaurantText } from "../i18n/food/en";
import { ALL_RESTAURANTS, ALL_TOWNS, type FoodKind, type Restaurant, type Town, type TownText } from "../data/food";
import { FS } from "./foodStats";

const mods = import.meta.glob<Record<string, FoodDict>>("../i18n/food/[a-z][a-z].ts", { eager: true });
export const F = {} as Record<Lang, FoodDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) F[code] = mod[`food${code[0].toUpperCase()}${code[1]}`];
}
/** Languages the section exists in (a language needs both the site and the restaurants dictionary). */
export const FOOD_LANGS = LANGS.filter((l) => F[l.code]).map((l) => l.code);

/** Order of the towns on the section's front page. */
const TOWN_ORDER = ["ayia-napa", "paphos", "limassol", "larnaca", "latchi", "nicosia", "troodos"];
const complete = (text: Partial<Record<string, unknown>>) => FOOD_LANGS.every((l) => text[l]);

/** Published restaurants, by town: the editors' choice first, then the oldest first (places without a year at the end). */
export const RESTAURANTS: Restaurant[] = ALL_RESTAURANTS.filter((r) => complete(r.text))
  .sort((a, b) => +!!b.pick - +!!a.pick || (a.since ?? 9999) - (b.since ?? 9999) || a.name.localeCompare(b.name));
export const TOWNS: Town[] = ALL_TOWNS.filter((t) => complete(t.text) && RESTAURANTS.some((r) => r.town === t.slug))
  .sort((a, b) => TOWN_ORDER.indexOf(a.slug) - TOWN_ORDER.indexOf(b.slug));
export const TOWN = new Map(TOWNS.map((t) => [t.slug, t]));
export const inTown = (town: string) => RESTAURANTS.filter((r) => r.town === town);

/** What one can eat, in the order of the filter buttons; only the kinds some published restaurant has. */
export const KINDS = (["cypriot", "fish", "breakfast", "modern", "meat", "italian", "asian", "world", "bar"] as const).filter((k) => RESTAURANTS.some((r) => r.food.includes(k)));
/** Restaurants of a town by filter button: a kind of food, or "pick" for the editors' choice. */
export const ofKind = (town: string, k: string) => inTown(town).filter((r) => (k === "pick" ? r.pick : r.food.includes(k as FoodKind))).length;

export const rt = (r: Restaurant, lang: Lang) => r.text[lang] as RestaurantText;
export const tt = (t: Town, lang: Lang) => t.text[lang] as TownText;

/** The statistics page (/restaurants/statistics/) and the town blocks exist when every language has its texts. */
export const STATS_ON = FOOD_LANGS.every((l) => FS[l]);
export const STATS_PATH = "statistics";

export type FoodPage = { kind: "index"; path: "" } | { kind: "stats"; path: typeof STATS_PATH } | { kind: "town"; path: string; town: Town } | { kind: "r"; path: string; town: Town; r: Restaurant };
export const FOOD_PAGES: FoodPage[] = [
  { kind: "index", path: "" },
  ...(STATS_ON ? [{ kind: "stats", path: STATS_PATH } as FoodPage] : []),
  ...TOWNS.flatMap((town): FoodPage[] => [
    { kind: "town", path: town.slug, town },
    ...inTown(town.slug).map((r): FoodPage => ({ kind: "r", path: `${town.slug}/${r.slug}`, town, r })),
  ]),
];
export const urlFood = (lang: Lang, path = "") => `${prefix(lang)}/restaurants/${path ? `${path}/` : ""}`;
export const urlTown = (lang: Lang, town: string) => urlFood(lang, town);
export const urlR = (lang: Lang, r: Restaurant) => urlFood(lang, `${r.town}/${r.slug}`);
/** Name of the OG image of a page (og/<lang>/<name>.png). */
export const ogName = (p: FoodPage) => `food-${p.kind === "index" ? "cyprus" : p.kind === "stats" ? "statistics" : p.kind === "town" ? p.town.slug : `${p.town.slug}-${p.r.slug}`}`;
/** The restaurant on Google Maps: its own place card when we know its CID, otherwise a search by name and address. */
export const mapsUrl = (r: Restaurant, town: Town) => r.gmaps ? `https://www.google.com/maps?cid=${r.gmaps}` : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${r.name}, ${r.street}, ${town.name}`)}`;
