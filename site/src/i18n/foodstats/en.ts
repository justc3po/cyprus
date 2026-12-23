// Restaurant statistics (/restaurants/statistics/ and the "on the map" block of each town hub), English: the
// reference for the other languages (same keys and signatures, `satisfies FoodStatsDict`). Every number comes in `v`
// already formatted for the language (see lib/foodStats.ts `vals`); the texts never contain numbers of their own.
// Source: OpenStreetMap only (volunteer map, misses places): say "on the map", never "there are N restaurants in…".
// Plain text only, no HTML.

export type S = string;
type Fig = { places: S; restaurant: S; cafe: S; bar: S; fastFood: S; perCafe: S; barPct: S; chainPct: S; cafeChainPct: S; localPct: S; local: S; withCuisine: S; seafoodPct: S };
/** Formatted numbers handed to the texts. `a` = areas (see `areas` below for their names), `s` = south, `n` = north. */
export interface V {
  date: S;
  island: S; islandRestaurants: S;
  s: Fig & { hoursPct: S; websitePct: S; cuisinePct: S };
  n: Fig;
  a: Record<"napa" | "protaras" | "larnaca" | "nicosia" | "strovolos" | "limassol" | "eastLimassol" | "paphos" | "akamas" | "latchi" | "troodos", Fig>;
  /** resorts' chain share as a range, e.g. "2–4%" */
  resortChains: S;
  /** e.g. "Nicosia (203), Paphos (188) and Larnaca (159)", localized names */
  topRestaurants: S;
  brands: { name: S; n: S }[];
  guide: { found: S; listed: S; limassolFound: S; limassolListed: S };
}
export interface QA { q: S; a: S }
/** For the block on a town hub. */
export interface TownV { area: S; places: S; restaurant: S; cafe: S; bar: S; perCafe: S; southPerCafe: S; localPct: S | null; date: S }

