// Water parks: dictionaries, pages and URLs. Facts and texts: src/data/waterparks/ (see data/waterparks.ts).
// URLs: /water-parks/ (every park as a card, hotels with slides, one table), /water-parks/<slug>/ (one park). There are
// only a few of them, so no area pages. As on the other list sections, a language exists once its dictionary
// (i18n/waterparks/<lang>.ts) does, and a page is published only when it has a text in every such language.
import { prefix, type Lang } from "./climate";
import { D, LANGS, type Lang as L } from "../i18n";
import type { ParksDict, ParkText } from "../i18n/waterparks/en";
import { ALL_PARKS, ALL_LINKED, type Park, type Linked } from "../data/waterparks";
import { HOTELS, urlHotel, townName } from "./daypass";
import { CLUBS, cBeach, urlClub } from "./beachclubs";

const mods = import.meta.glob<Record<string, ParksDict>>("../i18n/waterparks/[a-z][a-z].ts", { eager: true });
export const WP = {} as Record<Lang, ParksDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) WP[code] = mod[`parks${code[0].toUpperCase()}${code[1]}`];
}
/** Languages the section exists in (a language needs both the site and the water parks dictionary). */
export const PARK_LANGS = LANGS.filter((l) => WP[l.code]).map((l) => l.code);
// Nothing is published until the section exists in every site language (the 10-language rule). The dev server shows
// what is ready, so a new section can be looked at before it is translated.
const complete = (text: Partial<Record<string, unknown>>) => (import.meta.env.DEV || PARK_LANGS.length === LANGS.length) && PARK_LANGS.length > 0 && PARK_LANGS.every((l) => text[l]);

const ORDER = ["waterworld-ayia-napa", "fasouri-watermania", "paphos-aphrodite-waterpark"];
const rank = (p: Park) => { const i = ORDER.indexOf(p.slug); return i < 0 ? ORDER.length : i; };
/** Published parks: the three big ones first, then the ones in the sea. */
export const PARKS: Park[] = ALL_PARKS.filter((p) => complete(p.text)).sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
export const pat = (p: Park, lang: Lang) => p.text[lang] as ParkText;
/** Where the park is, in this language (falls back to the English `place`): the whole line, and its first part. */
export const pPlace = (p: Park, lang: Lang) => pat(p, lang)?.place || p.place;
export const pShort = (p: Park, lang: Lang) => pPlace(p, lang).split(",")[0].trim();

/** Places with slides that have their page in another section, with what the card and the table need from it. */
export interface LinkedPark extends Linked { name: string; href: (lang: Lang) => string; where: (lang: Lang) => string; adult: number | null; child: number | null; year: string; season: Park["season"] }
export const LINKED: LinkedPark[] = PARKS.length ? ALL_LINKED.filter((x) => complete(x.text)).flatMap((x): LinkedPark[] => {
  if (x.to === "dp") {
    const h = HOTELS.find((q) => q.slug === x.slug);
    return h ? [{ ...x, name: h.name, href: (l) => urlHotel(l, h), where: (l) => townName(h.town, l), adult: h.price.adult, child: h.price.child, year: h.price.checked.slice(0, 4), season: h.season }] : [];
  }
  const c = CLUBS.find((q) => q.slug === x.slug);
  return c ? [{ ...x, name: c.name, href: (l) => urlClub(l, c), where: (l) => cBeach(c, l), adult: null, child: null, year: "", season: "unknown" }] : [];
}) : [];
export const linkedLine = (x: LinkedPark, lang: Lang) => x.text[lang]!.line;

export type ParkPage = { kind: "index"; path: "" } | { kind: "p"; path: string; p: Park };
export const PARK_PAGES: ParkPage[] = PARKS.length ? [{ kind: "index", path: "" }, ...PARKS.map((p): ParkPage => ({ kind: "p", path: p.slug, p }))] : [];
export const urlParks = (lang: Lang, path = "") => `${prefix(lang)}/water-parks/${path ? `${path}/` : ""}`;
export const urlPark = (lang: Lang, p: Park) => urlParks(lang, p.slug);
/** Name of the OG image of a page (og/<lang>/<name>.png). */
export const parkOg = (p: ParkPage) => `water-parks-${p.kind === "index" ? "cyprus" : p.p.slug}`;
/** Google Maps: the place found by hand (CID), else its coordinates, else a search by name. */
export const parkMaps = (p: Park) => p.gmaps ? `https://www.google.com/maps?cid=${p.gmaps}`
  : p.lat != null && p.lng != null ? `https://www.google.com/maps/search/?api=1&query=${p.lat.toFixed(5)},${p.lng.toFixed(5)}`
  : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.name}, Cyprus`)}`;
