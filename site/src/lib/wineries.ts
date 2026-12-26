// Wineries: dictionaries, wine areas, pages and URLs. Facts and texts: src/data/wineries/ (see data/wineries.ts).
// URLs: /wineries/ (areas and the table of every winery), /wineries/<area>/ (area page), /wineries/<area>/<slug>/
// (one winery). As on the spa pages, a language exists once its dictionary (i18n/wineries/<lang>.ts) does, and a page
// is published only when it has a text in every such language, so a half-translated page never reaches the site.
import { prefix, BY_SLUG, nm, type Lang } from "./climate";
import { D, LANGS, type Lang as L } from "../i18n";
import type { WineriesDict, WineryText } from "../i18n/wineries/en";
import type { TownText } from "../data/food";
import { ALL_WINERIES, ALL_WAREAS, type Winery, type Area } from "../data/wineries";

const mods = import.meta.glob<Record<string, WineriesDict>>("../i18n/wineries/[a-z][a-z].ts", { eager: true });
export const WI = {} as Record<Lang, WineriesDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) WI[code] = mod[`wineries${code[0].toUpperCase()}${code[1]}`];
}
/** Languages the section exists in (a language needs both the site and the wineries dictionary). */
export const WINERY_LANGS = LANGS.filter((l) => WI[l.code]).map((l) => l.code);

/** The Limassol wine villages first (most wineries), then the hills around them; an area not listed here goes last. */
const AREA_ORDER = ["limassol", "troodos", "paphos", "larnaca"];
const areaRank = (slug: string) => { const i = AREA_ORDER.indexOf(slug); return i < 0 ? AREA_ORDER.length : i; };
// Nothing is published until the section exists in every site language (the 10-language rule).
const complete = (text: Partial<Record<string, unknown>>) => WINERY_LANGS.length === LANGS.length && WINERY_LANGS.every((l) => text[l]);

/** Published wine areas: a complete text and at least one published winery. */
export const WAREAS: Area[] = ALL_WAREAS.filter((a) => complete(a.text) && ALL_WINERIES.some((w) => w.area === a.slug && complete(w.text)))
  .sort((a, b) => areaRank(a.slug) - areaRank(b.slug) || a.name.localeCompare(b.name));
/** Published wineries, area by area (in the order of WAREAS), by name within an area. */
export const WINERIES: Winery[] = ALL_WINERIES.filter((w) => complete(w.text) && WAREAS.some((a) => a.slug === w.area))
  .sort((a, b) => WAREAS.findIndex((x) => x.slug === a.area) - WAREAS.findIndex((x) => x.slug === b.area) || a.name.localeCompare(b.name));
export const inWArea = (area: string) => WINERIES.filter((w) => w.area === area);
export const WAREA = new Map(WAREAS.map((a) => [a.slug, a]));

export const wit = (w: Winery, lang: Lang) => w.text[lang] as WineryText;
/** Where the winery is, in this language (falls back to the English `place`), and its village: the first part. */
export const wPlace = (w: Winery, lang: Lang) => wit(w, lang)?.place || w.place;
export const wVillage = (w: Winery, lang: Lang) => wPlace(w, lang).split(",")[0].trim();
export const wat = (a: Area, lang: Lang) => a.text[lang] as TownText;
/** Short name of a wine area for chips: its weather town as the site writes it in the language, else its name. */
export const wareaName = (a: Area, lang: Lang) => { const p = a.weather ? BY_SLUG.get(a.weather) : undefined; return p ? nm(p, lang) : a.name; };
/** The winery's village: the first part of `place` ("Kyperounta, Pitsilia, …" → "Kyperounta"). */
export const village = (w: Winery) => w.place.split(",")[0].trim();

export type WineryPage = { kind: "index"; path: "" } | { kind: "area"; path: string; area: Area } | { kind: "w"; path: string; area: Area; w: Winery };
export const WINERY_PAGES: WineryPage[] = WINERIES.length ? [
  { kind: "index", path: "" },
  ...WAREAS.flatMap((area): WineryPage[] => [
    { kind: "area", path: area.slug, area },
    ...inWArea(area.slug).map((w): WineryPage => ({ kind: "w", path: `${area.slug}/${w.slug}`, area, w })),
  ]),
] : [];
export const urlWineries = (lang: Lang, path = "") => `${prefix(lang)}/wineries/${path ? `${path}/` : ""}`;
export const urlWArea = (lang: Lang, area: string) => urlWineries(lang, area);
export const urlWinery = (lang: Lang, w: Winery) => urlWineries(lang, `${w.area}/${w.slug}`);
/** Name of the OG image of a page (og/<lang>/<name>.png). */
export const wineryOg = (p: WineryPage) => `wineries-${p.kind === "index" ? "cyprus" : p.kind === "area" ? p.area.slug : `${p.area.slug}-${p.w.slug}`}`;
/** Google Maps: the place found by hand (CID), else the winery's coordinates, else a search by name and village. */
export const wineryMaps = (w: Winery) => w.gmaps ? `https://www.google.com/maps?cid=${w.gmaps}`
  : w.lat != null && w.lng != null ? `https://www.google.com/maps/search/?api=1&query=${w.lat.toFixed(5)},${w.lng.toFixed(5)}`
  : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([w.name, village(w), "Cyprus"].join(", "))}`;
