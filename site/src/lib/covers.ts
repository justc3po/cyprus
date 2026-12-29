// Card covers: a title photo of the place itself, encoded in advance (AVIF 400, 640 and 1000 px, WebP 560 px as the fallback),
// so the build does not have to resize hundreds of pictures. Files: assets/covers/<section>/<town>__<slug>-*.{avif,webp};
// where each photo comes from: data/covers.json. A place without a file gets a drawing (components/Arts.astro).
const files = import.meta.glob<string>("../assets/covers/**/*.{avif,webp}", { eager: true, query: "?url", import: "default" });
export interface Cover { small: string; big: string; webp: string; /** 1000 px, for the header of the place's own page */ wide?: string }
export function coverOf(section: string, town: string, slug: string): Cover | undefined {
  const f = (s: string) => files[`../assets/covers/${section}/${town}__${slug}-${s}`];
  const small = f("400.avif"), big = f("640.avif"), webp = f("560.webp");
  return small && big && webp ? { small, big, webp, wide: f("1000.avif") } : undefined;
}

/** The drawing for a restaurant without a photo, by what it cooks; several fit a Cypriot taverna, so neighbours differ. */
const CUISINE: [RegExp, string[]][] = [
  [/Seafood|Trout|Oyster/, ["fish"]],
  [/Sushi|Japan|Teppan|Asian|Chinese/, ["sushi"]],
  [/Pizza|Italian/, ["pizza"]],
  [/Café|Bakery|Brunch|Sandwich/, ["coffee"]],
  [/Wine|French|Tapas|Small plates|Fine dining|Fusion/, ["wine"]],
  [/Steak|Grill|Peru|Latin|Mexic|Burger|Armen|Georg|Balkan|Bulgar/, ["grill"]],
  [/Cypriot|Greek|Meze/, ["meze", "taverna", "olive", "grill"]],
];
export const foodArts = (cuisine: string[]) => CUISINE.find(([re]) => cuisine.some((c) => re.test(c)))?.[1] ?? ["olive", "lemon"];
/** Cafés and bakeries without a photo of their own. */
export const cafeArts = (_kinds: string[]) => ["coffee"];
export const beachArts = (b: { surface: string; goodFor: string[] }) => (b.goodFor.includes("snorkelling") || b.surface === "rocky" ? ["rocks", "waves"] : b.goodFor.includes("wild") ? ["waves"] : ["umbrella", "waves"]);
export const spaArts = (s: { kinds: string[] }) => (s.kinds.includes("hammam") ? ["hammam"] : s.kinds.some((k) => k === "banya" || k === "sauna") ? ["sauna"] : ["stones", "hammam"]);
export const clubArts = (c: { features: string[] }) => (c.features.includes("pool") ? ["pool", "cocktail"] : ["cocktail", "umbrella"]);
export const wineryArts = () => ["grapes", "barrel"];
export const bikeArts = (c: { vehicles: string[] }) => { const quad = c.vehicles.some((v) => v === "quad" || v === "buggy"), two = c.vehicles.some((v) => v !== "quad" && v !== "buggy"); return quad && two ? ["quad", "scooter"] : quad ? ["quad"] : ["scooter"]; };
/** Rooftop bars without a photo of their own: sushi where it is the kitchen, a cocktail or a glass of wine elsewhere. */
export const roofArts = (b: { slug: string }) => (["7-skies", "hippocampus"].includes(b.slug) ? ["sushi"] : ["cocktail", "wine"]);
/** Beer bars without a photo of their own: a pint, or a screen with a match for a sports bar. */
export const beerArts = (b: { kind: string; sport: boolean }) => (b.kind === "sports" ? ["match", "beer"] : b.kind === "brewery" ? ["beer", "barrel"] : ["beer"]);
/** Clubs and party venues without a photo of their own: a mirror ball, or the decks for an electronic-music bar. */
export const nightArts = (v: { kind: string }) => (v.kind === "electronic" ? ["decks", "disco"] : ["disco", "decks"]);
export const parkArts = (kind: string) => (kind === "park" ? ["slide"] : kind === "sea-park" ? ["slide", "waves"] : ["pool", "slide"]);
/** Golf: a flag on the green for a course or a range, a ball in front of a screen for a simulator. */
export const golfArts = (c: { features: string[] }) => (c.features.includes("simulator") && !c.features.includes("range") ? ["golfsim"] : ["golf"]);
/** Diving: a wreck, a diver over a reef, the mouth of a cave, columns for a museum or ruins. */
const DIVE_ART: Record<string, string[]> = { wreck: ["wreck"], reef: ["diver", "rocks"], cave: ["diver", "rocks"], museum: ["ruins"] };
export const diveArts = (s: { kinds: string[] }) => DIVE_ART[s.kinds[0]] ?? ["diver"];
export const hotelArts = () => ["pool", "umbrella"];
/** One drawing per card, never the same as on the card before it when there is a choice. */
export function pickArts(lists: string[][]): string[] {
  const out: string[] = [], used = new Map<string, number>();
  lists.forEach((xs, i) => {
    const free = xs.filter((x) => x !== out[i - 1] && x !== out[i - 3]), from = free.length ? free : xs;
    const a = from.reduce((m, x) => ((used.get(x) ?? 0) < (used.get(m) ?? 0) ? x : m));
    used.set(a, (used.get(a) ?? 0) + 1); out.push(a);
  });
  return out;
}

