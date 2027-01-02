// Every new article on the site gets a card in /guides/: a guide here (data/guides/) or, for an article that lives in another section, a line in EXTRAS below.
// Guides: dictionaries, pages and URLs. Texts and facts: src/data/guides/ (see data/guides.ts).
// URLs: /guides/ (the list) and /guides/<slug>/ (one article). A language exists once its dictionary
// (i18n/guides/<lang>.ts) does, and an article is published only when it has a text in every site language.
import { prefix, type Lang } from "./climate";
import { D, LANGS, type Lang as L } from "../i18n";
import type { GuidesDict, GuideText } from "../i18n/guides/en";
import { ALL_GUIDES, type Guide, type Item, type Ref, type RefKind } from "../data/guides";
import { coverOf, spotCover, hikeCover, divePic, sectionPic, type Cover } from "./covers";
import type { ImageMetadata } from "astro";
import { WINERIES, urlWinery, wineryMaps } from "./wineries";
import { HOTELS, urlHotel, hotelMaps } from "./daypass";
import { SPAS, STOWNS, urlS, spaMaps } from "./spa";
import { RESTAURANTS, TOWN, urlR, mapsUrl, F as FOOD, STATS_ON, STATS_PATH, urlFood } from "./food";
import { FS, vals as statVals } from "./foodStats";
import { B as BIKES, BIKE_PAGES, rlt, urlRules } from "./bikes";
import { CAFES, urlCafe } from "./cafes";
import { CLUBS, urlClub, clubMaps } from "./beachclubs";
import { BEACHES, urlBeach, beachMaps } from "./beaches";
import { CLUBS as GOLF, urlGolfClub, golfMaps, GO, GOLF_PAGES, urlHowTo } from "./golf";
import { SITES as DSITES, siteMaps, siteName, urlSite, DV, DIVE_PAGES, urlDiveGuide } from "./diving";
import { PL, SPOTS_ALL, urlSpot, spotMaps } from "./places";
import { HK, HIKES_PUB, urlHike } from "./hikes";
import { BARS, urlBar, barMaps } from "./rooftops";
import { R as RENT, RENT_PAGES, urlRent } from "./rental";
import { STAYS, card as stayCard, hrefOf, nameOf } from "./hotels";
import { PARKS, urlPark, parkMaps } from "./waterparks";
import { VENUES, urlVenue, venueCover, venueMaps } from "./night";
import COVERS from "../data/covers.json";

const mods = import.meta.glob<Record<string, GuidesDict>>("../i18n/guides/[a-z][a-z].ts", { eager: true });
export const GD = {} as Record<Lang, GuidesDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as L;
  if (D[code]) GD[code] = mod[`guides${code[0].toUpperCase()}${code[1]}`];
}
export const GUIDE_LANGS = LANGS.filter((l) => GD[l.code]).map((l) => l.code);
const complete = (text: Partial<Record<string, unknown>>) => (import.meta.env.DEV || GUIDE_LANGS.length === LANGS.length) && GUIDE_LANGS.length > 0 && GUIDE_LANGS.every((l) => text[l]);
const newest = (a: Guide, b: Guide) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug);
/** Published guides in every language, newest first. */
export const GUIDES: Guide[] = ALL_GUIDES.filter((g) => !g.only && complete(g.text)).sort(newest);
/** Guides written for one language only (`only`), published in that language. */
export const ONLY_GUIDES: Guide[] = ALL_GUIDES.filter((g) => g.only && GUIDE_LANGS.includes(g.only as L) && g.text[g.only]).sort(newest);
/** The guides a reader of this language sees: the common ones and those written for that language. */
export const guidesIn = (lang: Lang): Guide[] => [...GUIDES, ...ONLY_GUIDES.filter((g) => g.only === lang)].sort(newest);
/** Whether a guide page exists in this language. */
export const pageIn = (page: GuidePage, lang: Lang) => page.kind !== "g" || !page.g.only || page.g.only === lang;
export const gdt = (g: Guide, lang: Lang) => g.text[lang] as GuideText;

