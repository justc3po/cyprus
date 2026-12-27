// Diving: dictionaries, pages and URLs. Facts and texts: src/data/diving/ (see data/diving.ts).
// URLs: /diving/ (every site as a card with filters, a table, the dive centres, general questions),
// /diving/how-to-dive/ (what one needs, the rules, prices), /diving/<slug>/ (one site). One flat list: areas, kinds and
// levels are filters. As on the other sections, a language exists once its dictionary (i18n/diving/<lang>.ts) does, and
// a page is published only when it has a text in every one.
import { prefix, type Lang } from "./climate";
import { D, LANGS, type Lang as L } from "../i18n";
import type { DiveDict, DiveText } from "../i18n/diving/en";
import { ALL_SITES, type Centre, type DiveArea, type DiveKind, type DiveLevel, type Site } from "../data/diving";
import type { Source } from "../data/guides";
import data from "../data/divecentres.json";
import { hasPage, regionNear, spotMaps, urlSpot, SPOTS_PUB } from "./places";
import type { Place } from "./climate";

const mods = import.meta.glob<Record<string, DiveDict>>("../i18n/diving/[a-z][a-z].ts", { eager: true });
export const DV = {} as Record<Lang, DiveDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) DV[code] = mod[`diving${code[0].toUpperCase()}${code[1]}`];
}
/** Languages the section exists in (a language needs both the site and the diving dictionary). */
export const DIVE_LANGS = LANGS.filter((l) => DV[l.code]).map((l) => l.code);
// Nothing is published until the section exists in every site language (the 10-language rule); the dev server shows
// what is ready.
const complete = (text: Partial<Record<string, unknown>>) => (import.meta.env.DEV || DIVE_LANGS.length === LANGS.length) && DIVE_LANGS.length > 0 && DIVE_LANGS.every((l) => text[l]);

/** Areas by how much there is to dive, the east first; inside an area the best-known sites first (ORDER). */
export const DIVE_AREAS: DiveArea[] = ["ayia-napa", "larnaca", "limassol", "paphos", "latchi"];
export const DIVE_KINDS: DiveKind[] = ["wreck", "reef", "cave", "museum"];
export const DIVE_LEVELS: DiveLevel[] = ["try", "open-water", "advanced", "expert"];
const ORDER = (data as { order?: string[] }).order ?? [];
const rank = (s: Site) => { const i = ORDER.indexOf(s.slug); return i < 0 ? ORDER.length : i; };
export const SITES: Site[] = ALL_SITES.filter((s) => complete(s.text)).sort((a, b) => DIVE_AREAS.indexOf(a.area) - DIVE_AREAS.indexOf(b.area) || rank(a) - rank(b) || a.name.localeCompare(b.name));
export const inDiveArea = (a: DiveArea) => SITES.filter((s) => s.area === a);
export const CENTRES = data.centres as unknown as Centre[];
export const DIVE_GUIDE = { checked: data.checked, sources: data.sources as unknown as Source[] };
export const vt = (s: Site, lang: Lang) => s.text[lang] as DiveText;
export const levelName = (s: Site, lang: Lang) => (s.level === "mask" ? DV[lang].ui.snorkelChip : DV[lang].ui.levels[s.level]);
export const siteName = (s: Site, lang: Lang) => vt(s, lang)?.name || s.name;

export type DivePage = { kind: "index"; path: "" } | { kind: "guide"; path: "how-to-dive" } | { kind: "s"; path: string; s: Site };
export const DIVE_PAGES: DivePage[] = SITES.length ? [{ kind: "index", path: "" }, { kind: "guide", path: "how-to-dive" }, ...SITES.filter((s) => !s.link).map((s): DivePage => ({ kind: "s", path: s.slug, s }))] : [];
export const urlDiving = (lang: Lang, path = "") => `${prefix(lang)}/diving/${path ? `${path}/` : ""}`;
export const urlSite = (lang: Lang, s: Site) => (s.link ? urlSpot(lang, s.link) : urlDiving(lang, s.slug));
/** The card in the places to visit whose page a site shares. */
export const spotOf = (s: Site) => (s.link && hasPage(s.link) ? SPOTS_PUB.find((q) => q.id === s.link) : undefined);
export const urlDiveGuide = (lang: Lang) => urlDiving(lang, "how-to-dive");
/** Name of the OG image of a page (og/<lang>/<name>.png). */
export const diveOg = (p: DivePage) => `diving-${p.kind === "index" ? "cyprus" : p.path}`;
const maps = (x: { gmaps?: string; lat: number; lng: number }) => (x.gmaps ? `https://www.google.com/maps?cid=${x.gmaps}` : `https://www.google.com/maps/search/?api=1&query=${x.lat.toFixed(5)},${x.lng.toFixed(5)}`);
export const siteMaps = (s: Site) => { const q = spotOf(s); return q ? spotMaps(q) : maps(s); };
export const centreMaps = (c: Centre) => maps(c);
/** The dive area a weather place is in, when it has sites. */
export const diveAreaNear = (p: Place): DiveArea | undefined => { const r = regionNear(p); return DIVE_AREAS.find((a) => a === r && inDiveArea(a).length); };
