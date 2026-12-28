// Hotel day passes, Hungarian. Same keys and signatures as en.ts.
// The term is „napijegy” (szállodai napijegy), the word Hungarians know from spas and thermal baths; „day pass” appears
// once in the lead. Names passed into functions are not suffixed: they go before a colon or a possessive
// («Amara: kérdések», «Limassol éttermei»), as in ../bikes/hu.ts. The month in `v` comes as «2026. december», so `inM`
// turns it into «2026 decemberében». Hotel names, Instagram handles and street names stay in Latin script.
import type { DaypassDict, IndexV, QA, S } from "./en";

/** Month names with the possessive and inessive suffixes: «2026 decemberében». */
const INE: Record<string, string> = {
  január: "januárjában", február: "februárjában", március: "márciusában", április: "áprilisában", május: "májusában", június: "júniusában",
  július: "júliusában", augusztus: "augusztusában", szeptember: "szeptemberében", október: "októberében", november: "novemberében", december: "decemberében",
};
/** «2026. december» → «2026 decemberében» (any other shape just takes -ban/-ben). */
const inM = (m: S) => {
  const x = m.match(/^(\d{4})\.\s*(\S+)$/);
  return x && INE[x[2]] ? `${x[1]} ${INE[x[2]]}` : m + (/ber$/.test(m) ? "ben" : "ban");
};

