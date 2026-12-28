// Wineries, Hungarian. Same keys and signatures as en.ts. A winery is «pincészet», a tasting «kóstoló» or «borkóstoló»,
// the wine villages «borfalvak», a wine route «borút». Formal or impersonal («Ön», «érdemes»), as in ../spa/hu.ts and
// ../food/hu.ts. Place names never take a suffix here: it goes on the word next to them («Paphos városában»). A noun
// after a number stays singular («29 pincészet»). Winery names, village names, grape names, Instagram handles and
// street names stay in Latin script.
import type { WineriesDict, QA, S } from "./en";

export const wineriesHu = {
  nav: "Pincészetek",
  /** /wineries/: wine areas, every winery in one table, how the pages are made, general questions */
  index: {
    h1: "Pincészetek Cipruson",
    seoTitle: "Ciprusi pincészetek: kóstolók, túrák és borfalvak",
    desc: "Látogatható ciprusi pincészetek borvidékenként: kóstolók és túrák, kell-e foglalni, nyitvatartás és árak dátummal, helyi szőlőfajták és megközelítés.",
    lead: "Minden látogatókat fogadó pincészetnek saját oldala van, borvidékenként: a Limassol fölötti borfalvak, a Troodosz-hegység Pitsilia nevű dombvidéke, a páfoszi felföld és a Larnaca környéki dombok. Mit tartalmaz egy látogatás, kell-e foglalni, a közzétett nyitvatartás és kóstolóárak, és milyen helyi szőlőfajtákkal dolgozik az adott pincészet.",
    areasH: "Borvidékek",
    listH: "Pincészetek",
    count: (n: S) => `Pincészetek: ${n}`,
    tableH: "Az összes pincészet összehasonlítva",
    /** n: number of wineries in the table */
    tableNote: (n: S) => `${n} pincészet. Ár: egy szokásos kóstoló szintje, ha a pincészet közzéteszi (€: 10 € alatt, €€: 10–25 €, €€€: 25 € fölött). A pincészet nevére kattintva megnyílik az oldala.`,
    cols: { winery: "Pincészet", village: "Falu", visits: "Látogatás", booking: "Foglalás", price: "Kóstoló", season: "Nyitva" },
    howH: "Hogyan készülnek ezek az oldalak",
    how: [
      "Ezeket a pincészeteket nem látogattuk meg a portál nevében, és a boraikat sem értékeljük. Minden oldal összegyűjti, amit a pincészet saját magáról közzétesz, valamint a hivatalos borutak, adatlapok és a borászati sajtó adatait; minden forrás fel van sorolva az oldal alján.",
      "A nyitvatartás és az árak változhatnak, és sok kis pincészet csak előzetes bejelentkezéssel fogad látogatókat. Ezeken az oldalakon minden nyitvatartás és ár mellett ott a forrás dátuma; mielőtt felautózna, telefonáljon vagy írjon a pincészetnek.",
      "A Google Térkép gomb a pincészet saját helyét nyitja meg, ha egy térkép vagy maga a pincészet megadja; ha nem, név és falu szerint keres rá.",
      "A fotók az Instagramon maradnak. A bejegyzések csak akkor jelennek meg az oldalon, ha megnyomja a „Instagram-posztok megtekintése” gombot; addig az oldal semmit sem tölt be az Instagramról.",
    ],
    faqH: "Pincészetek Cipruson: kérdések",
    faq: [
      { q: "Kell előre foglalni a pincelátogatást?", a: "Sok ciprusi pincészet kis családi vállalkozás: egyesek meghatározott időpontokban tartanak kóstolót, mások csak előzetes bejelentkezéssel fogadnak. A táblázat azt mutatja, amit az egyes pincészetek maguk közölnek; érdemes előre írni vagy telefonálni, különösen csoporttal, hétvégén és ünnepnapokon." },
      { q: "Melyek Ciprus helyi szőlőfajtái?", a: "A sziget legfontosabb fehérszőlője a Xynisteri, hagyományos vörösszőlője a Mavro. A Maratheftiko, a Giannoudi, a Promara és a Spourtiko további őshonos fajták, amelyeket kis pincészetek hoztak vissza; minden pincészet oldala felsorolja a forrásaiban említett fajtákat." },
      { q: "Mi az a Commandaria?", a: "A Commandaria napon aszalt Xynisteri és Mavro szőlőből készülő édes bor, amelyet a Troodosz-hegység déli lejtőin, Limassoltól északra, egy védett falucsoportban állítanak elő. Gyakran emlegetik a ma is készülő legrégebbi, saját névvel ismert borok egyikeként." },
      { q: "Mik a ciprusi borutak?", a: "A Cyprus Tourism több borutat jelölt ki a borfalvakon át, útjelző táblákkal és az egyes útvonalak mentén fekvő pincészetek listájával. Az oldal borvidékei ugyanezt a bortermő vidéket fedik le." },
      { q: "Vezethetek kóstoló után?", a: "Úgy tervezze meg a napot, hogy a sofőr ne igyon: jelöljenek ki egy sofőrt, aki nem kóstol, vagy egy kóstolókkal teli napra hívjon taxit, illetve foglaljon szervezett túrát. A borfalvakba vezető hegyi utak keskenyek és kanyargósak." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of wineries */
    d: (n: S) => `${n} látogatókat fogadó pincészet: kóstolók, túrák, foglalás és helyi szőlőfajták.`,
    k: "Pincészetek",
    h: "Borkóstolók a borfalvakban",
    s: (_n: S) => "pincészet saját oldallal",
    p: (v: { n: S; areas: S }) => `${v.n} pincészet ${v.areas} borvidéken, amelyek látogatókat is fogadnak: mit tartalmaz egy kóstoló vagy túra, kell-e foglalni, nyitvatartás és árak dátummal, és milyen őshonos szőlőfajtákat termesztenek.`,
    cta: "Az összes pincészet",
    alt: "Fiatal szőlősorok egy zöld domboldal alatt a ciprusi Zenon pincészetnél",
  },
  ui: {
    factsH: "Röviden",
    since: "Alapítva",
    village: "Falu",
    address: "Cím",
    visits: "Látogatás",
    booking: "Foglalás",
    hours: "Nyitvatartás",
    price: "Kóstoló",
    season: "Nyitva",
    grapes: "Szőlőfajták",
    map: "Megnyitás a Google Térképen",
    website: "Weboldal",
    phone: "Telefon",
    checked: (d: S) => `Ellenőrizve: ${d} A nyitvatartás és az árak változhatnak: indulás előtt érdemes megnézni a pincészet weboldalát vagy Instagramját, vagy odatelefonálni.`,
    checkedNoIg: (d: S) => `Ellenőrizve: ${d} A nyitvatartás és az árak változhatnak: indulás előtt érdemes felhívni a pincészetet.`,
    photosH: (n: S) => `${n} az Instagramon`,
    own: "A pincészet bejegyzése",
    guest: "Látogató bejegyzése",
    load: "Instagram-posztok megtekintése",
    frame: (by: S) => `@${by} Instagram-bejegyzése`,
    faqH: (n: S) => `${n}: kérdések`,
    sourcesH: "Források",
    sourcesNote: "Mi magunk nem jártunk itt. Ez az oldal az alábbi forrásokból készült, saját szavainkkal.",
    kindSrc: {
      own: "a pincészet saját weboldala vagy oldalai", official: "hivatalos forrás", map: "térkép", site: "weboldal", instagram: "Instagram-bejegyzés",
      review: "értékelés", guide: "útikalauz", listing: "adatlap", news: "hírcikk",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    visit: { tastings: "Kóstolók", tours: "Pincetúrák", shop: "Bolt", food: "Étkezés", events: "Rendezvények", stay: "Szállás" } as Record<S, S>,
    bookings: { required: "Kötelező", advised: "Ajánlott", "walk-in": "Bejelentkezés nélkül", unknown: "Érdeklődjön előre" } as Record<S, S>,
    /** chip on a card for the booking rule ("unknown" shows no chip) */
    bookingChip: { required: "Foglalás kötelező", advised: "Foglalás ajánlott", "walk-in": "Bejelentkezés nélkül is" } as Record<S, S>,
    allYear: "Egész évben nyitva",
    seasonal: "Télen zárva",
    weatherLink: (n: S) => `${n} időjárása havonta`,
    rentLink: (n: S) => `Autóbérlés ${n} városában`,
    foodLink: (n: S) => `${n} éttermei`,
  },
} satisfies WineriesDict;
