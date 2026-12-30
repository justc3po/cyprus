// Beach clubs, Hungarian. Same keys and signatures as en.ts. Tone and terms follow ../beaches/hu.ts, ../daypass/hu.ts
// and ../wineries/hu.ts: formal or impersonal («Ön», «érdemes»), «napozóágy», «napernyő», «strandbár», «napijegy».
// A beach club is «strandklub», as on the home page; a cabana is «napozópavilon» or «pavilon»; a «set» is «szett»
// (két ágy napernyővel). Town, beach and club names never take a suffix: it goes on the word next to them. A noun after
// a number stays singular («35 strandklub»). Prices come formatted («3,50 €»), so `per` only adds what they buy.
import type { ClubsDict, QA, S } from "./en";

export const clubsHu = {
  nav: "Strandklubok",
  /** /beach-clubs/: every club by area, one table, how the pages are made, general questions */
  index: {
    h1: "Strandklubok Cipruson",
    seoTitle: "Strandklubok Cipruson: napozóágyak ára, medencék, DJ-k",
    desc: "Ciprusi strandklubok és strandbárok saját napozóágyakkal, területenként: mennyibe kerül egy ágy, medencék, zene, étkezés, foglalás és téli nyitvatartás.",
    lead: "Minden olyan strandklubnak és strandbárnak saját oldala van, amelynek saját napozóágyai vannak, és külső vendégeket is fogad, a Nissi Bay partjától Latchi környékéig. Mennyibe kerül egy ágy, és mi van benne az árban, van-e medence vagy DJ, hogyan lehet foglalni, és mikor ér véget a szezon; minden ár mellett ott a dátum.",
    areasH: "Területek",
    marksH: "Jelölés",
    listH: "Strandklubok",
    count: (n: S) => `Strandklubok: ${n}`,
    tableH: "Az összes strandklub összehasonlítva",
    /** n: number of clubs in the table */
    tableNote: (n: S) => `${n} strandklub és strandbár. Napozóágyak: a legutóbbi ár, amelyet találtunk, hogy mire szól, és melyik évből való; a kötőjel azt jelenti, hogy nem találtunk árat. A klub nevére kattintva megnyílik az oldala.`,
    cols: { club: "Strandklub", place: "Hol", kind: "Típus", beds: "Napozóágyak", extras: "Mit kínál", booking: "Foglalás", season: "Szezon" },
    howH: "Hogyan készülnek ezek az oldalak",
    how: [
      "Ezeket a helyeket nem látogattuk meg a portál nevében, és nem is értékeljük őket. Minden oldal összegyűjti, amit a klub saját magáról közzétesz, valamint a helyi sajtó és a dátummal ellátott vendégbeszámolók adatait; minden forrás fel van sorolva az oldal alján.",
      "A listára az a hely kerül fel, amelynek saját napozóágyai vannak, nem csak szállóvendégeket fogad, és a 2026-os szezonból is van életjele. Azok a szállodák, amelyek egy medence melletti napot árulnak, a szállodai napijegyek rovatban szerepelnek.",
      "Az árak minden szezonban változnak, és gyakran más a hétköznapi és a hétvégi ár. A klubok nagyjából egyharmadánál egyáltalán nem találtunk árat; ilyenkor ezt írjuk, és nem találgatunk. Indulás előtt telefonáljon vagy írjon, különösen júliusban és augusztusban.",
      "A fotók az Instagramon maradnak. A bejegyzések csak akkor jelennek meg az oldalon, ha megnyomja a „Instagram-posztok megtekintése” gombot; addig az oldal semmit sem tölt be az Instagramról.",
    ],
    faqH: "Strandklubok Cipruson: kérdések",
    faq: [
      { q: "Mennyibe kerül egy nap egy ciprusi strandklubban?", a: "Nagyok a különbségek. 2026-ban egy ágy vagy egy pár ágy 3,50–10 € volt az egyszerű strandbárokban, fejenként 20–30 € egy teljes kiszolgálású klubban, mint a páfoszi Antasia, két főre 50–70 € a Riva Beachouse klubban, Ayia Napa városában, és fejenként 50 € a limassoli Nammos klubban. Az ételért és az italért szinte mindenhol külön kell fizetni." },
      { q: "Kell előre napozóágyat foglalni?", a: "Ayia Napa és Limassol klubjaiban júliusban és augusztusban, valamint egész nyáron hétvégén érdemes. Több helyen online lehet foglalni, és előleget vagy a teljes összeget kérik. A kisebb strandbárokba általában elég csak odamenni." },
      { q: "Vannak ingyenes napozóágyak Cipruson?", a: "Néhány strandbárban ingyen használhatja az ágyakat, aki ételt vagy italt rendel, például a két argakai helyen, Polis közelében. A nyilvános strandokon a saját törölközőjét mindig ingyen leterítheti, az önkormányzati ágyaknak pedig hivatalosan megszabott legmagasabb áruk van." },
      { q: "Mely strandklubok vannak nyitva télen?", a: "A legtöbb november és március vagy április között zárva tart. Larnaca és Limassol városában több hely étteremként egész évben nyitva van, melegebb napokon néha pár ággyal is. A táblázat azt mutatja, amit az egyes klubok a szezonjukról közölnek." },
      { q: "Vihetek gyereket is?", a: "Általában igen, és több klubnál játszórész vagy sekély víz is van a part előtt. Néhány helyen a medence vagy a bár környéke csak felnőtteké, a DJ-s bulinapok pedig hangosak, ezért nézze meg a klub oldalát és az aznapi programját." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of clubs */
    d: (n: S) => `${n} strandklub és strandbár: napozóágyak ára, medencék, zene és szezon.`,
    k: "Strandklubok",
    h: "Válasszon helyet a tenger mellett",
    s: (_n: S) => "strandklub saját oldallal",
    p: (v: { n: S; areas: S }) => `${v.n} strandklub és strandbár ${v.areas} területen: mennyibe kerül egy napozóágy, és mi van benne az árban, hol van medence vagy DJ, hogyan lehet foglalni, és ki tart nyitva télen.`,
    cta: "Az összes strandklub",
    alt: "Szalmaernyők, napozóágyak és pálmák a tenger mellett, Paphos közelében",
  },
  ui: {
    factsH: "Röviden",
    since: "Nyitás éve",
    place: "Strand",
    address: "Cím",
    kind: "Típus",
    hotel: "Szálloda",
    beds: "Napozóágyak",
    booking: "Foglalás",
    hours: "Nyitvatartás",
    season: "Szezon",
    minAge: "Életkor",
    /** n: minimum age */
    minAgeV: (n: S) => `${n} éves kortól`,
    map: "Megnyitás a Google Térképen",
    website: "Weboldal",
    phone: "Telefon",
    checked: (d: S) => `Ellenőrizve: ${d} A nyitvatartás és az árak változhatnak: indulás előtt érdemes megnézni a klub weboldalát vagy Instagramját, vagy odatelefonálni.`,
    checkedNoIg: (d: S) => `Ellenőrizve: ${d} A nyitvatartás és az árak változhatnak: indulás előtt érdemes felhívni a klubot.`,
    photosH: (n: S) => `${n} az Instagramon`,
    own: "A klub bejegyzése",
    guest: "Látogató bejegyzése",
    load: "Instagram-posztok megtekintése",
    frame: (by: S) => `@${by} Instagram-bejegyzése`,
    faqH: (n: S) => `${n}: kérdések`,
    sourcesH: "Források",
    sourcesNote: "Mi magunk nem jártunk itt. Ez az oldal az alábbi forrásokból készült, saját szavainkkal.",
    kindSrc: {
      own: "a klub saját weboldala vagy oldalai", official: "hivatalos forrás", map: "térkép", site: "weboldal", instagram: "Instagram-bejegyzés",
      review: "értékelés", guide: "útikalauz", listing: "adatlap", news: "hírcikk",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    kinds: { "beach-club": "Strandklub", "beach-bar": "Strandbár" } as Record<S, S>,
    feature: { cabanas: "Napozópavilonok", pool: "Medence", dj: "DJ-k", events: "Rendezvények", watersports: "Vízi sportok", kids: "Gyerekeknek", parking: "Parkoló" } as Record<S, S>,
    /** what a published price buys; p: the price ("€30" or "€50 – €70") */
    per: {
      bed: (p: S) => `${p} / ágy`, two: (p: S) => `${p} két főre`, set: (p: S) => `${p} / szett`,
      person: (p: S) => `${p} / fő`, group: (p: S) => `${p} 2–4 főre`,
    },
    bedFree: "Ingyenes, ha rendel valamit",
    /** chip on a card; p: the price with its unit */
    bedChip: (p: S) => `Napozóágy: ${p}`,
    bookings: { required: "Kötelező", advised: "Ajánlott", "walk-in": "Foglalás nélkül", unknown: "Érdeklődjön előre" } as Record<S, S>,
    allYear: "Egész évben nyitva",
    seasonal: "Télen zárva",
    weatherLink: (n: S) => `${n} időjárása havonta`,
    rentLink: (n: S) => `Autóbérlés ${n} városában`,
    /** link from a club's page to our page about the beach it stands on; n: beach name */
    beachLink: (n: S) => `A strand: ${n}`,
    /** link to our restaurant page of the same place; n: its name */
    foodPageLink: (n: S) => `${n} mint étterem`,
    /** link from our restaurant page to the club page of the same place; n: its name */
    clubPageLink: (n: S) => `${n}: napozóágyak és strandklub`,
  },
} satisfies ClubsDict;
