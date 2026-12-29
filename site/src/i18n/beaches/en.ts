// Beaches, English: the reference for the other languages (same keys and signatures, `satisfies BeachesDict`).
// Facts come only from src/data/beaches/ and its sources; we have not swum there on the portal's behalf, so no "we
// tried", no ratings and no safety advice of our own beyond the general lines below. Plain text only, no HTML.
// Beach names, place names, Instagram handles and organisation names (FEE, CYMEPA) stay in Latin script in every
// language. A language goes live once its file exists and every published beach has a text in it (lib/beaches.ts).

export type S = string;
export interface QA { q: string; a: string }
export interface BeachText {
  /** where it is, in this language ("Kyperounta, Pitsilia, at about 1,450 m"); the data's `place` is the fallback */
  place?: S;
  /** shown above the H1 and in lists */
  kicker: S;
  /** <title>, up to 60 characters */
  seoTitle: S;
  /** meta description, 70–160 characters; also the summary on the area page */
  desc: S;
  lead: S;
  /** values for the facts box: the sand or pebbles and the water, what is on the beach, the lifeguard season with
   *  its source's date ("" when no source gives it) */
  surface: S; facilities: S; season: S;
  body: { h: S; p: S[] }[];
  /** one line per Instagram post (by post id): what it shows, in our words */
  posts: Record<string, S>;
  /** a sentence above the "See Instagram posts" button: what the Instagram posts on the page show */
  photosText: S;
  faq: QA[];
}

