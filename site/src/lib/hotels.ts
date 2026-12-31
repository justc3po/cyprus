// Hotels: one list per language (/hotels/) of every hotel the site already writes about. A card leads to the hotel's page
// in the day passes or in the places to visit, so nothing is told twice. Texts: i18n/hotels/<lang>.json (what the hotel is,
// in a line or two); what the list knows about each hotel: data/hotels.ts, data/daypass/ and data/places.ts.
import { prefix, type Lang } from "./climate";
import { factsOf, lineOf, type Fact } from "./cards";
import { CW } from "../i18n/cards";
import { D, LANGS, LI } from "../i18n";
import en from "../i18n/hotels/en.json";
import { HOTELS, eur, hotelMaps, urlHotel } from "./daypass";
import { PL, SPOTS_ALL, hasPage, isPick, spotMaps, st, urlSpot } from "./places";
import { coverOf, spotCover, type Cover } from "./covers";
import { AGE, DP_OF_PLACE, HEATED, HOTEL_PICKS, MICHELIN_KEY, RETREAT, SPA_AT } from "../data/hotels";
import type { Hotel } from "../data/daypass";
import type { Region, Spot } from "../data/places";
import { ALL_HOTEL_PAGES, type HotelPage } from "../data/hotels";
import { BOARD, pageOf, urlStay } from "./staypages";

export type HotelsDict = Omit<typeof en, "items"> & { items: Record<string, { k: string; d: string }> };
const mods = import.meta.glob<HotelsDict>("../i18n/hotels/[a-z][a-z].json", { eager: true, import: "default" });
export const HO = {} as Record<Lang, HotelsDict>;
for (const [path, mod] of Object.entries(mods)) { const code = path.match(/\/([a-z]{2})\.json$/)![1] as Lang; if (D[code]) HO[code] = mod; }
export const HO_LANGS = LANGS.filter((l) => HO[l.code]).map((l) => l.code);

export interface Stay { id: string; region: Region; stars: number | null; pick: boolean; michelin: boolean; age?: "adults" | "age16"; heated: ("in" | "out")[]; spa: boolean; dp?: Hotel; spot?: Spot; /** its page in this section, once published (lib/staypages.ts) */ page?: HotelPage; /** all-inclusive on the hotel's own website: for every guest, or as a choice */ ai?: "only" | "option"; /** a retreat hotel (data/hotels.ts RETREAT) */ retreat?: boolean; /** a hotel we write about only here */ own?: HotelPage }
/** The day passes name a town, the filter an area: the same seven areas as in the places to visit. */
const AREA: Record<string, Region> = { paphos: "paphos", "neo-chorio-polis": "latchi", "pano-platres": "troodos", mazotos: "larnaca", pissouri: "limassol", limassol: "limassol", larnaca: "larnaca", "pano-lefkara": "larnaca", "ayia-napa": "ayia-napa", protaras: "ayia-napa", nicosia: "nicosia", "coral-bay": "paphos", peyia: "paphos", polis: "latchi", latchi: "latchi", platres: "troodos", troodos: "troodos", lefkara: "larnaca" };
const stays = SPOTS_ALL.filter((s) => s.types.includes("stay"));
/** The areas from west to east; Latchi, with one hotel, after Paphos. */
const ORDER: Region[] = ["paphos", "latchi", "limassol", "troodos", "larnaca", "nicosia", "ayia-napa"];
const aiOf = (id: string) => { const a = BOARD.get(id); return a === "only" || a === "option" ? a : undefined; };
const own = new Map(ALL_HOTEL_PAGES.map((h) => [h.id, h]));
const about = (id: string) => ({ age: AGE[id] ?? own.get(id)?.age, heated: HEATED[id] ?? own.get(id)?.heated ?? [], spa: !!SPA_AT[id], page: pageOf(id), ai: aiOf(id), retreat: RETREAT.has(id) });
const all: Stay[] = [
  ...HOTELS.filter((h) => !Object.values(DP_OF_PLACE).includes(h.slug)).map((h): Stay => { const spot = stays.find((s) => s.link?.kind === "dp" && s.link.path === h.slug); return { id: h.slug, region: AREA[h.town] ?? "limassol", stars: h.stars, pick: HOTEL_PICKS.has(`dp/${h.slug}`) || (!!spot && isPick(spot)), michelin: MICHELIN_KEY.has(`dp/${h.slug}`), ...about(h.slug), dp: h, spot }; }),
  ...stays.filter((s) => s.link?.kind !== "dp").map((s): Stay => { const h = HOTELS.find((q) => q.slug === DP_OF_PLACE[s.id]); return { id: s.id, region: s.region, stars: h?.stars ?? null, pick: isPick(s), michelin: MICHELIN_KEY.has(`place/${s.id}`), ...about(s.id), ...(h ? { dp: h } : {}), spot: s }; }),
];
// Hotels we write about only here: their facts are in their own file (data/hotels/<id>.json), listed once published.
const known = new Set(all.map((x) => x.id));
for (const h of ALL_HOTEL_PAGES) if (!known.has(h.id) && h.name && pageOf(h.id)) all.push({ id: h.id, region: h.region ?? AREA[h.town ?? ""] ?? "limassol", stars: h.stars ?? null, pick: HOTEL_PICKS.has(`hotel/${h.id}`), michelin: false, ...about(h.id), own: h });
const name0 = (x: Stay) => x.own?.name ?? x.dp?.name ?? PL.en.spots[x.id].name;
/** Every hotel, in the order of the areas; the editors' choice first in each, then by name. */
export const STAYS: Stay[] = HO_LANGS.length === LANGS.length || import.meta.env.DEV ? all.filter((x) => x.own || !x.dp || DP_OF_PLACE[x.id] || HO_LANGS.every((l) => HO[l].items[x.id])).sort((a, b) => ORDER.indexOf(a.region) - ORDER.indexOf(b.region) || +b.pick - +a.pick || name0(a).localeCompare(name0(b))) : [];
export const STAY_AREAS = ORDER.filter((r) => STAYS.some((x) => x.region === r));
export const inStayArea = (r: string) => STAYS.filter((x) => x.region === r);

