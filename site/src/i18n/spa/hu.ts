// Spas, hammams, banyas and saunas, Hungarian. Same keys and signatures as en.ts.
// A hammam is «török fürdő» throughout; a banya is «orosz gőzfürdő», since «banya» reads as "old hag" and «bánya» as
// "mine" in Hungarian; a day spa is «napijegyes spa», as in ../daypass/hu.ts («napijegy»). Formal or impersonal («Ön»,
// «érdemes»), as in ../hu.ts. Place names never take a suffix: it goes on the word next to them («Nicosia óvárosában»).
// A noun after a number stays singular («5 hely»). Place and hotel names, Instagram handles and street names stay in
// Latin script.
import type { SpaDict, S } from "./en";

export const spaHu = {
  nav: "Spa és szauna",
  /** /spa/: towns and how the pages are made */
  index: {
    h1: "Spák, török fürdők és szaunák Cipruson",
    seoTitle: "Spák, török fürdők, orosz gőzfürdők és szaunák Cipruson",
    desc: "Török fürdők, orosz gőzfürdők, szaunák és napijegyes spák Cipruson, városról városra: mi van bent, árak dátummal, foglalás, nyitvatartási hónapok.",
    lead: "Minden helynek saját oldala van, városonként: oszmán kori és mai török fürdők, orosz gőzfürdők, szaunakomplexumok, napijegyes spák és szállodai spák, amelyek külső vendégeket is fogadnak. Mi van bent, hogyan zajlik egy látogatás, milyen árakat tesznek közzé, és nyitva van-e a hely télen.",
    townsH: "Városok",
    listH: "Helyek",
    count: (n: S) => `Helyek: ${n}`,
    howH: "Hogyan készülnek ezek az oldalak",
    how: [
      "Ezeken a helyeken nem jártunk a portál nevében, és nem is értékeljük őket. Minden oldal összegyűjti, amit a hely saját magáról közzétesz, amit a vendégek posztoltak, és amit a sajtó írt róla; minden forrás fel van sorolva az oldal alján.",
      "Az árak és a nyitvatartás változhatnak. Ezeken az oldalakon minden árnál ott a dátum és a forrás; indulás előtt érdemes magánál a helynél érdeklődni, és foglalni, ha ezt kérik.",
      "A fotók az Instagramon maradnak. A bejegyzések csak akkor jelennek meg az oldalon, ha megnyomja a „Instagram-posztok megtekintése” gombot; addig az oldal semmit sem tölt be az Instagramról.",
    ],
    tableH: "Az összes spa és szauna egy táblázatban",
    tableNote: "Az árak úgy szerepelnek, ahogy az adott hely közzétette, dátummal. Indulás előtt érdemes rákérdezni a helyen.",
    cols: { place: "Hely", town: "Város", type: "Típus", price: "Árak", season: "Nyitva" },
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} hely városonként: török fürdők, orosz gőzfürdők, szaunák és spák`,
    k: "Spa és szauna",
    h: "Török fürdők, gőzfürdők és spák",
    s: (_n: S) => "hely saját oldallal",
    p: (v: { n: S; towns: S }) => `${v.n} hely ${v.towns} városban: oszmán kori török fürdők, orosz gőzfürdők, szaunakomplexumok, napijegyes spák és külső vendégeket is fogadó szállodai spák. Mi van bent, árak dátummal, és kell-e előre foglalni.`,
    cta: "Az összes spa és szauna",
    alt: "Az oszmán kori Hamam Omerye kupolái és kőfalai Nicosia óvárosában",
    count: (n: S) => `spák: ${n}`,
  },
  ui: {
    factsH: "Röviden",
    since: "Alapítva",
    kind: "Típus",
    hotel: "Szálloda",
    price: "Árak",
    season: "Nyitva",
    address: "Cím",
    map: "Megnyitás a Google Térképen",
    website: "Weboldal",
    phone: "Telefon",
    checked: (d: S) => `Ellenőrizve: ${d} Az árak és a nyitvatartás változhatnak: indulás előtt érdemes megnézni a hely weboldalát vagy Instagramját.`,
    checkedNoIg: (d: S) => `Ellenőrizve: ${d} Az árak és a nyitvatartás változhatnak: indulás előtt érdemes odatelefonálni.`,
    photosH: (n: S) => `${n} az Instagramon`,
    own: "A hely bejegyzése",
    guest: "Vendég bejegyzése",
    load: "Instagram-posztok megtekintése",
    frame: (by: S) => `@${by} Instagram-bejegyzése`,
    faqH: (n: S) => `${n}: kérdések`,
    sourcesH: "Források",
    sourcesNote: "Mi magunk nem jártunk itt. Ez az oldal az alábbi forrásokból készült, saját szavainkkal.",
    kindSrc: {
      own: "a hely Instagramja vagy Facebookja", site: "a hely weboldala", instagram: "vendég Instagram-bejegyzése", review: "értékelés",
      guide: "útikalauz", listing: "adatlap", news: "hírcikk",
    } as Record<S, S>,
    kinds: { hammam: "Török fürdő", banya: "Orosz gőzfürdő", sauna: "Szauna", spa: "Spa" } as Record<S, S>,
    weatherLink: (n: S) => `${n} időjárása havonta`,
    rentLink: (n: S) => `Autóbérlés ${n} városában`,
    foodLink: (n: S) => `${n} éttermei`,
    allYear: "Egész évben nyitva",
    seasonal: "Télen zárva",
  },
} satisfies SpaDict;
