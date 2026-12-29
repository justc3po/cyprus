// Clubs and parties: dictionaries, pages and URLs. Facts and texts: src/data/night/ (see data/night.ts).
// URLs: /nightclubs/ (every place as a card with filters, a table, general questions) and /nightclubs/<slug>/ (one
// place). One flat list: areas are filters, then the music and the season. As on the other sections, a language
// exists once its dictionary (i18n/night/<lang>.ts) does, and a page is published only when it has a text in every one.
import { prefix, type Lang, type Place } from "./climate";
import { D, LANGS, LI, type Lang as L } from "../i18n";
import type { NightDict, NightText } from "../i18n/night/en";
import { ALL_VENUES, type Venue, type NightArea, type NightMusic, type NightKind, type Slot } from "../data/night";
import { regionNear } from "./places";
import { CLUBS, urlClub } from "./beachclubs";
import { RESTAURANTS, urlR } from "./food";

const mods = import.meta.glob<Record<string, NightDict>>("../i18n/night/[a-z][a-z].ts", { eager: true });
export const NT = {} as Record<Lang, NightDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) NT[code] = mod[`night${code[0].toUpperCase()}${code[1]}`];
}
/** Languages the section exists in (a language needs both the site and the night dictionary). */
export const NIGHT_LANGS = LANGS.filter((l) => NT[l.code]).map((l) => l.code);
const complete = (text: Partial<Record<string, unknown>>) => (import.meta.env.DEV || NIGHT_LANGS.length === LANGS.length) && NIGHT_LANGS.length > 0 && NIGHT_LANGS.every((l) => text[l]);

export const NIGHT_AREAS: NightArea[] = ["ayia-napa", "limassol", "nicosia", "larnaca", "paphos"];
export const NIGHT_MUSIC: NightMusic[] = ["house", "techno", "rnb", "commercial", "greek", "live"];
/** order inside an area: clubs first, then open-air venues, party beach clubs, electronic bars and live-music clubs */
const KIND_ORDER: NightKind[] = ["club", "openair", "beach", "electronic", "live"];
export const VENUES: Venue[] = ALL_VENUES.filter((v) => complete(v.text)).sort((a, b) => NIGHT_AREAS.indexOf(a.area) - NIGHT_AREAS.indexOf(b.area) || KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind) || a.name.localeCompare(b.name));
export const VENUE = new Map(VENUES.map((v) => [v.slug, v]));
export const inNightArea = (a: NightArea) => VENUES.filter((v) => v.area === a);
export const nt = (v: Venue, lang: Lang) => v.text[lang] as NightText;

export type NightPage = { kind: "index"; path: "" } | { kind: "v"; path: string; v: Venue };
export const NIGHT_PAGES: NightPage[] = VENUES.length ? [{ kind: "index", path: "" }, ...VENUES.filter((v) => !v.page).map((v): NightPage => ({ kind: "v", path: v.slug, v }))] : [];
export const urlNight = (lang: Lang, path = "") => `${prefix(lang)}/nightclubs/${path ? `${path}/` : ""}`;
/** the place's page: its own here, or its page in another section (`page`) */
export const urlVenue = (lang: Lang, v: Venue) => {
  if (v.page?.kind === "club") { const c = CLUBS.find((q) => `${q.area}/${q.slug}` === v.page!.path); if (c) return urlClub(lang, c); }
  if (v.page?.kind === "food") { const r = RESTAURANTS.find((q) => `${q.town}/${q.slug}` === v.page!.path); if (r) return urlR(lang, r); }
  return urlNight(lang, v.slug);
};
/** the cover key of a place: its own, or the one of its page in another section */
export const venueCover = (v: Venue): [string, string, string] => (v.page ? [v.page.kind === "club" ? "beachclubs" : "restaurants", ...(v.page.path.split("/") as [string, string])] : ["night", "night", v.slug]);
/** places with a page of their own in this section */
export const OWN = VENUES.filter((v) => !v.page);
/** Google Maps: the place itself by its id, or a search for its name and street (several have only approximate coordinates) */
export const venueMaps = (v: Venue) => (v.gmaps ? `https://www.google.com/maps?cid=${v.gmaps}` : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${v.name}, ${v.street}`)}`);
/** The area a weather place is in, when it has places. */
export const nightAreaNear = (p: Place): NightArea | undefined => { const r = regionNear(p); return NIGHT_AREAS.find((a) => a === r && inNightArea(a).length); };

// Hours are kept as data and written out in the language's own way: "Fri–Sat 23:00–05:00".
const time = (hm: string, lang: Lang) => { const [h, m] = hm.split(":"); return lang === "fr" ? `${+h} h${m === "00" ? "" : ` ${m}`}` : lang === "sv" ? `${h}.${m}` : hm; };
export const range = (t: [string, string], lang: Lang) => { const s = `${time(t[0], lang)}–${time(t[1], lang)}`; return lang === "he" ? `\u2066${s}\u2069` : s; };
const cap = (s: string) => s.charAt(0).toLocaleUpperCase() + s.slice(1);
const dayName = (d: number, lang: Lang) => new Intl.DateTimeFormat(LI[lang].locale, { weekday: "short", timeZone: "UTC" }).format(new Date(Date.UTC(2026, 5, d))).replace(/^יום /, "").replace(/\.$/, "");
const monthName = (m: number, lang: Lang) => new Intl.DateTimeFormat(LI[lang].locale, { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2026, m - 1, 15)));
export const months = (m: [number, number], lang: Lang) => `${monthName(m[0], lang)} – ${monthName(m[1], lang)}`;
const days = (d: [number, number][], lang: Lang) => d.map(([a, b]) => (a === b ? dayName(a, lang) : `${dayName(a, lang)}–${dayName(b, lang)}`)).join(", ");
/** One line per slot, as in the facts box and the table. */
export const hoursOf = (v: Venue, lang: Lang): string[] => v.hours.map((s: Slot) => {
  const u = NT[lang].ui, sep = lang === "fr" ? "\u202f: " : ": ", when = s.d ? days(s.d, lang) : u.daily, what = s.m ? cap(months(s.m, lang)) + sep : "";
  return cap(`${what}${when} ${range(s.t, lang)}`);
});
/** Opening hours for the structured data, only for places that are open all year. */
export const openingLd = (v: Venue) => (v.season !== "year" || !v.hours.length ? {} : { openingHoursSpecification: v.hours.filter((s) => !s.m).map((s) => ({
  "@type": "OpeningHoursSpecification", opens: s.t[0], closes: s.t[1],
  dayOfWeek: (s.d ?? [[1, 7]]).flatMap(([a, z]) => { const out: number[] = []; for (let i = a; ; i = (i % 7) + 1) { out.push(i); if (i === z) break; } return out; }).map((i) => ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][i - 1]),
})) });
