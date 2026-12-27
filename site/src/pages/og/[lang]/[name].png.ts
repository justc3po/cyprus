// /og/<lang>/<home|month-<slug>|place-<slug>>.png — social preview card for each page (see lib/og.ts).
import type { APIRoute, GetStaticPaths } from "astro";
import { PLACES, MONTH_SLUGS, type Lang, type Place } from "../../../lib/climate";
import { LANGS } from "../../../i18n";
import { portalCard, homeCard, monthCard, placeCard, guideCard, rentCard, foodCard, bikesCard, spaCard, beachesCard, wineriesCard, clubsCard, parksCard, golfCard, diveCard, roofCard, guidesCard, daypassCard, placesCard, hikesCard, hotelsCard } from "../../../lib/og";
import { HO_LANGS, STAYS } from "../../../lib/hotels";
import { HK_LANGS, HIKES_PUB } from "../../../lib/hikes";
import { PL_LANGS, PLACES_PAGES, placesOg, type PlacesPage } from "../../../lib/places";
import { hasOwnCard } from "../../../lib/seo";
import { DP_PAGES, DP_LANGS, dpOg, type DaypassPage } from "../../../lib/daypass";
import { BIKE_PAGES, BIKE_LANGS, bikeOg, type BikePage } from "../../../lib/bikes";
import { SPA_PAGES, SPA_LANGS, spaOg, type SpaPage } from "../../../lib/spa";
import { BEACH_PAGES, BEACH_LANGS, beachOg, type BeachPage } from "../../../lib/beaches";
import { WINERY_PAGES, WINERY_LANGS, wineryOg, type WineryPage } from "../../../lib/wineries";
import { CLUB_PAGES, CLUB_LANGS, clubOg, type ClubPage } from "../../../lib/beachclubs";
import { PARK_PAGES, PARK_LANGS, parkOg, type ParkPage } from "../../../lib/waterparks";
import { GOLF_PAGES, GOLF_LANGS, golfOg, type GolfPage } from "../../../lib/golf";
import { ROOF_PAGES, ROOF_LANGS, roofOg, type RoofPage } from "../../../lib/rooftops";
import { DIVE_PAGES, DIVE_LANGS, diveOg, type DivePage } from "../../../lib/diving";
import { GUIDE_PAGES, GUIDE_LANGS, guideOg, type GuidePage } from "../../../lib/guides";
import { FOOD_PAGES, FOOD_LANGS, ogName, type FoodPage } from "../../../lib/food";
import { RENT_PAGES, RENT_LANGS, type RentPage } from "../../../lib/rental";

