// Places to visit: dictionaries, published places, URLs. /places-to-visit/ is one page per language with every card in
// the HTML (robots read it all); the area and kind buttons only hide cards in the browser. A place is published only
// when every language of the section has its text (the SEO check needs every hreflang). A place we have a longer text for
// (data/spots/<id>.json) also has a page of its own, /places-to-visit/<id>/, and its card links there.
import { prefix, latOf, lonOf, type Lang, type Place } from "./climate";
import { D, LANGS, LI, type Lang as L } from "../i18n";
import type { PlacesDict, SpotText, IndexV } from "../i18n/places/en";
import { SPOTS, type Region, type Spot, type SpotType } from "../data/places";
import photoSpots from "../data/guides/photo-spots.json";
import { HOTEL_PICKS } from "../data/hotels";
import { RESTAURANTS } from "./food";
import { ALL_SPOT_PAGES, type SpotPage, type SpotPageText } from "../data/spots";
import { pageOfPlace, urlStay } from "./staypages";
import { MANY_REELS, reelCount } from "../data/reels";

const mods = import.meta.glob<Record<string, PlacesDict>>("../i18n/places/[a-z][a-z].ts", { eager: true });
export const PL = {} as Record<Lang, PlacesDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) PL[code] = mod[`places${code[0].toUpperCase()}${code[1]}`];
}
export const PL_LANGS = LANGS.filter((l) => PL[l.code]).map((l) => l.code);

/** Areas west to east along the coast, then the mountains and the capital, as the filter buttons show them. */
export const REGIONS: Region[] = ["latchi", "paphos", "troodos", "limassol", "larnaca", "nicosia", "ayia-napa"];
export const TYPES: SpotType[] = ["beach", "nature", "history", "village", "church", "town", "food", "nightlife", "activity"];
/** Every place with text in every language, hotels included (the hotels section builds its list from these). */
export const SPOTS_ALL: Spot[] = PL_LANGS.length ? SPOTS.filter((s) => PL_LANGS.every((l) => PL[l].spots[s.id])) : [];
/** The places this section lists: hotels (main kind "stay") live only in the hotels section (user, 31 Dec 2026). */
export const SPOTS_PUB: Spot[] = SPOTS_ALL.filter((s) => s.types[0] !== "stay");
export const inRegion = (r: Region) => SPOTS_PUB.filter((s) => s.region === r);
/** "Instagram places", with a mark and a filter of their own: the stops of the guide to photo spots, and `insta` ones. */
const STOPS = new Set((photoSpots.items as { ref?: { kind: string; path: string } }[]).flatMap((i) => (i.ref ? [`${i.ref.kind}/${i.ref.path}`] : [])));
export const isInsta = (s: Spot) => !!s.insta || STOPS.has(`place/${s.id}`) || (!!s.link && STOPS.has(`${s.link.kind}/${s.link.path}`));
/** Editors' choice: marked by hand, a hotel from the round-ups behind our guides, or a restaurant that has the mark in its own section. */
export const isPick = (s: Spot) => !!s.pick || reelCount(s.posts) > MANY_REELS || HOTEL_PICKS.has(`place/${s.id}`) || (s.link?.kind === "dp" && s.types.includes("stay") && HOTEL_PICKS.has(`dp/${s.link.path}`)) || (s.link?.kind === "food" && RESTAURANTS.some((r) => r.pick && `${r.town}/${r.slug}` === s.link!.path));
export const st = (s: Spot, lang: Lang) => PL[lang].spots[s.id] as SpotText;

export const urlPlaces = (lang: Lang, path = "") => `${prefix(lang)}/places-to-visit/${path ? `${path}/` : ""}`;
/** Places with a page of their own: the longer text exists in every language of the section. */
// A hotel's place whose page has moved to the hotels (lib/staypages.ts) has no page here; its old address redirects there.
const OWN = new Map(ALL_SPOT_PAGES.filter((p) => (import.meta.env.DEV ? p.text.en : PL_LANGS.every((l) => p.text[l])) && !pageOfPlace(p.id)).map((p) => [p.id, p]));
export type PlacesPage = { kind: "index"; path: "" } | { kind: "s"; path: string; s: Spot; p: SpotPage };
export const PLACES_PAGES: PlacesPage[] = SPOTS_PUB.length ? [{ kind: "index", path: "" }, ...SPOTS_PUB.flatMap((s): PlacesPage[] => { const p = OWN.get(s.id); return p ? [{ kind: "s", path: s.id, s, p }] : []; })] : [];
export const hasPage = (id: string) => OWN.has(id);
export const spt = (p: SpotPage, lang: Lang) => (p.text[lang] ?? p.text.en) as SpotPageText;
/** The place's own page, its hotel's page, or its card in the list when it has neither. */
export const urlSpot = (lang: Lang, id: string) => { const h = pageOfPlace(id); return h ? urlStay(lang, h) : hasPage(id) ? urlPlaces(lang, id) : `${urlPlaces(lang)}#${id}`; };
/** The nearest other places, for the links at the foot of a place's page. */
export const spotsNear = (s: Spot, n = 6, max = 25) => SPOTS_PUB.filter((q) => q.id !== s.id).map((q) => ({ q, d: km(s.lat, s.lng, q.lat, q.lng) })).filter((x) => x.d <= max).sort((a, b) => a.d - b.d).slice(0, n);
/** Google Maps: the place's own card when its id is known, else the exact point (a pin on the coordinates). */
export const spotMaps = (s: Spot) => s.gmaps ? `https://www.google.com/maps?cid=${s.gmaps}` : `https://www.google.com/maps/search/?api=1&query=${s.lat.toFixed(5)},${s.lng.toFixed(5)}`;
export const indexV = (lang: Lang): IndexV => ({ n: new Intl.NumberFormat(LI[lang].locale).format(SPOTS_PUB.length) });
export const eur = (v: number, lang: Lang) => new Intl.NumberFormat(LI[lang].locale, { style: "currency", currency: "EUR", maximumFractionDigits: v % 1 ? 2 : 0 }).format(v);

/** Kilometres between two points (equirectangular, fine at the scale of an island). */
export const km = (la1: number, lo1: number, la2: number, lo2: number) => {
  const r = Math.PI / 180, x = (lo2 - lo1) * r * Math.cos(((la1 + la2) / 2) * r), y = (la2 - la1) * r;
  return Math.hypot(x, y) * 6371;
};
/** The area whose nearest place is within `max` km of a weather place, for the links between sections. */
export function regionNear(p: Place, max = 20): Region | undefined {
  let best: Spot | undefined, bd = Infinity;
  const la = latOf(p), lo = lonOf(p);
  for (const s of SPOTS_PUB) { const d = km(la, lo, s.lat, s.lng); if (d < bd) { bd = d; best = s; } }
  return best && bd <= max ? best.region : undefined;
}
