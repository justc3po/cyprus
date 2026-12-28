// Spas, hammams, banyas and saunas, Swedish. Same keys and signatures as en.ts.
// A sauna is «bastu», the everyday Swedish word; a banya is «banja» («rysk banja»); a hammam «hammam»; a day spa
// «dagspa». As in ../sv.ts, place names are never declined and the reader is «du». Place and hotel names, Instagram
// handles and street names stay in Latin script.
import type { SpaDict, S } from "./en";

const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;

export const spaSv = {
  nav: "Spa & bastu",
  /** /spa/: towns and how the pages are made */
  index: {
    h1: "Spa, hammam och bastu på Cypern",
    seoTitle: "Spa, hammam, rysk banja och bastu på Cypern, per ort",
    desc: "Hammam, rysk banja, bastu och dagspa på Cypern, ort för ort: vad som finns, priser med datum, bokning och vilka månader det är öppet.",
    lead: "En sida per ställe, ordnade efter ort: turkiska och osmanska hammam, ryska banjor, bastuanläggningar, dagspa och hotellspa som tar emot gäster utifrån. Vad som finns där, hur ett besök går till, priser så som de publiceras och om stället har öppet på vintern.",
    townsH: "Orter",
    listH: "Ställen",
    count: (n: S) => `Ställen: ${n}`,
    howH: "Så görs de här sidorna",
    how: [
      "Vi har inte besökt de här ställena för portalens räkning, och vi betygsätter dem inte. Varje sida samlar det stället publicerar om sig självt, det som gäster har lagt upp och det som pressen har skrivit, och alla källor listas längst ner på sidan.",
      "Priser och öppettider ändras. Varje pris på de här sidorna har datum och källa; kontrollera med stället innan du går dit, och boka om de ber om det.",
      "Bilderna ligger kvar på Instagram. Inläggen visas på sidan först när du trycker på ”Se inlägg på Instagram”; fram till dess laddar sidan ingenting från Instagram.",
    ],
    tableH: "Alla spa och bastur i en tabell",
    tableNote: "Priserna är de som varje ställe självt har publicerat, med datum. Kontrollera med stället innan du åker.",
    cols: { place: "Ställe", town: "Stad", type: "Typ", price: "Priser", season: "Öppet" },
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} ${one(n) ? "ställe" : "ställen"}: hammam, banja, bastu och spa, ort för ort`,
    k: "Spa & bastu",
    h: "Hammam, banja och spa",
    s: (n: S) => (one(n) ? "ställe med egen sida" : "ställen med egen sida"),
    p: (v: { n: S; towns: S }) => `${v.n} ${one(v.n) ? "ställe" : "ställen"} på ${v.towns} ${one(v.towns) ? "ort" : "orter"}: osmanska hammam, ryska banjor, bastuanläggningar, dagspa och hotellspa som är öppna för gäster utifrån. Vad som finns där, priser med datum och om du behöver boka.`,
    cta: "Alla spa och bastur",
    alt: "Kupoler och stenmurar på det osmanska Hamam Omerye i gamla stan i Nicosia",
    count: (n: S) => `spa: ${n}`,
  },
  ui: {
    factsH: "I korthet",
    since: "Sedan",
    kind: "Typ",
    hotel: "Hotell",
    price: "Priser",
    season: "Öppet",
    address: "Adress",
    map: "Öppna i Google Maps",
    website: "Webbplats",
    phone: "Telefon",
    checked: (d: S) => `Kontrollerat ${d}. Priser och öppettider ändras: titta på ställets webbplats eller Instagram innan du går dit.`,
    checkedNoIg: (d: S) => `Kontrollerat ${d}. Priser och öppettider ändras: ring stället innan du går dit.`,
    photosH: (n: S) => `${n} på Instagram`,
    own: "Ställets inlägg",
    guest: "En gästs inlägg",
    load: "Se inlägg på Instagram",
    frame: (by: S) => `Instagraminlägg av @${by}`,
    faqH: (n: S) => `${n}: frågor`,
    sourcesH: "Källor",
    sourcesNote: "Vi har inte varit här själva. Sidan bygger på källorna nedan, återgivna med våra egna ord.",
    kindSrc: {
      own: "ställets Instagram eller Facebook", site: "ställets webbplats", instagram: "en gästs Instagraminlägg", review: "recension",
      guide: "reseguide", listing: "katalogpost", news: "nyhetsartikel",
    } as Record<S, S>,
    kinds: { hammam: "Hammam", banya: "Banja", sauna: "Bastu", spa: "Spa" } as Record<S, S>,
    weatherLink: (n: S) => `Vädret i ${n} månad för månad`,
    rentLink: (n: S) => `Hyrbil i ${n}`,
    foodLink: (n: S) => `Restauranger i ${n}`,
    allYear: "Öppet året runt",
    seasonal: "Stängt på vintern",
  },
} satisfies SpaDict;
