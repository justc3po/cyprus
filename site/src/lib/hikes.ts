// Hikes: dictionaries, published trails, URLs. One page per language, /hiking-trails/, with every trail card in the
// HTML (robots read it all); the area and difficulty buttons only hide cards in the browser. A trail is published only
// when every language of the section has its text (the SEO check needs every hreflang).
import { prefix, latOf, lonOf, type Lang, type Place } from "./climate";
import { D, LANGS, LI, type Lang as L } from "../i18n";
import type { HikesDict, IndexV } from "../i18n/hikes/en";
import { HIKES, type Difficulty, type Hike } from "../data/hikes";
import type { Region } from "../data/places";
import { ALL_TRAIL_PAGES, type TrailPage, type TrailPageText } from "../data/trails";

const mods = import.meta.glob<Record<string, HikesDict>>("../i18n/hikes/[a-z][a-z].ts", { eager: true });
export const HK = {} as Record<Lang, HikesDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) HK[code] = mod[`hikes${code[0].toUpperCase()}${code[1]}`];
}
export const HK_LANGS = LANGS.filter((l) => HK[l.code]).map((l) => l.code);
/** Every language of the site has the section: only then is it published (complete hreflang). */
export const HIKES_ON = HK_LANGS.length === LANGS.length;

/** Mountains first (most trails), then west to east along the coast. */
export const HREGIONS: Region[] = ["troodos", "latchi", "paphos", "limassol", "nicosia", "larnaca", "ayia-napa"];
export const LEVELS: Difficulty[] = ["easy", "moderate", "hard"];
export const HIKES_PUB: Hike[] = HIKES_ON ? HIKES.filter((h) => HK_LANGS.every((l) => HK[l].hikes[h.id])) : [];
/** Open trails first (then partly closed, then closed: in winter half of Troodos is shut), popular first within each. */
const rank = (h: Hike) => (h.status.kind === "open" ? 0 : h.status.kind === "partly" ? 1 : 2) * 2 + (h.popular ? 0 : 1);
export const hikesIn = (r: Region) => HIKES_PUB.filter((h) => h.region === r).sort((a, b) => rank(a) - rank(b));
export const ht = (h: Hike, lang: Lang) => HK[lang].hikes[h.id]!;

export const urlHikes = (lang: Lang) => `${prefix(lang)}/hiking-trails/`;
/** Trails with a page of their own (data/trails/<id>.json): the longer text exists in every language of the section. */
const OWN = new Map(ALL_TRAIL_PAGES.filter((p) => (import.meta.env.DEV ? p.text.en : HK_LANGS.every((l) => p.text[l]))).map((p) => [p.id, p]));
export type HikesPage = { kind: "index"; path: "" } | { kind: "h"; path: string; h: Hike; p: TrailPage };
export const HIKES_PAGES: HikesPage[] = HIKES_PUB.length ? [{ kind: "index", path: "" }, ...HIKES_PUB.flatMap((h): HikesPage[] => { const p = OWN.get(h.id); return p ? [{ kind: "h", path: h.id, h, p }] : []; })] : [];
export const hasHikePage = (id: string) => OWN.has(id);
/** The trail's own page, or its card in the list while it has none. */
export const urlHike = (lang: Lang, id: string) => (hasHikePage(id) ? `${urlHikes(lang)}${id}/` : `${urlHikes(lang)}#${id}`);
export const tpt = (p: TrailPage, lang: Lang) => (p.text[lang] ?? p.text.en) as TrailPageText;
/** The nearest other trail starts, for the links at the foot of a trail's page. */
export const hikesNear = (h: Hike, n = 5, max = 30) => {
  const r = Math.PI / 180, d = (q: Hike) => Math.hypot((q.start.lng - h.start.lng) * r * Math.cos(((q.start.lat + h.start.lat) / 2) * r), (q.start.lat - h.start.lat) * r) * 6371;
  return HIKES_PUB.filter((q) => q.id !== h.id).map((q) => ({ q, d: d(q) })).filter((x) => x.d <= max).sort((a, b) => a.d - b.d).slice(0, n);
};
/** Google Maps at the start of the trail. */
export const hikeMaps = (h: Hike) => `https://www.google.com/maps/search/?api=1&query=${h.start.lat.toFixed(5)},${h.start.lng.toFixed(5)}`;
export const indexV = (lang: Lang): IndexV => ({ n: new Intl.NumberFormat(LI[lang].locale).format(HIKES_PUB.length) });
/** "1.5" / "1,5" with the language's decimal mark. */
export const num = (v: number, lang: Lang, d = 1) => new Intl.NumberFormat(LI[lang].locale, { maximumFractionDigits: d }).format(v);
/** Walking time in hours, halves rounded: [45, 60] → "0.75–1". */
export const hours = (m: [number, number], lang: Lang): [string, string] => [num(Math.round((m[0] / 60) * 4) / 4, lang, 2), num(Math.round((m[1] / 60) * 4) / 4, lang, 2)];
/** A date as the language writes it, "17 Dec 2026". */
export const day = (iso: string, lang: Lang) => new Intl.DateTimeFormat(LI[lang].locale, { day: "numeric", month: "short", year: "numeric" }).format(new Date(`${iso}T12:00:00Z`));

/** The area whose nearest trail start is within `max` km of a weather place, for the links between sections. */
export function hikeRegionNear(p: Place, max = 20): Region | undefined {
  const r = Math.PI / 180, la = latOf(p), lo = lonOf(p);
  let best: Hike | undefined, bd = Infinity;
  for (const h of HIKES_PUB) {
    const d = Math.hypot((h.start.lng - lo) * r * Math.cos(((la + h.start.lat) / 2) * r), (h.start.lat - la) * r) * 6371;
    if (d < bd) { bd = d; best = h; }
  }
  return best && bd <= max ? best.region : undefined;
}