export type GuidePage = { kind: "index"; path: "" } | { kind: "g"; path: string; g: Guide };
export const GUIDE_PAGES: GuidePage[] = GUIDES.length ? [{ kind: "index", path: "" }, ...[...GUIDES, ...ONLY_GUIDES].map((g): GuidePage => ({ kind: "g", path: g.slug, g }))] : [];
export const urlGuides = (lang: Lang, path = "") => `${prefix(lang)}/guides/${path ? `${path}/` : ""}`;
export const urlGuide = (lang: Lang, g: Guide) => urlGuides(lang, g.slug);

/** Topics of the filter row on /guides/ (labels: GD[lang].index.topics). */
export type Topic = keyof GuidesDict["index"]["topics"];
export const TOPICS: Topic[] = ["hotels", "food", "nature", "sea", "towns", "practical"];
/** The topic of each guide and of each article in EXTRAS, by slug or id. A new guide without a line here gets one from its section. */
const TOPIC: Record<string, Topic> = {
  "all-inclusive-hotels": "hotels", "design-hotels": "hotels", "heated-pool-hotels": "hotels", "luxury-hotels": "hotels", "michelin-hotels": "hotels", "retreat-hotels": "hotels", minthis: "hotels",
  "design-restaurants": "food", steakhouses: "food", "pitsilia-wine": "food", "parties-in-cyprus": "food", "food-stats": "food",
  "christmas-villages": "nature", flamingos: "nature", "mountain-places": "nature", "photo-spots": "nature", "paphos-sunsets": "nature",
  "best-beach-clubs": "sea", "cleanest-water-in-europe": "sea", "most-beautiful-beaches": "sea", "sea-turtles": "sea", "diving-in-cyprus": "sea",
  "things-to-do-akamas-latchi": "towns", "things-to-do-ayia-napa-protaras": "towns", "things-to-do-larnaca": "towns", "things-to-do-limassol": "towns", "things-to-do-nicosia": "towns", "things-to-do-paphos": "towns", "things-to-do-troodos": "towns", "paphos-5-days": "towns", "omodos-24-hours": "towns",
  "larnaca-airport-transport": "practical", "paphos-airport-transport": "practical", "time-in-cyprus": "practical", "visa-for-cyprus": "practical", "cyprus-with-kids": "practical",
  "golf-how-to": "practical", "dive-how-to": "practical", "bike-rules": "practical", "driving-in-cyprus": "practical", "north-cyprus": "practical",
};
const BY_SECTION: Record<Guide["section"], Topic> = { dp: "hotels", food: "food", wineries: "food", night: "food", beaches: "sea", clubs: "sea", places: "nature", hikes: "nature", diving: "sea" };
/** One card of /guides/: a guide, or an article of another section (EXTRAS). `cover` is a card photo of lib/covers.ts; `photo`, a
 * photo of assets/photos (the article's own header) that the view encodes for the card. `short` names it in the footer. */
export interface Article { id: string; topic: Topic; href: string; name: string; short: string; desc: string; kicker?: string; cover?: Cover; photo?: ImageMetadata; art: string; guide?: Guide }
/** Articles that live in other sections, in the language when it has them. */
const EXTRAS: ((lang: Lang) => Omit<Article, "topic"> | null)[] = [
  (lang) => (GO[lang] && GOLF_PAGES.length ? { id: "golf-how-to", href: urlHowTo(lang), name: GO[lang].guide.h1, short: GO[lang].guide.h1, desc: GO[lang].guide.desc, cover: coverOf("golf", "golf", "aphrodite-hills"), art: "golf" } : null),
  (lang) => (DV[lang] && DIVE_PAGES.some((p) => p.kind === "guide") ? { id: "dive-how-to", href: urlDiveGuide(lang), name: DV[lang].guide.h1, short: DV[lang].guide.h1, desc: DV[lang].guide.desc, photo: divePic("guide").img, art: "diver" } : null),
  (lang) => (BIKES[lang] && BIKE_PAGES.some((p) => p.kind === "rules") ? { id: "bike-rules", href: urlRules(lang), name: rlt(lang).h, short: rlt(lang).h, desc: rlt(lang).desc, photo: sectionPic.bikes, art: "scooter" } : null),
  (lang) => { const s = FS[lang]; return s && FOOD[lang] && STATS_ON ? { id: "food-stats", href: urlFood(lang, STATS_PATH), name: s.h1, short: s.h1, desc: s.desc(statVals(lang)), photo: sectionPic.food, art: "meze" } : null; },
  ...(["driving-in-cyprus", "north-cyprus"] as const).map((slug) => (lang: Lang) => { const x = RENT[lang]?.guide[slug]; return x && RENT_PAGES.some((p) => p.slug === slug) ? { id: slug, href: urlRent(lang, slug), name: x.name, short: x.name, desc: x.desc, photo: sectionPic.rent, art: "car" } : null; }),
];
const topicOf = (id: string, g?: Guide): Topic => TOPIC[id] ?? (g ? BY_SECTION[g.section] : "practical");
/** Every article a reader of this language can open: the guides, newest first, then the articles of other sections. */
export const articlesIn = (lang: Lang): Article[] => [
  ...guidesIn(lang).map((g): Article => { const x = gdt(g, lang); return { id: g.slug, topic: topicOf(g.slug, g), href: urlGuide(lang, g), name: x.h1, short: x.crumb, desc: x.desc, kicker: x.kicker, cover: coverOf(...g.cover), art: g.art[0], guide: g }; }),
  ...EXTRAS.flatMap((f) => { const a = f(lang); return a ? [{ ...a, topic: topicOf(a.id) }] : []; }),
];

