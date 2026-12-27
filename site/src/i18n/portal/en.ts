// Portal home page (/ and /<lang>/): texts. Numbers come from the climate data and the rental snapshot, so every
// figure on the page is computed, not typed in. Reference dictionary: translations follow this shape (PortalDict).
type S = string;

export const portalEn = {
  /** <title> (≤ 60 characters) and meta description (≤ 160). */
  seoTitle: "Cyprus guide: car rental, weather, restaurants, day passes",
  desc: (n: S) => `Cyprus month by month: weather for ${n} towns and villages, sea temperature, car rental prices, restaurants, hotel day passes and quad rental.`,
  /** Small line over the big CYPRUS word on the photo. */
  heroKicker: "Island guide",
  heroSub: "Weather for every town and village, car rental at real prices, where to eat, and hotel pools you can use for a day.",
  heroCta: "Weather now",
  welcomeH: "Welcome to Cyprus",
  /** o.julTx, o.janTx: island coast averages, °C; o.swim: "from June to November"; o.n: number of places;
   *  o.food: restaurants, o.dp: day-pass hotels, o.bikes: bike and quad rental companies. */
  welcome: (o: { julTx: S; janTx: S; swim: S; n: S; food: S; dp: S; bikes: S }) => [
    `Cyprus is the third-largest island in the Mediterranean. On the coast a July day reaches about ${o.julTx} °C and a January day about ${o.janTx} °C, and the sea is warm enough for swimming ${o.swim}.`,
    `This site keeps the practical things in one place: the weather of all ${o.n} towns and villages, right now and month by month; car rental prices from a live search; ${o.food} restaurant pages written from several sources, with the sources listed; ${o.dp} hotels that sell a day at their pools, with prices from the hotels themselves; and ${o.bikes} places to rent a scooter, motorbike or quad, with the rules of the road.`,
  ],
  planH: "Plan your trip",
  /** Blocks below the section tiles, one per section. Numbers: n, towns, areas: counts; from: "€9"; nd: "32%". */
  deep: {
    rent: { k: "Car rental", h: "Pick up at the airport or in town", s: (_n: S) => "car offers", cta: "Search cars",
      p: (o: { n: S; towns: S; from: S; nd: S }) => `${o.n} offers in ${o.towns} towns from one search, from ${o.from} a day; ${o.nd} of them ask for no deposit. Larnaca and Paphos airports have pages of their own, with the cars you can pick up on arrival.` },
    places: { k: "Places to visit", h: "Where the reels are filmed", s: (_n: S) => "places", cta: "All places",
      p: (o: { n: S; areas: S }) => `${o.n} places from the most-watched Cyprus reels on Instagram, in ${o.areas} areas: what you find there, entrance fees, the point on Google Maps and the reels themselves.` },
    food: { k: "Restaurants", h: "Where to eat, town by town", s: (_n: S) => "restaurants", cta: "All restaurants",
      p: (o: { n: S; towns: S }) => `${o.n} restaurants in ${o.towns} towns, each written from several sources: its story, what to order, the season, the exact pin on Google Maps and photos from Instagram.` },
    daypass: { k: "Hotel day passes", h: "A hotel pool for a day", s: (_n: S) => "hotels", cta: "All day passes",
      p: (o: { n: S; towns: S; from: S }) => `${o.n} hotels in ${o.towns} towns sell a day at their pool or beach without a room, from ${o.from} per adult. The prices come from the hotels, most of them by phone; some quote only on request.` },
    bikes: { k: "Bikes & quads", h: "Scooters, quads and buggies", s: (_n: S) => "companies", cta: "All companies",
      p: (o: { n: S; towns: S }) => `${o.n} rental companies in ${o.towns} towns: prices, deposits and the licence they ask for, plus the rules for riding in Cyprus.` },
    hikes: { k: "Hikes", h: "Trails from the forest to the sea", s: (_n: S) => "trails", cta: "All trails",
      p: (o: { n: S; areas: S; open: S }) => `${o.n} nature trails from the lists of the Department of Forests and Cyprus Tourism, in ${o.areas} areas: length, walking time, difficulty and the start on Google Maps. ${o.open} of them are open now; most Troodos trails close for the winter.` },
    byTown: "By town",
    byArea: "By area",
    from: (x: S) => `from ${x}`,
  },
  entries: {
    weather: { t: "Weather by month", d: (n: S) => `Now and by month for ${n} places, with sea temperature, rain and UV.` },
    rent: { t: "Car rental", d: (from: S) => `Cars from ${from} a day in the towns and at both airports.` },
    food: { d: (n: S) => `${n} restaurants: their story, what to order, the season and photos.` },
    /** n: rental companies */
    bikes: { d: (n: S) => `${n} companies renting scooters, motorbikes, quads and buggies: prices, deposits and the licence they ask for.` },
    /** n: hotels; from: the lowest adult price, "€25" */
    daypass: { d: (n: S, from: S) => `${n} hotels where you can spend a day at the pool or on the beach, from ${from} per adult.` },
    /** n: places on the places-to-visit page */
    places: { d: (n: S) => `${n} places that the most-watched Cyprus reels are about: beaches, villages, ruins, tavernas, hotels and beach clubs, with the point on the map.` },
    /** n: trails on the hikes page */
    hikes: { d: (n: S) => `${n} nature trails from Troodos to Cape Greco: length, time, difficulty and which are open.` },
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
  /** Line under a town tile and on the "More for your trip" links: what the site has in the town. Every value is
   *  optional; join the ones given with " · ". food: restaurants; dp: hotels with a day pass; bikes: rental companies. */
  counts: (o: { food?: S; dp?: S; bikes?: S }) => [
    o.food && `${o.food} ${o.food === "1" ? "restaurant" : "restaurants"}`,
    o.dp && `${o.dp} ${o.dp === "1" ? "day pass" : "day passes"}`,
    o.bikes && `${o.bikes} bike ${o.bikes === "1" ? "rental" : "rentals"}`,
  ].filter(Boolean).join(" · "),
  /** "More for your trip" block at the foot of section pages, and the town lines of a weather place page. */
  explore: {
    h: "More for your trip",
    /** n: town name in the nominative, as the site shows it ("Paphos") */
    weatherIn: (n: S) => `Weather in ${n} by month`,
    dpIn: (n: S) => `Hotel day passes in ${n}`,
    /** n: area name as the places page shows it ("Paphos", "Latchi & Akamas") */
    placesIn: (n: S) => `Places to visit: ${n}`,
    hikesIn: (n: S) => `Hikes: ${n}`,
    /** p: "€25" */
    dpFrom: (p: S) => `from ${p} per adult`,
  },
  monthsH: "Plan by month",
  monthsLead: "Each month: the island map, the warmest places, the sea and what to expect.",
  photosH: "Photos",
  photosNote: "Photos from Wikimedia Commons, resized and cropped for the web.",
  venuePhotosNote: "Photos on the cards of restaurants, hotels and other venues come from the venues' own websites, linked on each card.",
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
    "hikes-akamas": "The Akamas coast seen from a hiking trail above the sea",
    "places-kourion": "The ancient theatre of Kourion above the sea near Limassol",
    "cape-greco-caves": "Sea caves at Cape Greco",
    "daypass-coral-bay-pool": "A hotel pool with palm trees by the sea at Coral Bay near Paphos",
    "bikes-akamas-track": "A dirt track through the Akamas Peninsula, with the sea beyond",
  } as Record<string, S>,
};
export type PortalDict = typeof portalEn;