// Photos of towns and areas for the banners inside a list, and of the sections for the "more" tiles (credits: data/photos.ts).
import type { ImageMetadata } from "astro";
const photos = import.meta.glob<ImageMetadata>("../assets/photos/**/*.jpg", { eager: true, import: "default" });
const P = (s?: string) => (s ? photos[`../assets/photos/${s}.jpg`] : undefined);
type Pic = [slug: string, pos?: string];
const TOWN_PIC: Record<string, Pic> = {
  "ayia-napa": ["town-ayia-napa", "50% 62%"], paphos: ["town-paphos", "50% 60%"], limassol: ["town-limassol", "50% 35%"], larnaca: ["town-larnaca", "50% 60%"],
  latchi: ["autumn-palms", "50% 55%"], nicosia: ["spa-hamam", "50% 45%"], troodos: ["places/kakopetria", "50% 70%"],
  protaras: ["beaches-fig-tree-bay", "50% 60%"], pissouri: ["places/cape-aspro-pissouri", "50% 45%"], "pano-lefkara": ["places/lefkara", "50% 55%"],
};
/** Wine areas: the villages and hills, not the towns on the coast. */
const WINE_PIC: Record<string, Pic> = { larnaca: ["places/lefkara", "50% 55%"], limassol: ["town-omodos", "50% 55%"], paphos: ["spring-akamas", "50% 60%"], troodos: ["places/agros", "50% 55%"] };
const BEACH_PIC: Record<string, Pic> = {
  latchi: ["area-blue-lagoon", "50% 50%"], paphos: ["places/white-river-beach", "50% 60%"], limassol: ["places/cape-aspro-pissouri", "50% 45%"], larnaca: ["places/foinikoudes-larnaca", "50% 60%"], "ayia-napa": ["places/konnos-bay", "50% 62%"],
};
const pic = ([s, pos]: Pic) => ({ img: P(s), pos });
export const townPic = (slug: string) => pic(TOWN_PIC[slug] ?? ["hero-petra-tou-romiou"]);
export const winePic = (slug: string) => pic(WINE_PIC[slug] ?? ["wineries-vineyard"]);
export const parkPic = (group: string) => pic(({ parks: ["parks-slides", "50% 45%"], sea: ["places/konnos-bay", "50% 62%"], hotels: ["daypass-coral-bay-pool", "50% 55%"] } as Record<string, Pic>)[group]);
export const golfPic = (group: string) => pic(({ courses: ["golf-fairway", "50% 62%"], practice: ["golf-club-ball", "50% 55%"], guide: ["golf-practice", "50% 45%"] } as Record<string, Pic>)[group]);
export const divePic = (area: string) => pic(({ "ayia-napa": ["places/konnos-bay", "50% 62%"], larnaca: ["diving-divers", "50% 45%"], limassol: ["places/cape-aspro-pissouri", "50% 45%"], paphos: ["diving-geronisos", "50% 55%"], latchi: ["area-blue-lagoon", "50% 50%"], guide: ["diving-divers", "50% 40%"] } as Record<string, Pic>)[area]);
export const roofPic = (area: string) => pic(({ nicosia: ["spa-hamam", "50% 45%"], limassol: ["rooftops-evening", "50% 62%"], larnaca: ["places/foinikoudes-larnaca", "50% 60%"], "ayia-napa": ["places/konnos-bay", "50% 62%"], paphos: ["places/paphos-harbour", "50% 60%"] } as Record<string, Pic>)[area]);
export const beerPic = (area: string) => pic(({ nicosia: ["spa-hamam", "50% 45%"], limassol: ["town-limassol", "50% 35%"], larnaca: ["town-larnaca", "50% 60%"], "ayia-napa": ["town-ayia-napa", "50% 62%"], paphos: ["places/paphos-harbour", "50% 60%"] } as Record<string, Pic>)[area]);
export const nightPic = (area: string) => pic(({ "ayia-napa": ["night-ayia-napa", "50% 55%"], limassol: ["town-limassol", "50% 35%"], nicosia: ["spa-hamam", "50% 45%"], larnaca: ["town-larnaca", "50% 60%"], paphos: ["town-paphos", "50% 60%"] } as Record<string, Pic>)[area]);
export const beachPic = (slug: string) => pic(BEACH_PIC[slug] ?? ["hero-petra-tou-romiou"]);
export const sectionPic: Record<string, ImageMetadata | undefined> = {
  weather: P("weather-konnos"), places: P("places-kourion"), beaches: P("beaches-fig-tree-bay"), clubs: P("clubs-beach"), parks: P("parks-slides"), hikes: P("hikes-akamas"), golf: P("golf-course"), diving: P("diving-wreck"), rooftops: P("rooftops-evening"), night: P("night-ayia-napa"), beer: P("beer-jugs"), rent: P("rent-road-faleia"),
  food: P("food-meze"), cafes: P("cafes-coffee"), wineries: P("wineries-vineyard"), bikes: P("bikes-akamas-track"), dp: P("daypass-coral-bay-pool"), spa: P("spa-hamam"), hotels: P("hotels-terrace"), guides: P("places/agros"),
};

