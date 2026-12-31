// Guides, Swedish. Same keys and signatures as en.ts.
// As in ../wineries/sv.ts and ../golf/sv.ts: the reader is «du», "Pafos", "Larnaca", "Nicosia", place names are never
// declined; prices as 15 €, clock times as 11.00, heights as 1 500 m. A guide is «guide» (plural «guider»), always an
// article here and never a person; a day pass is «dagspass».
import type { GuidesDict, S } from "./en";

export const guidesSv = {
  nav: "Guider",
  index: {
    h1: "Guider till Cypern",
    seoTitle: "Guider till Cypern: stränder, solnedgångar, berg, vin",
    desc: "Längre artiklar om Cypern med kontrollerade fakta, kartor och bilder: havssköldpaddor, solnedgångar, fotoplatser, stränder, bergen, vin och hotell.",
    lead: "Längre artiklar för dig som planerar en resa: ett ämne i taget, med kontrollerade fakta, platser på kartan och länkar till deras sidor.",
    alt: "Stenhus i en bergsby bland träd på Cypern",
    filterH: "Välj ämne",
    topicLabel: "Ämne",
    all: "Alla",
    count: (n: S) => `Guider: ${n}`,
    none: "Det finns ingen guide om det här ämnet. Tryck på ”Alla”.",
    topics: { hotels: "Hotell", food: "Mat & dryck", nature: "Platser & natur", sea: "Stränder & hav", towns: "Städer & områden", practical: "Praktiskt" },
  },
  portal: {
    d: (n: S) => `${n} längre artiklar: sköldpaddor, solnedgångar, stränder, berg, vin`,
    k: "Guider",
    h: "Ett ämne, ordentligt förklarat",
    s: (_n: S) => "guider",
    p: "Varje guide tar upp ett ämne och svarar på det man undrar före resan: vad det är, vart du ska åka, vad det kostar och vad du bör boka i förväg. Uppgifterna kommer från källorna som listas längst ner på sidan.",
    cta: "Alla guider",
  },
  ui: {
    read: "Läs guiden",
    inShort: "I korthet",
    onSite: "Mer på vår webbplats:",
    page: (n: S) => `Vår sida: ${n}`,
    photosH: "Bilder på Instagram",
    faqH: "Frågor och svar",
    sourcesNote: "Texten är vår egen. Uppgifterna kommer från de här källorna:",
    checked: (d: S) => `Uppgifterna kontrollerade ${d}`,
    photoBy: (a: S, on?: S) => on ? `Titelbild: ${a}, ${on}` : `Titelbild: ${a} på Instagram`,
    figBy: (a: S) => `Foto: ${a} på Instagram`,
    moreH: "Fler guider",
    linkH: "Läs mer",
  },
} satisfies GuidesDict;