export interface Target { name: string; href: string; map?: string; site?: string; fb?: string; cover?: Cover }
/** A page of this site by its reference; undefined when it is not published (the link is then left out). */
export function target(r: Ref, lang: Lang): Target | undefined {
  const [a, b] = r.path.split("/");
  switch (r.kind) {
    case "winery": { const x = WINERIES.find((q) => q.area === a && q.slug === b); return x && { name: x.name, href: urlWinery(lang, x), map: wineryMaps(x), site: x.site, fb: x.fb, cover: coverOf("wineries", a, b) }; }
    case "dp": { const x = HOTELS.find((q) => q.slug === a); return x && { name: x.name, href: urlHotel(lang, x), map: hotelMaps(x), site: x.site, cover: coverOf("daypass", "daypass", a) }; }
    case "spa": { const x = SPAS.find((q) => q.town === a && q.slug === b); return x && { name: x.name, href: urlS(lang, x), map: spaMaps(x, STOWNS.find((q) => q.slug === a)!), site: x.site, cover: coverOf("spa", a, b) }; }
    case "food": { const x = RESTAURANTS.find((q) => q.town === a && q.slug === b); return x && { name: x.name, href: urlR(lang, x), map: mapsUrl(x, TOWN.get(a)!), site: x.site ?? undefined, cover: coverOf("restaurants", a, b) }; }
    case "cafe": { const x = CAFES.find((q) => q.town === a && q.slug === b); return x && { name: x.name, href: urlCafe(lang, x), map: mapsUrl(x, TOWN.get(a)!), site: x.site ?? undefined, fb: x.fb, cover: coverOf("cafes", a, b) }; }
    case "club": { const x = CLUBS.find((q) => q.area === a && q.slug === b); return x && { name: x.name, href: urlClub(lang, x), map: clubMaps(x), site: x.site ?? undefined, cover: coverOf("beachclubs", a, b) }; }
    case "beach": { const x = BEACHES.find((q) => q.area === a && q.slug === b); return x && { name: x.name, href: urlBeach(lang, x), map: beachMaps(x), cover: coverOf("beaches", a, b) }; }
    case "golf": { const x = GOLF.find((q) => q.slug === a); return x && { name: x.name, href: urlGolfClub(lang, x), map: golfMaps(x), site: x.site ?? undefined, cover: coverOf("golf", "golf", a) }; }
    case "dive": { const x = DSITES.find((q) => q.slug === a); return x && { name: siteName(x, lang), href: urlSite(lang, x), map: siteMaps(x), cover: coverOf("diving", "diving", a) }; }
    case "place": { const x = SPOTS_ALL.find((q) => q.id === a); return x && { name: PL[lang].spots[a].name, href: urlSpot(lang, a), map: spotMaps(x), site: x.site, fb: x.fb, cover: spotCover(x) }; }
    case "roof": { const x = BARS.find((q) => q.slug === a); return x && { name: x.name, href: urlBar(lang, x), map: barMaps(x), site: x.site, fb: x.fb, cover: coverOf("rooftops", "rooftops", a) }; }
    case "hotel": { const x = STAYS.find((q) => q.id === a); if (!x) return undefined; const c = stayCard(x, lang); return { name: nameOf(x, lang), href: hrefOf(x, lang), map: c.map, site: c.site, cover: c.cover }; }
    case "park": { const x = PARKS.find((q) => q.slug === a); return x && { name: x.name, href: urlPark(lang, x), map: parkMaps(x), site: x.site ?? undefined, cover: coverOf("waterparks", "waterparks", a) }; }
    case "night": { const x = VENUES.find((q) => q.slug === a); return x && { name: x.name, href: urlVenue(lang, x), map: venueMaps(x), site: x.site, fb: x.fb, cover: coverOf(...venueCover(x)) }; }
    case "rent": { const x = RENT_PAGES.find((q) => q.slug === a && q.kind === "airport"); return x && RENT[lang] && { name: RENT[lang].airport[x.slug].seoTitle.split(/\s*:/)[0], href: urlRent(lang, x.slug) }; }
    case "hike": { const x = HIKES_PUB.find((q) => q.id === a); return x && { name: HK[lang].hikes[a].name, href: urlHike(lang, a), cover: hikeCover(x) }; }
  }
}
/** An item of a guide with the map link, website and photo of its own page, or its own when it has no page here. */
export function itemOf(i: Item, lang: Lang): Omit<Target, "href"> & { href?: string; page?: string; more: Target[] } {
  const t = i.ref && target(i.ref, lang);
  const own = i.gmaps ? `https://www.google.com/maps?cid=${i.gmaps}` : i.lat != null && i.lng != null ? `https://www.google.com/maps/search/?api=1&query=${i.lat.toFixed(5)},${i.lng.toFixed(5)}` : undefined;
  return { name: t && (i.ref!.kind === "place" || i.ref!.kind === "hike") ? t.name : i.name, href: t?.href, page: t?.name, map: own ?? t?.map, site: i.site ?? t?.site, fb: i.fb ?? t?.fb, cover: (i.cover && coverOf(...i.cover)) ?? t?.cover, more: (i.more ?? []).flatMap((r) => target(r, lang) ?? []) };
}
/** Guides that name this page, or all guides of a section when no path is given: for the links on the other pages. */
export const guidesOf = (kind: RefKind, path?: string) => GUIDES.filter((g) => (path ? g.items.some((i) => [i.ref, ...(i.more ?? [])].some((r) => r?.kind === kind && r.path === path)) : g.section === ({ winery: "wineries", dp: "dp", place: "places", beach: "beaches", hike: "hikes", food: "food", cafe: "cafes", night: "night", club: "clubs", dive: "diving" } as Partial<Record<RefKind, string>>)[kind]));

