// Languages of the site. The order in langs.json is the order of the language menu; English is the default (x-default,
// no URL prefix), every other language lives under /<code>/. A language is live once its dictionary file <code>.ts exists.
// LANGS=en,ru in the environment limits a build to those languages (quicker local builds).
import type { Dict } from "./en";
import langs from "./langs.json";

export type Lang = "en" | "el" | "ru" | "he" | "pl" | "de" | "sv" | "ro" | "fr" | "hu";
export interface LangInfo { code: Lang; label: string; name: string; dir: "ltr" | "rtl"; locale: string; og: string; dec: string }

const mods = import.meta.glob<Record<string, Dict>>("./[a-z][a-z].ts", { eager: true });
const only = (typeof process !== "undefined" && process.env.LANGS ? process.env.LANGS.split(",") : null);
/** Dictionary per language. */
export const D = {} as Record<Lang, Dict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.slice(2, 4) as Lang;
  if (mod[code] && (!only || only.includes(code) || code === "en")) D[code] = mod[code];
}
export const LANGS = (langs as LangInfo[]).filter((l) => D[l.code]);
export const LI = Object.fromEntries(LANGS.map((l) => [l.code, l])) as Record<Lang, LangInfo>;
/** The same thing for every live language: `alts((l) => urlPlace(l, p))`. */
export const alts = <T>(f: (l: Lang) => T) => Object.fromEntries(LANGS.map((l) => [l.code, f(l.code)])) as Record<Lang, T>;

/** Extra place names per language (slug → name), e.g. names/he.json; the dictionary's own names.places win. */
const nameFiles = import.meta.glob<Record<string, string>>("./names/*.json", { eager: true, import: "default" });
export const PLACE_NAMES = {} as Record<Lang, Record<string, string>>;
for (const [path, m] of Object.entries(nameFiles)) PLACE_NAMES[path.slice(8, 10) as Lang] = m;

export type { Dict };