/** The label of the Michelin Key mark for a page of ours (a day pass or a place), when the hotel has one. */
export const michelinOf = (kind: "dp" | "place", path: string, lang: Lang) => (MICHELIN_KEY.has(`${kind}/${path}`) ? HO[lang]?.kinds.michelin : undefined);
export const urlHotels = (lang: Lang) => `${prefix(lang)}/hotels/`;
/** The kinds of the second filter row, with a value per card in data-types. */
export const KINDS = ["retreat", "ai", "michelin", "heated", "dp", "spa", "adults"] as const;
export const kindsOf = (x: Stay) => [...(x.pick ? ["pick"] : []), ...(x.retreat ? ["retreat"] : []), ...(x.ai ? ["ai"] : []), ...(x.michelin ? ["michelin"] : []), ...(x.heated.length ? ["heated"] : []), ...(x.dp ? ["dp"] : []), ...(x.spa ? ["spa"] : []), ...(x.age ? ["adults"] : [])];

/** {n}, {dp}, {areas}… in a text of the dictionary. */
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? String(v[k]) : m));
const num = (n: number, lang: Lang) => new Intl.NumberFormat(LI[lang].locale).format(n);
export const vals = (lang: Lang) => ({ n: num(STAYS.length, lang), dp: num(STAYS.filter((x) => x.dp).length, lang), areas: num(STAY_AREAS.length, lang) });

export interface StayCard { name: string; k: string; d: string; href: string; photos?: string; map: string; site?: string; fb?: string; cover?: Cover; facts: Fact[]; shields: (string | false | undefined)[] }
/** Google Maps for a hotel we write about only here: its own card when its id is known, else the point. */
export const ownMaps = (h: HotelPage) => (h.gmaps ? `https://www.google.com/maps?cid=${h.gmaps}` : `https://www.google.com/maps/search/?api=1&query=${h.lat?.toFixed(5)},${h.lng?.toFixed(5)}`);
/** The card's text: the line in the hotel list, the place's card, or the hotel's own page. */
const textOf = (x: Stay, lang: Lang) => {
  if (x.dp && !DP_OF_PLACE[x.id] && HO[lang].items[x.id]) return HO[lang].items[x.id];
  if (x.spot) return { k: st(x.spot, lang).kicker, d: st(x.spot, lang).desc };
  // a hotel we write about only on its own page: the kicker, and the lead's first two sentences without "<Name> is"
  const t = x.own!.text[lang] ?? x.own!.text.en!, s = t.lead.match(/[^.!?]+[.!?]+/g) ?? [t.lead];
  const d = s.slice(0, s[0].length < 110 ? 2 : 1).join("").trim();
  return { k: t.kicker ?? "", d: d.startsWith(x.own!.name ?? "\u0000") ? d.replace(/^.+? (is|are|ist|est|är|jest|este|είναι|это|—|-)\s+/u, "").replace(/^./u, (c) => c.toUpperCase()) : d };
};
/** Where the card leads: the hotel's page here, else its place's page, else its day pass. */
export const hrefOf = (x: Stay, lang: Lang) => (x.page ? urlStay(lang, x.page) : x.spot && (hasPage(x.spot.id) || !x.dp) ? urlSpot(lang, x.spot.id) : urlHotel(lang, x.dp!));
export const nameOf = (x: Stay, lang: Lang) => x.own?.name ?? x.dp?.name ?? st(x.spot!, lang).name;
export function card(x: Stay, lang: Lang): StayCard {
  const { dp, spot, own: o } = x, c = HO[lang].chips, w = CW[lang], t = textOf(x, lang), href = hrefOf(x, lang);
  const posts = x.page?.posts?.length || (spot && hasPage(spot.id) ? spot.posts.length : 0) || dp?.posts.length || (spot && x.page?.place ? spot.posts.length : 0);
  return {
    name: nameOf(x, lang), k: t.k, d: t.d, href, photos: posts ? `${href}#photos` : undefined,
    map: o ? ownMaps(o) : dp ? hotelMaps(dp) : spotMaps(spot!), site: o?.site ?? spot?.site ?? dp?.site, fb: spot?.fb,
    cover: (dp && !DP_OF_PLACE[x.id] && coverOf("daypass", "daypass", dp.slug)) || (spot && spotCover(spot)) || (dp && coverOf("daypass", "daypass", dp.slug)) || coverOf("hotels", "hotels", x.id),
    facts: factsOf(
      [w.category, x.stars ? "★".repeat(x.stars) : ""],
      [w.there, [x.heated.includes("in") ? c.heatedIn : "", x.heated.includes("out") ? c.heatedOut : "", x.spa ? c.spa : "", dp && dp!.price.adult == null ? c.dp : ""]],
      [c.dp, dp && dp!.price.adult != null && eur(dp!.price.adult, lang), "strong"], [w.todo, (spot && lineOf("places", spot.id, lang)) || (dp && lineOf("daypass", dp.slug, lang)) || lineOf("hotels", x.id, lang)],
    ),
    // all inclusive is a label of its own, first after the marks, not one more item under "There is"
    shields: [x.ai === "only" ? c.aiOnly : x.ai === "option" && c.aiOption, x.retreat && c.retreat, x.age && c[x.age]],
  };
}
