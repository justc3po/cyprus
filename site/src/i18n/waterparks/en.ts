// Water parks, English: the reference for the other languages (same keys and signatures, `satisfies ParksDict`).
// Facts come only from src/data/waterparks/ and its sources; we have not been there on the portal's behalf, so no "we
// tried" and no ratings. Plain text only, no HTML. Park, slide and hotel names, street names and Instagram handles stay
// in Latin script in every language. A language goes live once its file exists and every published park has a text in
// it (lib/waterparks.ts).

export type S = string;
export interface QA { q: string; a: string }
export interface ParkText {
  /** where it is, in this language; the first part stands in the table. The data's `place` is the fallback */
  place?: S;
  /** shown above the H1 and in lists */
  kicker: S;
  /** <title>, up to 60 characters */
  seoTitle: S;
  /** meta description, 70–160 characters; also the summary on the cards */
  desc: S;
  lead: S;
  /** values for the facts box: what it is, its season, opening hours and ticket prices, each with its source's date */
  kind: S; season: S; hours: S; tickets: S;
  body: { h: S; p: S[] }[];
  /** one line per Instagram post (by post id): what it shows, in our words */
  posts: Record<string, S>;
  /** a sentence above the "See Instagram posts" button: what the Instagram posts on the page show */
  photosText: S;
  faq: QA[];
}

export const parksEn = {
  nav: "Water parks",
  /** /water-parks/: the parks, the sea parks, hotels with slides, one table, general questions */
  index: {
    h1: "Water parks in Cyprus",
    seoTitle: "Water parks in Cyprus: ticket prices, slides and season",
    desc: "Water parks in Cyprus compared: WaterWorld, Fasouri Watermania, Aphrodite, floating parks and hotels with slides. Ticket prices, height limits and season.",
    lead: "Cyprus has three big water parks, one each near Ayia Napa, Limassol and Paphos, plus floating parks on the sea and hotels that let day visitors use their slides. Here they are side by side: ticket prices with their dates, height limits, opening months and what is there for small children.",
    groups: { park: "Big water parks", sea: "Parks on the sea", hotel: "Hotels with slides" },
    hotelP: "These hotels sell a day pass to people who are not staying there. The price is for the whole day pass, and what it includes differs from hotel to hotel.",
    tableH: "All water parks compared",
    /** n: number of rows in the table */
    tableNote: (n: S) => `${n} places. Prices are for a full-day ticket or a hotel day pass, with the year they are from; a dash means we found no price. Press a name for its page.`,
    cols: { park: "Park or hotel", place: "Where", kind: "Type", adult: "Adult", child: "Child", extras: "What is there", season: "Season" },
    /** a price for less than a day; p: the price */
    halfHour: (p: S) => `${p} for half an hour`,
    howH: "How these pages are made",
    how: [
      "We have not visited these parks on the portal's behalf, and we do not rate them. Each page brings together what the park publishes about itself, the press and dated visitor reviews, and every source is listed at the bottom of the page.",
      "Hotel prices come from our own calls to the hotels in December 2026. Park prices are the last ones the parks published; most will set new ones for the 2027 season.",
      "Each park counts its slides in its own way, often together with pools, so we give those numbers as the park's own claim.",
      "Photos stay on Instagram. Posts appear on a page only when you press “See Instagram posts”; until then the page loads nothing from Instagram.",
    ],
    faqH: "Water parks in Cyprus: questions",
    faq: [
      { q: "How much does a water park in Cyprus cost?", a: "In summer 2026 an adult ticket was €50 at WaterWorld in Ayia Napa (€47 online) and €36 at Aphrodite Waterpark in Paphos, where children aged 3 to 11 paid €20. Fasouri Watermania in Limassol did not publish a day price. Hotel day passes with slides run from €20 for an adult at King Evelthon." },
      { q: "When are the water parks open?", a: "In the warm half of the year. In 2026 Aphrodite opened at the end of March, WaterWorld on 2 April and Fasouri on 8 May; Fasouri closed on 11 October and the other two at the end of October. None of the three works in winter." },
      { q: "Which water park is best for small children?", a: "All three big parks have a separate children's area with shallow pools and small slides, and children under 3 enter free at WaterWorld and Aphrodite. Most big slides need a height of about 1.20 m, so for toddlers a hotel with a splash park can be enough." },
      { q: "Is there a height limit on the slides?", a: "Yes, on most of the big ones: usually 1.20 m, and 1.40 m on the steepest at WaterWorld. Some also have weight or age limits. Each park's page lists the ones we found." },
      { q: "Can I use a hotel's slides without staying there?", a: "At some hotels, yes, with a day pass. King Evelthon and Leonardo Laura Beach & Splash near Paphos have their own water parks, and several hotels in Limassol have a pool with one or two slides." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of places in the table */
    d: (n: S) => `${n} places with slides: big parks, parks on the sea and hotels, with prices and season.`,
    k: "Water parks",
    h: "Slides, waves and lazy rivers",
    s: (_n: S) => "places with water slides or splash areas",
    p: (v: { n: S; hotels: S }) => `Three big water parks, floating parks on the sea and ${v.hotels} hotels that let day visitors use their slides or splash park: ticket prices with dates, height limits and opening months.`,
    cta: "All water parks",
    alt: "Wave pool and slides at WaterWorld in Ayia Napa",
  },
  ui: {
    factsH: "At a glance",
    since: "Since",
    place: "Where",
    address: "Address",
    kind: "Type",
    tickets: "Tickets",
    hours: "Hours",
    season: "Season",
    extras: "What is there",
    map: "Open in Google Maps",
    website: "Website",
    phone: "Phone",
    checked: (d: S) => `Checked on ${d}. Prices and hours change every season: look at the park's site or phone before you go.`,
    photosH: (n: S) => `${n} on Instagram`,
    own: "The park's post",
    guest: "Visitor's post",
    load: "See Instagram posts",
    frame: (by: S) => `Instagram post by @${by}`,
    faqH: (n: S) => `${n}: questions`,
    sourcesH: "Sources",
    sourcesNote: "We have not been here ourselves. This page is put together from the sources below, in our own words.",
    kindSrc: {
      own: "the park's own site or pages", official: "official source", map: "map", site: "website", instagram: "Instagram post",
      review: "review", guide: "travel guide", listing: "listing", news: "news article",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    kinds: { park: "Water park", "sea-park": "Sea park", hotel: "Hotel" } as Record<S, S>,
    feature: {
      slides: "Slides", "wave-pool": "Wave pool", "lazy-river": "Lazy river", "kids-area": "Children's area", food: "Food",
      lockers: "Lockers", sunbeds: "Sunbeds", parking: "Parking", transfer: "Hotel transfer",
    } as Record<S, S>,
    /** chips with prices; p: the price ("€36") */
    adultChip: (p: S) => `Adult ${p}`,
    childChip: (p: S) => `Child ${p}`,
    allYear: "Open all year",
    seasonal: "Closed in winter",
    /** chip on a hotel's card; p: the adult price of its day pass */
    dayPass: (p: S) => `Day pass ${p}`,
    moreH: "More water parks in Cyprus",
    weatherLink: (n: S) => `Weather in ${n} by month`,
    rentLink: (n: S) => `Car rental in ${n}`,
    beachLink: (n: S) => `The beach: ${n}`,
  },
};
export type ParksDict = typeof parksEn;
