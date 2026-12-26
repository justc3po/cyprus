// Places to visit: dictionaries, published places, URLs. One page per language, /places-to-visit/, with every card in
// the HTML (robots read it all); the area and kind buttons only hide cards in the browser. A place is published only
// when every language of the section has its text (the SEO check needs every hreflang).
import { prefix, latOf, lonOf, type Lang, type Place } from "./climate";
import { D, LANGS, LI, type Lang as L } from "../i18n";
import type { PlacesDict, SpotText, IndexV } from "../i18n/places/en";
import { SPOTS, type Region, type Spot, type SpotType } from "../data/places";

const mods = import.meta.glob<Record<string, PlacesDict>>("../i18n/places/[a-z][a-z].ts", { eager: true });
export const PL = {} as Record<Lang, PlacesDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) PL[code] = mod[`places${code[0].toUpperCase()}${code[1]}`];
}
export const PL_LANGS = LANGS.filter((l) => PL[l.code]).map((l) => l.code);

/** Areas west to east along the coast, then the mountains and the capital, as the filter buttons show them. */
export const REGIONS: Region[] = ["latchi", "paphos", "troodos", "limassol", "larnaca", "nicosia", "ayia-napa"];
export const TYPES: SpotType[] = ["beach", "nature", "history", "village", "church", "town", "food", "stay", "nightlife", "activity"];
export const SPOTS_PUB: Spot[] = PL_LANGS.length ? SPOTS.filter((s) => PL_LANGS.every((l) => PL[l].spots[s.id])) : [];
export const inRegion = (r: Region) => SPOTS_PUB.filter((s) => s.region === r);
export const st = (s: Spot, lang: Lang) => PL[lang].spots[s.id] as SpotText;

export const urlPlaces = (lang: Lang) => `${prefix(lang)}/places-to-visit/`;
/** Google Maps: the place's own card when its id is known, else the exact point (a pin on the coordinates). */
export const spotMaps = (s: Spot) => s.gmaps ? `https://www.google.com/maps?cid=${s.gmaps}` : `https://www.google.com/maps/search/?api=1&query=${s.lat.toFixed(5)},${s.lng.toFixed(5)}`;
export const indexV = (lang: Lang): IndexV => ({ n: new Intl.NumberFormat(LI[lang].locale).format(SPOTS_PUB.length) });
export const eur = (v: number, lang: Lang) => new Intl.NumberFormat(LI[lang].locale, { style: "currency", currency: "EUR", maximumFractionDigits: v % 1 ? 2 : 0 }).format(v);

/** Kilometres between two points (equirectangular, fine at the scale of an island). */
const km = (la1: number, lo1: number, la2: number, lo2: number) => {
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