// Places to visit and trails (one page each, no page per place).
const REGION_PIC: Record<string, Pic> = {
  paphos: ["town-paphos", "50% 60%"], latchi: ["area-blue-lagoon", "50% 50%"], limassol: ["places/kolossi-castle", "50% 45%"], troodos: ["places/kakopetria", "50% 70%"],
  nicosia: ["spa-hamam", "50% 45%"], larnaca: ["town-larnaca", "50% 60%"], "ayia-napa": ["cape-greco-caves", "50% 55%"],
};
const HIKE_PIC: Record<string, Pic> = {
  ...REGION_PIC, paphos: ["places/avakas-gorge", "50% 45%"], latchi: ["spring-akamas", "50% 60%"], limassol: ["places/amathus", "50% 55%"], troodos: ["winter-troodos", "50% 55%"], nicosia: ["places/lazanias", "50% 55%"], larnaca: ["places/lefkara", "50% 55%"],
};
export const spotPic = (region: string) => pic(REGION_PIC[region] ?? ["places-kourion"]);
export const hikePic = (region: string) => pic(HIKE_PIC[region] ?? ["hikes-akamas"]);
/** The same place's cover from another section, where the place is listed under another name. */
const SAME: Record<string, [string, string, string]> = {
  "ladys-mile": ["beaches", "limassol", "ladys-mile-beach"], "governors-beach": ["beaches", "limassol", "governors-beach"], pissouri: ["beaches", "limassol", "pissouri-bay"], "linos-winery-omodos": ["wineries", "limassol", "linos-winery"], anassa: ["guides", "guides", "anassa"],
};
const LINK_SEC = { food: "restaurants", dp: "daypass", club: "beachclubs", park: "waterparks", spa: "spa", beach: "beaches", roof: "rooftops", wine: "wineries" } as const;
export function spotCover(s: { id: string; link?: { kind: keyof typeof LINK_SEC; path: string } }): Cover | undefined {
  const own = coverOf("places", "places", s.id);
  if (own) return own;
  if (SAME[s.id]) return coverOf(...SAME[s.id]);
  if (!s.link) return undefined;
  const [a, b] = s.link.path.split("/"), sec = LINK_SEC[s.link.kind];
  return b ? coverOf(sec, a, b) : coverOf(sec, sec, a);
}
/** A trail's photo, or the photo of a place on it from the places to visit. */
const ON_TRAIL: Record<string, string> = { "avakas-gorge": "avakas-gorge", "venetian-bridges": "tzelefos-bridge", "machairas-lazanias": "lazanias" };
export const hikeCover = (h: { id: string }) => coverOf("hikes", "hikes", h.id) ?? (ON_TRAIL[h.id] ? coverOf("places", "places", ON_TRAIL[h.id]) : undefined);
const SPOT_ART: Record<string, string[]> = { beach: ["umbrella", "waves"], nature: ["pines", "waves"], history: ["ruins"], village: ["village"], church: ["village"], town: ["village", "waves"], food: ["taverna", "olive", "wine"], stay: ["pool"], nightlife: ["cocktail"], activity: ["museum"] };
export const spotArts = (s: { types: string[] }) => (s.types.includes("nightlife") ? ["cocktail", "wine"] : [...new Set(s.types.flatMap((t) => SPOT_ART[t] ?? []))]);
export const hikeArts = (h: { region: string }) => (h.region === "ayia-napa" ? ["waves", "rocks"] : ["pines"]);

// Weather pages: a photo of the town or village itself, or a drawing of its landscape when there is none; the season's photo for a month.
export const photo = (slug: string) => P(slug);
export function weatherPic(p: { slug: string; coast: number; elev: number }): { img?: ImageMetadata; pos?: string; art?: string; arttone?: number } {
  const own = p.slug === "troodos" ? ["places/mount-olympus-troodos", "50% 55%"] as Pic : TOWN_PIC[p.slug] ?? (P(`places/${p.slug}`) ? [`places/${p.slug}`, "50% 55%"] as Pic : undefined);
  if (own) return pic(own);
  return p.elev >= 600 ? { art: "pines", arttone: 2 } : p.coast <= 3 ? { art: "waves", arttone: 1 } : { art: "village", arttone: 4 };
}
export const seasonPic = (m: number) => ([
  { tone: "sky", pic: pic(["winter-troodos", "50% 55%"]) }, { tone: "olive", pic: pic(["spring-akamas", "50% 60%"]) }, { tone: "sun", pic: pic(["summer-konnos", "50% 60%"]) }, { tone: "mustard", pic: pic(["autumn-palms", "50% 55%"]) },
][Math.floor(((m + 1) % 12) / 3)]);
