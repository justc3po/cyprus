// Wineries, English: the reference for the other languages (same keys and signatures, `satisfies WineriesDict`).
// Facts come only from src/data/wineries/ and its sources; we have not tasted there on the portal's behalf, so no "we
// tried", no ratings and no medals unless a source names the competition and year. Plain text only, no HTML.
// Winery names, village names, grape names (Xynisteri, Maratheftiko…), Instagram handles and street names stay in
// Latin script in every language. A language goes live once its file exists and every published winery has a text
// in it (lib/wineries.ts).

export type S = string;
export interface QA { q: string; a: string }
export interface WineryText {
  /** where it is, in this language ("Kyperounta, Pitsilia, at about 1,450 m"); the data's `place` is the fallback */
  place?: S;
  /** shown above the H1 and in lists */
  kicker: S;
  /** <title>, up to 60 characters */
  seoTitle: S;
  /** meta description, 70–160 characters; also the summary on the area page */
  desc: S;
  lead: S;
  /** values for the facts box: what a visit is, opening hours and tasting prices with their source's date ("" when
   *  no source gives them) */
  visits: S; hours: S; price: S;
  body: { h: S; p: S[] }[];
  /** one line per Instagram post (by post id): what it shows, in our words */
  posts: Record<string, S>;
  /** a sentence above the "See Instagram posts" button: what the Instagram posts on the page show */
  photosText: S;
  faq: QA[];
}

export const wineriesEn = {
  nav: "Wineries",
  /** /wineries/: wine areas, every winery in one table, how the pages are made, general questions */
  index: {
    h1: "Wineries in Cyprus",
    seoTitle: "Wineries in Cyprus: tastings, tours and wine villages",
    desc: "Cyprus wineries that take visitors, area by area: tastings and tours, whether to book, hours and prices with dates, local grapes and the way there.",
    lead: "One page per winery that opens its doors to visitors, grouped by wine area: the wine villages above Limassol, the Pitsilia hills of Troodos, the Paphos uplands and the Larnaca hills. What a visit includes, whether to book, hours and tasting prices as published, and the local grapes each one works with.",
    areasH: "Wine areas",
    listH: "Wineries",
    count: (n: S) => `Wineries: ${n}`,
    tableH: "All wineries compared",
    /** n: number of wineries in the table */
    tableNote: (n: S) => `${n} wineries. Price: the level of a standard tasting where the winery publishes it (€ under €10, €€ €10–25, €€€ over €25). Press a winery for its page.`,
    cols: { winery: "Winery", village: "Village", visits: "Visits", booking: "Booking", price: "Tasting", season: "Season" },
    howH: "How these pages are made",
    how: [
      "We have not visited these wineries on the portal's behalf, and we do not rate their wines. Each page brings together what the winery publishes about itself, the official wine routes, listings and the wine press, and every source is listed at the bottom of the page.",
      "Hours and prices change, and many small wineries open by appointment only. Every hour and price on these pages carries the date of its source; phone or message the winery before you drive up.",
      "The Google Maps button opens the winery's own location where a map or the winery gives it, and a search by name and village otherwise.",
      "Photos stay on Instagram. The posts appear on the page only when you press “See Instagram posts”; until then the page loads nothing from Instagram.",
    ],
    faqH: "Wineries in Cyprus: questions",
    faq: [
      { q: "Do I need to book a winery visit?", a: "Many Cyprus wineries are small family businesses: some keep set hours for tastings, others open by appointment only. The table shows what each winery says; message or phone ahead, especially for a group, at weekends and on holidays." },
      { q: "Which grapes are local to Cyprus?", a: "Xynisteri is the island's main white grape and Mavro its traditional red. Maratheftiko, Giannoudi, Promara and Spourtiko are other native varieties that small wineries have brought back; each winery page lists the grapes its sources mention." },
      { q: "What is Commandaria?", a: "Commandaria is a sweet wine made from sun-dried Xynisteri and Mavro grapes in a protected group of villages on the southern slopes of Troodos, north of Limassol. It is often called one of the oldest named wines still made." },
      { q: "What are the Cyprus wine routes?", a: "Cyprus Tourism has marked several wine routes through the wine villages, with road signs and a list of the wineries along each one. The areas on this page follow the same wine country." },
      { q: "Can I drive after a tasting?", a: "Plan the day so that the driver does not drink: choose a designated driver, or book a taxi or a tour for a day of tastings. Mountain roads to the wine villages are narrow and winding." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of wineries */
    d: (n: S) => `${n} wineries that take visitors: tastings, tours, booking and local grapes.`,
    k: "Wineries",
    h: "Tastings in the wine villages",
    s: (_n: S) => "wineries with their own page",
    p: (v: { n: S; areas: S }) => `${v.n} wineries in ${v.areas} wine areas that open their doors to visitors: what a tasting or tour includes, whether to book, hours and prices with their dates, and the native grapes they grow.`,
    cta: "All wineries",
    alt: "Rows of young vines below a green hillside at the Zenon winery in Cyprus",
  },
  ui: {
    factsH: "At a glance",
    since: "Since",
    village: "Village",
    address: "Address",
    visits: "Visits",
    booking: "Booking",
    hours: "Hours",
    price: "Tasting",
    season: "Season",
    grapes: "Grapes",
    map: "Open in Google Maps",
    website: "Website",
    phone: "Phone",
    checked: (d: S) => `Checked on ${d}. Hours and prices change: look at the winery's site or Instagram, or phone, before you go.`,
    checkedNoIg: (d: S) => `Checked on ${d}. Hours and prices change: phone the winery before you go.`,
    photosH: (n: S) => `${n} on Instagram`,
    own: "The winery's post",
    guest: "Visitor's post",
    load: "See Instagram posts",
    frame: (by: S) => `Instagram post by @${by}`,
    faqH: (n: S) => `${n}: questions`,
    sourcesH: "Sources",
    sourcesNote: "We have not been here ourselves. This page is put together from the sources below, in our own words.",
    kindSrc: {
      own: "the winery's own site or pages", official: "official source", map: "map", site: "website", instagram: "Instagram post",
      review: "review", guide: "travel guide", listing: "listing", news: "news article",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    visit: { tastings: "Tastings", tours: "Tours", shop: "Shop", food: "Food", events: "Events", stay: "Rooms" } as Record<S, S>,
    bookings: { required: "Required", advised: "Advised", "walk-in": "Walk-in", unknown: "Ask ahead" } as Record<S, S>,
    /** chip on a card for the booking rule ("unknown" shows no chip) */
    bookingChip: { required: "Booking required", advised: "Booking advised", "walk-in": "Walk-ins welcome" } as Record<S, S>,
    allYear: "Open all year",
    seasonal: "Closed in winter",
    weatherLink: (n: S) => `Weather in ${n} by month`,
    rentLink: (n: S) => `Car rental in ${n}`,
    foodLink: (n: S) => `Restaurants in ${n}`,
  },
};
export type WineriesDict = typeof wineriesEn;
