// Rooftop bars, English: the reference for the other languages (same keys and signatures, `satisfies RoofDict`).
// Facts come only from src/data/rooftops/ and their sources; we have not been there on the portal's behalf, so no "we
// tried" and no ratings. Plain text only, no HTML. Names of bars, hotels, streets and Instagram handles stay in Latin
// script in every language. A language goes live once its file exists and every bar has a text in it (lib/rooftops.ts).
import type { Block } from "../guides/en";

export type S = string;
export interface QA { q: string; a: string }
export interface RoofText {
  /** shown above the H1 and in lists */
  kicker: S;
  /** <title>, up to 60 characters */
  seoTitle: S;
  /** meta description, 70–160 characters; also the summary on the cards */
  desc: S;
  lead: S;
  /** what there is to eat and drink, a few words: the facts box and the table */
  food: S;
  /** dress code and minimum age, when the bar states them */
  dress?: S;
  body: Block[];
  /** a sentence above the "See Instagram posts" button: what the Instagram posts on the page show */
  photosText: S;
  /** one line per Instagram post (by post id): what it shows, in our words */
  posts: Record<string, S>;
  faq: QA[];
}

export const rooftopsEn = {
  nav: "Bars with a view",
  /** /rooftop-bars/: every bar with filters, short tips, a table, general questions */
  index: {
    h1: "Rooftop bars and bars with a view in Cyprus",
    seoTitle: "Rooftop bars and bars with a view in Cyprus",
    desc: (n: S) => `${n} bars with a view in Cyprus, almost all on a roof, from Nicosia and Limassol to Ayia Napa and Paphos: hours, food, dress code and which are open in winter.`,
    lead: (n: S) => `A drink, the sunset and the city, the sea or the hills below you. Here are ${n} bars with a view, almost all of them on a roof. For each one: how high it is, when it opens, what there is to eat, how to dress and whether it works in winter.`,
    pickH: "Which bar for what",
    /** `to`: slugs of the bars the line links to */
    picks: [
      { t: "The highest", p: "Sky Bar in Larnaca is on the 16th floor, Ethers in Limassol is on the 13th.", to: ["sky-bar-radisson-larnaca", "ethers-nyx-limassol"] },
      { t: "In winter", p: "Six bars work in winter too: two in Larnaca, one each in Limassol, Ayia Napa and Peyia, and one in the hills above Paphos.", to: ["memories", "sky-bar-radisson-larnaca", "ethers-nyx-limassol", "glasshouse", "neos-roof-garden", "bar-m-minthis"] },
      { t: "With a pool", p: "In Ayia Napa you can spend the day by the pool on the roof and stay for the evening.", to: ["napa-view-sky-lounge", "ethers-nyx-limassol"] },
      { t: "Sushi with a view", p: "Japanese and Asian kitchens on the roofs of Nicosia and Protaras.", to: ["seline", "7-skies", "hippocampus"] },
      { t: "Something unusual", p: "At REVO in Protaras the floor slowly turns, so the view changes while you sit.", to: ["revo"] },
      { t: "A view without a roof", p: "BAR-M at the Minthis resort looks over the hills above Paphos. Cliff Bar stands on the cliff above Konnos Bay and opens from April to November.", to: ["bar-m-minthis", "food:ayia-napa/cliff-bar"] },
    ],
    filterH: "Show bars",
    count: (n: S) => `Bars: ${n}`,
    all: "All",
    areaLabel: "Area",
    tagLabel: "What you want",
    none: "No bars of this kind here yet.",
    tableH: "The bars compared",
    tableNote: "The hours are from the bars' own websites, from Google Maps or from news of the summer of 2026. They change with the season, so call before you go. Press a name for its page.",
    cols: { bar: "Bar", town: "Town", floor: "Floor", hours: "Hours", winter: "In winter", food: "Food and drinks" },
    faqH: "Rooftop bars and views in Cyprus: questions",
    faq: [
      { q: "When is the season for rooftop bars in Cyprus?", a: "From May to October most of them are open. AMARA in Limassol works from May to November, the bar of the Asterias hotel in Ayia Napa from 15 May to 15 October. In winter many close completely." },
      { q: "Which rooftop bars are open in winter?", a: "Memories and Sky Bar in Larnaca, Ethers in Limassol, GlassHouse in Ayia Napa, Neo's in Peyia and BAR-M in Tsada. Memories has a glazed room, Sky Bar has tables by big windows, Neo's puts out heaters and blankets, and BAR-M has an indoor room and a fire pit." },
      { q: "Can I go to a hotel's rooftop bar if I am not staying there?", a: "Yes, all the bars on this page take guests from outside. In summer it is better to book, and for dinner at Ouranos in Paphos you have to." },
      { q: "How should I dress?", a: "Hotels are the strictest. AMARA does not let you in with flip-flops, swimwear, sleeveless shirts or torn jeans. Ouranos asks you not to come in beachwear, but neat shorts and sandals are fine. GlassHouse and Balza ask for smart casual." },
      { q: "Can I bring children?", a: "Not everywhere. AMARA takes guests from the age of 16, Napa View is for adults only, and Balza was from 21 in 2025. Neo's in Peyia calls itself a place for families too." },
      { q: "What time should I come for the sunset?", a: "In June the sun sets a little after eight, at the beginning of October around half past six, in December before five. Some bars open only at seven, so in autumn you can miss it. Look at the hours in the table." },
    ] as QA[],
    howH: "How these pages are made",
    how: [
      "We have not tried these bars on the portal's behalf, and we do not rate them. Each page brings together the bar's own website, news of the last season and what Google Maps shows. All sources are listed at the bottom of each page.",
      "We checked every bar in December 2026. We left out bars that have closed, and places where we could not confirm the view or that the bar takes guests from outside the hotel. If a bar is not on a roof, its page says so.",
      "The list covers the areas controlled by the Republic of Cyprus.",
      "Photos stay on Instagram. Posts appear on a page only when you press “See Instagram posts”; until then the page loads nothing from Instagram.",
    ],
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} bars with a view: floor, hours, food and which are open in winter.`,
    k: "Bars with a view",
    h: "Sunset from the roof",
    s: (_n: S) => "bars with a view",
    p: (v: { n: S; winter: S }) => `${v.n} bars above the city, the sea and the hills, ${v.winter} of them open all year. For each one: which floor, when it opens, what there is to eat and how to dress.`,
    cta: "All bars with a view",
    alt: "The sea by the port of Limassol after sunset",
  },
  ui: {
    factsH: "At a glance",
    f: { floor: "Floor", hours: "Hours", season: "Season", food: "Food and drinks", dress: "Dress code and age", phone: "Phone", address: "Address", hotel: "Hotel" },
    /** a: number of the floor, as the bar writes it */
    floor: (n: S) => `Floor ${n}`,
    daily: "daily",
    slot: { drinks: "Drinks", dinner: "Dinner", brunch: "Brunch", pool: "Pool", bar: "Bar" } as Record<S, S>,
    hoursFrom: { site: "from the bar's website", maps: "from Google Maps", summer26: "in the summer of 2026" } as Record<S, S>,
    askHours: "No hours published, call first",
    ground: "Not on a roof",
    /** chips and the facts box */
    winter: { open: "Open all year", closed: "Closed in winter", ask: "In winter: call first" } as Record<S, S>,
    /** the short form in the table */
    winter1: { open: "Open", closed: "Closed", ask: "Call first" } as Record<S, S>,
    season: (m: S) => `Season: ${m}`,
    checked: (d: S) => `Checked on ${d}. Hours change with the season, so call before you go.`,
    photosH: (n: S) => `${n} on Instagram`,
    load: "See Instagram posts",
    own: "The bar's post",
    guest: "Guest's post",
    frame: (by: S) => `Instagram post by @${by}`,
    faqH: (n: S) => `${n}: questions`,
    sourcesH: "Sources",
    sourcesNote: "We have not been here ourselves. This page is put together from the sources below, in our own words.",
    kindSrc: {
      own: "the bar's or hotel's own page", official: "official source", map: "map", site: "website", instagram: "Instagram post",
      review: "review", guide: "guide", listing: "listing", news: "news article",
    } as Record<S, S>,
    areas: { nicosia: "Nicosia", limassol: "Limassol", larnaca: "Larnaca", "ayia-napa": "Ayia Napa and Protaras", paphos: "Paphos" } as Record<S, S>,
    /** buttons of the filter and chips */
    tags: { winter: "Open in winter", dinner: "Dinner", sea: "Sea view", pool: "With a pool", music: "DJs or live music", shisha: "Shisha" } as Record<S, S>,
    map: "Open in Google Maps",
    moreH: "More bars with a view",
    allCta: "All bars with a view",
    weatherLink: (n: S) => `Weather in ${n} by month`,
  },
};
export type RoofDict = typeof rooftopsEn;
