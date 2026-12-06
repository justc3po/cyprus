// Restaurants section (/restaurants/ayia-napa/): pages, dictionaries and URLs. Facts: src/data/food.ts.
import { prefix, type Lang } from "./climate";
import { D, LANGS, type Lang as L } from "../i18n";
import type { FoodDict } from "../i18n/food/en";
import { FOOD, type Restaurant } from "../data/food";

const mods = import.meta.glob<Record<string, FoodDict>>("../i18n/food/[a-z][a-z].ts", { eager: true });
export const F = {} as Record<Lang, FoodDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) F[code] = mod[`food${code[0].toUpperCase()}${code[1]}`];
}
/** Languages the section exists in (a language needs both the site and the restaurants dictionary). */
export const FOOD_LANGS = LANGS.filter((l) => F[l.code]).map((l) => l.code);

export interface FoodPage { slug: string; r?: Restaurant }
export const FOOD_PAGES: FoodPage[] = [{ slug: "" }, ...FOOD.map((r) => ({ slug: r.slug, r }))];
export const urlFood = (lang: Lang, slug = "") => `${prefix(lang)}/restaurants/ayia-napa/${slug ? `${slug}/` : ""}`;
export const mapsUrl = (r: Restaurant) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${r.name}, ${r.street}, Ayia Napa`)}`;
