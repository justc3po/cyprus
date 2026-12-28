// Water parks, Swedish. Same keys and signatures as en.ts.
// A water park is «vattenpark» (as in ../places/sv.ts), a slide «rutschbana», a wave pool «vågpool», a lazy river «lazy
// river», a splash park «plaskpark» and a hotel day pass «dagspass» (as in ../daypass/sv.ts). As in ../sv.ts, Paphos is
// «Pafos» and the reader is «du»; clock times as 10.00, prices as 5,50 €, heights as 1,20 m. Park, slide and hotel
// names, street names and Instagram handles stay in Latin script.
import type { ParksDict, QA, S } from "./en";

const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;

export const parksSv = {
  nav: "Vattenparker",
  /** /water-parks/: the parks, the sea parks, hotels with slides, one table, general questions */
  index: {
    h1: "Vattenparker på Cypern",
    seoTitle: "Vattenparker på Cypern: priser, rutschbanor och säsong",
    desc: "Cyperns vattenparker i jämförelse: WaterWorld, Fasouri Watermania, Aphrodite, flytande parker och hotell med rutschbanor. Priser, längdgränser och säsong.",
    lead: "Cypern har tre stora vattenparker, en vardera nära Ayia Napa, Limassol och Pafos, och dessutom flytande parker på havet och hotell som låter daggäster använda rutschbanorna. Här står de sida vid sida: biljettpriser med datum, längdgränser, öppetmånader och vad som finns för små barn.",
    groups: { park: "Stora vattenparker", sea: "Parker på havet", hotel: "Hotell med rutschbanor" },
    hotelP: "De här hotellen säljer dagspass till den som inte bor där. Priset gäller hela dagspasset, och vad som ingår skiljer sig från hotell till hotell.",
    tableH: "Alla vattenparker i jämförelse",
    /** n: number of rows in the table */
    tableNote: (n: S) => `${n} ${one(n) ? "ställe" : "ställen"}. Priserna gäller en heldagsbiljett eller ett dagspass på hotell, med året de är från; ett streck betyder att vi inte hittade något pris. Tryck på ett namn för att öppna dess sida.`,
    cols: { park: "Park eller hotell", place: "Var", kind: "Typ", adult: "Vuxna", child: "Barn", extras: "Vad som finns", season: "Säsong" },
    /** a price for less than a day; p: the price */
    halfHour: (p: S) => `${p} för en halvtimme`,
    howH: "Så görs de här sidorna",
    how: [
      "Vi har inte besökt de här parkerna för portalens räkning, och vi betygsätter dem inte. Varje sida samlar det parken publicerar om sig själv, pressen och daterade besökarrecensioner, och alla källor listas längst ner på sidan.",
      "Hotellpriserna kommer från våra egna samtal till hotellen i december 2026. Parkpriserna är de senaste som parkerna har publicerat; de flesta sätter nya inför säsongen 2027.",
      "Varje park räknar sina rutschbanor på sitt eget sätt, ofta tillsammans med pooler, så vi återger de siffrorna som parkens egen uppgift.",
      "Bilderna ligger kvar på Instagram. Inläggen visas på sidan först när du trycker på ”Se inlägg på Instagram”; fram till dess laddar sidan ingenting från Instagram.",
    ],
    faqH: "Vattenparker på Cypern: frågor",
    faq: [
      { q: "Vad kostar en vattenpark på Cypern?", a: "Sommaren 2026 kostade en vuxenbiljett 50 € på WaterWorld i Ayia Napa (47 € online) och 36 € på Aphrodite Waterpark i Pafos, där barn mellan 3 och 11 år betalade 20 €. Fasouri Watermania i Limassol publicerade inget dagspris. Dagspass på hotell med rutschbanor börjar på 20 € för en vuxen, på King Evelthon." },
      { q: "När har vattenparkerna öppet?", a: "Under den varma halvan av året. År 2026 öppnade Aphrodite i slutet av mars, WaterWorld den 2 april och Fasouri den 8 maj; Fasouri stängde den 11 oktober och de andra två i slutet av oktober. Ingen av de tre har öppet på vintern." },
      { q: "Vilken vattenpark är bäst för små barn?", a: "Alla tre stora parker har ett eget barnområde med grunda pooler och små rutschbanor, och barn under 3 år går in gratis på WaterWorld och Aphrodite. De flesta stora rutschbanor kräver en längd på ungefär 1,20 m, så med de minsta kan ett hotell med plaskpark räcka." },
      { q: "Finns det någon längdgräns i rutschbanorna?", a: "Ja, i de flesta av de stora: vanligen 1,20 m, och 1,40 m i de brantaste på WaterWorld. En del har också vikt- eller åldersgränser. Varje parks sida listar dem vi hittade." },
      { q: "Kan jag åka i ett hotells rutschbanor utan att bo där?", a: "På en del hotell, ja, med dagspass. King Evelthon och Leonardo Laura Beach & Splash nära Pafos har egna vattenparker, och flera hotell i Limassol har en pool med en eller två rutschbanor." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of places in the table */
    d: (n: S) => `${n} ${one(n) ? "ställe" : "ställen"} med rutschbanor: stora parker, parker på havet och hotell, med priser och säsong.`,
    k: "Vattenparker",
    h: "Rutschbanor, vågor och lazy rivers",
    s: (n: S) => (one(n) ? "ställe med vattenrutschbanor eller plaskpark" : "ställen med vattenrutschbanor eller plaskpark"),
    p: (v: { n: S; hotels: S }) => `Tre stora vattenparker, flytande parker på havet och ${v.hotels} hotell som låter daggäster använda rutschbanorna eller plaskparken: biljettpriser med datum, längdgränser och öppetmånader.`,
    cta: "Alla vattenparker",
    alt: "Vågpoolen och rutschbanorna på WaterWorld i Ayia Napa",
  },
  ui: {
    factsH: "I korthet",
    since: "Sedan",
    place: "Var",
    address: "Adress",
    kind: "Typ",
    tickets: "Biljetter",
    hours: "Öppettider",
    season: "Säsong",
    extras: "Vad som finns",
    map: "Öppna i Google Maps",
    website: "Webbplats",
    phone: "Telefon",
    checked: (d: S) => `Kontrollerat ${d}. Priser och öppettider ändras varje säsong: titta på parkens webbplats eller ring innan du åker dit.`,
    photosH: (n: S) => `${n} på Instagram`,
    own: "Parkens inlägg",
    guest: "En besökares inlägg",
    load: "Se inlägg på Instagram",
    frame: (by: S) => `Instagraminlägg av @${by}`,
    faqH: (n: S) => `${n}: frågor`,
    sourcesH: "Källor",
    sourcesNote: "Vi har inte varit här själva. Sidan bygger på källorna nedan, återgivna med våra egna ord.",
    kindSrc: {
      own: "parkens egen webbplats eller sidor", official: "officiell källa", map: "karta", site: "webbplats", instagram: "Instagraminlägg",
      review: "recension", guide: "reseguide", listing: "katalogpost", news: "nyhetsartikel",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    kinds: { park: "Vattenpark", "sea-park": "Park på havet", hotel: "Hotell" } as Record<S, S>,
    feature: {
      slides: "Rutschbanor", "wave-pool": "Vågpool", "lazy-river": "Lazy river", "kids-area": "Barnområde", food: "Mat",
      lockers: "Skåp", sunbeds: "Solstolar", parking: "Parkering", transfer: "Hotelltransfer",
    } as Record<S, S>,
    /** chips with prices; p: the price ("€36") */
    adultChip: (p: S) => `Vuxna ${p}`,
    childChip: (p: S) => `Barn ${p}`,
    allYear: "Öppet året runt",
    seasonal: "Stängt på vintern",
    /** chip on a hotel's card; p: the adult price of its day pass */
    dayPass: (p: S) => `Dagspass ${p}`,
    moreH: "Fler vattenparker på Cypern",
    weatherLink: (n: S) => `Vädret i ${n} månad för månad`,
    rentLink: (n: S) => `Hyrbil i ${n}`,
    beachLink: (n: S) => `Stranden: ${n}`,
  },
} satisfies ParksDict;
