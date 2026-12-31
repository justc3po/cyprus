// llms.txt (llmstxt.org): a Markdown map of the site for AI agents — H1, one-line summary, the key pages with their
// headline numbers, how the numbers are made and where to download them.
import type { APIRoute } from "astro";
import { T, KEY_PLACES, PLACES, PERIOD, nm, urlHome, urlMonth, urlPlace, urlPortal, islandMonth, fmt } from "../lib/climate";
import { LANGS } from "../i18n";
import { urlMethod, urlSea, urlBest, urlAbout } from "../lib/pages";
import { A as ABOUT, ABOUT_ON } from "../lib/about";
import { HK, HREGIONS, HIKES_PUB, hikesIn, ht as hkt, hikeMaps, urlHikes, urlHike, indexV as hkV } from "../lib/hikes";
import { R, CITIES, FETCHED, WINDOW, OFFERS, TOWN_SLUGS, RENT_PAGES, urlRent, statsFor, deepFor } from "../lib/rental";
import { F, TOWNS, inTown, rt, tt, urlFood, urlTown, urlR, STATS_ON, STATS_PATH } from "../lib/food";
import { CF, CAFES, ITEMS as CAFE_ITEMS, CAFE_TOWNS, inCafeTown, cft, urlCafes, urlItem } from "../lib/cafes";
import { FS, vals, OSM_DATE } from "../lib/foodStats";
import { HO, STAYS, card as stayCard, fill, urlHotels, vals as stayVals } from "../lib/hotels";
import { DP, HOTELS, ht, townName, urlDp, urlHotel, eur, indexVals } from "../lib/daypass";
import { PL, SPOTS_PUB, REGIONS, inRegion, st, urlPlaces, spotMaps, urlSpot, indexV } from "../lib/places";
import { B, BTOWNS, RULES, inBTown, ct, bt, rlt, urlBikes, urlBTown, urlC, urlRules } from "../lib/bikes";
import { SP, STOWNS, inSTown, st as spt, stt, urlSpa, urlSTown, urlS } from "../lib/spa";
import { BE, BAREAS, inBArea, bet, bat, urlBeaches, urlBArea, urlBeach, beachMaps } from "../lib/beaches";
import { BC, CAREAS, clt, cat, inCArea, bedPrice, urlClubs, urlCArea, urlClub } from "../lib/beachclubs";
import { WP, PARKS, LINKED, pat, linkedLine, urlParks, urlPark } from "../lib/waterparks";
import { GO, CLUBS as GCLUBS, gt, urlGolf, urlGolfClub, urlHowTo } from "../lib/golf";
import { RB, BARS, rt as roofT, urlRoofs, urlBar } from "../lib/rooftops";
import { BB, PUBS, bt as beerT, urlBeer, urlPub } from "../lib/beer";
import { NT, VENUES, nt as nightT, urlNight, urlVenue } from "../lib/night";
import { DV, SITES as DSITES, siteName, vt, urlDiving, urlDiveGuide, urlSite } from "../lib/diving";
import { GD, GUIDES, gdt, urlGuides, urlGuide } from "../lib/guides";
import { WI, WAREAS, inWArea, wit, wat, urlWineries, urlWArea, urlWinery } from "../lib/wineries";
import { pt } from "../lib/portal";
import { U, UPDATES_ON, UPDATE_DAYS, urlUpdates } from "../lib/updates";

