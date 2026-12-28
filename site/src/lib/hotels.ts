// Hotels: one list per language (/hotels/) of every hotel the site already writes about. A card leads to the hotel's page
// in the day passes or in the places to visit, so nothing is told twice. Texts: i18n/hotels/<lang>.json (what the hotel is,
// in a line or two); what the list knows about each hotel: data/hotels.ts, data/daypass/ and data/places.ts.
import { prefix, type Lang } from "./climate";
import { factsOf, lineOf, type Fact } from "./cards";
import { CW } from "../i18n/cards";
import { D, LANGS, LI } from "../i18n";
import en from "../i18n/hotels/en.json";
import { HOTELS, eur, hotelMaps, urlHotel } from "./daypass";
import { PL, SPOTS_PUB, hasPage, isPick, spotMaps, st, urlSpot } from "./places";
import { coverOf, spotCover, type Cover } from "./covers";
import { AGE, DP_OF_PLACE, HEATED, HOTEL_PICKS, MICHELIN_KEY, SPA_AT } from "../data/hotels";
import type { Hotel } from "../data/daypass";
import type { Region, Spot } from "../data/places";

export type HotelsDict = Omit<typeof en, "items"> & { items: Record<string, { k: string; d: string }> };
const mods = import.meta.glob<HotelsDict>("../i18n/hotels/[a-z][a-z].json", { eager: true, import: "default" });
export const HO = {} as Record<Lang, HotelsDict>;
for (const [path, mod] of Object.entries(mods)) { const code = path.match(/\/([a-z]{2})\.json$/)![1] as Lang; if (D[code]) HO[code] = mod; }
export const HO_LANGS = LANGS.filter((l) => HO[l.code]).map((l) => l.code);

export interface Stay { id: string; region: Region; stars: number | null; pick: boolean; michelin: boolean; age?: "adults" | "age16"; heated: ("in" | "out")[]; spa: boolean; dp?: Hotel; spot?: Spot }
/** The day passes name a town, the filter an area: the same seven areas as in the places to visit. */
const AREA: Record<string, Region> = { paphos: "paphos", "neo-chorio-polis": "latchi", "pano-platres": "troodos", mazotos: "larnaca", pissouri: "limassol", limassol: "limassol", larnaca: "larnaca", "pano-lefkara": "larnaca", "ayia-napa": "ayia-napa", protaras: "ayia-napa", nicosia: "nicosia" };
const stays = SPOTS_PUB.filter((s) => s.types.includes("stay"));
/** The areas from west to east; Latchi, with one hotel, after Paphos. */
const ORDER: Region[] = ["paphos", "latchi", "limassol", "troodos", "larnaca", "nicosia", "ayia-napa"];
const about = (id: string) => ({ age: AGE[id], heated: HEATED[id] ?? [], spa: !!SPA_AT[id] });
const all: Stay[] = [
  ...HOTELS.filter((h) => !Object.values(DP_OF_PLACE).includes(h.slug)).map((h): Stay => { const spot = stays.find((s) => s.link?.kind === "dp" && s.link.path === h.slug); return { id: h.slug, region: AREA[h.town] ?? "limassol", stars: h.stars, pick: HOTEL_PICKS.has(`dp/${h.slug}`) || (!!spot && isPick(spot)), michelin: MICHELIN_KEY.has(`dp/${h.slug}`), ...about(h.slug), dp: h, spot }; }),
  ...stays.filter((s) => s.link?.kind !== "dp").map((s): Stay => { const h = HOTELS.find((q) => q.slug === DP_OF_PLACE[s.id]); return { id: s.id, region: s.region, stars: h?.stars ?? null, pick: isPick(s), michelin: MICHELIN_KEY.has(`place/${s.id}`), ...about(s.id), ...(h ? { dp: h } : {}), spot: s }; }),
];
const name0 = (x: Stay) => x.dp?.name ?? PL.en.spots[x.id].name;
/** Every hotel, in the order of the areas; the editors' choice first in each, then by name. */
export const STAYS: Stay[] = HO_LANGS.length === LANGS.length || import.meta.env.DEV ? all.filter((x) => !x.dp || DP_OF_PLACE[x.id] || HO_LANGS.every((l) => HO[l].items[x.id])).sort((a, b) => ORDER.indexOf(a.region) - ORDER.indexOf(b.region) || +b.pick - +a.pick || name0(a).localeCompare(name0(b))) : [];
export const STAY_AREAS = ORDER.filter((r) => STAYS.some((x) => x.region === r));
export const inStayArea = (r: string) => STAYS.filter((x) => x.region === r);

/** The label of the Michelin Key mark for a page of ours (a day pass or a place), when the hotel has one. */
export const michelinOf = (kind: "dp" | "place", path: string, lang: Lang) => (MICHELIN_KEY.has(`${kind}/${path}`) ? HO[lang]?.kinds.michelin : undefined);
export const urlHotels = (lang: Lang) => `${prefix(lang)}/hotels/`;
/** The kinds of the second filter row, with a value per card in data-types. */
export const KINDS = ["michelin", "heated", "dp", "spa", "adults"] as const;
export const kindsOf = (x: Stay) => [...(x.pick ? ["pick"] : []), ...(x.michelin ? ["michelin"] : []), ...(x.heated.length ? ["heated"] : []), ...(x.dp ? ["dp"] : []), ...(x.spa ? ["spa"] : []), ...(x.age ? ["adults"] : [])];

/** {n}, {dp}, {areas}… in a text of the dictionary. */
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? String(v[k]) : m));
const num = (n: number, lang: Lang) => new Intl.NumberFormat(LI[lang].locale).format(n);
export const vals = (lang: Lang) => ({ n: num(STAYS.length, lang), dp: num(STAYS.filter((x) => x.dp).length, lang), areas: num(STAY_AREAS.length, lang) });

export interface StayCard { name: string; k: string; d: string; href: string; photos?: string; map: string; site?: string; fb?: string; cover?: Cover; facts: Fact[]; shields: (string | false | undefined)[] }
export function card(x: Stay, lang: Lang): StayCard {
  const { dp, spot } = x, c = HO[lang].chips, w = CW[lang], own = spot && hasPage(spot.id), t = dp && !DP_OF_PLACE[x.id] ? HO[lang].items[x.id] : { k: st(spot!, lang).kicker, d: st(spot!, lang).desc };
  const href = own || !dp ? urlSpot(lang, spot!.id) : urlHotel(lang, dp), posts = own ? spot!.posts.length : dp?.posts.length;
  return {
    name: dp?.name ?? st(spot!, lang).name, k: t.k, d: t.d, href, photos: posts ? `${href}#photos` : undefined,
    map: dp ? hotelMaps(dp) : spotMaps(spot!), site: spot?.site ?? dp?.site, fb: spot?.fb,
    cover: (dp && !DP_OF_PLACE[x.id] && coverOf("daypass", "daypass", dp.slug)) || (spot && spotCover(spot)) || (dp && coverOf("daypass", "daypass", dp.slug)),
    facts: factsOf(
      [w.category, x.stars ? "★".repeat(x.stars) : ""],
      [w.there, [x.heated.includes("in") ? c.heatedIn : "", x.heated.includes("out") ? c.heatedOut : "", x.spa ? c.spa : "", dp && dp!.price.adult == null ? c.dp : ""]],
      [c.dp, dp && dp!.price.adult != null && eur(dp!.price.adult, lang), "strong"], [w.todo, (spot && lineOf("places", spot.id, lang)) || (dp && lineOf("daypass", dp.slug, lang))],
    ),
    shields: [x.age && c[x.age]],
  };
}
