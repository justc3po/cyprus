// Beer bars: dictionaries, pages and URLs. Facts and texts: src/data/beer/ (see data/beer.ts).
// URLs: /beer-bars/ (every bar as a card with filters, a table, general questions) and /beer-bars/<slug>/ (one bar).
// One flat list: areas are filters, and "live sport" is the first of the filters by what one wants. As on the other
// sections, a language exists once its dictionary (i18n/beer/<lang>.ts) does, and a page is published only when it
// has a text in every one.
import { prefix, type Lang, type Place } from "./climate";
import { D, LANGS, LI, type Lang as L } from "../i18n";
import type { BeerDict, BeerText } from "../i18n/beer/en";
import { ALL_PUBS, type Pub, type BeerArea, type BeerTag, type Slot } from "../data/beer";
import { regionNear } from "./places";

const mods = import.meta.glob<Record<string, BeerDict>>("../i18n/beer/[a-z][a-z].ts", { eager: true });
export const BB = {} as Record<Lang, BeerDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) BB[code] = mod[`beer${code[0].toUpperCase()}${code[1]}`];
}
/** Languages the section exists in (a language needs both the site and the beer dictionary). */
export const BEER_LANGS = LANGS.filter((l) => BB[l.code]).map((l) => l.code);
const complete = (text: Partial<Record<string, unknown>>) => (import.meta.env.DEV || BEER_LANGS.length === LANGS.length) && BEER_LANGS.length > 0 && BEER_LANGS.every((l) => text[l]);

export const BEER_AREAS: BeerArea[] = ["nicosia", "limassol", "larnaca", "ayia-napa", "paphos"];
export const BEER_TAGS: BeerTag[] = ["food", "terrace", "music", "quiz", "games"];
/** order inside an area: breweries first, then craft-beer bars, pubs and sports bars */
const KIND_ORDER = ["brewery", "craft", "pub", "sports"];
export const PUBS: Pub[] = ALL_PUBS.filter((b) => complete(b.text)).sort((a, b) => BEER_AREAS.indexOf(a.area) - BEER_AREAS.indexOf(b.area) || KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind) || a.name.localeCompare(b.name));
export const PUB = new Map(PUBS.map((b) => [b.slug, b]));
export const inBeerArea = (a: BeerArea) => PUBS.filter((b) => b.area === a);
export const bt = (b: Pub, lang: Lang) => b.text[lang] as BeerText;

export type BeerPage = { kind: "index"; path: "" } | { kind: "b"; path: string; b: Pub };
export const BEER_PAGES: BeerPage[] = PUBS.length ? [{ kind: "index", path: "" }, ...PUBS.map((b): BeerPage => ({ kind: "b", path: b.slug, b }))] : [];
export const urlBeer = (lang: Lang, path = "") => `${prefix(lang)}/beer-bars/${path ? `${path}/` : ""}`;
export const urlPub = (lang: Lang, b: Pub) => urlBeer(lang, b.slug);
export const pubMaps = (b: Pub) => (b.gmaps ? `https://www.google.com/maps?cid=${b.gmaps}` : `https://www.google.com/maps/search/?api=1&query=${b.lat.toFixed(5)},${b.lng.toFixed(5)}`);
/** The area a weather place is in, when it has bars. */
export const beerAreaNear = (p: Place): BeerArea | undefined => { const r = regionNear(p); return BEER_AREAS.find((a) => a === r && inBeerArea(a).length); };

// Hours are kept as data and written out in the language's own way: "Mon–Thu 17:00–01:00".
const time = (hm: string, lang: Lang) => { const [h, m] = hm.split(":"); return lang === "fr" ? `${+h} h${m === "00" ? "" : ` ${m}`}` : lang === "sv" ? `${h}.${m}` : hm; };
export const range = (t: [string, string], lang: Lang) => { const s = `${time(t[0], lang)}–${time(t[1], lang)}`; return lang === "he" ? `\u2066${s}\u2069` : s; };
const cap = (s: string) => s.charAt(0).toLocaleUpperCase() + s.slice(1);
const dayName = (d: number, lang: Lang) => new Intl.DateTimeFormat(LI[lang].locale, { weekday: "short", timeZone: "UTC" }).format(new Date(Date.UTC(2026, 5, d))).replace(/^יום /, "").replace(/\.$/, "");
const monthName = (m: number, lang: Lang) => new Intl.DateTimeFormat(LI[lang].locale, { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2026, m - 1, 15)));
export const months = (m: [number, number], lang: Lang) => `${monthName(m[0], lang)} – ${monthName(m[1], lang)}`;
const days = (d: [number, number][], lang: Lang) => d.map(([a, b]) => (a === b ? dayName(a, lang) : `${dayName(a, lang)}–${dayName(b, lang)}`)).join(", ");
/** One line per slot, as in the facts box and the table. */
export const hoursOf = (b: Pub, lang: Lang): string[] => b.hours.map((s: Slot) => {
  const u = BB[lang].ui, sep = lang === "fr" ? "\u202f: " : ": ", when = s.d ? days(s.d, lang) : u.daily, what = s.k ? u.slot[s.k] + sep : s.m ? cap(months(s.m, lang)) + sep : "";
  return cap(`${what}${when} ${range(s.t, lang)}`);
});
/** Opening hours for the structured data, only for bars that are open all year. */
export const openingLd = (b: Pub) => (b.winter !== "open" || !b.hours.length ? {} : { openingHoursSpecification: b.hours.filter((s) => s.k !== "kitchen" && s.k !== "happy").map((s) => ({
  "@type": "OpeningHoursSpecification", opens: s.t[0], closes: s.t[1],
  dayOfWeek: (s.d ?? [[1, 7]]).flatMap(([a, z]) => { const out: number[] = []; for (let i = a; ; i = (i % 7) + 1) { out.push(i); if (i === z) break; } return out; }).map((i) => ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][i - 1]),
})) });