export const beachesEn = {
  nav: "Beaches",
  /** /beaches/: areas, every beach in one table, how the pages are made, general questions */
  index: {
    h1: "Beaches in Cyprus",
    seoTitle: "Beaches in Cyprus: sand, Blue Flag and lifeguards by area",
    desc: "Cyprus beaches area by area: sand or pebbles, the latest Blue Flag year, lifeguards, sunbeds and showers, and the exact point on Google Maps.",
    lead: "One page per beach, grouped by stretch of coast: organised town beaches with sunbeds and lifeguards, and wild coves you reach on foot. Sand or pebbles, how the water gets deep, the latest Blue Flag year, what is on the beach and how to get there.",
    areasH: "Areas",
    listH: "Beaches",
    count: (n: S) => `Beaches: ${n}`,
    tableH: "All beaches compared",
    /** n: number of beaches in the table */
    tableNote: (n: S) => `${n} beaches. Blue Flag: the latest year the beach is on the list. Lifeguards: what the sources say for the summer season. Press a beach for its page.`,
    cols: { beach: "Beach", area: "Area", surface: "Sand or pebbles", blueFlag: "Blue Flag", lifeguard: "Lifeguards", goodFor: "Good for" },
    howH: "How these pages are made",
    how: [
      "We have not tested these beaches on the portal's behalf, and we do not rate them. Each page brings together the Blue Flag list, the official tourism pages, maps and what the press wrote, and every source is listed at the bottom of the page.",
      "Blue Flags and lifeguards change from season to season. Each page gives the year of the Blue Flag list and the date of its sources; on the day, the flags on the beach itself are what count.",
      "The Google Maps button opens the middle of the beach, taken from OpenStreetMap or an official source, not the nearest hotel or car park.",
      "Photos stay on Instagram. The posts appear on the page only when you press “See Instagram posts”; until then the page loads nothing from Instagram.",
    ],
    faqH: "Beaches in Cyprus: questions",
    faq: [
      { q: "What is a Blue Flag beach?", a: "Blue Flag is an award given every year by the Foundation for Environmental Education (FEE) to beaches that meet its rules on water quality, safety, services and environmental care. In Cyprus the programme is run by CYMEPA, the Cyprus Marine Environment Protection Association. The flag is given for one season at a time, so a beach can drop off the list; each page shows the latest year we found the beach on it." },
      { q: "When are lifeguards on duty?", a: "On organised beaches lifeguards usually work during the day in the bathing season, roughly from May to October. Dates and hours differ from beach to beach and from year to year, so check the lifeguard tower and the beach's own flag when you arrive. Wild coves usually have no lifeguards at all." },
      { q: "Do you pay to use a beach in Cyprus?", a: "Walking onto a beach and swimming costs nothing. On organised beaches you pay for sunbeds and umbrellas, usually per item for the day; where a source gives the price, the beach's page shows it with its date." },
      { q: "Which beaches suit small children?", a: "Look for sandy beaches marked “Families” in the table: the sources describe shallow water that deepens slowly, and most of them have lifeguards in season. Rocky coves and sea caves are better for strong swimmers." },
      { q: "When is the sea warm enough to swim?", a: "Most people swim in Cyprus from June to November, when the sea is warmest; the sea temperature page of this site gives the average for each month at beaches around the island." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of beaches */
    d: (n: S) => `${n} beaches by area: sand or pebbles, Blue Flag, lifeguards and the point on the map.`,
    k: "Beaches",
    h: "Sand, pebbles and coves",
    s: (_n: S) => "beaches with their own page",
    p: (v: { n: S; areas: S }) => `${v.n} beaches in ${v.areas} areas, from organised town beaches with lifeguards to wild coves: sand or pebbles, the latest Blue Flag year, what is on the beach and the exact point on Google Maps.`,
    cta: "All beaches",
    alt: "Turquoise water, rows of sunbeds and a rocky islet at Fig Tree Bay in Protaras, seen from above",
  },
  ui: {
    factsH: "At a glance",
    place: "Where",
    surface: "Sand or pebbles",
    blueFlag: "Blue Flag",
    /** y: the year of the latest Blue Flag list the beach is on */
    blueFlagYear: (y: S) => `On the ${y} list`,
    noBlueFlag: "Not on a recent list",
    lifeguard: "Lifeguards",
    facilities: "On the beach",
    goodFor: "Good for",
    coords: "Coordinates",
    map: "Open in Google Maps",
    checked: (d: S) => `Checked on ${d}. Flags, lifeguards and sunbed prices change every season: look at the flags on the beach when you arrive.`,
    photosH: (n: S) => `${n} on Instagram`,
    own: "The beach's own post",
    guest: "Visitor's post",
    load: "See Instagram posts",
    frame: (by: S) => `Instagram post by @${by}`,
    faqH: (n: S) => `${n}: questions`,
    sourcesH: "Sources",
    sourcesNote: "This page is put together from the sources below, in our own words.",
    kindSrc: {
      official: "official source", map: "map", own: "the beach's own pages", site: "website", instagram: "Instagram post",
      review: "review", guide: "travel guide", listing: "listing", news: "news article",
    } as Record<S, S>,
    surfaces: { sand: "Sand", pebble: "Pebbles", mixed: "Sand and pebbles", rocky: "Rocks" } as Record<S, S>,
    lifeguards: { summer: "In season", none: "None", unknown: "No source says" } as Record<S, S>,
    /** chip on a card when lifeguards work in season */
    lifeguardChip: "Lifeguards in season",
    /** chip on a card: the latest Blue Flag year */
    blueFlagChip: (y: S) => `Blue Flag ${y}`,
    facility: {
      sunbeds: "Sunbeds", umbrellas: "Umbrellas", showers: "Showers", toilets: "Toilets", changing: "Changing cabins",
      parking: "Parking", bar: "Beach bar", restaurant: "Restaurant", watersports: "Water sports",
      accessible: "Wheelchair access", seatrac: "Seatrac sea chair",
    } as Record<S, S>,
    good: {
      families: "Families", swimming: "Swimming", snorkelling: "Snorkelling", quiet: "Quiet", lively: "Beach bars and music",
      sunset: "Sunset", wild: "Wild, no facilities",
    } as Record<S, S>,
    /** the mark of the beaches where sea turtles nest or are often seen in the water (`turtles` in the data) */
    turtles: { label: "Sea turtles", how: "The mark “Sea turtles” goes to beaches where, by the Fisheries Department and the press, turtles nest every year or are often seen in the water. Keep your distance: touching or feeding them is against the law." },
    weatherLink: (n: S) => `Weather in ${n} by month`,
    seaLink: "Sea temperature by month",
    rentLink: (n: S) => `Car rental in ${n}`,
    foodLink: (n: S) => `Restaurants in ${n}`,
  },
};
export type BeachesDict = typeof beachesEn;
