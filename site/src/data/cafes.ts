// Cafés and bakeries: facts and texts, one JSON file per place in src/data/cafes/<town>/<slug>.json, in the shape of a
// restaurant (data/food.ts) with `cafe` in place of `food`. A few restaurants are cafés too: they keep their page in
// /restaurants/ and join this list by the same `cafe` field in their own file. The rules are the restaurants' rules: our
// own words from the sources listed on the page, no visits, no ratings, photos on Instagram only after a click.
import type { Restaurant } from "./food";
import { markByReels } from "./reels";

/** coffee: specialty coffee or a coffee shop first · bakery: bread and savoury bakes · sweets: cakes, pastry, desserts ·
 *  brunch: a kitchen for breakfast and brunch · icecream */
export type CafeKind = "coffee" | "bakery" | "sweets" | "brunch" | "icecream";
export type Cafe = Omit<Restaurant, "food" | "cafe"> & { cafe: CafeKind[] };

const files = import.meta.glob<{ default: unknown }>("./cafes/*/*.json", { eager: true });
export const ALL_CAFES = markByReels(Object.values(files).map((m) => m.default as Cafe));
