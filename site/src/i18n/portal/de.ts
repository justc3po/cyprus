// Portal home page, German. Same keys and signatures as en.ts. Tone and names follow ../de.ts and ../rent/de.ts:
// neutral and impersonal (no "Sie"/"du"), "auf Zypern", "Paphos", "Larnaka", "Troodos-Gebirge", "Mietwagen".
import type { PortalDict } from "./en";

type S = string;

export const portalDe = {
  seoTitle: "Zypern-Ratgeber: Wetter, Mietwagen, Restaurants",
  desc: (n: S) => `Zypern Monat für Monat: Wetter aktuell und nach Monaten für ${n} Städte und Dörfer, Wassertemperatur, Mietwagenpreise und Restaurants.`,
  heroKicker: "Inselführer",
  heroSub: "Wetter für jede Stadt und jedes Dorf, Mietwagen zu echten Preisen und wo man essen kann.",
  heroCta: "Wetter aktuell",
  welcomeH: "Willkommen auf Zypern",
  welcome: (o: { julTx: S; janTx: S; swim: S; n: S }) => [
    `Zypern ist die drittgrößte Insel im Mittelmeer. An der Küste werden es im Juli tagsüber etwa ${o.julTx} °C, im Januar etwa ${o.janTx} °C, und das Meer ist ${o.swim} warm genug zum Baden.`,
    `Diese Website bündelt das Praktische an einem Ort: das Wetter aller ${o.n} Städte und Dörfer, aktuell und Monat für Monat; Mietwagenpreise aus einer Live-Suche; und Restaurantseiten, die aus mehreren Quellen zusammengestellt sind, mit Angabe dieser Quellen.`,
  ],
  planH: "Reise planen",
  entries: {
    weather: { t: "Wetter nach Monaten", d: (n: S) => `Aktuell und nach Monaten für ${n} Orte, mit Wassertemperatur, Regen und UV-Index.` },
    rent: { t: "Mietwagen", d: (from: S) => `Autos ab ${from} pro Tag in den Städten und an beiden Flughäfen.` },
    food: { t: "Restaurants in Ayia Napa", d: (n: S) => `${n} Restaurants: Geschichte, was man bestellt, Saison und Fotos.` },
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
  monthsH: "Nach Monaten planen",
  monthsLead: "Jeder Monat: Inselkarte, die wärmsten Orte, das Meer und was einen erwartet.",
  photosH: "Fotos",
  photosNote: "Fotos von Wikimedia Commons, für das Web verkleinert und zugeschnitten.",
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
    "cape-greco-caves": "Meereshöhlen am Kap Greko",
  } as Record<string, S>,
} satisfies PortalDict;
