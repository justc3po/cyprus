// Spas, hammams, banyas and saunas: dictionaries, towns, pages and URLs. Facts and texts: src/data/spa/ (see data/spa.ts).
// URLs: /spa/ (every place, with town buttons), /spa/<town>/ (town page), /spa/<town>/<slug>/ (one place). A page is published only when it
// has a text in every language of the section, so a half-translated page never reaches the site.
import { prefix, type Lang } from "./climate";
import { D, LANGS, type Lang as L } from "../i18n";
import type { SpaDict, SpaText } from "../i18n/spa/en";
import type { TownText } from "../data/food";
import { ALL_SPAS, ALL_STOWNS, SPA_KINDS, type Spa, type Town } from "../data/spa";

const mods = import.meta.glob<Record<string, SpaDict>>("../i18n/spa/[a-z][a-z].ts", { eager: true });
export const SP = {} as Record<Lang, SpaDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) SP[code] = mod[`spa${code[0].toUpperCase()}${code[1]}`];
}
/** Languages the section exists in (a language needs both the site and the spa dictionary). */
export const SPA_LANGS = LANGS.filter((l) => SP[l.code]).map((l) => l.code);

const TOWN_ORDER = ["limassol", "paphos", "larnaca", "nicosia", "ayia-napa", "latchi", "troodos"];
const complete = (text: Partial<Record<string, unknown>>) => SPA_LANGS.length > 0 && SPA_LANGS.every((l) => text[l]);
const kindRank = (s: Spa) => Math.min(...s.kinds.map((k) => SPA_KINDS.indexOf(k)));

/** Published places, by town: hammams and banyas first, then saunas, then spas; by name within a kind. */
export const SPAS: Spa[] = ALL_SPAS.filter((s) => complete(s.text))
  .sort((a, b) => kindRank(a) - kindRank(b) || a.name.localeCompare(b.name));
export const STOWNS: Town[] = ALL_STOWNS.filter((t) => complete(t.text) && SPAS.some((s) => s.town === t.slug))
  .sort((a, b) => TOWN_ORDER.indexOf(a.slug) - TOWN_ORDER.indexOf(b.slug));
export const inSTown = (town: string) => SPAS.filter((s) => s.town === town);

export const st = (s: Spa, lang: Lang) => s.text[lang] as SpaText;
export const stt = (t: Town, lang: Lang) => t.text[lang] as TownText;

export type SpaPage = { kind: "index"; path: "" } | { kind: "town"; path: string; town: Town } | { kind: "s"; path: string; town: Town; s: Spa };
export const SPA_PAGES: SpaPage[] = SPAS.length ? [
  { kind: "index", path: "" },
  ...STOWNS.flatMap((town): SpaPage[] => [
    { kind: "town", path: town.slug, town },
    ...inSTown(town.slug).map((s): SpaPage => ({ kind: "s", path: `${town.slug}/${s.slug}`, town, s })),
  ]),
] : [];
export const urlSpa = (lang: Lang, path = "") => `${prefix(lang)}/spa/${path ? `${path}/` : ""}`;
export const urlSTown = (lang: Lang, town: string) => urlSpa(lang, town);
export const urlS = (lang: Lang, s: Spa) => urlSpa(lang, `${s.town}/${s.slug}`);
/** Name of the OG image of a page (og/<lang>/<name>.png). */
export const spaOg = (p: SpaPage) => `spa-${p.kind === "index" ? "cyprus" : p.kind === "town" ? p.town.slug : `${p.town.slug}-${p.s.slug}`}`;
export const spaMaps = (s: Spa, town: Town) => s.gmaps ? `https://www.google.com/maps?cid=${s.gmaps}` : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([s.name, s.street || s.area?.split(",")[0], town.name].filter(Boolean).join(", "))}`;
