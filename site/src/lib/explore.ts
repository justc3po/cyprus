// Links between the sections: "More for your trip" at the foot of every section page, and the town lines in the
// "Nearby" box of a weather place page. With a place (a weather slug), each section links to that town, or to the
// nearest town it covers within NEAR of the place; without one, or when no town is near, to the section's front page.
import { BY_SLUG, PLACES, T, fmt, nm, val, urlHome, urlPlace, type Lang, type Place } from "./climate";
import { R as RENT, CITIES, money, nearestRentCity, urlRent } from "./rental";
import { F as FOOD, RESTAURANTS, TOWNS, inTown, tt, urlFood, urlTown } from "./food";
import { CF, CAFE_PAGES, ITEMS as CAFES, cafeTownNear, inCafeTown, urlCafes } from "./cafes";
import { areaLabel } from "./areas";
import { B, BIKE_PAGES, BTOWNS, COMPANIES, bt, inBTown, urlBikes, urlBTown } from "./bikes";
import { DP, DP_PAGES, DP_TOWNS, HOTELS, eur, inDpTown, urlDp } from "./daypass";
import { PL, SPOTS_PUB, inRegion, regionNear, urlPlaces } from "./places";
import { HK, HIKES_PUB, hikesIn, hikeRegionNear, urlHikes } from "./hikes";
import { SP, SPA_PAGES, SPAS, STOWNS, stt, inSTown, urlSpa, urlSTown } from "./spa";
import { BE, BEACH_PAGES, BEACHES, BAREAS, bat, inBArea, urlBeaches, urlBArea } from "./beaches";
import { WI, WINERY_PAGES, WINERIES, WAREAS, wat, inWArea, urlWineries, urlWArea } from "./wineries";
import { BC, CLUB_PAGES, CLUBS, CAREAS, cat, inCArea, urlClubs, urlCArea } from "./beachclubs";
import { WP, PARK_PAGES, PARKS, LINKED, urlParks } from "./waterparks";
import { GO, GOLF_PAGES, CLUBS as GCLUBS, urlGolf } from "./golf";
import { RB, ROOF_PAGES, BARS, inRoofArea, roofAreaNear, urlRoofs } from "./rooftops";
import { BB, BEER_PAGES, PUBS, inBeerArea, beerAreaNear, urlBeer } from "./beer";
import { NT, NIGHT_PAGES, VENUES, inNightArea, nightAreaNear, urlNight } from "./night";
import { DV, DIVE_PAGES, SITES as DSITES, diveAreaNear, inDiveArea, urlDiving } from "./diving";
import { HO, STAYS, inStayArea, urlHotels, fill } from "./hotels";
import { GD, GUIDE_PAGES, GUIDES, urlGuides } from "./guides";
import { pt } from "./portal";
import { byOrder, type SectionId } from "../data/sections";

export type Section = SectionId;
export interface Link { section: Section; href: string; title: string; desc: string; local: boolean }

/** About 15 km in the units of the climate map (Paphos to Larnaca, about 105 km, is about 495 units). */
const NEAR = 70;
const dist = (a: Place, b: Place) => Math.hypot(a.x - b.x, a.y - b.y);
/** The nearest of the given towns (by their weather place) within NEAR of the place. */
function nearest<X>(p: Place, xs: X[], at: (x: X) => string | undefined): X | undefined {
  let best: X | undefined, bd = Infinity;
  for (const x of xs) {
    const slug = at(x), q = slug ? BY_SLUG.get(slug) : undefined;
    if (!q) continue;
    const d = dist(p, q);
    if (d <= NEAR && d < bd) { bd = d; best = x; }
  }
  return best;
}

const minPrice = (hs: { price: { adult: number | null } }[]) => {
  const v = hs.map((h) => h.price.adult).filter((x): x is number => x != null);
  return v.length ? Math.min(...v) : null;
};