export const statsEn = {
  /** breadcrumb and link text */
  crumb: "In numbers",
  h1: "Restaurants in Cyprus in numbers",
  /** <title>, up to 60 characters */
  seoTitle: "Restaurants in Cyprus in numbers: OpenStreetMap data",
  /** meta description, 70–160 characters */
  desc: (v: V) => `${v.s.places} places to eat and drink on the map of southern Cyprus, by town, cuisine and chain. OpenStreetMap data of ${v.date}, with a CSV.`,
  eyebrow: (v: V) => `OpenStreetMap, ${v.date}`,
  lead: (v: V) => `How many places to eat and drink each Cypriot town has on the map, which serve local food, where the chains are and how resorts differ from cities. Counted from OpenStreetMap on ${v.date}.`,
  tiles: { places: "places on the map", restaurant: "restaurants", cafe: "cafés", bar: "bars and pubs", fastFood: "fast food" },
  tilesNote: (v: V) => `South of the island, where our restaurant guide is. The north has another ${v.n.places} places on the map (see below).`,

  findingsH: "What the numbers show",
  findings: (v: V) => [
    `Resorts eat out, cities drink coffee. Ayia Napa has ${v.a.napa.perCafe} restaurants for every café on the map, and Akamas (Peyia and Coral Bay) ${v.a.akamas.perCafe}. Nicosia has ${v.a.nicosia.perCafe}, and Limassol ${v.a.limassol.perCafe}: the only area with more cafés than restaurants (the map also misses many of Limassol's new restaurants, see below).`,
    `Bars belong to the resorts: about one place in four is a bar or a pub in Ayia Napa (${v.a.napa.barPct}) and Protaras (${v.a.protaras.barPct}), against ${v.a.nicosia.barPct} in Nicosia, ${v.a.limassol.barPct} in Limassol and ${v.a.troodos.barPct} in the Troodos villages.`,
    `Chains belong to the cities. In Strovolos, the suburb south of central Nicosia, ${v.a.strovolos.chainPct} of the places carry a chain's brand, and ${v.a.strovolos.cafeChainPct} of its cafés. Nicosia has ${v.a.nicosia.chainPct}, Limassol ${v.a.limassol.chainPct}, Larnaca ${v.a.larnaca.chainPct}; the resorts ${v.resortChains}; the Troodos villages ${v.a.troodos.chainPct}.`,
    `Local food is mountain food. Of the Troodos village restaurants whose cuisine is on the map, ${v.a.troodos.localPct} serve Greek or Cypriot food (${v.a.troodos.local} of ${v.a.troodos.withCuisine}), and ${v.a.latchi.localPct} around Polis and Latchi. In Limassol it is ${v.a.limassol.localPct}, in Larnaca ${v.a.larnaca.localPct}.`,
    `Fish is a coast thing, but not on every coast: fish and seafood are noted for ${v.a.latchi.seafoodPct} of the restaurants with a known cuisine around Polis and Latchi and ${v.a.eastLimassol.seafoodPct} in East Limassol, against ${v.a.limassol.seafoodPct} in Limassol itself and ${v.a.nicosia.seafoodPct} in Nicosia.`,
    `The chain with the most places on the map sells coffee, not burgers: ${v.brands[0].name} (${v.brands[0].n}), then ${v.brands[1].name} (${v.brands[1].n}), ${v.brands[2].name} (${v.brands[2].n}) and ${v.brands[3].name} (${v.brands[3].n}).`,
  ],

  tableH: "Towns compared",
  tableNote: "Places on OpenStreetMap by area. Restaurants per café: how many restaurants there are for each café. Local food: share of the restaurants with a known cuisine that serve Greek or Cypriot food.",
  cols: { area: "Area", places: "Places", restaurant: "Restaurants", cafe: "Cafés", bar: "Bars", fastFood: "Fast food", perCafe: "Restaurants per café", chain: "Chains", local: "Local food" },
  /** total row */
  south: "South of the island",
  north: "North of the island",
  /** area names in tables and texts */
  areas: {
    napa: "Ayia Napa", protaras: "Protaras (Paralimni–Deryneia)", larnaca: "Larnaca", nicosia: "Nicosia", strovolos: "Strovolos",
    limassol: "Limassol", eastLimassol: "East Limassol (Germasogeia)", paphos: "Paphos", akamas: "Peyia and Coral Bay (Akamas)",
    latchi: "Polis and Latchi", troodos: "Troodos villages",
  },

  perCafeH: "Restaurants per café",
  perCafeNote: "The resorts of the east and west have two to four restaurants for every café; the cities have about one.",
  cuisineH: "What the restaurants cook",
  cuisineNote: (v: V) => `Share of the ${v.s.withCuisine} restaurants in the south whose cuisine is on the map. A restaurant with several cuisines counts in each, so the shares add up to more than 100%.`,
  family: {
    local: "Greek and Cypriot", italian: "Italian and pizza", seafood: "Fish and seafood", asian: "Asian", grill: "Grill and steak",
    mediterranean: "Mediterranean", middleEast: "Middle Eastern and kebab", burger: "Burgers and American", indian: "Indian", international: "International",
  },
  chainsH: "Chains",
  chainsNote: "Share of places that carry a chain's brand on the map, by area.",
  brandsH: "Chains with the most places",
  brandCols: { brand: "Chain", places: "Places", kind: "Mostly" },
  kind: { cafe: "café", restaurant: "restaurant", fastFood: "fast food", bar: "bar", other: "other" },

  mapH: "How complete the map is",
  map: (v: V) => [
    `OpenStreetMap is drawn by volunteers, so it misses places, above all new ones. To see how many, we looked for the ${v.guide.listed} restaurants of our own guide: ${v.guide.found} are on the map. In Limassol, where many of them opened in the last few years, only ${v.guide.limassolFound} of ${v.guide.limassolListed}.`,
    `So the real number of places is higher than the totals on this page. Shares and the comparison between areas hold up better than the totals.`,
    `Details are thinner still: opening hours are on the map for ${v.s.hoursPct} of the places, a website for ${v.s.websitePct}, the cuisine for ${v.s.cuisinePct}.`,
  ],
  northH: "The north of the island",
  northText: (v: V) => `The north of the island has ${v.n.places} places on OpenStreetMap: ${v.n.restaurant} restaurants, ${v.n.cafe} cafés, ${v.n.bar} bars and pubs and ${v.n.fastFood} fast food places. Chains are rarer there (${v.n.chainPct} of places). Our restaurant guide covers the south, so the tables above are for the south.`,

  methodH: "How we counted",
  method: (v: V) => [
    `The numbers come from OpenStreetMap, the map anyone can edit, as it stood on ${v.date}. Through the Overpass API we downloaded every place in Cyprus tagged as a restaurant, café, fast food, bar, pub, beer garden, ice cream shop or food court: ${v.island} places on the whole island.`,
    `Each place is counted in the area whose outline on OpenStreetMap contains it. The areas are the municipalities of the 2024 local government reform; the Troodos villages are five community clusters: Troodos, the Limassol wine villages, Solea, North Marathasa and Oreini. A place drawn twice, as a point and as a building, counts once.`,
    `The kind of place is OpenStreetMap's amenity tag; pubs and beer gardens count as bars. A chain is a place with a brand tag. The cuisine is the cuisine tag of restaurants; Greek and Cypriot food covers the values greek, cypriot, regional, local and meze. Shares are shown only when they rest on at least 20 places.`,
  ],
  scriptLink: "The script that makes these numbers",
  dataH: "Data",
  dataText: "The table by area, with every count used on this page, as a CSV file. Like the OpenStreetMap data it comes from, it is available under the Open Database License.",
  dataLink: "Download the table (CSV)",
  licence: "Map data © OpenStreetMap contributors",

  faqH: "Questions",
  faq: (v: V): QA[] => [
    { q: "How many restaurants are there in Cyprus?", a: `OpenStreetMap shows ${v.s.restaurant} restaurants in the south of the island and ${v.n.restaurant} in the north, ${v.islandRestaurants} in all; with cafés, bars and fast food, ${v.island} places. The real number is higher: the map misses places, new ones above all.` },
    { q: "Which town in Cyprus has the most restaurants?", a: `On the map: ${v.topRestaurants}. Counts are by municipality, so the suburbs that are municipalities of their own, such as Strovolos next to Nicosia or Germasogeia next to Limassol, are counted apart.` },
    { q: "Where in Cyprus is it easiest to find Cypriot food?", a: `In the Troodos villages: ${v.a.troodos.localPct} of the restaurants with a known cuisine there serve Greek or Cypriot food, against ${v.s.localPct} across the south. Polis and Latchi come next with ${v.a.latchi.localPct}.` },
    { q: "Where are the most bars?", a: `In the resorts of the east: bars and pubs are ${v.a.napa.barPct} of the places on the map in Ayia Napa and ${v.a.protaras.barPct} in Protaras, against ${v.s.barPct} across the south.` },
    { q: "Can I use these numbers?", a: "Yes. Cite OpenStreetMap contributors and this page. The CSV file is under the Open Database License, like the map data it comes from." },
  ],
  moreH: "More",

  /** block on a town hub */
  townH: (area: S) => `${area} on the map`,
  townText: (x: TownV) => `${x.places} places to eat and drink on OpenStreetMap: ${x.restaurant} restaurants, ${x.cafe} cafés and ${x.bar} bars and pubs. That is ${x.perCafe} restaurants per café, against ${x.southPerCafe} across the south of the island.${x.localPct ? ` ${x.localPct} of the restaurants with a known cuisine serve Greek or Cypriot food.` : ""}`,
  townNote: (x: TownV) => `OpenStreetMap, ${x.date}. The map misses some places, new ones above all.`,
  townLink: "All towns compared",
  /** card on the section's front page */
  indexText: "How many restaurants, cafés and bars each town has on the map, which serve local food and where the chains are.",
};
export type FoodStatsDict = typeof statsEn;
