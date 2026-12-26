// Beach clubs: dictionaries, areas, pages and URLs. Facts and texts: src/data/beachclubs/ (see data/beachclubs.ts).
// URLs: /beach-clubs/ (every club, with area buttons, and the table), /beach-clubs/<area>/ (area page),
// /beach-clubs/<area>/<slug>/ (one club). As on the other list sections, a language exists once its dictionary
// (i18n/beachclubs/<lang>.ts) does, and a page is published only when it has a text in every such language.
import { prefix, type Lang } from "./climate";
import { areaLabel } from "./areas";
import { D, LANGS, LI, type Lang as L } from "../i18n";
import type { ClubsDict, ClubText } from "../i18n/beachclubs/en";
import type { TownText } from "../data/food";
import { ALL_CLUBS, ALL_CAREAS, type Club, type Area } from "../data/beachclubs";

const mods = import.meta.glob<Record<string, ClubsDict>>("../i18n/beachclubs/[a-z][a-z].ts", { eager: true });
export const BC = {} as Record<Lang, ClubsDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) BC[code] = mod[`clubs${code[0].toUpperCase()}${code[1]}`];
}
/** Languages the section exists in (a language needs both the site and the beach clubs dictionary). */
export const CLUB_LANGS = LANGS.filter((l) => BC[l.code]).map((l) => l.code);

/** The two busiest coasts first; an area not listed here goes last. */
const AREA_ORDER = ["ayia-napa", "limassol", "larnaca", "paphos", "latchi"];
const areaRank = (slug: string) => { const i = AREA_ORDER.indexOf(slug); return i < 0 ? AREA_ORDER.length : i; };
// Nothing is published until the section exists in every site language (the 10-language rule). The dev server shows
// what is ready, so a new section can be looked at before it is translated.
const complete = (text: Partial<Record<string, unknown>>) => (import.meta.env.DEV || CLUB_LANGS.length === LANGS.length) && CLUB_LANGS.length > 0 && CLUB_LANGS.every((l) => text[l]);

/** Published areas: a complete text and at least one published club. */
export const CAREAS: Area[] = ALL_CAREAS.filter((a) => complete(a.text) && ALL_CLUBS.some((c) => c.area === a.slug && complete(c.text)))
  .sort((a, b) => areaRank(a.slug) - areaRank(b.slug) || a.name.localeCompare(b.name));
/** Published clubs, area by area (in the order of CAREAS), by name within an area. */
export const CLUBS: Club[] = ALL_CLUBS.filter((c) => complete(c.text) && CAREAS.some((a) => a.slug === c.area))
  .sort((a, b) => CAREAS.findIndex((x) => x.slug === a.area) - CAREAS.findIndex((x) => x.slug === b.area) || a.name.localeCompare(b.name));
export const inCArea = (area: string) => CLUBS.filter((c) => c.area === area);
/** Clubs on one of our beaches (by the beach page's slug), for the beach page. */
export const clubsOnBeach = (beach: string) => CLUBS.filter((c) => c.beach === beach);
/** The club with this slug in this area: a restaurant page links to the club of the same place (Nammos). */
export const clubAt = (area: string, slug: string) => CLUBS.find((c) => c.area === area && c.slug === slug);

export const clt = (c: Club, lang: Lang) => c.text[lang] as ClubText;
/** Where the club is, in this language (falls back to the English `place`), and its beach or shore: the first part. */
export const cPlace = (c: Club, lang: Lang) => clt(c, lang)?.place || c.place;
export const cBeach = (c: Club, lang: Lang) => cPlace(c, lang).split(",")[0].trim();
export const cat = (a: Area, lang: Lang) => a.text[lang] as TownText;
/** Short name of an area for tables and chips; two areas take in a second town. */
const ALSO: Record<string, string[]> = { latchi: ["polis"], "ayia-napa": ["protaras"] };
export const careaName = (a: Area, lang: Lang) => areaLabel(a, lang, ALSO[a.slug]);

/** "€30", "€3.50" or "€20 – €30" in the language's own format. */
export function euro(lang: Lang, n: number, to?: number): string {
  const f = new Intl.NumberFormat(LI[lang].locale, { style: "currency", currency: "EUR", minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  return to ? f.formatRange(n, to) : f.format(n);
}
/** The published sunbed price in a few words ("€50 – €70 for two"), without the year; "" when none is published. */
export function bedPrice(c: Club, lang: Lang): string {
  const b = c.bed, u = BC[lang].ui;
  if (!b) return "";
  if (b.free) return u.bedFree;
  if (b.eur == null) return "";
  const sum = euro(lang, b.eur, b.to);
  return b.per ? u.per[b.per](sum) : sum;
}

export type ClubPage = { kind: "index"; path: "" } | { kind: "area"; path: string; area: Area } | { kind: "c"; path: string; area: Area; c: Club };
export const CLUB_PAGES: ClubPage[] = CLUBS.length ? [
  { kind: "index", path: "" },
  ...CAREAS.flatMap((area): ClubPage[] => [
    { kind: "area", path: area.slug, area },
    ...inCArea(area.slug).map((c): ClubPage => ({ kind: "c", path: `${area.slug}/${c.slug}`, area, c })),
  ]),
] : [];
export const urlClubs = (lang: Lang, path = "") => `${prefix(lang)}/beach-clubs/${path ? `${path}/` : ""}`;
export const urlCArea = (lang: Lang, area: string) => urlClubs(lang, area);
export const urlClub = (lang: Lang, c: Club) => urlClubs(lang, `${c.area}/${c.slug}`);
/** Name of the OG image of a page (og/<lang>/<name>.png). */
export const clubOg = (p: ClubPage) => `beach-clubs-${p.kind === "index" ? "cyprus" : p.kind === "area" ? p.area.slug : `${p.area.slug}-${p.c.slug}`}`;
/** Google Maps: the place found by hand (CID), else its coordinates, else a search by name and area. */
export const clubMaps = (c: Club) => c.gmaps ? `https://www.google.com/maps?cid=${c.gmaps}`
  : c.lat != null && c.lng != null ? `https://www.google.com/maps/search/?api=1&query=${c.lat.toFixed(5)},${c.lng.toFixed(5)}`
  : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([c.name, c.town, "Cyprus"].join(", "))}`;