/** One link per section, except `here`. `localOnly` drops sections that have no town near the place. */
export function explore(lang: Lang, here: Section | null, placeSlug?: string, localOnly = false): Link[] {
  const h = pt(lang), t = T[lang], F2 = (v: number) => fmt(v, lang);
  const p = placeSlug ? BY_SLUG.get(placeSlug) : undefined;
  const out: Link[] = [];
  const push = (l: Link | null) => { if (l && l.section !== here && (!localOnly || l.local)) out.push(l); };

  // Car rental
  if (RENT[lang]) {
    const rc = p ? (CITIES[p.slug] ? p.slug : nearestRentCity(p)) : null, rcPlace = rc ? BY_SLUG.get(rc) : undefined;
    const from = Math.min(...Object.values(CITIES).map((c) => c.minDay));
    push(p && rc && rcPlace
      ? { section: "rent", href: urlRent(lang, rc), title: RENT[lang].ui.rentNear(nm(p, lang)), desc: RENT[lang].ui.rentFrom(nm(rcPlace, lang), fmt(CITIES[rc].minDay, lang, CITIES[rc].minDay < 20 && CITIES[rc].minDay % 1 ? 2 : 0)), local: true }
      : { section: "rent", href: urlRent(lang), title: h.entries.rent.t, desc: h.entries.rent.d(money(from, lang)), local: false });
  }

  // Weather
  push(p
    ? { section: "weather", href: urlPlace(lang, p), title: h.explore.weatherIn(nm(p, lang)), desc: `${t.months[6]} ${F2(val(p, 6, "tx")!)}° · ${t.months[0]} ${F2(val(p, 0, "tx")!)}°`, local: true }
    : { section: "weather", href: urlHome(lang), title: h.entries.weather.t, desc: h.entries.weather.d(F2(PLACES.length)), local: false });

  // Places to visit (an area of the page when the place is near one)
  if (PL[lang] && SPOTS_PUB.length) {
    const r = p ? regionNear(p) : undefined;
    push(p && r
      ? { section: "places", href: `${urlPlaces(lang)}#area-${r}`, title: h.explore.placesIn(PL[lang].ui.regions[r]), desc: PL[lang].index.count(F2(inRegion(r).length)), local: true }
      : { section: "places", href: urlPlaces(lang), title: PL[lang].index.h1, desc: h.entries.places.d(F2(SPOTS_PUB.length)), local: false });
  }

  // Beaches (the area page when its town is near the place)
  if (BE[lang] && BEACH_PAGES.length) {
    const a = p ? nearest(p, BAREAS, (x) => x.weather) : undefined;
    push(a
      ? { section: "beaches", href: urlBArea(lang, a.slug), title: bat(a, lang).h1, desc: BE[lang].index.count(F2(inBArea(a.slug).length)), local: true }
      : { section: "beaches", href: urlBeaches(lang), title: BE[lang].index.h1, desc: BE[lang].portal.d(F2(BEACHES.length)), local: false });
  }

  // Beach clubs (the area page when its town is near the place)
  if (BC[lang] && CLUB_PAGES.length) {
    const a = p ? nearest(p, CAREAS, (x) => x.weather) : undefined;
    push(a
      ? { section: "clubs", href: urlCArea(lang, a.slug), title: cat(a, lang).h1, desc: BC[lang].index.count(F2(inCArea(a.slug).length)), local: true }
      : { section: "clubs", href: urlClubs(lang), title: BC[lang].index.h1, desc: BC[lang].portal.d(F2(CLUBS.length)), local: false });
  }

  // Clubs and parties (an area of the page when the place is near one)
  if (NT[lang] && NIGHT_PAGES.length) {
    const r = p ? nightAreaNear(p) : undefined;
    push(r
      ? { section: "night", href: `${urlNight(lang)}#area-${r}`, title: NT[lang].index.h1, desc: `${NT[lang].ui.areas[r]}: ${NT[lang].index.count(F2(inNightArea(r).length))}`, local: true }
      : { section: "night", href: urlNight(lang), title: NT[lang].index.h1, desc: NT[lang].portal.d(F2(VENUES.length)), local: false });
  }

  // Beer bars (an area of the page when the place is near one)
  if (BB[lang] && BEER_PAGES.length) {
    const r = p ? beerAreaNear(p) : undefined;
    push(r
      ? { section: "beer", href: `${urlBeer(lang)}#area-${r}`, title: BB[lang].index.h1, desc: `${BB[lang].ui.areas[r]}: ${BB[lang].index.count(F2(inBeerArea(r).length))}`, local: true }
      : { section: "beer", href: urlBeer(lang), title: BB[lang].index.h1, desc: BB[lang].portal.d(F2(PUBS.length)), local: false });
  }

  // Rooftop bars (an area of the page when the place is near one)
  if (RB[lang] && ROOF_PAGES.length) {
    const r = p ? roofAreaNear(p) : undefined;
    push(r
      ? { section: "rooftops", href: `${urlRoofs(lang)}#area-${r}`, title: RB[lang].index.h1, desc: `${RB[lang].ui.areas[r]}: ${RB[lang].index.count(F2(inRoofArea(r).length))}`, local: true }
      : { section: "rooftops", href: urlRoofs(lang), title: RB[lang].index.h1, desc: RB[lang].portal.d(F2(BARS.length)), local: false });
  }

  // Water parks (one page for the island)
  if (WP[lang] && PARK_PAGES.length) push({ section: "parks", href: urlParks(lang), title: WP[lang].index.h1, desc: WP[lang].portal.d(F2(PARKS.length + LINKED.length)), local: false });

  // Hikes (an area of the page when a trail starts near the place)
  if (HK[lang] && HIKES_PUB.length) {
    const r = p ? hikeRegionNear(p) : undefined;
    push(p && r
      ? { section: "hikes", href: `${urlHikes(lang)}#area-${r}`, title: h.explore.hikesIn(HK[lang].ui.regions[r]), desc: HK[lang].index.count(F2(hikesIn(r).length)), local: true }
      : { section: "hikes", href: urlHikes(lang), title: HK[lang].index.h1, desc: h.entries.hikes.d(F2(HIKES_PUB.length)), local: false });
  }

  // Diving (an area of the page when the place is near one)
  if (DV[lang] && DIVE_PAGES.length) {
    const r = p ? diveAreaNear(p) : undefined;
    push(r
      ? { section: "diving", href: `${urlDiving(lang)}#area-${r}`, title: DV[lang].index.h1, desc: `${DV[lang].ui.areas[r]}: ${DV[lang].index.count(F2(inDiveArea(r).length))}`, local: true }
      : { section: "diving", href: urlDiving(lang), title: DV[lang].index.h1, desc: DV[lang].portal.d(F2(DSITES.length)), local: false });
  }

  // Golf (one page for the island)
  if (GO[lang] && GOLF_PAGES.length) push({ section: "golf", href: urlGolf(lang), title: GO[lang].index.h1, desc: GO[lang].portal.d(F2(GCLUBS.length)), local: false });

  // Restaurants
  if (FOOD[lang] && RESTAURANTS.length) {
    const town = p ? nearest(p, TOWNS, (x) => x.weather) : undefined;
    push(town
      ? { section: "food", href: urlTown(lang, town.slug), title: tt(town, lang).h1, desc: h.counts({ food: String(inTown(town.slug).length) }), local: true }
      : { section: "food", href: urlFood(lang), title: FOOD[lang].index.h1, desc: h.entries.food.d(F2(RESTAURANTS.length)), local: false });
  }

  // Cafés and bakeries (an area of the page when the place is near one)
  if (CF[lang] && CAFE_PAGES.length) {
    const w = p ? cafeTownNear(p) : undefined;
    push(w
      ? { section: "cafes", href: `${urlCafes(lang)}#area-${w.slug}`, title: CF[lang].index.h1, desc: `${areaLabel(w, lang)}: ${CF[lang].index.count(F2(inCafeTown(w.slug).length))}`, local: true }
      : { section: "cafes", href: urlCafes(lang), title: CF[lang].index.h1, desc: CF[lang].portal.d(F2(CAFES.length)), local: false });
  }

  // Wineries (the wine area page when its town is near the place)
  if (WI[lang] && WINERY_PAGES.length) {
    const a = p ? nearest(p, WAREAS, (x) => x.weather) : undefined;
    push(a
      ? { section: "wineries", href: urlWArea(lang, a.slug), title: wat(a, lang).h1, desc: WI[lang].index.count(F2(inWArea(a.slug).length)), local: true }
      : { section: "wineries", href: urlWineries(lang), title: WI[lang].index.h1, desc: WI[lang].portal.d(F2(WINERIES.length)), local: false });
  }

  // Motorbikes and quads
  if (B[lang] && BIKE_PAGES.length) {
    const town = p ? nearest(p, BTOWNS, (x) => x.weather) : undefined;
    push(town
      ? { section: "bikes", href: urlBTown(lang, town.slug), title: bt(town, lang).h1, desc: h.counts({ bikes: String(inBTown(town.slug).length) }), local: true }
      : { section: "bikes", href: urlBikes(lang), title: B[lang].index.h1, desc: h.entries.bikes.d(F2(COMPANIES.length)), local: false });
  }

  // Spas, hammams and saunas
  if (SP[lang] && SPA_PAGES.length) {
    const town = p ? nearest(p, STOWNS, (x) => x.weather) : undefined;
    push(town
      ? { section: "spa", href: urlSTown(lang, town.slug), title: stt(town, lang).h1, desc: SP[lang].index.count(F2(inSTown(town.slug).length)), local: true }
      : { section: "spa", href: urlSpa(lang), title: SP[lang].index.h1, desc: SP[lang].portal.d(F2(SPAS.length)), local: false });
  }

  // Hotels (an area of the page when the place is near one)
  if (HO[lang] && STAYS.length) {
    const r = p ? regionNear(p) : undefined, n = r ? inStayArea(r).length : 0;
    push(r && n
      ? { section: "hotels", href: `${urlHotels(lang)}#area-${r}`, title: fill(HO[lang].explore, { area: PL[lang].ui.regions[r] }), desc: fill(HO[lang].index.count, { n: F2(n) }), local: true }
      : { section: "hotels", href: urlHotels(lang), title: HO[lang].index.h1, desc: fill(HO[lang].portal.d, { n: F2(STAYS.length) }), local: false });
  }

  // Hotel day passes (hotel towns are weather slugs)
  if (DP[lang] && DP_PAGES.length) {
    const town = p ? nearest(p, DP_TOWNS.filter((s) => inDpTown(s).length), (s) => s) : undefined;
    const hs = town ? inDpTown(town) : HOTELS, min = minPrice(hs), tp = town ? BY_SLUG.get(town) : undefined;
    push(town && tp
      ? { section: "dp", href: `${urlDp(lang)}#area-${town}`, title: h.explore.dpIn(nm(tp, lang)), desc: [h.counts({ dp: String(hs.length) }), min != null ? h.explore.dpFrom(eur(min, lang)) : ""].filter(Boolean).join(" · "), local: true }
      : { section: "dp", href: urlDp(lang), title: DP[lang].index.h1, desc: h.entries.daypass.d(F2(HOTELS.length), eur(min ?? 0, lang)), local: false });
  }

  // Guides (longer articles)
  if (GD[lang] && GUIDE_PAGES.length) push({ section: "guides", href: urlGuides(lang), title: GD[lang].index.h1, desc: GD[lang].portal.d(F2(GUIDES.length + (GOLF_PAGES.length ? 1 : 0))), local: false });
  return out.sort((a, b) => byOrder(a.section, b.section));
}

/** Counts for a town tile on the home page: restaurants, day-pass hotels and bike rentals in the town itself. */
export function townCounts(placeSlug: string) {
  const food = TOWNS.find((x) => x.weather === placeSlug), bikes = BTOWNS.find((x) => x.weather === placeSlug);
  const dp = inDpTown(placeSlug).length;
  return {
    food: food ? String(inTown(food.slug).length) : undefined,
    dp: dp ? String(dp) : undefined,
    bikes: bikes ? String(inBTown(bikes.slug).length) : undefined,
  };
}
