// Beer bars, English: the reference for the other languages (same keys and signatures, `satisfies BeerDict`).
// Facts come only from src/data/beer/ and their sources; we have not been there on the portal's behalf, so no "we
// tried" and no ratings. Plain text only, no HTML. Names of bars, beers, breweries, streets and Instagram handles stay
// in Latin script in every language. A language goes live once its file exists and every bar has a text in it.
import type { Block } from "../guides/en";

export type S = string;
export interface QA { q: string; a: string }
export interface BeerText {
  /** shown above the H1 and in lists */
  kicker: S;
  /** <title>, up to 60 characters */
  seoTitle: S;
  /** meta description, 70–160 characters; also the summary on the cards */
  desc: S;
  lead: S;
  /** what there is to drink, a few words: the facts box and the table */
  beer: S;
  /** what there is to eat, a few words */
  food: S;
  /** which sport is shown, a few words; only for bars with `sport` */
  sport?: S;
  body: Block[];
  /** a sentence above the "See Instagram posts" button: what the Instagram posts on the page show */
  photosText: S;
  /** one line per Instagram post (by post id): what it shows, in our words */
  posts: Record<string, S>;
  faq: QA[];
}

export const beerEn = {
  nav: "Beer bars",
  /** /beer-bars/: every bar with filters, short tips, a table, general questions */
  index: {
    h1: "Beer bars and pubs in Cyprus",
    seoTitle: "Beer bars, pubs and sports bars in Cyprus",
    desc: (n: S) => `${n} beer bars, pubs and breweries in Cyprus, with a filter for live sport on TV: what is on tap, food, hours and which are open in winter.`,
    lead: (n: S) => `Craft beer from Cypriot breweries, an Irish pub with the match on every screen, or a pint by the sea. Here are ${n} beer bars and pubs. For each one: what is on tap, whether there is a kitchen, whether they show sport and when they open.`,
    pickH: "Which bar for what",
    /** `to`: slugs of the bars the line links to */
    picks: [
      { t: "Brewed in the bar", p: "Golem Brewhouse in old Nicosia brews its own beer: a Czech pilsner, a stout and IPAs. The Brewery in Larnaca pours draught beer under its own name.", to: ["golem-brewhouse", "the-brewery-larnaca"] },
      { t: "Craft beer on many taps", p: "Rotating craft beers: 12 taps at BrewFellas in Nicosia, 10 at Beeroom in Paphos, about 9 at The Brewing Hand in Larnaca.", to: ["brewfellas", "beeroom", "the-brewing-hand"] },
      { t: "The big match", p: "Bars that plan their evenings around football, rugby and Formula 1: many screens, and booking is wise on big nights.", to: ["nags-head-limassol", "moondogs", "oneills-paphos", "tamala-kitchen-bar"] },
      { t: "Irish music every night", p: "Paddy's in Ayia Napa has live Irish music every night of the season, from late March to the start of November.", to: ["paddys-ayia-napa"] },
      { t: "Open in winter by the sea", p: "In Protaras and Pernera many bars close for the winter. Pig n' Whistle in Kapparis and Tipsy O'Turtle in Pernera stay open.", to: ["pig-n-whistle-kapparis", "tipsy-o-turtle"] },
    ] as { t: S; p: S; to: S[] }[],
    filterH: "Show bars",
    count: (n: S) => `Bars: ${n}`,
    all: "All",
    areaLabel: "Area",
    tagLabel: "What you want",
    none: "No bars of this kind here yet.",
    tableH: "The bars compared",
    tableNote: "The hours are from the bars' own websites, from Google Maps or from listings checked in December 2026. Big matches change the hours, so call before you go. Press a name for its page.",
    cols: { bar: "Bar", town: "Town", kind: "Kind", sport: "Live sport", hours: "Hours", beer: "Beer" },
    faqH: "Beer bars and pubs in Cyprus: questions",
    faq: [
      { q: "Where can I watch football with a beer in Cyprus?", a: "Every town has bars that show live sport: tick \u201cLive sport\u201d in the filter above. The Nags Head in Limassol says it has 50 screens, O'Neills in Paphos 12, Tamala in Kiti near Larnaca 16. For a big match, book a table." },
      { q: "Which Cypriot beers will I find on tap?", a: "KEO, Carlsberg and Leon are on almost every menu we read. Craft bars add small Cypriot brewers, such as Pivo, Octo or Sandy, next to beers from abroad." },
      { q: "How much is a pint?", a: "On the menus we read in 2026, a pint or 50 cl of KEO cost from about \u20ac3.90 to \u20ac5.20, and Guinness from \u20ac6.50 to \u20ac7.50. Each bar's page gives its own prices with the date." },
      { q: "Are the bars open in winter?", a: "In Nicosia, Limassol, Larnaca and Paphos most bars are open all year. In Ayia Napa and Protaras several close from November to spring: tick \u201cOpen in winter\u201d in the filter." },
      { q: "Can I bring children?", a: "Many pubs here serve food and welcome families during the day, and some have a kids' menu. Late in the evening, on match nights and in live-music bars it gets loud and busy." },
    ] as QA[],
    howH: "How these pages are made",
    how: [
      "We have not tried these bars on the portal's behalf, and we do not rate them. Each page brings together the bar's own website or menu, news, beer databases and what Google Maps shows. All sources are listed at the bottom of each page.",
      "A bar is marked “Live sport” only when the bar itself or another source says that it shows matches. Which matches are on depends on the night: ask the bar before a big game.",
      "We checked every bar in December 2026 and left out places that have closed. The list covers the areas controlled by the Republic of Cyprus.",
      "Photos stay on Instagram. Posts appear on a page only when you press “See Instagram posts”; until then the page loads nothing from Instagram.",
    ],
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} beer bars and pubs: what is on tap, live sport on TV, hours.`,
    k: "Beer bars",
    h: "A pint and the match",
    s: (_n: S) => "beer bars and pubs",
    p: (v: { n: S; sport: S }) => `${v.n} breweries, craft-beer bars and pubs, ${v.sport} of them with sport on the screens. For each one: what is on tap, what there is to eat and when it is open.`,
    cta: "All beer bars",
    alt: "Glasses of beer on a bar table",
  },
  ui: {
    factsH: "At a glance",
    f: { kind: "Kind", beer: "On tap", food: "Food", sport: "Live sport", hours: "Hours", season: "Season", phone: "Phone", address: "Address" },
    kind: { brewery: "Brewery with a bar", craft: "Craft-beer bar", pub: "Pub", sports: "Sports bar" } as Record<S, S>,
    taps: (n: S) => `${n} taps`,
    daily: "daily",
    slot: { bar: "Bar", kitchen: "Kitchen", happy: "Happy hour" } as Record<S, S>,
    hoursFrom: { site: "from the bar's website", maps: "from Google Maps", listing: "from listings, December 2026" } as Record<S, S>,
    askHours: "No hours published, call first",
    /** chips and the facts box */
    winter: { open: "Open all year", closed: "Closed in winter", ask: "In winter: call first" } as Record<S, S>,
    winter1: { open: "Open", closed: "Closed", ask: "Call first" } as Record<S, S>,
    yes: "Yes",
    season: (m: S) => `Season: ${m}`,
    checked: (d: S) => `Checked on ${d}. Hours change on match days and with the season, so call before you go.`,
    photosH: (n: S) => `${n} on Instagram`,
    load: "See Instagram posts",
    own: "The bar's post",
    guest: "Guest's post",
    frame: (by: S) => `Instagram post by @${by}`,
    faqH: (n: S) => `${n}: questions`,
    sourcesH: "Sources",
    sourcesNote: "We have not been here ourselves. This page is put together from the sources below, in our own words.",
    kindSrc: {
      own: "the bar's own page", official: "official source", map: "map", site: "website", instagram: "Instagram post",
      review: "review", guide: "guide", listing: "listing", news: "news article",
    } as Record<S, S>,
    areas: { nicosia: "Nicosia", limassol: "Limassol", larnaca: "Larnaca", "ayia-napa": "Ayia Napa and Protaras", paphos: "Paphos" } as Record<S, S>,
    /** buttons of the filter and chips */
    tags: { sport: "Live sport", own: "Own beer", winter: "Open in winter", food: "Kitchen", terrace: "Terrace or garden", music: "Live music", quiz: "Quiz nights", games: "Pool or darts" } as Record<S, S>,
    map: "Open in Google Maps",
    moreH: "More beer bars",
    allCta: "All beer bars",
    weatherLink: (n: S) => `Weather in ${n} by month`,
  },
};
export type BeerDict = typeof beerEn;