/** Who a title photo taken from an Instagram post or a Google Maps photo (trails without posts, since 30 Dec 2026) belongs to (data/covers.json), for the credit on the page. `on` is set for Google Maps; Instagram is the default wording. */
export function coverBy(key: string): { by: string; page: string; on?: string } | undefined {
  const c = (COVERS as Record<string, { page: string; by?: string }>)[key];
  if (!c?.by) return undefined;
  if (c.page.startsWith("https://www.instagram.com/")) return { by: c.by, page: c.page };
  if (c.page.startsWith("https://www.google.com/maps/")) return { by: c.by.replace(/, Google Maps$/, ""), page: c.page, on: "Google Maps" };
  return undefined;
}
/** Where the photo of a page lies in lib/covers.ts: [section, town, slug]. */
const REF_SEC: Record<RefKind, string> = { winery: "wineries", dp: "daypass", spa: "spa", food: "restaurants", club: "beachclubs", beach: "beaches", golf: "golf", dive: "diving", place: "places", hike: "hikes", roof: "rooftops", cafe: "cafes", rent: "rent", hotel: "hotels", park: "waterparks", night: "night" };
export const refCover = (r: Ref): [string, string, string] => { const [a, b] = r.path.split("/"), s = REF_SEC[r.kind]; return b ? [s, a, b] : [s, s, a]; };
