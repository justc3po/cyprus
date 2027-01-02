// Restaurants section, English: the reference for the other languages (same keys and signatures, `satisfies FoodDict`).
// Facts come only from src/data/food.ts and its sources (the restaurant's own posts, guests' posts, published reviews);
// we have not visited, so no "we tried", no ratings, no invented details. Plain text only, no HTML (except `privacy`).
// Restaurant names, Instagram handles and street names stay in Latin script in every language.

export type S = string;
export interface QA { q: string; a: string }
export interface RestaurantText {
  /** shown above the H1 and in lists: what kind of place it is */
  kicker: S;
  /** <title>, up to 60 characters */
  seoTitle: S;
  /** meta description, 70–160 characters; also the summary on the hub */
  desc: S;
  lead: S;
  /** values for the facts box */
  cuisine: S; season: S;
  /** article: sections with a heading and paragraphs */
  body: { h: S; p: S[] }[];
  /** one line per Instagram post (by post id): what it shows, in our words */
  posts: Record<string, S>;
  /** a sentence above the "See Instagram posts" button: what the Instagram posts on the page show */
  photosText: S;
  faq: QA[];
}

export const foodEn = {
  nav: "Restaurants",
  /** /restaurants/: the section's front page (towns); `how` is also shown on every town hub */
  index: {
    h1: "Restaurants in Cyprus",
    seoTitle: "Restaurants in Cyprus: tavernas, meze and fish by town",
    desc: "Cyprus restaurants town by town: Ayia Napa, Paphos, Limassol, Larnaca, Latchi, Nicosia and Troodos villages. What to order, winter hours, Instagram photos.",
    lead: "One page per restaurant, grouped by town: how long each place has been around, what people order, whether it opens in winter, and photos from its Instagram and its guests.",
    listH: "Restaurants",
    townsH: "Towns",
    count: (n: S) => `Restaurants: ${n}`,
    howH: "How these pages are made",
    how: [
      "We have not eaten at these places on the portal's behalf, and we do not rate them. Each page brings together what the restaurant says about itself, what its guests and food bloggers posted, and published reviews, and every source is listed at the bottom of the page.",
      "Photos stay on Instagram. The posts appear on the page only when you press “See Instagram posts”; until then the page loads nothing from Instagram.",
      "Many seaside places close for the winter. We note it on each page, with the date we last checked.",
    ],
  },
  /** the mark and filter of the places picked from round-ups (`pick` in the data): button and mark, paragraph under
   *  "How these pages are made" */
  pick: {
    label: "Editors' choice",
    how: "The mark “Editors' choice” goes to places we picked from round-ups by food bloggers in Cyprus, from the Check In Cyprus awards and from similar lists. It is our selection, not a score, and we have not eaten there ourselves. It also goes to every place whose page carries more than three videos.",
  },
  /** the mark and filter of the restaurants with a designer interior (`design` in the data); `by`: the label of the row with the designer */
  design: {
    label: "Designer interior",
    how: "The mark “Designer interior” goes to restaurants whose room was made by a named architect or designer and was picked out by people of the trade. It says nothing about the food.",
    by: "Interior design",
  },
  /** the mark of the places food bloggers single out for their desserts (`dessert` in the data) */
  dessert: {
    label: "Best desserts",
    how: "The mark “Best desserts” goes to places that food bloggers in Cyprus single out for their desserts in their round-ups. It is our selection, not a score, and we have not tasted them ourselves.",
  },
  /** what one can eat there (`food` in the data): the second row of buttons above the list and the chips on the cards */
  kindsH: "Food",
  kinds: { cypriot: "Traditional Cypriot", fish: "Fish and seafood", breakfast: "Breakfast and brunch", modern: "Modern cuisine", meat: "Meat and grill", italian: "Italian", asian: "Asian", world: "World cuisines", bar: "Bars" } as Record<S, S>,
  ui: {
    factsH: "At a glance",
    since: "Since",
    cuisine: "Food",
    season: "Open",
    address: "Address",
    map: "Open in Google Maps",
    website: "Website",
    phone: "Phone",
    checked: (d: S) => `Checked on ${d}. Hours change: look at the restaurant's Instagram before you go.`,
    /** the same, for a place without Instagram */
    checkedNoIg: (d: S) => `Checked on ${d}. Hours change: phone the restaurant before you go.`,
    photosH: (n: S) => `${n} on Instagram`,
    own: "Restaurant's post",
    guest: "Guest's post",
    load: "See Instagram posts",
    frame: (by: S) => `Instagram post by @${by}`,
    faqH: (n: S) => `${n}: questions`,
    sourcesH: "Sources",
    sourcesNote: "We have not eaten here ourselves. This page is put together from the sources below, in our own words.",
    kind: { own: "the restaurant's Instagram", site: "the restaurant's website", instagram: "guest's Instagram post", review: "restaurant review", guide: "restaurant guide", listing: "listing" } as Record<S, S>,
    weatherLink: (n: S) => `Weather in ${n} by month`,
    rentLink: (n: S) => `Car rental in ${n}`,
    allYear: "Open all year",
    seasonal: "Closed in winter",
  },
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Instagram posts</h2>
<p>Nothing is loaded from Instagram until you press “See Instagram posts”. Then the posts are loaded from Instagram's servers in frames: Instagram (Meta Platforms) sees your IP address and may store cookies in your browser under its own privacy policy. Links to Instagram open the post on Instagram's site.</p>`,
};
export type FoodDict = typeof foodEn;
