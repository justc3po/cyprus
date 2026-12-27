// Portal home page, German. Same keys and signatures as en.ts. Tone and names follow ../de.ts and ../rent/de.ts:
// neutral and impersonal (no "Sie"/"du"), "auf Zypern", "Paphos", "Larnaka", "Troodos-Gebirge", "Mietwagen".
import type { PortalDict } from "./en";

type S = string;
/** Exactly 1, for singular nouns («1 Hotel», «2 Hotels»). */
const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;

export const portalDe = {
  seoTitle: "Zypern-Ratgeber: Mietwagen, Wetter, Restaurants, Day Passes",
  desc: (n: S) => `Zypern Monat für Monat: Wetter für ${n} Städte und Dörfer, Wassertemperatur, Mietwagenpreise, Restaurants, Day Passes für Hotels und Quadverleih.`,
  heroKicker: "Inselführer",
  heroSub: "Wetter für jede Stadt und jedes Dorf, Mietwagen zu echten Preisen, wo man essen kann, und Hotelpools, die man für einen Tag nutzen kann.",
  heroCta: "Wetter aktuell",
  welcomeH: "Willkommen auf Zypern",
  /** o.n: places; o.food: restaurants; o.dp: hotels with a day pass; o.bikes: bike and quad rental companies. */
  welcome: (o: { julTx: S; janTx: S; swim: S; n: S; food: S; dp: S; bikes: S }) => [
    `Zypern ist die drittgrößte Insel im Mittelmeer. An der Küste werden es im Juli tagsüber etwa ${o.julTx} °C, im Januar etwa ${o.janTx} °C, und das Meer ist ${o.swim} warm genug zum Baden.`,
    `Diese Website bündelt das Praktische an einem Ort: das Wetter aller ${o.n} Städte und Dörfer, aktuell und Monat für Monat; Mietwagenpreise aus einer Live-Suche; ${o.food} ${one(o.food) ? "Restaurantseite, die aus mehreren Quellen zusammengestellt ist" : "Restaurantseiten, die aus mehreren Quellen zusammengestellt sind"}, mit Angabe dieser Quellen; ${o.dp} ${one(o.dp) ? "Hotel, das einen Day Pass für seine Pools verkauft" : "Hotels, die Day Passes für ihre Pools verkaufen"}, mit Preisen direkt von den Hotels; und ${o.bikes} ${one(o.bikes) ? "Verleih" : "Verleihe"} für Roller, Motorräder und Quads, dazu die Verkehrsregeln.`,
  ],
  planH: "Reise planen",
  deep: {
    rent: { k: "Mietwagen", h: "Abholung am Flughafen oder in der Stadt", s: (_n: S) => "Angebote", cta: "Auto suchen",
      p: (o: { n: S; towns: S; from: S; nd: S }) => `${o.n} Angebote in ${o.towns} Städten aus einer Suche, ab ${o.from} am Tag; ${o.nd} davon ohne Kaution. Die Flughäfen Larnaka und Paphos haben eigene Seiten mit den Autos, die Sie direkt nach der Landung abholen.` },
    places: { k: "Sehenswürdigkeiten", h: "Wo die Reels gedreht werden", s: (_n: S) => "Orte", cta: "Alle Orte",
      p: (o: { n: S; areas: S }) => `${o.n} Orte aus den meistgesehenen Zypern-Reels auf Instagram, in ${o.areas} Regionen: was es dort gibt, Eintrittspreise, der Punkt auf Google Maps und die Reels selbst.` },
    food: { k: "Restaurants", h: "Wo man isst, Stadt für Stadt", s: (_n: S) => "Restaurants", cta: "Alle Restaurants",
      p: (o: { n: S; towns: S }) => `${o.n} Restaurants in ${o.towns} Städten, jedes aus mehreren Quellen beschrieben: Geschichte, was man bestellt, Saison, der genaue Punkt auf Google Maps und Fotos von Instagram.` },
    daypass: { k: "Hotel-Day-Pass", h: "Ein Hotelpool für einen Tag", s: (_n: S) => "Hotels", cta: "Alle Day Passes",
      p: (o: { n: S; towns: S; from: S }) => `${o.n} Hotels in ${o.towns} Städten verkaufen einen Tag am Pool oder Strand ohne Zimmer, ab ${o.from} pro Erwachsenem. Die Preise kommen von den Hotels, die meisten am Telefon; manche nennen sie nur auf Anfrage.` },
    bikes: { k: "Roller & Quads", h: "Roller, Quads und Buggys", s: (_n: S) => "Verleiher", cta: "Alle Verleiher",
      p: (o: { n: S; towns: S }) => `${o.n} Verleiher in ${o.towns} Städten: Preise, Kautionen und der verlangte Führerschein, dazu die Regeln für das Fahren auf Zypern.` },
    hikes: { k: "Wandern", h: "Wege vom Wald bis ans Meer", s: (_n: S) => "Wanderwege", cta: "Alle Wanderwege",
      p: (o: { n: S; areas: S; open: S }) => `${o.n} Naturpfade aus den Listen des Forstamts und des Tourismusministeriums Zyperns, in ${o.areas} Regionen: Länge, Gehzeit, Schwierigkeit und der Start auf Google Maps. Geöffnet sind derzeit ${o.open}; die meisten Wege im Troodos sind im Winter gesperrt.` },
    byTown: "Nach Städten",
    byArea: "Nach Regionen",
    from: (x: S) => `ab ${x}`,
  },
  entries: {
    weather: { t: "Wetter nach Monaten", d: (n: S) => `Aktuell und nach Monaten für ${n} Orte, mit Wassertemperatur, Regen und UV-Index.` },
    rent: { t: "Mietwagen", d: (from: S) => `Autos ab ${from} pro Tag in den Städten und an beiden Flughäfen.` },
    food: { d: (n: S) => `${n} Restaurants: Geschichte, was man bestellt, Saison und Fotos.` },
    /** n: rental companies */
    bikes: { d: (n: S) => `${n} ${one(n) ? "Verleih" : "Verleihe"} für Roller, Motorräder, Quads und Buggys: Preise, Kautionen und der verlangte Führerschein.` },
    /** n: hotels; from: the lowest adult price */
    daypass: { d: (n: S, from: S) => `${n} ${one(n) ? "Hotel, in dem" : "Hotels, in denen"} man einen Tag am Pool oder am Strand verbringen kann, ab ${from} pro Erwachsenem.` },
    /** n: places on the places-to-visit page */
    places: { d: (n: S) => `${n} Orte aus den meistgesehenen Reels über Zypern: Strände, Dörfer, Ruinen, Tavernen, Hotels und Beach Clubs, mit dem Punkt auf der Karte.` },
    /** n: trails on the hikes page */
    hikes: { d: (n: S) => `${n} Naturpfade vom Troodos bis Kap Greco: Länge, Gehzeit, Schwierigkeit und welche offen sind.` },
    best: "Beste Reisezeit",
    sea: "Wassertemperatur",
  },
  seasonsH: "Zypern nach Jahreszeiten",
  seasonsLead: "Durchschnittswerte für die Küste. Im Troodos-Gebirge ist es deutlich kühler.",
  seasons: ["Winter", "Frühling", "Sommer", "Herbst"],
  seasonText: [
    "Grüne Hügel, leere Strände und die erste Mandelblüte. An der Küste sind die Tage mild, im Troodos-Gebirge fällt Schnee, und eine kleine Skipiste ist in Betrieb.",
    "Wildblumen, Wanderwetter und lange Abende. Bis Mai ist das Meer noch kühl, doch die Badesaison beginnt schon zu Ostern.",
    "Heiß, trocken und sonnig, fast ohne Regen. Morgens schwimmen, mittags ruhen und für kühlere Abende hinauf in die Dörfer fahren.",
    "Das Meer bleibt bis in den Oktober sommerlich warm, die Hitze lässt nach, und in den Weindörfern ist Weinlese. Der erste Regen fällt meist im November.",
  ],
  day: "Tag",
  sea: "Meer",
  rain: "Regentage",
  monthsOf: "Monate",
  seeMonth: (m: S) => `Wetter im ${m}`,
  townsH: "Städte und Orte",
  townsLead: "Typische Nachmittagstemperatur im Juli und im Januar.",
  /** Line under a town tile and on the "More for your trip" links. Each value is optional; the ones given are joined
   *  with " · ". food: restaurants; dp: hotels with a day pass; bikes: rental companies. */
  counts: (o: { food?: S; dp?: S; bikes?: S }) => [
    o.food && `${o.food} ${one(o.food) ? "Restaurant" : "Restaurants"}`,
    o.dp && `${o.dp} ${one(o.dp) ? "Day Pass" : "Day Passes"}`,
    o.bikes && `${o.bikes} ${one(o.bikes) ? "Motorradverleih" : "Motorradverleihe"}`,
  ].filter(Boolean).join(" · "),
  /** "More for your trip" block. n: town name in the nominative, as the site shows it; p: a price. */
  explore: {
    h: "Mehr für die Reise",
    weatherIn: (n: S) => `Wetter in ${n} nach Monaten`,
    dpIn: (n: S) => `Day Passes für Hotels in ${n}`,
    /** n: area name as the places page shows it ("Paphos", "Latchi & Akamas") */
    placesIn: (n: S) => `Sehenswertes: ${n}`,
    hikesIn: (n: S) => `Wandern: ${n}`,
    dpFrom: (p: S) => `ab ${p} pro Erwachsenem`,
  },
  monthsH: "Nach Monaten planen",
  monthsLead: "Jeder Monat: Inselkarte, die wärmsten Orte, das Meer und was einen erwartet.",
  photosH: "Fotos",
  photosNote: "Fotos von Wikimedia Commons, für das Web verkleinert und zugeschnitten.",
  venuePhotosNote: "Die Fotos auf den Karten von Restaurants, Hotels und anderen Betrieben stammen von deren eigenen Websites; der Link steht auf jeder Karte.",
  alt: {
    "hero-petra-tou-romiou": "Petra tou Romiou, der Felsen der Aphrodite, an der Südküste bei Paphos",
    "weather-konnos": "Die Konnos-Bucht bei Ayia Napa an einem sonnigen Tag",
    "rent-road-faleia": "Ein roter Pick-up auf einer kurvigen Straße durch grüne Frühlingshügel bei Faleia",
    "food-meze": "Zyprische Meze: gegrilltes Fleisch, Salate und Dips auf einem Tavernentisch",
    "winter-troodos": "Das Troodos-Gebirge, vom Berg Tripylos aus gesehen",
    "spring-akamas": "Die Amphitheater-Bucht auf der Akamas-Halbinsel nach einem Sturm",
    "summer-konnos": "Der Strand von Konnos mit Sonnenliegen und klarem Wasser",
    "autumn-palms": "Drei Palmen bei Sonnenuntergang in Ayia Marina Chrysochous",
    "town-paphos": "Der Hafen von Paphos mit seiner mittelalterlichen Festung",
    "town-limassol": "Die palmengesäumte Strandpromenade von Limassol",
    "town-larnaca": "Die mittelalterliche Festung von Larnaka an der Uferpromenade",
    "town-ayia-napa": "Fischerboote im Hafen von Ayia Napa",
    "town-omodos": "Eine Kirche und Steinhäuser im Dorf Omodos",
    "hikes-akamas": "Die Küste von Akamas, von einem Wanderweg über dem Meer gesehen",
    "places-kourion": "Das antike Theater von Kourion über dem Meer bei Limassol",
    "cape-greco-caves": "Meereshöhlen am Kap Greko",
    "daypass-coral-bay-pool": "Ein Hotelpool mit Palmen am Meer in Coral Bay bei Paphos",
    "bikes-akamas-track": "Eine Schotterpiste über die Akamas-Halbinsel, dahinter das Meer",
  } as Record<string, S>,
} satisfies PortalDict;
