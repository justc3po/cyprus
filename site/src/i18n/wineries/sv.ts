// Wineries, Swedish. Same keys and signatures as en.ts.
// A winery is «vineri» (as in ../places/sv.ts), a vineyard «vinodling», a tasting «provning» or «vinprovning». As in
// ../sv.ts, place names are never declined and the reader is «du»; clock times as 10.00, numbers as 1 150 m, prices as
// 7,40 €. Winery and village names, grape names, Instagram handles and street names stay in Latin script.
import type { WineriesDict, QA, S } from "./en";

const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;

export const wineriesSv = {
  nav: "Vinerier",
  /** /wineries/: wine areas, every winery in one table, how the pages are made, general questions */
  index: {
    h1: "Vinerier på Cypern",
    seoTitle: "Vinerier på Cypern: provningar, rundturer och vinbyar",
    desc: "Vinerier på Cypern som tar emot besökare, område för område: provningar och rundturer, bokning, öppettider och priser med datum, inhemska druvor och vägen dit.",
    lead: "En sida per vineri som öppnar sina dörrar för besökare, ordnade efter vinområde: vinbyarna ovanför Limassol, Pitsiliabergen i Troodos, höglandet ovanför Pafos och kullarna kring Larnaca. Vad ett besök innehåller, om du behöver boka, öppettider och provningspriser så som de publiceras, och vilka inhemska druvor varje vineri arbetar med.",
    areasH: "Vinområden",
    listH: "Vinerier",
    count: (n: S) => `Vinerier: ${n}`,
    tableH: "Alla vinerier i en tabell",
    /** n: number of wineries in the table */
    tableNote: (n: S) => `${n} ${one(n) ? "vineri" : "vinerier"}. Pris: nivån på en vanlig provning där vineriet publicerar den (€ under 10 €, €€ 10–25 €, €€€ över 25 €). Tryck på ett vineri för att öppna dess sida.`,
    cols: { winery: "Vineri", village: "By", visits: "Besök", booking: "Bokning", price: "Provning", season: "Säsong" },
    howH: "Så görs de här sidorna",
    how: [
      "Vi har inte besökt de här vinerierna för portalens räkning, och vi betygsätter inte deras viner. Varje sida samlar det vineriet publicerar om sig självt, de officiella vinrutterna, kataloger och vinpressen, och alla källor listas längst ner på sidan.",
      "Öppettider och priser ändras, och många små vinerier tar bara emot besök efter överenskommelse. Varje öppettid och pris på de här sidorna har källans datum; ring eller skicka ett meddelande till vineriet innan du kör upp dit.",
      "Knappen Google Maps öppnar vineriets egen plats där en karta eller vineriet självt anger den, och annars en sökning på namn och by.",
      "Bilderna ligger kvar på Instagram. Inläggen visas på sidan först när du trycker på ”Se inlägg på Instagram”; fram till dess laddar sidan ingenting från Instagram.",
    ],
    faqH: "Vinerier på Cypern: frågor",
    faq: [
      { q: "Behöver jag boka ett besök på ett vineri?", a: "Många vinerier på Cypern är små familjeföretag: en del har fasta tider för provningar, andra tar bara emot besök efter överenskommelse. Tabellen visar vad varje vineri självt uppger; skicka ett meddelande eller ring i förväg, särskilt om ni är en grupp, på helger och på helgdagar." },
      { q: "Vilka druvor är inhemska på Cypern?", a: "Xynisteri är öns viktigaste vita druva och Mavro dess traditionella röda. Maratheftiko, Giannoudi, Promara och Spourtiko är andra inhemska sorter som små vinerier har tagit tillbaka; varje vineris sida listar de druvor som dess källor nämner." },
      { q: "Vad är Commandaria?", a: "Commandaria är ett sött vin av soltorkade druvor av sorterna Xynisteri och Mavro från en skyddad grupp byar på de södra sluttningarna av Troodos, norr om Limassol. Det kallas ofta ett av de äldsta viner med eget namn som fortfarande görs." },
      { q: "Vilka vinrutter finns på Cypern?", a: "Cyprus Tourism har märkt ut flera vinrutter genom vinbyarna, med vägskyltar och en lista över vinerierna längs varje rutt. Områdena på den här sidan följer samma vinbygder." },
      { q: "Kan jag köra efter en provning?", a: "Planera dagen så att den som kör inte dricker: utse en nykter chaufför, eller boka taxi eller en guidad tur för en dag med provningar. Bergsvägarna till vinbyarna är smala och slingriga." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of wineries */
    d: (n: S) => `${n} ${one(n) ? "vineri" : "vinerier"} som tar emot besökare: provningar, rundturer, bokning och inhemska druvor.`,
    k: "Vinerier",
    h: "Vinprovning i vinbyarna",
    s: (n: S) => (one(n) ? "vineri med egen sida" : "vinerier med egen sida"),
    p: (v: { n: S; areas: S }) => `${v.n} ${one(v.n) ? "vineri" : "vinerier"} i ${v.areas} ${one(v.areas) ? "vinområde" : "vinområden"} som öppnar sina dörrar för besökare: vad en provning eller rundtur innehåller, om du behöver boka, öppettider och priser med datum, och de inhemska druvor som odlas där.`,
    cta: "Alla vinerier",
    alt: "Rader av unga vinrankor nedanför en grön sluttning vid vineriet Zenon på Cypern",
  },
  ui: {
    factsH: "I korthet",
    since: "Sedan",
    village: "By",
    address: "Adress",
    visits: "Besök",
    booking: "Bokning",
    hours: "Öppettider",
    price: "Provning",
    season: "Säsong",
    grapes: "Druvor",
    map: "Öppna i Google Maps",
    website: "Webbplats",
    phone: "Telefon",
    checked: (d: S) => `Kontrollerat ${d}. Öppettider och priser ändras: titta på vineriets webbplats eller Instagram, eller ring, innan du åker dit.`,
    checkedNoIg: (d: S) => `Kontrollerat ${d}. Öppettider och priser ändras: ring vineriet innan du åker dit.`,
    photosH: (n: S) => `${n} på Instagram`,
    own: "Vineriets inlägg",
    guest: "En besökares inlägg",
    load: "Se inlägg på Instagram",
    frame: (by: S) => `Instagraminlägg av @${by}`,
    faqH: (n: S) => `${n}: frågor`,
    sourcesH: "Källor",
    sourcesNote: "Vi har inte varit här själva. Sidan bygger på källorna nedan, återgivna med våra egna ord.",
    kindSrc: {
      own: "vineriets egen webbplats eller sidor", official: "officiell källa", map: "karta", site: "webbplats", instagram: "Instagraminlägg",
      review: "recension", guide: "reseguide", listing: "katalogpost", news: "nyhetsartikel",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    visit: { tastings: "Provningar", tours: "Rundturer", shop: "Butik", food: "Mat", events: "Evenemang", stay: "Rum" } as Record<S, S>,
    bookings: { required: "Krävs", advised: "Rekommenderas", "walk-in": "Utan bokning", unknown: "Fråga i förväg" } as Record<S, S>,
    /** chip on a card for the booking rule ("unknown" shows no chip) */
    bookingChip: { required: "Bokning krävs", advised: "Bokning rekommenderas", "walk-in": "Välkommen utan bokning" } as Record<S, S>,
    allYear: "Öppet året runt",
    seasonal: "Stängt på vintern",
    weatherLink: (n: S) => `Vädret i ${n} månad för månad`,
    rentLink: (n: S) => `Hyrbil i ${n}`,
    foodLink: (n: S) => `Restauranger i ${n}`,
  },
} satisfies WineriesDict;
