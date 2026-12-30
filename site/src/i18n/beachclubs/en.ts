// Beach clubs, English: the reference for the other languages (same keys and signatures, `satisfies ClubsDict`).
// Facts come only from src/data/beachclubs/ and its sources; we have not been there on the portal's behalf, so no "we
// tried" and no ratings. Plain text only, no HTML. Club, hotel and street names and Instagram handles stay in Latin
// script in every language; beaches and towns are written the way the beaches section writes them. A language goes live
// once its file exists and every published club has a text in it (lib/beachclubs.ts).

export type S = string;
export interface QA { q: string; a: string }
export interface ClubText {
  /** where it is, in this language ("Nissi Beach, Ayia Napa"): the beach first; the data's `place` is the fallback */
  place?: S;
  /** shown above the H1 and in lists */
  kicker: S;
  /** <title>, up to 60 characters */
  seoTitle: S;
  /** meta description, 70–160 characters; also the summary on the cards */
  desc: S;
  lead: S;
  /** values for the facts box: what kind of place it is, its season, opening hours and sunbed prices, each with its
   *  source's date ("" when no source gives them) */
  kind: S; season: S; hours: S; sunbeds: S;
  body: { h: S; p: S[] }[];
  /** one line per Instagram post (by post id): what it shows, in our words */
  posts: Record<string, S>;
  /** a sentence above the "See Instagram posts" button: what the Instagram posts on the page show */
  photosText: S;
  faq: QA[];
}

