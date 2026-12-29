// Beaches, Swedish. Same keys and signatures as en.ts.
// Blue Flag is «Blå flagg» («Blå flagg-strand»), lifeguards «livräddare», sunbeds «solstolar», pebbles «småsten». As in
// ../sv.ts, place names are never declined, Paphos is «Pafos» and the reader is «du». Beach names, place names,
// Instagram handles and organisation names (FEE, CYMEPA) stay in Latin script.
import type { BeachesDict, QA, S } from "./en";

const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;

export const beachesSv = {
  nav: "Stränder",
  /** /beaches/: areas, every beach in one table, how the pages are made, general questions */
  index: {
    h1: "Stränder på Cypern",
    seoTitle: "Stränder på Cypern: sand, Blå flagg och livräddare",
    desc: "Cyperns stränder område för område: sand eller småsten, senaste året med Blå flagg, livräddare, solstolar och duschar och exakt punkt på Google Maps.",
    lead: "En sida per strand, ordnade efter kuststräcka: ordnade stadsstränder med solstolar och livräddare och orörda vikar som du når till fots. Sand eller småsten, hur snabbt det blir djupt, senaste året med Blå flagg, vad som finns på stranden och hur du tar dig dit.",
    areasH: "Områden",
    listH: "Stränder",
    count: (n: S) => `Stränder: ${n}`,
    tableH: "Alla stränder i jämförelse",
    /** n: number of beaches in the table */
    tableNote: (n: S) => `${n} ${one(n) ? "strand" : "stränder"}. Blå flagg: senaste året stranden finns med på listan. Livräddare: vad källorna säger om sommarsäsongen. Tryck på en strand för att öppna dess sida.`,
    cols: { beach: "Strand", area: "Område", surface: "Sand eller småsten", blueFlag: "Blå flagg", lifeguard: "Livräddare", goodFor: "Passar för" },
    howH: "Så görs de här sidorna",
    how: [
      "Vi har inte testat de här stränderna för portalens räkning, och vi betygsätter dem inte. Varje sida samlar Blå flagg-listan, de officiella turistsidorna, kartor och det som pressen har skrivit, och alla källor listas längst ner på sidan.",
      "Blå flagg och livräddare ändras från säsong till säsong. Varje sida anger året för Blå flagg-listan och datumet för källorna; på plats är det flaggorna på själva stranden som gäller.",
      "Knappen Google Maps öppnar mitten av stranden, hämtad från OpenStreetMap eller en officiell källa, inte närmaste hotell eller parkering.",
      "Bilderna ligger kvar på Instagram. Inläggen visas på sidan först när du trycker på ”Se inlägg på Instagram”; fram till dess laddar sidan ingenting från Instagram.",
    ],
    faqH: "Stränder på Cypern: frågor",
    faq: [
      { q: "Vad är en Blå flagg-strand?", a: "Blå flagg är en utmärkelse som Foundation for Environmental Education (FEE) delar ut varje år till stränder som uppfyller dess krav på vattenkvalitet, säkerhet, service och miljöarbete. På Cypern drivs programmet av CYMEPA, Cyprus Marine Environment Protection Association. Flaggan gäller en säsong i taget, så en strand kan falla bort från listan; varje sida visar det senaste året vi hittade stranden på den." },
      { q: "När är livräddarna på plats?", a: "På ordnade stränder arbetar livräddarna vanligen dagtid under badsäsongen, ungefär från maj till oktober. Datum och tider skiljer sig mellan stränder och från år till år, så titta på livräddartornet och strandens egen flagga när du kommer dit. Orörda vikar har oftast inga livräddare alls." },
      { q: "Kostar det att använda en strand på Cypern?", a: "Det kostar ingenting att gå ner på en strand och bada. På ordnade stränder betalar du för solstolar och parasoll, oftast per styck för dagen; där en källa anger priset visar strandens sida det med datum." },
      { q: "Vilka stränder passar små barn?", a: "Leta efter sandstränder märkta ”Familjer” i tabellen: källorna beskriver grunt vatten som blir djupt långsamt, och de flesta har livräddare under säsongen. Klippiga vikar och havsgrottor passar bättre för vana simmare." },
      { q: "När är havet tillräckligt varmt för att bada?", a: "De flesta badar på Cypern från juni till november, när havet är som varmast; sidan om vattentemperatur på den här webbplatsen visar medelvärdet för varje månad vid stränder runt hela ön." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of beaches */
    d: (n: S) => `${n} ${one(n) ? "strand" : "stränder"} per område: sand eller småsten, Blå flagg, livräddare och punkten på kartan.`,
    k: "Stränder",
    h: "Sand, småsten och vikar",
    s: (n: S) => (one(n) ? "strand med egen sida" : "stränder med egen sida"),
    p: (v: { n: S; areas: S }) => `${v.n} ${one(v.n) ? "strand" : "stränder"} i ${v.areas} ${one(v.areas) ? "område" : "områden"}, från ordnade stadsstränder med livräddare till orörda vikar: sand eller småsten, senaste året med Blå flagg, vad som finns på stranden och exakt punkt på Google Maps.`,
    cta: "Alla stränder",
    alt: "Turkost vatten, rader av solstolar och en klippig holme vid Fig Tree Bay i Protaras, sett ovanifrån",
  },
  ui: {
    factsH: "I korthet",
    place: "Var",
    surface: "Sand eller småsten",
    blueFlag: "Blå flagg",
    /** y: the year of the latest Blue Flag list the beach is on */
    blueFlagYear: (y: S) => `På listan för ${y}`,
    noBlueFlag: "Inte på någon ny lista",
    lifeguard: "Livräddare",
    facilities: "På stranden",
    goodFor: "Passar för",
    coords: "Koordinater",
    map: "Öppna i Google Maps",
    checked: (d: S) => `Kontrollerat ${d}. Flaggor, livräddare och priser på solstolar ändras varje säsong: titta på flaggorna på stranden när du kommer dit.`,
    photosH: (n: S) => `${n} på Instagram`,
    own: "Strandens eget inlägg",
    guest: "En besökares inlägg",
    load: "Se inlägg på Instagram",
    frame: (by: S) => `Instagraminlägg av @${by}`,
    faqH: (n: S) => `${n}: frågor`,
    sourcesH: "Källor",
    sourcesNote: "Sidan bygger på källorna nedan, återgivna med våra egna ord.",
    kindSrc: {
      official: "officiell källa", map: "karta", own: "strandens egna sidor", site: "webbplats", instagram: "Instagraminlägg",
      review: "recension", guide: "reseguide", listing: "katalogpost", news: "nyhetsartikel",
    } as Record<S, S>,
    surfaces: { sand: "Sand", pebble: "Småsten", mixed: "Sand och småsten", rocky: "Klippor" } as Record<S, S>,
    lifeguards: { summer: "Under säsongen", none: "Inga", unknown: "Ingen källa uppger" } as Record<S, S>,
    /** chip on a card when lifeguards work in season */
    lifeguardChip: "Livräddare under säsongen",
    /** chip on a card: the latest Blue Flag year */
    blueFlagChip: (y: S) => `Blå flagg ${y}`,
    facility: {
      sunbeds: "Solstolar", umbrellas: "Parasoll", showers: "Duschar", toilets: "Toaletter", changing: "Omklädningshytter",
      parking: "Parkering", bar: "Strandbar", restaurant: "Restaurang", watersports: "Vattensporter",
      accessible: "Tillgänglig med rullstol", seatrac: "Seatrac-badstol",
    } as Record<S, S>,
    good: {
      families: "Familjer", swimming: "Simning", snorkelling: "Snorkling", quiet: "Lugnt", lively: "Strandbarer och musik",
      sunset: "Solnedgång", wild: "Orört, ingen service",
    } as Record<S, S>,
    turtles: { label: "Havssköldpaddor", how: "Märket ”Havssköldpaddor” går till stränder där sköldpaddor enligt fiskerimyndigheten och pressen lägger ägg varje år eller ofta syns i vattnet. Håll avstånd: det är förbjudet enligt lag att röra eller mata dem." },
    weatherLink: (n: S) => `Vädret i ${n} månad för månad`,
    seaLink: "Vattentemperatur månad för månad",
    rentLink: (n: S) => `Hyrbil i ${n}`,
    foodLink: (n: S) => `Restauranger i ${n}`,
  },
} satisfies BeachesDict;
