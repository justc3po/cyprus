// Rooftop bars: dictionaries, pages and URLs. Facts and texts: src/data/rooftops/ (see data/rooftops.ts).
// URLs: /rooftop-bars/ (every bar as a card with filters, a table, general questions) and /rooftop-bars/<slug>/ (one
// bar). One flat list: areas are filters. As on the other sections, a language exists once its dictionary
// (i18n/rooftops/<lang>.ts) does, and a page is published only when it has a text in every one.
import { prefix, type Lang, type Place } from "./climate";
import { D, LANGS, LI, type Lang as L } from "../i18n";
import type { RoofDict, RoofText } from "../i18n/rooftops/en";
import { ALL_BARS, type Bar, type RoofArea, type RoofTag, type Slot } from "../data/rooftops";
import { regionNear } from "./places";

const mods = import.meta.glob<Record<string, RoofDict>>("../i18n/rooftops/[a-z][a-z].ts", { eager: true });
export const RB = {} as Record<Lang, RoofDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) RB[code] = mod[`rooftops${code[0].toUpperCase()}${code[1]}`];
}
/** Languages the section exists in (a language needs both the site and the rooftops dictionary). */
export const ROOF_LANGS = LANGS.filter((l) => RB[l.code]).map((l) => l.code);
// Nothing is published until the section exists in every site language (the 10-language rule); the dev server shows
// what is ready.
const complete = (text: Partial<Record<string, unknown>>) => (import.meta.env.DEV || ROOF_LANGS.length === LANGS.length) && ROOF_LANGS.length > 0 && ROOF_LANGS.every((l) => text[l]);

export const ROOF_AREAS: RoofArea[] = ["nicosia", "limassol", "larnaca", "ayia-napa", "paphos"];
export const ROOF_TAGS: RoofTag[] = ["dinner", "sea", "pool", "music", "shisha"];
const ORDER = ["seline", "balza", "ethers-nyx-limassol", "amara-rooftop-bar", "marina-roof-bar", "sky-bar-radisson-larnaca", "memories", "helicon", "glasshouse", "napa-view-sky-lounge", "revo", "7-skies", "panorama-asterias", "hippocampus", "ouranos-annabelle", "clouds-paphos", "neos-roof-garden"];
const rank = (b: Bar) => { const i = ORDER.indexOf(b.slug); return i < 0 ? ORDER.length : i; };
export const BARS: Bar[] = ALL_BARS.filter((b) => complete(b.text)).sort((a, b) => ROOF_AREAS.indexOf(a.area) - ROOF_AREAS.indexOf(b.area) || rank(a) - rank(b) || a.name.localeCompare(b.name));
export const BAR = new Map(BARS.map((b) => [b.slug, b]));
export const inRoofArea = (a: RoofArea) => BARS.filter((b) => b.area === a);
export const rt = (b: Bar, lang: Lang) => b.text[lang] as RoofText;

export type RoofPage = { kind: "index"; path: "" } | { kind: "b"; path: string; b: Bar };
export const ROOF_PAGES: RoofPage[] = BARS.length ? [{ kind: "index", path: "" }, ...BARS.map((b): RoofPage => ({ kind: "b", path: b.slug, b }))] : [];
export const urlRoofs = (lang: Lang, path = "") => `${prefix(lang)}/rooftop-bars/${path ? `${path}/` : ""}`;
export const urlBar = (lang: Lang, b: Bar) => urlRoofs(lang, b.slug);
/** Name of the OG image of a page (og/<lang>/<name>.png). */
export const roofOg = (p: RoofPage) => `rooftops-${p.kind === "index" ? "cyprus" : p.path}`;
export const barMaps = (b: Bar) => (b.gmaps ? `https://www.google.com/maps?cid=${b.gmaps}` : `https://www.google.com/maps/search/?api=1&query=${b.lat.toFixed(5)},${b.lng.toFixed(5)}`);
/** The area a weather place is in, when it has bars. */
export const roofAreaNear = (p: Place): RoofArea | undefined => { const r = regionNear(p); return ROOF_AREAS.find((a) => a === r && inRoofArea(a).length); };

// Hours are kept as data (data/rooftops.ts) and written out in the language's own way: "Sun–Thu 19:00–01:00".
const time = (hm: string, lang: Lang) => { const [h, m] = hm.split(":"); return lang === "fr" ? `${+h} h${m === "00" ? "" : ` ${m}`}` : lang === "sv" ? `${h}.${m}` : hm; };
export const range = (t: [string, string], lang: Lang) => { const s = `${time(t[0], lang)}–${time(t[1], lang)}`; return lang === "he" ? `\u2066${s}\u2069` : s; };
const cap = (s: string) => s.charAt(0).toLocaleUpperCase() + s.slice(1);
const dayName = (d: number, lang: Lang) => new Intl.DateTimeFormat(LI[lang].locale, { weekday: "short", timeZone: "UTC" }).format(new Date(Date.UTC(2026, 5, d))).replace(/^יום /, "").replace(/\.$/, "");
const monthName = (m: number, lang: Lang) => new Intl.DateTimeFormat(LI[lang].locale, { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2026, m - 1, 15)));
export const months = (m: [number, number], lang: Lang) => `${monthName(m[0], lang)} – ${monthName(m[1], lang)}`;
const days = (d: [number, number][], lang: Lang) => d.map(([a, b]) => (a === b ? dayName(a, lang) : `${dayName(a, lang)}–${dayName(b, lang)}`)).join(", ");
/** One line per slot, as in the facts box and the table. */
export const hoursOf = (b: Bar, lang: Lang): string[] => b.hours.map((s: Slot) => {
  const u = RB[lang].ui, sep = lang === "fr" ? "\u202f: " : ": ", when = s.d ? days(s.d, lang) : u.daily, what = s.k ? u.slot[s.k] + sep : s.m ? cap(months(s.m, lang)) + sep : "";
  return cap(`${what}${when} ${range(s.t, lang)}`);
});
/** Opening hours for the structured data, only for bars that are open all year. */
export const openingLd = (b: Bar) => (b.winter !== "open" || !b.hours.length ? {} : { openingHoursSpecification: b.hours.filter((s) => s.k !== "pool").map((s) => ({
  "@type": "OpeningHoursSpecification", opens: s.t[0], closes: s.t[1],
  dayOfWeek: (s.d ?? [[1, 7]]).flatMap(([a, z]) => { const out: number[] = []; for (let i = a; ; i = (i % 7) + 1) { out.push(i); if (i === z) break; } return out; }).map((i) => ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][i - 1]),
  ...(s.m ? { validFrom: `2026-${String(s.m[0]).padStart(2, "0")}-01`, validThrough: `${s.m[0] > s.m[1] ? 2027 : 2026}-${String(s.m[1]).padStart(2, "0")}-${[4, 6, 9, 11].includes(s.m[1]) ? 30 : 31}` } : {}),
})) });
