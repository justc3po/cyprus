// Clubs and parties, English: the reference for the other languages (same keys and signatures, `satisfies NightDict`).
// Facts come only from src/data/night/ and their sources; we have not been there on the portal's behalf, so no "we
// tried" and no ratings. Plain text only, no HTML. Names of clubs, DJs, streets and Instagram handles stay in Latin
// script in every language. A language goes live once its file exists and every place has a text in it.
import type { Block } from "../guides/en";

export type S = string;
export interface QA { q: string; a: string }
export interface NightText {
  /** shown above the H1 and in lists */
  kicker: S;
  /** <title>, up to 60 characters */
  seoTitle: S;
  /** meta description, 70–160 characters; also the summary on the cards */
  desc: S;
  lead: S;
  /** the music, a few words: the facts box, the card and the table */
  music: S;
  /** how one gets in, a few words: free entry, a fee, tickets online */
  entry: S;
  /** age limit and dress code, a few words, only when a source gives them */
  door?: S;
  body: Block[];
  /** a sentence above the "See Instagram posts" button: what the Instagram posts on the page show */
  photosText: S;
  /** one line per Instagram post (by post id): what it shows, in our words */
  posts: Record<string, S>;
  faq: QA[];
}

export const nightEn = {
  nav: "Clubs and parties",
  /** /nightclubs/: every place with filters, short tips, a table, general questions */
  index: {
    h1: "Nightclubs and party venues in Cyprus",
    seoTitle: "Nightclubs in Cyprus: Ayia Napa, Limassol and more",
    desc: (n: S) => `${n} nightclubs, electronic-music bars and open-air party venues in Cyprus: the music, which nights they open, entry and which stay open in winter.`,
    lead: (n: S) => `Ayia Napa's clubbing square in summer, techno in a Limassol bar, a beach party at sunset. Here are ${n} clubs and party venues. For each one: the music, the nights it opens, how to get in and whether it runs in winter.`,
    pickH: "Which place for what",
    /** `to`: slugs of the places the line links to, or "<kind>:<path>" for another page of ours */
    picks: [
      { t: "The Ayia Napa square in summer", p: "Clubs and dance bars stand side by side around the square, from April to October: Castle Club with several rooms, Black n White for hip hop and RnB, the open-air Encore and Pirates Inn. Most get going after midnight.", to: ["castle-club", "black-n-white-ayia-napa", "encore-ayia-napa", "pirates-inn-ayia-napa"] },
      { t: "House and techno in town, all year", p: "Small bars with DJs in the old town of Limassol and a techno club in Nicosia. They run in winter too, with guest DJs from abroad on many weekends.", to: ["mason-limassol", "dusty-munky", "sousami-limassol", "maze-limassol", "sllip-nicosia"] },
      { t: "Big names and festivals", p: "The old ETKO winery in Limassol holds winter DJ nights in its Hangar and open-air festivals in spring and autumn.", to: ["etko-limassol"] },
      { t: "Dancing by day on the beach", p: "Sunday parties at Guaba in Limassol, afternoon foam parties at Nissi Bay, sunset house at Tulum near Protaras and open-air techno days at Sandy Beach in Lempa.", to: ["guaba-limassol", "nissi-bay-beach-bar", "tulum-beach-bar", "sandy-beach-lempa"] },
      { t: "Raves in the open air", p: "Sacred Garden near Pyrgos holds raves with psytrance and techno through the year, some with camping. Our guide to the party year lists the series that move from place to place.", to: ["sacred-garden"] },
    ] as { t: S; p: S; to: S[] }[],
    filterH: "Show places",
    count: (n: S) => `Places: ${n}`,
    all: "All",
    areaLabel: "Area",
    tagLabel: "Music and season",
    none: "No places of this kind here yet.",
    tableH: "The places compared",
    tableNote: "Nights and hours are from the places' own websites, from Google Maps or from listings checked in December 2026. Clubs change their nights with the season and the event, so check their Instagram before you go. Press a name for its page.",
    cols: { name: "Place", town: "Town", kind: "Kind", season: "Season", hours: "Nights and hours", music: "Music" },
    faqH: "Nightclubs in Cyprus: questions",
    faq: [
      { q: "When is the party season in Cyprus?", a: "Ayia Napa and the beach clubs work from April or May to October. In winter the parties move to the town clubs of Limassol and Nicosia, and the season of big DJ nights at ETKO runs from November to February." },
      { q: "Where can I go out in winter?", a: "Limassol and Nicosia: Mason, Dusty Munky, Sousami, Maze, TZAR, S//IP and the Hangar at ETKO. In Ayia Napa, Black n White and Encore open at weekends. Tick \u201cOpen in winter\u201d in the filter." },
      { q: "How much does entry cost?", a: "Bars with DJs are often free. For guest DJ nights the sites we read sold tickets from about \u20ac10 to \u20ac30 in 2026, more for festivals. Each page gives the prices we found, with the year." },
      { q: "How old do I have to be?", a: "Most events ask for 18+, and The Castle Club asks for 20+. Take an ID with a photo." },
      { q: "Are there clubs in northern Cyprus here?", a: "No. This list covers the areas controlled by the Republic of Cyprus." },
    ] as QA[],
    howH: "How these pages are made",
    how: [
      "We have not been to these places on the portal's behalf, and we do not rate them. Each page brings together the place's own website, ticket sites, news and what Google Maps shows. All sources are listed at the bottom of each page.",
      "We list nightclubs, electronic-music bars with DJs, open-air venues and beach clubs known for their parties. Bars without dancing are in our other bar sections. Strip clubs and cabarets are not listed.",
      "We checked every place in December 2026 and left out places that have closed. The list covers the areas controlled by the Republic of Cyprus.",
      "Photos stay on Instagram. Posts appear on a page only when you press “See Instagram posts”; until then the page loads nothing from Instagram.",
    ],
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} nightclubs and party venues: music, nights, entry and the summer season.`,
    k: "Clubs and parties",
    h: "Where to dance",
    s: (_n: S) => "clubs and party venues",
    p: (v: { n: S; year: S }) => `${v.n} nightclubs, electronic-music bars and open-air venues, ${v.year} of them open all year. For each one: the music, the nights it opens and how to get in.`,
    cta: "All clubs and parties",
    alt: "A bar lit up at night in Ayia Napa",
  },
  ui: {
    factsH: "At a glance",
    f: { kind: "Kind", music: "Music", entry: "Entry", door: "Age and dress code", hours: "Nights and hours", season: "Season", phone: "Phone", address: "Address" },
    kind: { club: "Nightclub", electronic: "Electronic-music bar", openair: "Open-air venue", beach: "Beach club with parties", live: "Live-music club" } as Record<S, S>,
    daily: "daily",
    hoursFrom: { site: "from the place's website", maps: "from Google Maps", listing: "from listings, December 2026" } as Record<S, S>,
    askHours: "No hours published, check their Instagram",
    /** chips and the facts box */
    season: { year: "Open all year", summer: "Summer season only", ask: "Season: check first" } as Record<S, S>,
    season1: { year: "All year", summer: "Summer", ask: "Check first" } as Record<S, S>,
    yes: "Yes",
    checked: (d: S) => `Checked on ${d}. Nights and line-ups change with the season, so check their Instagram before you go.`,
    photosH: (n: S) => `${n} on Instagram`,
    load: "See Instagram posts",
    own: "The venue's post",
    guest: "Guest's post",
    frame: (by: S) => `Instagram post by @${by}`,
    faqH: (n: S) => `${n}: questions`,
    sourcesH: "Sources",
    sourcesNote: "We have not been here ourselves. This page is put together from the sources below, in our own words.",
    kindSrc: {
      own: "the venue's own page", official: "official source", map: "map", site: "website", instagram: "Instagram post",
      review: "review", guide: "guide", listing: "listing", news: "news article",
    } as Record<S, S>,
    areas: { "ayia-napa": "Ayia Napa and Protaras", limassol: "Limassol", nicosia: "Nicosia", larnaca: "Larnaca", paphos: "Paphos" } as Record<S, S>,
    /** buttons of the filter and chips */
    tags: { year: "Open in winter" } as Record<S, S>,
    music: { house: "House", techno: "Techno", rnb: "Hip hop and RnB", commercial: "Pop and dance hits", greek: "Greek music", live: "Live bands" } as Record<S, S>,
    map: "Open in Google Maps",
    moreH: "More clubs and party venues",
    allCta: "All clubs and parties",
    weatherLink: (n: S) => `Weather in ${n} by month`,
  },
};
export type NightDict = typeof nightEn;
