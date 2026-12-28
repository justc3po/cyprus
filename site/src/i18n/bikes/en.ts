// Motorbike, scooter and quad rental, English: the reference for the other languages (same keys and signatures,
// `satisfies BikesDict`). Facts come only from src/data/bikes/ and its sources; we have not rented there, so no
// "we tried", no ratings, no legal advice of our own. Plain text only, no HTML.
// Company names, Instagram handles and street names stay in Latin script in every language.

export type S = string;
export interface QA { q: string; a: string }
export interface CompanyText {
  /** shown above the H1 and in lists: what kind of company it is */
  kicker: S;
  /** <title>, up to 60 characters */
  seoTitle: S;
  /** meta description, 70–160 characters; also the summary on the town page */
  desc: S;
  lead: S;
  /** values for the facts box */
  vehicles: S; prices: S; licence: S; season: S;
  body: { h: S; p: S[] }[];
  /** one line per Instagram post (by post id): what it shows, in our words */
  posts: Record<string, S>;
  /** a sentence above the "See Instagram posts" button: what the Instagram posts on the page show */
  photosText: S;
  faq: QA[];
}
export interface RulesText {
  h: S;
  seoTitle: S;
  desc: S;
  lead: S;
  /** labels of RULES.stats, same order */
  stats: S[];
  items: { h: S; p: S[] }[];
  faq: QA[];
}

export const bikesEn = {
  nav: "Bikes & quads",
  /** /bike-and-quad-rental/: towns, a pointer to the rules page and how the pages are made */
  index: {
    h1: "Motorbike and quad rental in Cyprus",
    seoTitle: "Scooter, motorbike and quad rental in Cyprus, by town",
    desc: "Renting a scooter, motorbike, quad or buggy in Cyprus town by town: prices, deposits, the licence each company asks for, and the rules.",
    lead: "One page per rental company, grouped by town: what it rents, prices and deposits as published, the licence it asks for and whether it opens in winter. The rules for riders are on a page of their own.",
    listH: "Rental companies",
    townsH: "Towns",
    count: (n: S) => `Companies: ${n}`,
    rulesCta: "Licence, helmets and where quads may go: the rules",
    howH: "How these pages are made",
    how: [
      "We have not rented from these companies on the portal's behalf, and we do not rate them. Each page brings together what the company publishes about itself, what its customers posted and published reviews, and every source is listed at the bottom of the page.",
      "Prices change with the season. Every price on these pages carries the date and the source it comes from; check the company's own site before you book.",
      "Photos stay on Instagram. The posts appear on the page only when you press “See Instagram posts”; until then the page loads nothing from Instagram.",
    ],
  },
  rules: {
    crumb: "Rules",
    statsH: "In numbers",
    faqH: "Rules: questions",
    checked: (d: S) => `Checked on ${d}.`,
    note: "This is a summary of what the law, the authorities and insurers say, not legal advice. Rules change: check the sources before you ride.",
  },
  ui: {
    factsH: "At a glance",
    since: "Since",
    vehicles: "Rents",
    prices: "Prices",
    licence: "Licence",
    season: "Open",
    address: "Address",
    map: "Open in Google Maps",
    website: "Website",
    phone: "Phone",
    checked: (d: S) => `Checked on ${d}. Prices and hours change: look at the company's site or Instagram before you go.`,
    checkedNoIg: (d: S) => `Checked on ${d}. Prices and hours change: phone the company before you go.`,
    photosH: (n: S) => `${n} on Instagram`,
    own: "Company's post",
    guest: "Customer's post",
    load: "See Instagram posts",
    frame: (by: S) => `Instagram post by @${by}`,
    faqH: (n: S) => `${n}: questions`,
    sourcesH: "Sources",
    notesH: "Good to know",
    sourcesNote: "We have not rented here ourselves. This page is put together from the sources below, in our own words.",
    kind: {
      own: "the company's Instagram or Facebook", site: "the company's website", instagram: "customer's Instagram post", review: "review",
      guide: "travel guide", listing: "listing", news: "news article", law: "law", authority: "official page", insurer: "insurer", stats: "statistics",
    } as Record<S, S>,
    veh: { scooter: "Scooters", motorbike: "Motorbikes", quad: "Quads", buggy: "Buggies", "e-bike": "E-bikes", bicycle: "Bicycles" } as Record<S, S>,
    weatherLink: (n: S) => `Weather in ${n} by month`,
    rentLink: (n: S) => `Car rental in ${n}`,
    foodLink: (n: S) => `Restaurants in ${n}`,
    rulesLink: "Rules for riders in Cyprus: licence, helmets, quads",
    allYear: "Open all year",
    seasonal: "Closed in winter",
  },
};
export type BikesDict = typeof bikesEn;
