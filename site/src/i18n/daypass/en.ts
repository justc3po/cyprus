// Hotel day passes, English: the reference for the other languages (same keys and signatures, `satisfies DaypassDict`).
// Prices come from the hotels by phone (December 2026), the rest from src/data/daypass/ and its sources; we have not
// used the passes, so no "we tried", no ratings. Plain text only, no HTML. Hotel names, Instagram handles and street
// names stay in Latin script in every language. Numbers on the front page come in `v`, already formatted.

export type S = string;
export interface QA { q: string; a: string }
export interface HotelText {
  /** shown above the H1 and in lists: what kind of hotel and day pass it is */
  kicker: S;
  /** <title>, up to 60 characters */
  seoTitle: S;
  /** meta description, 70–160 characters; also the summary on the front page */
  desc: S;
  lead: S;
  /** facts box lines */
  price: S; includes: S; hours: S; booking: S; season: S;
  body: { h: S; p: S[] }[];
  /** one line per Instagram post (by post id): what it shows, in our words */
  posts: Record<string, S>;
  /** a sentence above the "See Instagram posts" button: what the Instagram posts on the page show */
  photosText: S;
  faq: QA[];
}
/** Figures for the front page texts. */
export interface IndexV {
  /** month of the phone prices, e.g. "December 2026" */
  month: S;
  /** e.g. "Constantinos The Great Beach (€10)" */
  cheapest: S;
  /** e.g. "Atlantica Mare Village (€110)" */
  dearest: S;
  /** names joined as a list */
  allInclusive: S;
  adultsOnly: S;
  /** hotels whose price is from their website and not from a phone call, joined as a list */
  fromSite: S;
  /** typical (median) adult price, e.g. "€60" */
  median: S;
}

export const daypassEn = {
  nav: "Hotel day passes",
  index: {
    h1: "Hotel day passes in Cyprus",
    seoTitle: "Hotel day passes in Cyprus: resort prices by town",
    desc: (v: IndexV) => `Day passes at Cyprus hotels with prices from the hotels themselves (${v.month}): pools, beach, all inclusive and spa options, adults-only hotels.`,
    lead: (v: IndexV) => `A day pass lets you use a hotel's pools, beach and sunbeds for a day without staying the night. Below are hotels in Paphos, Limassol, Larnaca, Ayia Napa, Protaras, Nicosia and in the mountains, with prices from the hotels themselves (${v.month}).`,
    tableH: "All hotels and prices",
    tableNote: (v: IndexV) => `Price per person for a day, in euros, as the hotel gave it by phone in ${v.month}. For ${v.fromSite} the price is from the hotel's website. Ask the hotel which ages count as children. A dash in the children's column means no child price was given, often because the hotel is adults only.`,
    cols: { hotel: "Hotel", town: "Town", stars: "Stars", adult: "Adults", child: "Children", ai: "All inclusive", spa: "Spa", adultsOnly: "Adults only" },
    yes: "Yes",
    no: "—",
    onRequest: "On request",
    townsH: "By town",
    howH: "How these pages are made",
    how: [
      "The hotels gave us their prices by phone in December 2026. For Ayã Resort, The Agora Hotel, Pendeli Resort and Semiramis we took them from the hotel's website in the same month. Hotels change them with the season, so phone or email the hotel before you go; most ask you to book a day ahead, and some sell only a few passes a day.",
      "What a pass includes, the hours and the rules come from the hotels' own pages, day-pass sellers, reviews and local guides. Every source is listed at the bottom of each hotel's page. We have not used the passes on the portal's behalf, and we do not rate the hotels.",
      "Photos stay on Instagram. The posts appear on a page only when you press “See Instagram posts”; until then the page loads nothing from Instagram.",
    ],
    faqH: "Day passes: questions",
    faq: (v: IndexV): QA[] => [
      { q: "What is a hotel day pass?", a: "A ticket for one day at a hotel you are not staying at: you get the pools and usually a sunbed and towel, sometimes the beach, lunch, drinks or the spa. You arrive in the morning and leave in the evening, without a room." },
      { q: "How much does a day pass cost in Cyprus?", a: `On this list, from ${v.cheapest} to ${v.dearest} per adult; the typical price is ${v.median}. The hotels gave their prices by phone or publish them on their websites (${v.month}).` },
      { q: "Which hotels sell an all-inclusive day pass?", a: `${v.allInclusive}. Food and drinks are then part of the price.` },
      { q: "Which day passes are for adults only?", a: `${v.adultsOnly}. These hotels do not sell passes to children.` },
    ],
  },
  ui: {
    factsH: "At a glance",
    stars: "Category",
    starsN: (n: S) => `${n}-star hotel`,
    price: "Price",
    includes: "Included",
    hours: "Hours",
    booking: "Booking",
    season: "When",
    address: "Address",
    map: "Open in Google Maps",
    website: "Website",
    phone: "Phone",
    /** next to the big price in the facts box */
    perAdult: "per adult, for the day",
    /** the same for a day sold only to two people */
    perPair: "for two people, for the day",
    adult: (p: S) => `Adults ${p}`,
    pair: (p: S) => `${p} for two`,
    /** the cheapest session of a hotel that sells sessions and not a day */
    session: (p: S) => `Session from ${p}`,
    child: (p: S) => `children ${p}`,
    checked: (d: S) => `Checked on ${d}. Prices and rules change: phone the hotel or look at its Instagram before you go.`,
    checkedNoIg: (d: S) => `Checked on ${d}. Prices and rules change: phone the hotel before you go.`,
    photosH: (n: S) => `${n} on Instagram`,
    own: "Hotel's post",
    guest: "Guest's post",
    load: "See Instagram posts",
    frame: (by: S) => `Instagram post by @${by}`,
    faqH: (n: S) => `${n}: questions`,
    sourcesH: "Sources",
    sourcesNote: "We have not used this day pass ourselves. This page is put together from the sources below, in our own words.",
    kind: {
      phone: "price given by the hotel by phone", own: "the hotel's Instagram or Facebook", site: "the hotel's website", review: "review",
      guide: "travel guide", listing: "listing", news: "news article", reseller: "day-pass seller", instagram: "guest's Instagram post",
    } as Record<S, S>,
    allInclusive: "All inclusive",
    spa: "Spa included",
    adultsOnly: "Adults only",
    moreH: (n: S) => `Other day passes in ${n}`,
    moreAll: "All hotel day passes in Cyprus",
    weatherLink: (n: S) => `Weather in ${n} by month`,
    foodLink: (n: S) => `Restaurants in ${n}`,
  },
};
export type DaypassDict = typeof daypassEn;
