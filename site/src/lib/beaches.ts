// Beaches: dictionaries, areas, pages and URLs. Facts and texts: src/data/beaches/ (see data/beaches.ts).
// URLs: /beaches/ (every beach, with area buttons, and the table), /beaches/<area>/ (area page), /beaches/<area>/<slug>/ (one
// beach). As on the spa pages, a language exists once its dictionary (i18n/beaches/<lang>.ts) does, and a page is
// published only when it has a text in every such language, so a half-translated page never reaches the site.
import { prefix, type Lang } from "./climate";
import { areaLabel } from "./areas";
import { D, LANGS, type Lang as L } from "../i18n";
import type { BeachesDict, BeachText } from "../i18n/beaches/en";
import type { TownText } from "../data/food";
import { ALL_BEACHES, ALL_BAREAS, type Beach, type Area } from "../data/beaches";

const mods = import.meta.glob<Record<string, BeachesDict>>("../i18n/beaches/[a-z][a-z].ts", { eager: true });
export const BE = {} as Record<Lang, BeachesDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) BE[code] = mod[`beaches${code[0].toUpperCase()}${code[1]}`];
}
/** Languages the section exists in (a language needs both the site and the beaches dictionary). */
export const BEACH_LANGS = LANGS.filter((l) => BE[l.code]).map((l) => l.code);

/** West to east along the coast; an area not listed here goes last. */
const AREA_ORDER = ["latchi", "paphos", "limassol", "larnaca", "ayia-napa"];
const areaRank = (slug: string) => { const i = AREA_ORDER.indexOf(slug); return i < 0 ? AREA_ORDER.length : i; };
// Nothing is published until the section exists in every site language (the 10-language rule).
const complete = (text: Partial<Record<string, unknown>>) => BEACH_LANGS.length === LANGS.length && BEACH_LANGS.every((l) => text[l]);

/** Published areas: a complete text and at least one published beach. */
export const BAREAS: Area[] = ALL_BAREAS.filter((a) => complete(a.text) && ALL_BEACHES.some((b) => b.area === a.slug && complete(b.text)))
  .sort((a, b) => areaRank(a.slug) - areaRank(b.slug) || a.name.localeCompare(b.name));
/** Published beaches, area by area (in the order of BAREAS), by name within an area. */
export const BEACHES: Beach[] = ALL_BEACHES.filter((b) => complete(b.text) && BAREAS.some((a) => a.slug === b.area))
  .sort((a, b) => BAREAS.findIndex((x) => x.slug === a.area) - BAREAS.findIndex((x) => x.slug === b.area) || a.name.localeCompare(b.name));
export const inBArea = (area: string) => BEACHES.filter((b) => b.area === area);
export const BAREA = new Map(BAREAS.map((a) => [a.slug, a]));

export const bet = (b: Beach, lang: Lang) => b.text[lang] as BeachText;
/** Where the beach is, in this language (falls back to the English `place`). */
export const bPlace = (b: Beach, lang: Lang) => bet(b, lang)?.place || b.place;
export const bat = (a: Area, lang: Lang) => a.text[lang] as TownText;
/** Short name of an area for tables and chips; two areas take in a second town. */
const ALSO: Record<string, string[]> = { latchi: ["polis"], "ayia-napa": ["protaras"] };
export const bareaName = (a: Area, lang: Lang) => areaLabel(a, lang, ALSO[a.slug]);

export type BeachPage = { kind: "index"; path: "" } | { kind: "area"; path: string; area: Area } | { kind: "b"; path: string; area: Area; b: Beach };
export const BEACH_PAGES: BeachPage[] = BEACHES.length ? [
  { kind: "index", path: "" },
  ...BAREAS.flatMap((area): BeachPage[] => [
    { kind: "area", path: area.slug, area },
    ...inBArea(area.slug).map((b): BeachPage => ({ kind: "b", path: `${area.slug}/${b.slug}`, area, b })),
  ]),
] : [];
export const urlBeaches = (lang: Lang, path = "") => `${prefix(lang)}/beaches/${path ? `${path}/` : ""}`;
export const urlBArea = (lang: Lang, area: string) => urlBeaches(lang, area);
export const urlBeach = (lang: Lang, b: Beach) => urlBeaches(lang, `${b.area}/${b.slug}`);
/** Name of the OG image of a page (og/<lang>/<name>.png). */
export const beachOg = (p: BeachPage) => `beaches-${p.kind === "index" ? "cyprus" : p.kind === "area" ? p.area.slug : `${p.area.slug}-${p.b.slug}`}`;
/** Google Maps at the middle of the beach. */
export const beachMaps = (b: Beach) => `https://www.google.com/maps/search/?api=1&query=${b.lat.toFixed(5)},${b.lng.toFixed(5)}`;
