// Motorbike, scooter and quad rental: dictionaries, towns, pages and URLs. Facts and texts: src/data/bikes/ (see data/bikes.ts).
// URLs: /bike-and-quad-rental/ (every company, with town buttons), /bike-and-quad-rental/rules/, /bike-and-quad-rental/<town>/ (town page),
// /bike-and-quad-rental/<town>/<slug>/ (one company). A page is published only when it has a text in every language
// of the section, so a half-translated page never reaches the site (the SEO check needs every hreflang).
import { prefix, type Lang } from "./climate";
import { D, LANGS, type Lang as L } from "../i18n";
import type { BikesDict, CompanyText, RulesText } from "../i18n/bikes/en";
import { ALL_COMPANIES, ALL_BTOWNS, RULES as ALL_RULES, type Company, type Town, type TownText } from "../data/bikes";

const mods = import.meta.glob<Record<string, BikesDict>>("../i18n/bikes/[a-z][a-z].ts", { eager: true });
export const B = {} as Record<Lang, BikesDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) B[code] = mod[`bikes${code[0].toUpperCase()}${code[1]}`];
}
/** Languages the section exists in (a language needs both the site and the bikes dictionary). */
export const BIKE_LANGS = LANGS.filter((l) => B[l.code]).map((l) => l.code);

const TOWN_ORDER = ["ayia-napa", "protaras", "paphos", "limassol", "latchi"];
const complete = (text: Partial<Record<string, unknown>>) => BIKE_LANGS.length > 0 && BIKE_LANGS.every((l) => text[l]);

/** Published companies, by town, the oldest first (companies without a year at the end). */
export const COMPANIES: Company[] = ALL_COMPANIES.filter((c) => complete(c.text))
  .sort((a, b) => (a.since ?? 9999) - (b.since ?? 9999) || a.name.localeCompare(b.name));
export const BTOWNS: Town[] = ALL_BTOWNS.filter((t) => complete(t.text) && COMPANIES.some((c) => c.town === t.slug))
  .sort((a, b) => TOWN_ORDER.indexOf(a.slug) - TOWN_ORDER.indexOf(b.slug));
export const inBTown = (town: string) => COMPANIES.filter((c) => c.town === town);
export const RULES = ALL_RULES && complete(ALL_RULES.text) ? ALL_RULES : null;

export const ct = (c: Company, lang: Lang) => c.text[lang] as CompanyText;
export const bt = (t: Town, lang: Lang) => t.text[lang] as TownText;
export const rlt = (lang: Lang) => RULES!.text[lang] as RulesText;

export type BikePage = { kind: "index"; path: "" } | { kind: "rules"; path: "rules" } | { kind: "town"; path: string; town: Town } | { kind: "c"; path: string; town: Town; c: Company };
export const BIKE_PAGES: BikePage[] = COMPANIES.length ? [
  { kind: "index", path: "" },
  ...(RULES ? [{ kind: "rules", path: "rules" } as BikePage] : []),
  ...BTOWNS.flatMap((town): BikePage[] => [
    { kind: "town", path: town.slug, town },
    ...inBTown(town.slug).map((c): BikePage => ({ kind: "c", path: `${town.slug}/${c.slug}`, town, c })),
  ]),
] : [];
export const urlBikes = (lang: Lang, path = "") => `${prefix(lang)}/bike-and-quad-rental/${path ? `${path}/` : ""}`;
export const urlBTown = (lang: Lang, town: string) => urlBikes(lang, town);
export const urlC = (lang: Lang, c: Company) => urlBikes(lang, `${c.town}/${c.slug}`);
export const urlRules = (lang: Lang) => urlBikes(lang, "rules");
/** Name of the OG image of a page (og/<lang>/<name>.png). */
export const bikeOg = (p: BikePage) => `bikes-${p.kind === "index" ? "cyprus" : p.kind === "rules" ? "rules" : p.kind === "town" ? p.town.slug : `${p.town.slug}-${p.c.slug}`}`;
export const bikeMaps = (c: Company, town: Town) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${c.name}, ${c.street}, ${town.name}`)}`;