type Props = { kind: "portal" } | { kind: "places"; p: PlacesPage } | { kind: "hikes" } | { kind: "hotels" } | { kind: "dp"; p: DaypassPage } | { kind: "bikes"; p: BikePage } | { kind: "spa"; p: SpaPage } | { kind: "beaches"; p: BeachPage } | { kind: "wineries"; p: WineryPage } | { kind: "clubs"; p: ClubPage } | { kind: "parks"; p: ParkPage } | { kind: "golf"; p: GolfPage } | { kind: "diving"; p: DivePage } | { kind: "roofs"; p: RoofPage } | { kind: "guides"; p: GuidePage } | { kind: "food"; p: FoodPage } | { kind: "rent"; p: RentPage } | { kind: "home" } | { kind: "guide"; key: "sea-temperature" | "best-time" } | { kind: "month"; m: number } | { kind: "place"; p: Place };
export const getStaticPaths = (() =>
  LANGS.map((l) => l.code).flatMap((lang) => [
    { params: { lang, name: "portal" }, props: { kind: "portal" } },
    { params: { lang, name: "home" }, props: { kind: "home" } },
    { params: { lang, name: "page-sea-temperature" }, props: { kind: "guide", key: "sea-temperature" } },
    { params: { lang, name: "page-best-time" }, props: { kind: "guide", key: "best-time" } },
    ...MONTH_SLUGS.map((s, m) => ({ params: { lang, name: `month-${s}` }, props: { kind: "month", m } })),
    ...PLACES.filter(hasOwnCard).map((p) => ({ params: { lang, name: `place-${p.slug}` }, props: { kind: "place", p } })),
    ...(FOOD_LANGS.includes(lang) ? FOOD_PAGES.map((p) => ({ params: { lang, name: ogName(p) }, props: { kind: "food", p } })) : []),
    ...(BIKE_LANGS.includes(lang) ? BIKE_PAGES.map((p) => ({ params: { lang, name: bikeOg(p) }, props: { kind: "bikes", p } })) : []),
    ...(SPA_LANGS.includes(lang) ? SPA_PAGES.map((p) => ({ params: { lang, name: spaOg(p) }, props: { kind: "spa", p } })) : []),
    ...(BEACH_LANGS.includes(lang) ? BEACH_PAGES.map((p) => ({ params: { lang, name: beachOg(p) }, props: { kind: "beaches", p } })) : []),
    ...(WINERY_LANGS.includes(lang) ? WINERY_PAGES.map((p) => ({ params: { lang, name: wineryOg(p) }, props: { kind: "wineries", p } })) : []),
    ...(CLUB_LANGS.includes(lang) ? CLUB_PAGES.map((p) => ({ params: { lang, name: clubOg(p) }, props: { kind: "clubs", p } })) : []),
    ...(PARK_LANGS.includes(lang) ? PARK_PAGES.map((p) => ({ params: { lang, name: parkOg(p) }, props: { kind: "parks", p } })) : []),
    ...(GOLF_LANGS.includes(lang) ? GOLF_PAGES.map((p) => ({ params: { lang, name: golfOg(p) }, props: { kind: "golf", p } })) : []),
    ...(ROOF_LANGS.includes(lang) ? ROOF_PAGES.map((p) => ({ params: { lang, name: roofOg(p) }, props: { kind: "roofs", p } })) : []),
    ...(DIVE_LANGS.includes(lang) ? DIVE_PAGES.map((p) => ({ params: { lang, name: diveOg(p) }, props: { kind: "diving", p } })) : []),
    ...(GUIDE_LANGS.includes(lang) ? GUIDE_PAGES.map((p) => ({ params: { lang, name: guideOg(p) }, props: { kind: "guides", p } })) : []),
    ...(PL_LANGS.includes(lang) ? PLACES_PAGES.map((p) => ({ params: { lang, name: placesOg(p) }, props: { kind: "places", p } })) : []),
    ...(HK_LANGS.includes(lang) && HIKES_PUB.length ? [{ params: { lang, name: "hikes" }, props: { kind: "hikes" } }] : []),
    ...(HO_LANGS.includes(lang) && STAYS.length ? [{ params: { lang, name: "hotels" }, props: { kind: "hotels" } }] : []),
    ...(DP_LANGS.includes(lang) ? DP_PAGES.map((p) => ({ params: { lang, name: dpOg(p) }, props: { kind: "dp", p } })) : []),
    ...(RENT_LANGS.includes(lang) ? RENT_PAGES.map((p) => ({ params: { lang, name: `rent-${p.slug || "cyprus"}` }, props: { kind: "rent", p } })) : []),
  ])) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params, props }) => {
  const lang = params.lang as Lang, x = props as Props;
  const png = x.kind === "portal" ? await portalCard(lang) : x.kind === "places" ? await placesCard(x.p, lang) : x.kind === "hikes" ? await hikesCard(lang) : x.kind === "hotels" ? await hotelsCard(lang) : x.kind === "food" ? await foodCard(x.p, lang) : x.kind === "bikes" ? await bikesCard(x.p, lang) : x.kind === "spa" ? await spaCard(x.p, lang) : x.kind === "beaches" ? await beachesCard(x.p, lang) : x.kind === "wineries" ? await wineriesCard(x.p, lang) : x.kind === "clubs" ? await clubsCard(x.p, lang) : x.kind === "parks" ? await parksCard(x.p, lang) : x.kind === "golf" ? await golfCard(x.p, lang) : x.kind === "diving" ? await diveCard(x.p, lang) : x.kind === "roofs" ? await roofCard(x.p, lang) : x.kind === "guides" ? await guidesCard(x.p, lang) : x.kind === "dp" ? await daypassCard(x.p, lang) : x.kind === "rent" ? await rentCard(x.p, lang) : x.kind === "home" ? await homeCard(lang) : x.kind === "guide" ? await guideCard(x.key, lang) : x.kind === "month" ? await monthCard(x.m, lang) : await placeCard(x.p, lang);
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
