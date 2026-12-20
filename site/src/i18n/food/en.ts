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
  /** a sentence above the "Show photos" button: what the Instagram posts on the page show */
  photosText: S;
  faq: QA[];
}

export const foodEn = {
  nav: "Restaurants",
  crumb: "Restaurants in Ayia Napa",
  hub: {
    h1: "Restaurants in Ayia Napa",
    seoTitle: "Restaurants in Ayia Napa: tavernas and fish by the harbour",
    desc: "Ayia Napa restaurants one by one: history, what people order, when they are open, and photos from their Instagram and their guests.",
    lead: "One page per restaurant: how long it has been around, what people order there, whether it is open in winter, and photos from the restaurant's Instagram and from its guests.",
    listH: "Restaurants",
    howH: "How these pages are made",
    how: [
      "We have not eaten at these places on the portal's behalf, and we do not rate them. Each page brings together what the restaurant says about itself, what its guests and food bloggers posted, and published reviews, and every source is listed at the bottom of the page.",
      "Photos stay on Instagram. The posts appear on the page only when you press “Show photos”; until then the page loads nothing from Instagram.",
      "Many places in Ayia Napa close for the winter. We note it on each page, with the date we last checked.",
    ],
  },
  ui: {
    factsH: "At a glance",
    since: "Since",
    cuisine: "Food",
    season: "Open",
    address: "Address",
    map: "Open in Google Maps",
    website: "Website",
    checked: (d: S) => `Checked on ${d}. Hours change: look at the restaurant's Instagram before you go.`,
    photosH: (n: S) => `${n} on Instagram`,
    own: "Restaurant's post",
    guest: "Guest's post",
    load: "Show photos",
    frame: (by: S) => `Instagram post by @${by}`,
    faqH: (n: S) => `${n}: questions`,
    sourcesH: "Sources",
    sourcesNote: "We have not eaten here ourselves. This page is put together from the sources below, in our own words.",
    kind: { own: "the restaurant's Instagram", site: "the restaurant's website", instagram: "guest's Instagram post", review: "restaurant review", guide: "restaurant guide", listing: "listing" } as Record<S, S>,
    moreH: "More restaurants in Ayia Napa",
    nearH: "Also in Ayia Napa",
    weatherLink: (n: S) => `Weather in ${n} by month`,
    rentLink: (n: S) => `Car rental in ${n}`,
    allYear: "Open all year",
    seasonal: "Closed in winter",
  },
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Instagram posts</h2>
<p>Nothing is loaded from Instagram until you press “Show photos”. Then the posts are loaded from Instagram's servers in frames: Instagram (Meta Platforms) sees your IP address and may store cookies in your browser under its own privacy policy. Links to Instagram open the post on Instagram's site.</p>`,
  r: {
    "taverna-napa": {
      kicker: "Cypriot tavern since 1976",
      seoTitle: "Taverna Napa, Ayia Napa: Cypriot tavern since 1976",
      desc: "Taverna Napa in Ayia Napa: a family tavern in an old stone house since 1976. Meze, stifado and kleftiko; closed in winter, back in March.",
      lead: "A family tavern in an old stone house on Demokratias Street, open since 1976 and, by the family's own account, the first tavern in Ayia Napa. It is an evening place for long Cypriot dinners, and it closes for the winter.",
      cuisine: "Cypriot: meze, stews, grills, fish",
      season: "Evenings, spring to autumn. Closed in winter; reopens in March 2027",
      body: [
        { h: "Fifty years on Demokratias Street", p: [
          "Christos (Chris) Ashiotis opened the tavern in 1976, when Ayia Napa was still a fishing village. The family calls it the first tavern in town; that is their own claim, and we found no other source that checks it.",
          "The family still runs it. On Instagram the posts are signed “Assiotis Family”, the website spells the name Ashiotis, and the kitchen is run by Aunt Niki, who cooks many dishes from family recipes. The tavern likes to say that guests who first came as children with their parents now come back with children of their own.",
        ] },
        { h: "The house", p: [
          "The tavern fills a traditional Cypriot house at the northern entrance to the centre. The house is about a hundred years old: the family's website dates it to 1918, while an Exodos listing and a 2026 post on the tavern's Instagram give 1932.",
          "The stone walls, wooden details and the layout of the old rooms have been kept, and clay pots of the kind once used in every Cypriot kitchen stand around the rooms and the courtyard.",
        ] },
        { h: "What to order", p: [
          "The menu runs from starters and Cypriot specialities to fish, grills, salads, homemade pasta and desserts. The simplest way in is the meze: 18 hot and cold dishes for two people or more. A guest who posted the meat meze in October 2026 used it exactly that way, to taste a bit of everything.",
          "For a single dish, the stews are what people write about. A food blogger who came in September 2026 ordered stifado and a mixed grill and singled out the stifado, with meat that fell apart in a thick sauce; the clay-pot dish her partner wanted had already sold out that evening. The menu also lists a 450 g lamb shank kleftiko, moussaka and keftedes, and the tavern's own posts show koupepia (vine leaves stuffed with rice and minced meat) and Cypriot ravioli topped with grated halloumi.",
          "From the sea there are grilled sea bream, octopus and calamari, and the house salad comes with carob rusks and anari cheese. Vegetarians get a vegetarian and vegan platter and a vegan version of the homemade makaronia. The online menu has no prices.",
        ] },
        { h: "Booking and season", p: [
          "Book ahead. The same blogger arrived at about 8 pm on a weekday without a booking: there was a wait for a table, and later guests without one were turned away. For a table on the same day or for a group of more than 12, the tavern asks you to phone: +357 23 721280. It also hosts private events.",
          "Hours differ between listings, but all of them describe an evening tavern: opening at 4 or 5 pm and closing between 11 pm and 1 am, and one listing has it closed on Mondays. The 2026 season ended on 15 November; the website says the tavern is back in March 2027.",
        ] },
      ],
      posts: {
        "DfHo-1PAdnD": "The tavern shows its house: stone walls, wooden details and the old rooms.",
        DdoqwergCKe: "Stifado and a mixed grill, and a note on the wait for a table without a booking.",
        DecOapSDPzZ: "The meat meze for two, posted in Romanian by a guest in October 2026.",
        DfR8GKvDflE: "Koupepia: vine leaves stuffed with rice and minced meat.",
      },
      photosText: "The tavern posts its old stone house and koupepia, a food blogger shows the stifado and a mixed grill, and a guest the meat meze for two.",
      faq: [
        { q: "Is Taverna Napa open in winter?", a: "No. The 2026 season ended on 15 November, and the tavern's website says it reopens in March 2027." },
        { q: "Do I need to book Taverna Napa?", a: "It is wise to. In September 2026 a food blogger found it full at 8 pm on a weekday, and guests without a booking had to wait or were turned away. Same-day tables and groups of more than 12 are booked by phone." },
        { q: "Is there anything for vegetarians?", a: "Yes: the menu has a vegetarian and vegan platter and a vegan version of the homemade makaronia." },
        { q: "Where is Taverna Napa?", a: "At Demokratias 15, in an old stone house at the northern entrance to the centre of Ayia Napa." },
      ],
    },
    "vassos-psarolimano": {
      kicker: "Fish tavern on the harbour since 1962",
      seoTitle: "Vassos Psarolimano, Ayia Napa: fish tavern since 1962",
      desc: "Vassos Psarolimano: a fish tavern on Ayia Napa harbour since 1962. Pick fish at the counter, priced by weight; sushi and lobster. Open all year.",
      lead: "The fish tavern on Ayia Napa's fishing harbour, there since 1962. You choose your fish at the counter, it is weighed and cooked the way you ask, and the tables look out over the boats. It is open all year.",
      cuisine: "Fish and seafood, Cypriot dishes, sushi",
      season: "All year, from late morning to midnight",
      body: [
        { h: "From the fishermen's café to a big harbour tavern", p: [
          "Psarolimano is Greek for “fishing harbour”, and that is where the tavern has stood since 1962, when a local fisherman called Vassos opened it. One listing adds that it started as a café for fishermen, where his wife Zympoullou cooked their catch; only that one source tells the story.",
          "Today it is a large place, with about 400 seats according to the same listing, outdoor tables along the harbour, a lounge bar and evenings with live music, which the tavern keeps in separate sections of its Instagram.",
        ] },
        { h: "How ordering works", p: [
          "The fish lies on a counter. You pick one, it is weighed and charged by weight, and you say how you want it cooked. The Greek version of the Exodos listing says the fish is caught the same day by local fishermen.",
          "The tavern's own posts from autumn 2026 show what comes in: red mullet, red porgy, bluefin tuna (which Exodos calls the house speciality), sea bass served as carpaccio, oysters, clams and small shrimp. There is also sushi, which the tavern itself says everybody talks about, and lobster: a guest posted one with a cocktail in November 2026.",
          "A November 2026 round-up of Cyprus fish tavernas by a community account put Vassos first and noted fresh fish, lobster pasta, sushi, and plates that look more modern than in an ordinary tavern, with the classic harbour view.",
        ] },
        { h: "Prices", p: [
          "There is no price list online. Since fish is charged by weight, the bill depends on what you pick, so ask the price of your fish before it goes on the grill.",
        ] },
        { h: "When to go", p: [
          "The tavern says on Instagram that it is open all year, and listings give hours from 11 am to midnight, so it also works for a long lunch by the water. For an evening table with a view of the harbour, book ahead: +357 23 721884.",
        ] },
      ],
      posts: {
        DdqkSnKjmTU: "Sea bass carpaccio from the tavern's own feed.",
        DgXQ_LciAJh: "Lobster and a cocktail by the harbour, from a guest in November 2026.",
        DgHlBFjjUl4: "A round-up of five fish tavernas in Cyprus that starts with Vassos (in Ukrainian).",
        DdQbNCxDKce: "Morning over the fishing harbour, seen from the tavern.",
      },
      photosText: "The tavern posts sea bass carpaccio and mornings over the fishing harbour; guests add lobster by the water and a round-up of Cyprus fish tavernas that starts with Vassos.",
      faq: [
        { q: "Is Vassos Psarolimano open in winter?", a: "Yes. The tavern says on its Instagram that it is open all year, and listings give hours from 11 am to midnight." },
        { q: "How is the fish priced at Vassos?", a: "You choose a fish at the counter, it is weighed and charged by weight, and cooked the way you ask. Ask the price before it is cooked." },
        { q: "Does Vassos Psarolimano serve sushi?", a: "Yes. Besides fish and seafood the tavern serves sushi, and its own posts and guests' posts show it." },
        { q: "Where is Vassos Psarolimano?", a: "On the fishing harbour of Ayia Napa, at Archbishop Makarios III Street 51, with tables facing the boats." },
      ],
    },
    "old-village-tavern": {
      kicker: "Meze tavern with live music",
      seoTitle: "Old Village Tavern, Ayia Napa: meze and live music",
      desc: "Old Village Tavern on Nissi Avenue in Ayia Napa: village-style meze, live Greek music, dancing and plate smashing. Open since 2017.",
      lead: "Despite the name, the tavern is young: it opened in 2017 on Nissi Avenue, at the edge of the centre. It is made to look like a village tavern, with stone arches and bougainvillea, and its evenings come with live Greek music, dancing and plate smashing.",
      cuisine: "Cypriot meze, stews and grills; vegetarian meze",
      season: "All year (2023 report), from 4 pm to midnight",
      body: [
        { h: "A new tavern in an old style", p: [
          "Old Village Tavern opened in 2017. According to What's On Cyprus, for about thirty years before that the building housed a Chinese restaurant run by the same owner. The tavern's website names its owners as Chris and Nicholas and says the recipes come from grandmothers in the “red villages”, the farming villages of the Famagusta district named after their red soil.",
          "The tavern's own Instagram has not posted since 2020, so the photos on this page come from guests.",
        ] },
        { h: "The setting", p: [
          "It stands where Nissi Avenue forks with Ayias Mavris Street, away from the busiest part of the centre. A Cyprus Mail reviewer in 2021 described stone arches, old cart wheels and bougainvillea; a 2023 article adds antiques inside and a pink London phone box. A guest who came in December 2023 wrote about ceiling fans, lots of plants and a man singing with a guitar.",
        ] },
        { h: "On the table", p: [
          "Meze comes in three versions: meat, fish (nine seafood dishes) and vegetarian. Of the single dishes, the sources name kleftiko, stifado, afelia, moussaka and a vegetarian moussaka, with galaktoboureko and baklava for dessert. For those who want something else there are Angus steaks, burgers and homemade pizzas.",
          "Prices we found are a few years old. In 2021 the Cyprus Mail paid €18.90 a head for meze and €15 for a bottle of wine. In December 2023 a guest posted a platter of six dips with warm pita and pickles for €7.90, a large moussaka for €15 and homemade lemonade for €9.",
        ] },
        { h: "Music, dancing and plates", p: [
          "Sources disagree on the schedule. A 2023 article says live music every night from 6:30 pm, with bouzouki and accordion; CyprusAlive lists live music on Tuesdays, Fridays and Saturdays and traditional dancing on Thursdays and Sundays. Ask when you book. Plate smashing is part of the show: in 2021 a set of 12 plates cost €15.",
          "The tavern's website gives hours of 4 pm to midnight every day and has a booking form; you can also phone +357 23 723950. Book for the dancing nights.",
        ] },
      ],
      posts: {
        C1KreTssxqh: "A guest's detailed review with prices: a dips platter, moussaka and homemade lemonade (December 2023).",
        DYT0CgCDENC: "Photos from a guest's dinner in May 2026.",
        C2ac1ubt7rn: "A Cyprus listings account adds the tavern, with photos of the food (January 2024).",
      },
      photosText: "Guests' photos only, since the tavern's own account went quiet in 2020: a detailed review with a dips platter, moussaka and homemade lemonade, a dinner in May 2026 and the food on a Cyprus listings account.",
      faq: [
        { q: "Is there live music at Old Village Tavern every night?", a: "Sources differ: a 2023 article says every night from 6:30 pm, CyprusAlive lists music on Tuesdays, Fridays and Saturdays and dancing on Thursdays and Sundays. Ask when you book." },
        { q: "How much is the meze at Old Village Tavern?", a: "The latest published price is from 2021: €18.90 a head, with wine at €15 a bottle. Prices have probably gone up since." },
        { q: "Is Old Village Tavern good for vegetarians?", a: "There is a vegetarian meze and a vegetarian moussaka." },
        { q: "Is Old Village Tavern open in winter?", a: "A 2023 article says it is open all year, and its website gives hours of 4 pm to midnight every day. We could not confirm the winter 2026 schedule, so phone ahead." },
      ],
    },
  } as Record<S, RestaurantText>,
};
export type FoodDict = typeof foodEn;