export const daypassHu = {
  nav: "Szállodai napijegyek",
  index: {
    h1: "Szállodai napijegyek Cipruson",
    seoTitle: "Szállodai napijegyek Cipruson: árak városonként",
    desc: (v: IndexV) => `Napijegyek ciprusi szállodákba, a szállodáktól kapott árakkal (${v.month}): medencék, strand, all inclusive és spa, csak felnőtteknek szóló szállodák.`,
    lead: (v: IndexV) => `A napijeggyel (day pass) egy napig használhatja egy szálloda medencéit, strandját és napozóágyait anélkül, hogy ott éjszakázna. Alább Páfosz, Limassol, Larnaca, Ayia Napa, Protaras, Nicosia és a hegyek szállodái következnek, a szállodáktól kapott árakkal (${v.month}).`,
    tableH: "Az összes szálloda és ár",
    tableNote: (v: IndexV) => `Ár személyenként egy napra, euróban, ahogy a szálloda ${inM(v.month)} telefonon megadta. ${v.fromSite}: az ár a szálloda honlapjáról származik. Hogy milyen életkorig számít valaki gyereknek, azt kérdezze meg a szállodától. A „Gyerek” oszlopban álló kötőjel azt jelenti, hogy gyerekárat nem adtak meg, gyakran azért, mert a szálloda csak felnőtteket fogad.`,
    cols: { hotel: "Szálloda", town: "Város", stars: "Csillag", adult: "Felnőtt", child: "Gyerek", ai: "All inclusive", spa: "Spa", adultsOnly: "Csak felnőtteknek" },
    yes: "Igen",
    no: "—",
    onRequest: "Kérésre",
    townsH: "Városonként",
    howH: "Hogyan készülnek ezek az oldalak",
    how: [
      "Az árakat a szállodák 2026 decemberében telefonon adták meg. Az Ayã Resort, a The Agora Hotel, a Pendeli Resort és a Semiramis árait ugyanebben a hónapban a szálloda honlapjáról vettük. A szállodák szezononként változtatják őket, ezért indulás előtt hívja fel a szállodát vagy írjon neki e-mailt; a legtöbb egy nappal korábbi foglalást kér, és van, amelyik naponta csak néhány napijegyet árul.",
      "A napijegy tartalmára, a nyitvatartásra és a szabályokra vonatkozó adatok a szállodák saját oldalairól, napijegy-értékesítőktől, értékelésekből és helyi útikalauzokból származnak. Minden forrás fel van sorolva az egyes szállodák oldalának alján. A napijegyeket nem használtuk a portál nevében, és a szállodákat nem értékeljük.",
      "A fotók az Instagramon maradnak. A bejegyzések csak akkor jelennek meg az oldalon, ha megnyomja a „Instagram-posztok megtekintése” gombot; addig az oldal semmit sem tölt be az Instagramról.",
    ],
    faqH: "Napijegyek: kérdések",
    faq: (v: IndexV): QA[] => [
      { q: "Mi az a szállodai napijegy?", a: "Egynapos jegy egy olyan szállodába, ahol nem száll meg: használhatja a medencéket, és általában kap napozóágyat és törölközőt, néha a strand, egy ebéd, italok vagy a spa is benne van. Reggel érkezik és este távozik, szoba nélkül." },
      { q: "Mennyibe kerül egy napijegy Cipruson?", a: `Ezen a listán felnőttenként ${v.cheapest} és ${v.dearest} között; a jellemző ár ${v.median}. Az árakat a szállodák telefonon adták meg, vagy a honlapjukon tették közzé (${v.month}).` },
      { q: "Mely szállodák árulnak all inclusive napijegyet?", a: `${v.allInclusive}. Ilyenkor az étel és az ital benne van az árban.` },
      { q: "Mely napijegyek szólnak csak felnőtteknek?", a: `${v.adultsOnly}. Ezek a szállodák gyerekeknek nem árulnak napijegyet.` },
    ],
  },
  ui: {
    factsH: "Röviden",
    stars: "Kategória",
    starsN: (n: S) => `${n} csillagos szálloda`,
    price: "Ár",
    includes: "Mit tartalmaz",
    hours: "Nyitvatartás",
    booking: "Foglalás",
    season: "Mikor",
    address: "Cím",
    map: "Megnyitás a Google Térképen",
    website: "Weboldal",
    phone: "Telefon",
    perAdult: "felnőttenként, egész napra",
    perPair: "két főre, egész napra",
    adult: (p: S) => `Felnőtt ${p}`,
    pair: (p: S) => `${p} két főre`,
    /** the cheapest session of a hotel that sells sessions and not a day */
    session: (p) => `Program ${p}-tól`,
    child: (p: S) => `gyerek ${p}`,
    checked: (d: S) => `Ellenőrizve: ${d} Az árak és a szabályok változhatnak: indulás előtt érdemes felhívni a szállodát vagy megnézni az Instagramját.`,
    checkedNoIg: (d: S) => `Ellenőrizve: ${d} Az árak és a szabályok változhatnak: indulás előtt érdemes felhívni a szállodát.`,
    photosH: (n: S) => `${n} az Instagramon`,
    own: "A szálloda bejegyzése",
    guest: "Vendég bejegyzése",
    load: "Instagram-posztok megtekintése",
    frame: (by: S) => `@${by} Instagram-bejegyzése`,
    faqH: (n: S) => `${n}: kérdések`,
    sourcesH: "Források",
    sourcesNote: "Ezt a napijegyet mi magunk nem használtuk. Ez az oldal az alábbi forrásokból készült, saját szavainkkal.",
    kind: {
      phone: "a szálloda telefonon közölt ára", own: "a szálloda Instagramja vagy Facebookja", site: "a szálloda weboldala", review: "értékelés",
      guide: "útikalauz", listing: "adatlap", news: "hírcikk", reseller: "napijegy-értékesítő", instagram: "vendég Instagram-bejegyzése",
    } as Record<S, S>,
    allInclusive: "All inclusive",
    spa: "Spa-használattal",
    adultsOnly: "Csak felnőtteknek",
    moreH: (n: S) => `További napijegyek: ${n}`,
    moreAll: "Az összes ciprusi szállodai napijegy",
    weatherLink: (n: S) => `${n} időjárása havonta`,
    foodLink: (n: S) => `${n} éttermei`,
  },
} satisfies DaypassDict;
