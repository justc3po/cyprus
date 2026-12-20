// Portal home page (/ and /<lang>/): texts. Numbers come from the climate data and the rental snapshot, so every
// figure on the page is computed, not typed in. Reference dictionary: translations follow this shape (PortalDict).
type S = string;

export const portalEn = {
  /** <title> (≤ 60 characters) and meta description (≤ 160). */
  seoTitle: "Cyprus guide: weather, car rental, restaurants",
  desc: (n: S) => `Cyprus month by month: weather now and by month for ${n} towns and villages, sea temperature, car rental prices and restaurants.`,
  /** Small line over the big CYPRUS word on the photo. */
  heroKicker: "Island guide",
  heroSub: "Weather for every town and village, car rental at real prices, and where to eat.",
  heroCta: "Weather now",
  welcomeH: "Welcome to Cyprus",
  /** o.julTx, o.janTx: island coast averages, °C; o.swim: "from June to November"; o.n: number of places. */
  welcome: (o: { julTx: S; janTx: S; swim: S; n: S }) => [
    `Cyprus is the third-largest island in the Mediterranean. On the coast a July day reaches about ${o.julTx} °C and a January day about ${o.janTx} °C, and the sea is warm enough for swimming ${o.swim}.`,
    `This site keeps the practical things in one place: the weather of all ${o.n} towns and villages, right now and month by month; car rental prices from a live search; and restaurant pages written from several sources, with the sources listed.`,
  ],
  planH: "Plan your trip",
  entries: {
    weather: { t: "Weather by month", d: (n: S) => `Now and by month for ${n} places, with sea temperature, rain and UV.` },
    rent: { t: "Car rental", d: (from: S) => `Cars from ${from} a day in the towns and at both airports.` },
    food: { t: "Restaurants in Ayia Napa", d: (n: S) => `${n} restaurants: their story, what to order, the season and photos.` },
    best: "Best time to visit",
    sea: "Sea temperature",
  },
  seasonsH: "Cyprus by season",
  seasonsLead: "Averages for the coast. The Troodos mountains are much cooler.",
  seasons: ["Winter", "Spring", "Summer", "Autumn"],
  seasonText: [
    "Green hills, empty beaches and the first almond blossom. Days are mild on the coast, and Troodos gets snow and a small ski slope.",
    "Wild flowers, hiking weather and long evenings. The sea is still cool until May, but the beach season starts by Easter.",
    "Hot, dry and bright, with almost no rain. Swim in the morning, rest at midday, and drive up to the villages for cooler evenings.",
    "The sea keeps its summer warmth into October, the heat eases and the wine villages harvest their grapes. The first rains usually come in November.",
  ],
  /** Labels of the season figures. */
  day: "Day",
  sea: "Sea",
  rain: "Rainy days",
  monthsOf: "Months",
  seeMonth: (m: S) => `Weather in ${m}`,
  townsH: "Towns and places",
  townsLead: "Typical afternoon temperature in July and in January.",
  monthsH: "Plan by month",
  monthsLead: "Each month: the island map, the warmest places, the sea and what to expect.",
  photosH: "Photos",
  photosNote: "Photos from Wikimedia Commons, resized and cropped for the web.",
  /** Alt text of every photo, by photo slug (src/data/photos.ts). */
  alt: {
    "hero-petra-tou-romiou": "Petra tou Romiou, the rock of Aphrodite, on the south coast near Paphos",
    "weather-konnos": "Konnos Bay near Ayia Napa on a sunny day",
    "rent-road-faleia": "A red pickup on a winding road through green spring hills near Faleia",
    "food-meze": "Cypriot meze: grilled meat, salads and dips on a taverna table",
    "winter-troodos": "The Troodos Mountains seen from Mount Tripylos",
    "spring-akamas": "Amphitheatre Bay on the Akamas Peninsula after a storm",
    "summer-konnos": "Konnos Beach with sunbeds and clear water",
    "autumn-palms": "Three palm trees at sunset at Ayia Marina Chrysochous",
    "town-paphos": "Paphos harbour and its medieval fort",
    "town-limassol": "The palm-lined seafront promenade in Limassol",
    "town-larnaca": "Larnaca's medieval fort on the seafront",
    "town-ayia-napa": "Fishing boats in Ayia Napa harbour",
    "town-omodos": "A church and stone houses in Omodos village",
    "cape-greco-caves": "Sea caves at Cape Greco",
  } as Record<string, S>,
};
export type PortalDict = typeof portalEn;
