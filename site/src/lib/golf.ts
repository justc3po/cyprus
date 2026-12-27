// Golf: dictionaries, pages and URLs. Facts and texts: src/data/golf/ (see data/golf.ts).
// URLs: /golf/ (every place as a card, two tables, general questions), /golf/how-to-play/ (what one needs to play),
// /golf/<slug>/ (one place). There are only a few of them, so no area pages. As on the other list sections, a language
// exists once its dictionary (i18n/golf/<lang>.ts) does, and a page is published only when it has a text in every one.
import { prefix, type Lang } from "./climate";
import { D, LANGS, type Lang as L } from "../i18n";
import type { GolfDict, GolfText } from "../i18n/golf/en";
import { ALL_GOLF, type Club } from "../data/golf";

const mods = import.meta.glob<Record<string, GolfDict>>("../i18n/golf/[a-z][a-z].ts", { eager: true });
export const GO = {} as Record<Lang, GolfDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) GO[code] = mod[`golf${code[0].toUpperCase()}${code[1]}`];
}
/** Languages the section exists in (a language needs both the site and the golf dictionary). */
export const GOLF_LANGS = LANGS.filter((l) => GO[l.code]).map((l) => l.code);
// Nothing is published until the section exists in every site language (the 10-language rule). The dev server shows
// what is ready, so a new section can be looked at before it is translated.
const complete = (text: Partial<Record<string, unknown>>) => (import.meta.env.DEV || GOLF_LANGS.length === LANGS.length) && GOLF_LANGS.length > 0 && GOLF_LANGS.every((l) => text[l]);

const ORDER = ["aphrodite-hills", "elea-golf-club", "minthis-golf-club", "secret-valley", "limassol-greens", "vikla-golf", "the-range-cap-st-georges", "marios-golf-park", "swing-limassol", "the-clubhouse-larnaca"];
const rank = (c: Club) => { const i = ORDER.indexOf(c.slug); return i < 0 ? ORDER.length : i; };
export const CLUBS: Club[] = ALL_GOLF.filter((c) => complete(c.text)).sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
export const COURSES = CLUBS.filter((c) => c.kind === "course");
export const PRACTICE = CLUBS.filter((c) => c.kind === "practice");
export const gt = (c: Club, lang: Lang) => c.text[lang] as GolfText;
/** Where it is, in this language (falls back to the English `place`): the whole line, and its first part. */
export const gPlace = (c: Club, lang: Lang) => gt(c, lang)?.place || c.place;
export const gShort = (c: Club, lang: Lang) => gPlace(c, lang).split(",")[0].trim();

export type GolfPage = { kind: "index"; path: "" } | { kind: "guide"; path: "how-to-play" } | { kind: "c"; path: string; c: Club };
export const GOLF_PAGES: GolfPage[] = CLUBS.length ? [{ kind: "index", path: "" }, { kind: "guide", path: "how-to-play" }, ...CLUBS.map((c): GolfPage => ({ kind: "c", path: c.slug, c }))] : [];
export const urlGolf = (lang: Lang, path = "") => `${prefix(lang)}/golf/${path ? `${path}/` : ""}`;
export const urlGolfClub = (lang: Lang, c: Club) => urlGolf(lang, c.slug);
export const urlHowTo = (lang: Lang) => urlGolf(lang, "how-to-play");
/** Name of the OG image of a page (og/<lang>/<name>.png). */
export const golfOg = (p: GolfPage) => `golf-${p.kind === "index" ? "cyprus" : p.kind === "guide" ? "how-to-play" : p.c.slug}`;
export const golfMaps = (c: Club) => c.gmaps ? `https://www.google.com/maps?cid=${c.gmaps}` : `https://www.google.com/maps/search/?api=1&query=${c.lat.toFixed(5)},${c.lng.toFixed(5)}`;
