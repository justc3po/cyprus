// Cafés and bakeries: dictionaries, the list, pages and URLs. Facts and texts: src/data/cafes/ (see data/cafes.ts).
// URLs: /cafes/ (every place as a card, areas and kinds are filters) and /cafes/<town>/<slug>/ (one place). Restaurants
// marked `cafe` are on the list too, with their own pages in /restaurants/. As in the other sections, a language exists
// once its dictionary (i18n/cafes/<lang>.ts) does, and a page is published only when it has a text in every one.
import { prefix, type Lang, type Place } from "./climate";
import { D, LANGS, type Lang as L } from "../i18n";
import type { CafesDict } from "../i18n/cafes/en";
import type { RestaurantText } from "../i18n/food/en";
import { ALL_CAFES, type Cafe, type CafeKind } from "../data/cafes";
import type { Restaurant, Town } from "../data/food";
import { RESTAURANTS, TOWN, TOWNS, urlR } from "./food";
import { regionNear } from "./places";

const mods = import.meta.glob<Record<string, CafesDict>>("../i18n/cafes/[a-z][a-z].ts", { eager: true });
export const CF = {} as Record<Lang, CafesDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) CF[code] = mod[`cafes${code[0].toUpperCase()}${code[1]}`];
}
/** Languages the section exists in (a language needs both the site and the cafés dictionary). */
export const CAFE_LANGS = LANGS.filter((l) => CF[l.code]).map((l) => l.code);
// Nothing is published until the section exists in every site language (the 10-language rule); the dev server shows
// what is ready.
const complete = (text: Partial<Record<string, unknown>>) => (import.meta.env.DEV || CAFE_LANGS.length === LANGS.length) && CAFE_LANGS.length > 0 && CAFE_LANGS.every((l) => text[l]);

/** Places with a page in this section. */
export const CAFES: Cafe[] = ALL_CAFES.filter((c) => complete(c.text));
/** One line of the list: a café, or a restaurant that is a café too (`own` is false, its page is in /restaurants/). */
export interface Item { q: Cafe | Restaurant; kinds: CafeKind[]; own: boolean }
export const ITEMS: Item[] = CAFES.length ? [...CAFES.map((q): Item => ({ q, kinds: q.cafe, own: true })), ...RESTAURANTS.filter((q) => q.cafe).map((q): Item => ({ q, kinds: q.cafe!, own: false }))]
  .sort((a, b) => +!!b.q.pick - +!!a.q.pick || a.q.name.localeCompare(b.q.name)) : [];
/** Towns in the order of the restaurants, only those with a café. */
export const CAFE_TOWNS: Town[] = ["nicosia", "limassol", "larnaca", "paphos", "latchi", "ayia-napa", "troodos"].flatMap((s) => TOWNS.find((t) => t.slug === s) ?? []).filter((t) => ITEMS.some((x) => x.q.town === t.slug));
export const inCafeTown = (town: string) => ITEMS.filter((x) => x.q.town === town);
export const CAFE_KINDS = (["coffee", "bakery", "sweets", "brunch", "icecream"] as const).filter((k) => ITEMS.some((x) => x.kinds.includes(k)));
export const cft = (q: Cafe | Restaurant, lang: Lang) => q.text[lang] as RestaurantText;

export type CafePage = { kind: "index"; path: "" } | { kind: "c"; path: string; c: Cafe; town: Town };
export const CAFE_PAGES: CafePage[] = CAFES.length ? [{ kind: "index", path: "" }, ...CAFES.map((c): CafePage => ({ kind: "c", path: `${c.town}/${c.slug}`, c, town: TOWN.get(c.town)! }))] : [];
export const urlCafes = (lang: Lang, path = "") => `${prefix(lang)}/cafes/${path ? `${path}/` : ""}`;
export const urlCafe = (lang: Lang, c: Cafe) => urlCafes(lang, `${c.town}/${c.slug}`);
export const urlItem = (lang: Lang, x: Item) => (x.own ? urlCafe(lang, x.q as Cafe) : urlR(lang, x.q as Restaurant));
/** The town of the list a weather place is in, when it has cafés. */
export const cafeTownNear = (p: Place): Town | undefined => { const r = regionNear(p); return CAFE_TOWNS.find((t) => t.slug === r); };