export const clubsEn = {
  nav: "Beach clubs",
  /** /beach-clubs/: every club by area, one table, how the pages are made, general questions */
  index: {
    h1: "Beach clubs in Cyprus",
    seoTitle: "Beach clubs in Cyprus: sunbed prices, pools and DJs",
    desc: "Beach clubs and beach bars in Cyprus with their own sunbeds, by area: what a bed costs, pools, music, food, booking and which ones stay open in winter.",
    lead: "One page per beach club or beach bar that has its own sunbeds and takes visitors from outside, from Nissi Bay to Latchi. What a bed costs and what that includes, whether there is a pool or a DJ, how to book, and when the season ends, with a date on every price.",
    areasH: "Areas",
    marksH: "Mark",
    listH: "Beach clubs",
    count: (n: S) => `Beach clubs: ${n}`,
    tableH: "All beach clubs compared",
    /** n: number of clubs in the table */
    tableNote: (n: S) => `${n} beach clubs and beach bars. Sunbeds: the last price we found, what it buys and the year it is from; a dash means we found no price. Press a name for its page.`,
    cols: { club: "Beach club", place: "Where", kind: "Type", beds: "Sunbeds", extras: "What is there", booking: "Booking", season: "Season" },
    howH: "How these pages are made",
    how: [
      "We have not visited these places on the portal's behalf, and we do not rate them. Each page brings together what the club publishes about itself, the local press and dated guest reports, and every source is listed at the bottom of the page.",
      "To be listed, a place needs its own sunbeds, has to take people who are not hotel guests, and must show a sign of life from the 2026 season. Hotels that sell a day by the pool are in the hotel day pass section.",
      "Prices change every season and often differ between weekdays and weekends. For about a third of the clubs we found no price at all; there we say so instead of guessing. Phone or message before you go, especially in July and August.",
      "Photos stay on Instagram. Posts appear on a page only when you press “See Instagram posts”; until then the page loads nothing from Instagram.",
    ],
    faqH: "Beach clubs in Cyprus: questions",
    faq: [
      { q: "How much does a day at a beach club in Cyprus cost?", a: "The spread is wide. In 2026 a bed or a pair of beds cost €3.50 to €10 at simple beach bars, €20 to €30 per person at a full-service club such as Antasia in Paphos, €50 to €70 for two at Riva Beachouse in Ayia Napa and €50 per person at Nammos in Limassol. Food and drinks come on top almost everywhere." },
      { q: "Do I have to book a sunbed in advance?", a: "At the clubs in Ayia Napa and Limassol it is wise in July and August and at weekends all summer. Several take bookings online and ask for a deposit or full payment. At smaller beach bars you usually just turn up." },
      { q: "Are there free sunbeds in Cyprus?", a: "Some beach bars let guests who order food or drinks use the beds for free, for example the two in Argaka near Polis. On public beaches you can always put down your own towel for free, and municipal beds have official maximum prices." },
      { q: "Which beach clubs are open in winter?", a: "Most close between November and March or April. Several in Larnaca and Limassol stay open all year as restaurants, sometimes with a few beds on warm days. The table shows what each club says about its season." },
      { q: "Can I bring children?", a: "Usually yes, and several clubs have a play area or shallow water in front. A few keep a pool or a bar area for adults, and party days with DJs are loud, so check the club's page and its events for that day." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of clubs */
    d: (n: S) => `${n} beach clubs and beach bars: sunbed prices, pools, music and season.`,
    k: "Beach clubs",
    h: "Pick your spot by the sea",
    s: (_n: S) => "beach clubs with their own page",
    p: (v: { n: S; areas: S }) => `${v.n} beach clubs and beach bars in ${v.areas} areas: what a sunbed costs and what it includes, where there is a pool or a DJ, how to book and who stays open in winter.`,
    cta: "All beach clubs",
    alt: "Thatched sunshades, sunbeds and palms by the sea near Paphos",
  },
  ui: {
    factsH: "At a glance",
    since: "Since",
    place: "Beach",
    address: "Address",
    kind: "Type",
    hotel: "Hotel",
    beds: "Sunbeds",
    booking: "Booking",
    hours: "Hours",
    season: "Season",
    minAge: "Age",
    /** n: minimum age */
    minAgeV: (n: S) => `From ${n}`,
    map: "Open in Google Maps",
    website: "Website",
    phone: "Phone",
    checked: (d: S) => `Checked on ${d}. Hours and prices change: look at the club's site or Instagram, or phone, before you go.`,
    checkedNoIg: (d: S) => `Checked on ${d}. Hours and prices change: phone the club before you go.`,
    photosH: (n: S) => `${n} on Instagram`,
    own: "The club's post",
    guest: "Visitor's post",
    load: "See Instagram posts",
    frame: (by: S) => `Instagram post by @${by}`,
    faqH: (n: S) => `${n}: questions`,
    sourcesH: "Sources",
    sourcesNote: "We have not been here ourselves. This page is put together from the sources below, in our own words.",
    kindSrc: {
      own: "the club's own site or pages", official: "official source", map: "map", site: "website", instagram: "Instagram post",
      review: "review", guide: "travel guide", listing: "listing", news: "news article",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    kinds: { "beach-club": "Beach club", "beach-bar": "Beach bar" } as Record<S, S>,
    feature: { cabanas: "Cabanas", pool: "Pool", dj: "DJs", events: "Events", watersports: "Water sports", kids: "For children", parking: "Parking" } as Record<S, S>,
    /** what a published price buys; p: the price ("€30" or "€50 – €70") */
    per: {
      bed: (p: S) => `${p} a bed`, two: (p: S) => `${p} for two`, set: (p: S) => `${p} a set`,
      person: (p: S) => `${p} per person`, group: (p: S) => `${p} for 2–4 people`,
    },
    bedFree: "Free for guests who order",
    /** chip on a card; p: the price with its unit */
    bedChip: (p: S) => `Sunbeds: ${p}`,
    bookings: { required: "Required", advised: "Advised", "walk-in": "Walk-in", unknown: "Ask ahead" } as Record<S, S>,
    allYear: "Open all year",
    seasonal: "Closed in winter",
    weatherLink: (n: S) => `Weather in ${n} by month`,
    rentLink: (n: S) => `Car rental in ${n}`,
    /** link from a club's page to our page about the beach it stands on; n: beach name */
    beachLink: (n: S) => `The beach: ${n}`,
    /** link to our restaurant page of the same place; n: its name */
    foodPageLink: (n: S) => `${n} as a restaurant`,
    /** link from our restaurant page to the club page of the same place; n: its name */
    clubPageLink: (n: S) => `${n}: sunbeds and beach club`,
  },
};
export type ClubsDict = typeof clubsEn;
