// Spas, hammams, banyas and saunas, English: the reference for the other languages (same keys and signatures,
// `satisfies SpaDict`). Facts come only from src/data/spa/ and its sources; we have not been there, so no "we tried",
// no ratings, no health advice of our own. Plain text only, no HTML.
// Place names, hotel names, Instagram handles and street names stay in Latin script in every language.

export type S = string;
export interface QA { q: string; a: string }
export interface SpaText {
  /** shown above the H1 and in lists */
  kicker: S;
  /** <title>, up to 60 characters */
  seoTitle: S;
  /** meta description, 70–160 characters; also the summary on the town page */
  desc: S;
  lead: S;
  /** values for the facts box: what kind of place it is, when it opens, prices with their date ("" when unknown) */
  kind: S; season: S; price: S;
  body: { h: S; p: S[] }[];
  /** one line per Instagram post (by post id): what it shows, in our words */
  posts: Record<string, S>;
  /** a sentence above the "See Instagram posts" button: what the Instagram posts on the page show */
  photosText: S;
  faq: QA[];
}

export const spaEn = {
  nav: "Spa & sauna",
  /** /spa/: towns and how the pages are made */
  index: {
    h1: "Spas, hammams and saunas in Cyprus",
    seoTitle: "Spas, hammams, banyas and saunas in Cyprus, by town",
    desc: "Hammams, Russian banyas, saunas and day spas in Cyprus town by town: what is inside, prices with dates, booking and opening months.",
    lead: "One page per place, grouped by town: Turkish and Ottoman hammams, Russian banyas, sauna complexes, day spas and hotel spas that take outside guests. What is inside, how a visit works, prices as published and whether it opens in winter.",
    townsH: "Towns",
    listH: "Places",
    count: (n: S) => `Places: ${n}`,
    howH: "How these pages are made",
    how: [
      "We have not been to these places on the portal's behalf, and we do not rate them. Each page brings together what the place publishes about itself, what guests posted and what the press wrote, and every source is listed at the bottom of the page.",
      "Prices and hours change. Every price on these pages carries the date and the source it comes from; check with the place before you go, and book where it asks you to.",
      "Photos stay on Instagram. The posts appear on the page only when you press “See Instagram posts”; until then the page loads nothing from Instagram.",
    ],
    tableH: "All spas and saunas at a glance",
    tableNote: "Prices as each place published them, with the date. Check with the place before you go.",
    cols: { place: "Place", town: "Town", type: "Type", price: "Prices", season: "Open" },
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} hammams, banyas, saunas and spas, town by town`,
    k: "Spa & sauna",
    h: "Hammams, banyas and spas",
    s: (n: S) => `places with their own page`,
    p: (v: { n: S; towns: S }) => `${v.n} places in ${v.towns} towns: Ottoman hammams, Russian banyas, sauna complexes, day spas and hotel spas open to outside guests. What is inside, prices with their dates, and whether you need to book.`,
    cta: "All spas and saunas",
    alt: "Domes and stone walls of the Ottoman Hamam Omerye in old Nicosia",
    count: (n: S) => `spas: ${n}`,
  },
  ui: {
    factsH: "At a glance",
    since: "Since",
    kind: "What it is",
    hotel: "Hotel",
    price: "Prices",
    season: "Open",
    address: "Address",
    map: "Open in Google Maps",
    website: "Website",
    phone: "Phone",
    checked: (d: S) => `Checked on ${d}. Prices and hours change: look at the place's site or Instagram before you go.`,
    checkedNoIg: (d: S) => `Checked on ${d}. Prices and hours change: phone the place before you go.`,
    photosH: (n: S) => `${n} on Instagram`,
    own: "The place's post",
    guest: "Guest's post",
    load: "See Instagram posts",
    frame: (by: S) => `Instagram post by @${by}`,
    faqH: (n: S) => `${n}: questions`,
    sourcesH: "Sources",
    sourcesNote: "We have not been here ourselves. This page is put together from the sources below, in our own words.",
    kindSrc: {
      own: "the place's Instagram or Facebook", site: "the place's website", instagram: "guest's Instagram post", review: "review",
      guide: "travel guide", listing: "listing", news: "news article",
    } as Record<S, S>,
    kinds: { hammam: "Hammam", banya: "Banya", sauna: "Sauna", spa: "Spa" } as Record<S, S>,
    weatherLink: (n: S) => `Weather in ${n} by month`,
    rentLink: (n: S) => `Car rental in ${n}`,
    foodLink: (n: S) => `Restaurants in ${n}`,
    allYear: "Open all year",
    seasonal: "Closed in winter",
  },
};
export type SpaDict = typeof spaEn;