export const GET: APIRoute = ({ site }) => {
  const a = (p: string) => new URL(p, site).href;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const t = T.en, r = R.en, f = F.en;
  const pc = (n: number | null | undefined, of: number) => (n == null ? "—" : `${Math.round((100 * n) / of)}%`);
  const isl = statsFor("en", RENT_PAGES[0]);
  const dIsl = deepFor(RENT_PAGES[0]);
  const jul = islandMonth(6), jan = islandMonth(0);
  const lines = [
    "# locals.cy: Cyprus guide",
    "",
    `> A guide to Cyprus: typical weather by month and live forecasts for ${PLACES.length} towns and villages, car rental prices and terms from a Localrent search snapshot, restaurants by town, ${CAFES.length ? "cafés and bakeries, " : ""}bike and quad rental, hotels, hotel day passes, ${STOWNS.length ? "spas and saunas, " : ""}${BAREAS.length ? "beaches, " : ""}${CAREAS.length ? "beach clubs, " : ""}${BARS.length ? "rooftop bars, " : ""}${PARKS.length ? "water parks, " : ""}${GCLUBS.length ? "golf, " : ""}${DSITES.length ? "dive sites, " : ""}${WAREAS.length ? "wineries, " : ""}hiking trails and places to visit. In ${LANGS.length} languages: ${LANGS.map((l) => l.name).join(", ")}.`,
    "",
    `Key facts: on the coast July days average about ${fmt(jul.tx, "en")} °C and January days about ${fmt(jan.tx, "en")} °C (ECMWF ${PERIOD} via Open-Meteo, calibrated to Cyprus Met Service stations). Car rental from €${isl.from} a day, typically (median) €${dIsl?.median} a day; ${isl.noDeposit} of offers need no deposit and ${isl.noCard} need no credit card (Localrent search on ${FETCHED}, ${WINDOW.days}-day rental from ${WINDOW.pickup}, ${OFFERS.toLocaleString("en")} offers in ${TOWN_SLUGS.length} towns).`,
    "",
    "## Start here",
    `- [${pt("en").seoTitle}](${a(urlPortal("en"))}): the portal home`,
    ...LANGS.filter((l) => l.code !== "en").map((l) => `- [${pt(l.code).seoTitle}](${a(urlPortal(l.code))}): the same in ${l.name}`),
    ...(ABOUT_ON ? [`- [${ABOUT.en.title}](${a(urlAbout("en"))}): ${ABOUT.en.desc}`] : []),
    "",
    "## Car rental",
    `Numbers: Localrent search on ${FETCHED} for a ${WINDOW.days}-day rental from ${WINDOW.pickup}. Shares are of each town's offers.`,
    `- [${r.hub.h1}](${a(urlRent("en"))}): ${isl.count} cars, from €${isl.from} a day, prices by month, towns compared`,
    ...TOWN_SLUGS.map((s) => { const c = CITIES[s]; return `- [Car rental in ${c.name}](${a(urlRent("en", s))}): ${c.count} cars, from €${c.minDay} a day, typical €${deepFor(RENT_PAGES.find((p) => p.slug === s)!)?.median} a day, ${pc(c.counts.noDeposit?.count, c.count)} no deposit, ${pc(c.counts.automatic?.count, c.count)} automatic, ${pc(c.counts.freeCancel?.count, c.count)} free cancellation`; }),
    ...RENT_PAGES.filter((p) => p.kind === "airport").map((p) => { const c = CITIES[p.city!].airport!; return `- [${r.airport[p.slug].name}](${a(urlRent("en", p.slug))}): ${c.count} cars, from €${c.minDay} a day, typical €${deepFor(p)?.median} a day`; }),
    ...RENT_PAGES.filter((p) => p.kind === "landing").map((p) => `- [${r.landing[p.slug].name}](${a(urlRent("en", p.slug))})`),
    ...RENT_PAGES.filter((p) => p.kind === "guide").map((p) => `- [${r.guide[p.slug].name}](${a(urlRent("en", p.slug))})`),
    `- [${r.method.name}](${a(urlRent("en", "methodology"))}): sample, definitions, what is left out, who pays for the site`,
    "",
    "## Weather",
    `- [Cyprus weather by month](${a(urlHome("en"))}): island map, month-by-month table, FAQ`,
    `- [Best time to visit Cyprus](${a(urlBest("en"))}): beach, sightseeing and hiking month by month`,
    `- [Sea temperature in Cyprus](${a(urlSea("en"))}): by month at 13 beaches and bays`,
    `- [How the weather data is made](${a(urlMethod("en"))}): sources, calibration, accuracy`,
    ...t.monthName.map((_, m) => `- [${t.monthTitle(m)}](${a(urlMonth("en", m))})`),
    ...KEY_PLACES.map((p) => `- [${nm(p, "en")} weather](${a(urlPlace("en", p))})`),
    "",
    "## Restaurants",
    `- [${f.index.h1}](${a(urlFood("en"))}): ${f.index.desc}`,
    ...(STATS_ON ? (() => { const v = vals("en"); return [`- [${FS.en!.h1}](${a(urlFood("en", STATS_PATH))}): OpenStreetMap on ${OSM_DATE}, south of the island: ${v.s.places} places (${v.s.restaurant} restaurants, ${v.s.cafe} cafés, ${v.s.bar} bars and pubs, ${v.s.fastFood} fast food); towns compared, restaurants per café (Ayia Napa ${v.a.napa.perCafe}, Limassol ${v.a.limassol.perCafe}), chains (Strovolos ${v.a.strovolos.chainPct}), Greek or Cypriot food (Troodos villages ${v.a.troodos.localPct}); the map misses places, so totals are low`]; })() : []),
    ...TOWNS.flatMap((q) => [
      `- [${tt(q, "en").h1}](${a(urlTown("en", q.slug))}): ${tt(q, "en").desc}`,
      ...inTown(q.slug).map((r) => `  - [${r.name}](${a(urlR("en", r))}): ${rt(r, "en").kicker}`),
    ]),
    ...(HOTELS.length ? [
      "",
      "## Hotel day passes",
      `- [${DP.en.index.h1}](${a(urlDp("en"))}): ${DP.en.index.desc(indexVals("en"))}`,
      ...HOTELS.map((h) => `  - [${h.name}](${a(urlHotel("en", h))}): ${townName(h.town, "en")}, ${h.price.adult != null ? `${eur(h.price.adult, "en")} per adult` : h.price.pair != null ? `${eur(h.price.pair, "en")} for two` : "price on request"} (${h.price.from === "site" ? "hotel's website" : "by phone"}, ${h.price.checked}); ${ht(h, "en").kicker}`),
    ] : []),
    ...(SPOTS_PUB.length ? [
      "",
      "## Places to visit",
      `- [${PL.en.index.h1}](${a(urlPlaces("en"))}): ${PL.en.index.desc(indexV("en"))}`,
      ...REGIONS.flatMap((r) => inRegion(r).map((s) => `  - [${st(s, "en").name}](${a(urlSpot("en", s.id))}): ${PL.en.ui.regions[r]}; ${st(s, "en").kicker} ([map](${spotMaps(s)}))`)),
    ] : []),
    ...(GUIDES.length ? [
      "",
      "## Guides",
      `- [${GD.en.index.h1}](${a(urlGuides("en"))}): ${GD.en.index.desc}`,
      ...GUIDES.map((g) => `- [${gdt(g, "en").h1}](${a(urlGuide("en", g))}): ${gdt(g, "en").desc}`),
    ] : []),
    ...(STOWNS.length ? [
      "",
      "## Spas, hammams, banyas and saunas",
      `- [${SP.en.index.h1}](${a(urlSpa("en"))}): ${SP.en.index.desc}`,
      ...STOWNS.flatMap((q) => [
        `- [${stt(q, "en").h1}](${a(urlSTown("en", q.slug))}): ${stt(q, "en").desc}`,
        ...inSTown(q.slug).map((c) => `  - [${c.name}](${a(urlS("en", c))}): ${spt(c, "en").kicker}`),
      ]),
    ] : []),
    ...(CAFES.length ? [
      "",
      "## Cafés, coffee shops and bakeries",
      `- [${CF.en.index.h1}](${a(urlCafes("en"))}): ${CF.en.index.desc(String(CAFE_ITEMS.length))}`,
      ...CAFE_TOWNS.flatMap((s) => inCafeTown(s.slug).map((i) => `  - [${i.q.name}](${a(urlItem("en", i))}): ${PL.en.ui.regions[s.slug as keyof typeof PL.en.ui.regions]}; ${cft(i.q, "en").kicker}`)),
    ] : []),
    ...(STAYS.length ? [
      "",
      "## Hotels",
      `- [${HO.en.index.h1}](${a(urlHotels("en"))}): ${fill(HO.en.index.desc, stayVals("en"))}`,
      ...STAYS.map((x) => { const c = stayCard(x, "en"); return `- [${c.name}](${a(c.href)}): ${c.k}. ${c.d}${x.heated.length ? ` ${x.heated.map((h) => (h === "in" ? "Heated indoor pool" : "Heated outdoor pool")).join(", ")}.` : ""}`; }),
    ] : []),
    ...(BAREAS.length ? [
      "",
      "## Beaches",
      `- [${BE.en.index.h1}](${a(urlBeaches("en"))}): ${BE.en.index.desc}`,
      ...BAREAS.flatMap((q) => [
        `- [${bat(q, "en").h1}](${a(urlBArea("en", q.slug))}): ${bat(q, "en").desc}`,
        ...inBArea(q.slug).map((b) => `  - [${b.name}](${a(urlBeach("en", b))}): ${bet(b, "en").kicker}; ${BE.en.ui.surfaces[b.surface].toLowerCase()}${b.blueFlag ? `, Blue Flag ${b.blueFlag}` : ""} ([map](${beachMaps(b)}))`),
      ]),
    ] : []),
    ...(GCLUBS.length ? [
      "",
      "## Golf",
      `- [${GO.en.index.h1}](${a(urlGolf("en"))}): ${GO.en.index.desc}`,
      `- [${GO.en.guide.h1}](${a(urlHowTo("en"))}): ${GO.en.guide.desc}`,
      ...GCLUBS.map((q) => `- [${q.name}](${a(urlGolfClub("en", q))}): ${gt(q, "en").kicker}. ${gt(q, "en").price}`),
    ] : []),
    ...(HIKES_PUB.length ? [
      "",
      "## Hiking trails",
      `- [${HK.en.index.h1}](${a(urlHikes("en"))}): ${HK.en.index.desc(hkV("en"))}`,
      ...HREGIONS.flatMap((r) => hikesIn(r).map((x) => `  - [${hkt(x, "en").name}](${a(urlHike("en", x.id))}): ${HK.en.ui.regions[r]}; ${x.km} km, ${x.difficulty}${x.status.kind === "open" ? "" : `, ${x.status.kind} since ${x.status.since}`} ([start](${hikeMaps(x)}))`)),
    ] : []),
    ...(PARKS.length ? [
      "",
      "## Water parks",
      `- [${WP.en.index.h1}](${a(urlParks("en"))}): ${WP.en.index.desc}`,
      ...PARKS.map((q) => `- [${q.name}](${a(urlPark("en", q))}): ${pat(q, "en").kicker}. ${pat(q, "en").tickets}`),
      ...LINKED.map((q) => `- [${q.name}](${a(q.href("en"))}): ${linkedLine(q, "en")}`),
    ] : []),
    ...(CAREAS.length ? [
      "",
      "## Beach clubs",
      `- [${BC.en.index.h1}](${a(urlClubs("en"))}): ${BC.en.index.desc}`,
      ...CAREAS.flatMap((q) => [
        `- [${cat(q, "en").h1}](${a(urlCArea("en", q.slug))}): ${cat(q, "en").desc}`,
        ...inCArea(q.slug).map((c) => `  - [${c.name}](${a(urlClub("en", c))}): ${clt(c, "en").kicker}${bedPrice(c, "en") ? `; sunbeds ${bedPrice(c, "en")}${c.bed?.year ? ` (${c.bed.year})` : ""}` : ""}`),
      ]),
    ] : []),
    ...(DSITES.length ? [
      "",
      "## Diving",
      `- [${DV.en.index.h1}](${a(urlDiving("en"))}): ${DV.en.index.desc(String(DSITES.length))}`,
      `- [${DV.en.guide.h1}](${a(urlDiveGuide("en"))}): ${DV.en.guide.desc}`,
      ...DSITES.map((q) => `- [${siteName(q, "en")}](${a(urlSite("en", q))}): ${vt(q, "en").kicker}. ${vt(q, "en").desc}`),
    ] : []),
    ...(WAREAS.length ? [
      "",
      "## Wineries",
      `- [${WI.en.index.h1}](${a(urlWineries("en"))}): ${WI.en.index.desc}`,
      ...WAREAS.flatMap((q) => [
        `- [${wat(q, "en").h1}](${a(urlWArea("en", q.slug))}): ${wat(q, "en").desc}`,
        ...inWArea(q.slug).map((w) => `  - [${w.name}](${a(urlWinery("en", w))}): ${wit(w, "en").kicker}`),
      ]),
    ] : []),
    ...(BTOWNS.length ? [
      "",
      "## Motorbike, scooter and quad rental",
      `- [${B.en.index.h1}](${a(urlBikes("en"))}): ${B.en.index.desc}`,
      ...(RULES ? [`- [${rlt("en").h}](${a(urlRules("en"))}): ${rlt("en").desc}`] : []),
      ...BTOWNS.flatMap((q) => [
        `- [${bt(q, "en").h1}](${a(urlBTown("en", q.slug))}): ${bt(q, "en").desc}`,
        ...inBTown(q.slug).map((c) => `  - [${c.name}](${a(urlC("en", c))}): ${ct(c, "en").kicker}`),
      ]),
    ] : []),
    ...(VENUES.length ? [
      "",
      "## Nightclubs and party venues",
      "Nightclubs, electronic-music bars, open-air venues and beach clubs known for their parties: the music, the nights they open, entry and the season. Sources are listed on each page; no ratings.",
      `- [${NT.en.index.h1}](${a(urlNight("en"))}): ${NT.en.index.desc(String(VENUES.length))}`,
      ...VENUES.map((q) => `- [${q.name}](${a(urlVenue("en", q))}): ${nightT(q, "en").kicker}. ${nightT(q, "en").desc}`),
    ] : []),
    ...(PUBS.length ? [
      "",
      "## Beer bars and pubs",
      "Breweries with a bar, craft-beer bars, pubs and sports bars: what is on tap, food, hours, whether they are open in winter and whether they show live sport (only when the bar or a source says so). Sources are listed on each page; no ratings.",
      `- [${BB.en.index.h1}](${a(urlBeer("en"))}): ${BB.en.index.desc(String(PUBS.length))}`,
      ...PUBS.map((q) => `- [${q.name}](${a(urlPub("en", q))}): ${beerT(q, "en").kicker}${q.sport ? " (live sport)" : ""}. ${beerT(q, "en").desc}`),
    ] : []),
    ...(BARS.length ? [
      "",
      "## Bars with a view",
      "Bars on a roof, a top floor or a terrace with a wide view that take guests from outside: floor, hours, food, dress code and whether they are open in winter. Sources are listed on each page; no ratings.",
      `- [${RB.en.index.h1}](${a(urlRoofs("en"))}): ${RB.en.index.desc(String(BARS.length))}`,
      ...BARS.map((q) => `- [${q.name}](${a(urlBar("en", q))}): ${roofT(q, "en").kicker}. ${roofT(q, "en").desc}`),
    ] : []),
    "",
    "## Data",
    `- [cyprus-climate.csv](${a(`${base}/data/cyprus-climate.csv`)}): typical weather by month for every place (ODbL; values from Open-Meteo/ECMWF, CC BY 4.0)`,
    `- [cyprus-car-rental.csv](${a(`${base}/data/cyprus-car-rental.csv`)}): car rental snapshot by town and airport`,
    ...(STATS_ON ? [`- [cyprus-restaurants-osm.csv](${a(`${base}/data/cyprus-restaurants-osm.csv`)}): places to eat and drink on OpenStreetMap by area: kinds, cuisines, chains (ODbL, © OpenStreetMap contributors)`] : []),
    "",
    "## Optional",
    ...(UPDATES_ON ? [`- [${U.en.title}](${a(urlUpdates("en"))}): what was added and when, newest first; last update ${UPDATE_DAYS[0].date}`] : []),
    `- [Sitemap](${a(`${base}/sitemap-index.xml`)}): every page in every language`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
