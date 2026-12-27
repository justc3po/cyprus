// Hotel day passes: dictionaries, hotels, pages and URLs. Facts and texts: src/data/daypass/ (see data/daypass.ts).
// URLs: /hotel-day-pass/ (all hotels with prices) and /hotel-day-pass/<slug>/ (one hotel). A hotel is published only
// when it has a text in every language of the section (the SEO check needs every hreflang).
import { prefix, BY_SLUG, nm, type Lang } from "./climate";
import { D, LANGS, LI, type Lang as L } from "../i18n";
import type { DaypassDict, HotelText, IndexV } from "../i18n/daypass/en";
import { ALL_HOTELS, type Hotel } from "../data/daypass";

const mods = import.meta.glob<Record<string, DaypassDict>>("../i18n/daypass/[a-z][a-z].ts", { eager: true });
export const DP = {} as Record<Lang, DaypassDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) DP[code] = mod[`daypass${code[0].toUpperCase()}${code[1]}`];
}
export const DP_LANGS = LANGS.filter((l) => DP[l.code]).map((l) => l.code);
const complete = (text: Partial<Record<string, unknown>>) => DP_LANGS.length > 0 && DP_LANGS.every((l) => text[l]);

/** Towns, west to east as a visitor meets them along the south coast, then Nicosia. */
export const DP_TOWNS = ["paphos", "neo-chorio-polis", "pissouri", "limassol", "pano-platres", "larnaca", "mazotos", "pano-lefkara", "ayia-napa", "protaras", "nicosia"];
/** Price per adult, for sorting only: half of a price for two, and last when there is none. */
const perHead = (h: Hotel) => h.price.adult ?? (h.price.pair != null ? h.price.pair / 2 : 1e9);
/** Published hotels: by town, then by adult price (hotels without a price last). */
export const HOTELS: Hotel[] = ALL_HOTELS.filter((h) => complete(h.text))
  .sort((a, b) => DP_TOWNS.indexOf(a.town) - DP_TOWNS.indexOf(b.town) || perHead(a) - perHead(b) || a.name.localeCompare(b.name));
export const inDpTown = (town: string) => HOTELS.filter((h) => h.town === town);
export const ht = (h: Hotel, lang: Lang) => h.text[lang] as HotelText;
export const townName = (slug: string, lang: Lang) => { const p = BY_SLUG.get(slug); return p ? nm(p, lang) : slug; };

export type DaypassPage = { kind: "index"; path: "" } | { kind: "h"; path: string; h: Hotel };
export const DP_PAGES: DaypassPage[] = HOTELS.length ? [{ kind: "index", path: "" }, ...HOTELS.map((h): DaypassPage => ({ kind: "h", path: h.slug, h }))] : [];
export const urlDp = (lang: Lang, path = "") => `${prefix(lang)}/hotel-day-pass/${path ? `${path}/` : ""}`;
export const urlHotel = (lang: Lang, h: Hotel) => urlDp(lang, h.slug);
export const hotelMaps = (h: Hotel) => h.gmaps ? `https://www.google.com/maps?cid=${h.gmaps}` : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${h.name}, ${townName(h.town, "en")}, Cyprus`)}`;

/** €95 in the language's format. */
export const eur = (v: number, lang: Lang) => new Intl.NumberFormat(LI[lang].locale, { style: "currency", currency: "EUR", maximumFractionDigits: v % 1 ? 2 : 0 }).format(v);
/** The price as a short label: "Adults €20, children €10", "€120 for two" or "On request". */
export function priceLabel(h: Hotel, lang: Lang): string {
  const u = DP[lang].ui, { adult, child, pair } = h.price;
  if (pair != null) return u.pair(eur(pair, lang));
  if (h.price.session != null) return u.session(eur(h.price.session, lang));
  if (adult == null) return DP[lang].index.onRequest;
  return u.adult(eur(adult, lang)) + (child != null ? `, ${u.child(eur(child, lang))}` : "");
}
const monthOf = (iso: string, lang: Lang) => new Intl.DateTimeFormat(LI[lang].locale, { month: "long", year: "numeric" }).format(new Date(`${iso.slice(0, 7)}-01`));

/** Figures for the front page texts. */
export function indexVals(lang: Lang): IndexV {
  const priced = HOTELS.filter((h) => h.price.adult != null).sort((a, b) => a.price.adult! - b.price.adult!);
  const list = (xs: string[]) => new Intl.ListFormat(LI[lang].locale, { type: "conjunction" }).format(xs);
  const a = priced.map((h) => h.price.adult!);
  const med = a.length ? (a.length % 2 ? a[(a.length - 1) / 2] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2) : 0;
  const lab = (h: Hotel) => `${h.name} (${eur(h.price.adult!, lang)})`;
  const months = HOTELS.map((h) => h.price.checked).sort();
  return {
    month: monthOf(months[months.length - 1] ?? "2026-12", lang),
    cheapest: priced.length ? lab(priced[0]) : "—",
    dearest: priced.length ? lab(priced[priced.length - 1]) : "—",
    allInclusive: list(HOTELS.filter((h) => h.allInclusive).map((h) => h.name)),
    adultsOnly: list(HOTELS.filter((h) => h.adultsOnly).map((h) => h.name)),
    median: eur(med, lang),
    fromSite: list(HOTELS.filter((h) => h.price.from === "site").map((h) => h.name)),
  };
}
export const priceMonth = (h: Hotel, lang: Lang) => monthOf(h.price.checked, lang);
