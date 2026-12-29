// Clubs and parties, Hungarian: keys and signatures as in en.ts. Tone as in ../beer/hu.ts: formal or impersonal («Ön», «érdemes»); nouns stay singular after a number; «line-up», «open air», «after-party», «hajóparti», «habparti», «dress code»; dates end with a full stop, so `checked` adds none.
import type { NightDict, S, QA } from "./en";

export const nightHu = {
  nav: "Klubok és bulik",
  /** /nightclubs/: every place with filters, short tips, a table, general questions */
  index: {
    h1: "Éjszakai klubok és bulihelyek Cipruson",
    seoTitle: "Éjszakai klubok Cipruson: Ayia Napától Limassolig",
    desc: (n: S) => `${n} éjszakai klub, elektronikus zenés bár és szabadtéri bulihely Cipruson: milyen zene szól, mely estéken nyitnak, mennyi a belépő, és melyik működik télen.`,
    lead: (n: S) => `Nyáron Ayia Napa klubokkal teli tere, techno egy limassoli bárban, strandbuli naplementekor. Itt ${n} klubot és bulihelyet talál. Mindegyiknél leírjuk, milyen zene szól, mely estéken van nyitva, hogyan lehet bejutni, és működik-e télen.`,
    pickH: "Melyik hely mire jó",
    /** `to`: slugs of the places the line links to, or "<kind>:<path>" for another page of ours */
    picks: [
      { t: "Ayia Napa tere nyáron", p: "A tér körül klubok és táncos bárok állnak egymás mellett, áprilistól októberig: a több termes Castle Club, a hip hopra és RnB-re épülő Black n White, a szabadtéri Encore és a Pirates Inn. A legtöbb hely éjfél után pörög fel.", to: ["castle-club", "black-n-white-ayia-napa", "encore-ayia-napa", "pirates-inn-ayia-napa"] },
      { t: "House és techno a városban, egész évben", p: "Kis bárok DJ-kkel Limassol óvárosában és egy technoklub Nicosiában. Télen is nyitva vannak, sok hétvégén külföldi vendég-DJ-kkel.", to: ["mason-limassol", "dusty-munky", "sousami-limassol", "maze-limassol", "sllip-nicosia"] },
      { t: "Nagy nevek és fesztiválok", p: "A limassoli egykori ETKO borászatban télen a Hangarban vannak DJ-estek, tavasszal és ősszel pedig szabadtéri fesztiválok.", to: ["etko-limassol"] },
      { t: "Nappali tánc a strandon", p: "Vasárnapi bulik a limassoli Guabában, délutáni habpartik a Nissi Bayben, naplementés house a Protaras melletti Tulumban és szabadtéri technonapok a lempai Sandy Beachen.", to: ["guaba-limassol", "nissi-bay-beach-bar", "tulum-beach-bar", "sandy-beach-lempa"] },
      { t: "Rave-ek a szabad ég alatt", p: "A Pyrgos melletti Sacred Garden egész évben tart psytrance- és technorave-eket, némelyiken kempingezni is lehet. A bulik évéről szóló útmutatónk felsorolja azokat a sorozatokat, amelyek helyről helyre vándorolnak.", to: ["sacred-garden"] },
    ] as { t: S; p: S; to: S[] }[],
    filterH: "Helyek megjelenítése",
    count: (n: S) => `Helyek: ${n}`,
    all: "Mind",
    areaLabel: "Terület",
    tagLabel: "Zene és szezon",
    none: "Ilyen hely itt még nincs.",
    tableH: "A helyek összehasonlítva",
    tableNote: "Az esték és a nyitvatartás a helyek saját weboldaláról, a Google Térképről vagy 2026 decemberében ellenőrzött adatlapokról valók. A klubok a szezontól és a rendezvénytől függően változtatják az estéiket, ezért indulás előtt nézze meg az Instagramjukat. A névre kattintva megnyílik a hely oldala.",
    cols: { name: "Hely", town: "Város", kind: "Típus", season: "Szezon", hours: "Esték és nyitvatartás", music: "Zene" },
    faqH: "Éjszakai klubok Cipruson: kérdések",
    faq: [
      { q: "Mikor van a buliszezon Cipruson?", a: "Ayia Napa és a strandklubok áprilistól vagy májustól októberig működnek. Télen a bulik Limassol és Nicosia városi klubjaiba költöznek, az ETKO nagy DJ-estjeinek szezonja pedig novembertől februárig tart." },
      { q: "Hová mehetek el télen?", a: "Limassolba és Nicosiába: a Mason, a Dusty Munky, a Sousami, a Maze, a TZAR, az S//IP és az ETKO Hangarja. Ayia Napán a Black n White és az Encore hétvégenként nyitnak ki. Válassza ki a szűrőben a \u201eTélen is nyitva\u201d lehetőséget." },
      { q: "Mennyibe kerül a belépő?", a: "A DJ-s bárokba gyakran ingyenes a belépés. A vendég-DJ-s estékre az általunk átnézett oldalak 2026-ban nagyjából 10 és 30 € közötti jegyeket árultak, a fesztiválokra drágábbakat. Minden oldalon megtalálja az általunk talált árakat, évszámmal." },
      { q: "Hány évesnek kell lennem?", a: "A legtöbb rendezvény 18+, a The Castle Club 20+. Vigyen magával fényképes igazolványt." },
      { q: "Vannak itt észak-ciprusi klubok is?", a: "Nincsenek. A lista a Ciprusi Köztársaság által ellenőrzött területekre vonatkozik." },
    ] as QA[],
    howH: "Hogyan készülnek ezek az oldalak",
    how: [
      "Ezeken a helyeken nem jártunk a portál nevében, és nem is értékeljük őket. Minden oldal a hely saját weboldalából, jegyértékesítő oldalakból, hírekből és a Google Térkép adataiból áll össze. Minden forrás fel van sorolva az oldal alján.",
      "Éjszakai klubokat, DJ-s elektronikus zenés bárokat, szabadtéri helyszíneket és a bulijaikról ismert strandklubokat sorolunk fel. A tánc nélküli bárok a többi báros rovatunkban vannak. Sztriptízbárokat és kabarékat nem veszünk fel.",
      "Minden helyet 2026 decemberében ellenőriztünk, és kihagytuk azokat, amelyek bezártak. A lista a Ciprusi Köztársaság által ellenőrzött területekre vonatkozik.",
      "A fotók az Instagramon maradnak. A bejegyzések csak akkor jelennek meg az oldalon, ha megnyomja az „Instagram-posztok megtekintése” gombot; addig az oldal semmit sem tölt be az Instagramról.",
    ],
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} éjszakai klub és bulihely: zene, esték, belépő és a nyári szezon.`,
    k: "Klubok és bulik",
    h: "Hol lehet táncolni",
    s: (_n: S) => "klub és bulihely",
    p: (v: { n: S; year: S }) => `${v.n} éjszakai klub, elektronikus zenés bár és szabadtéri helyszín, közülük ${v.year} egész évben nyitva van. Mindegyiknél megtudja, milyen zene szól, mely estéken van nyitva, és hogyan lehet bejutni.`,
    cta: "Az összes klub és buli",
    alt: "Esti fényben úszó bár Ayia Napán",
  },
  ui: {
    factsH: "Röviden",
    f: { kind: "Típus", music: "Zene", entry: "Belépés", door: "Korhatár és dress code", hours: "Esték és nyitvatartás", season: "Szezon", phone: "Telefon", address: "Cím" },
    kind: { club: "Éjszakai klub", electronic: "Elektronikus zenés bár", openair: "Szabadtéri helyszín", beach: "Strandklub bulikkal", live: "Élőzenés klub" } as Record<S, S>,
    daily: "naponta",
    hoursFrom: { site: "a hely weboldala szerint", maps: "a Google Térkép szerint", listing: "adatlapok szerint, 2026. december" } as Record<S, S>,
    askHours: "Nincs közzétett nyitvatartás, nézze meg az Instagramjukat",
    /** chips and the facts box */
    season: { year: "Egész évben nyitva", summer: "Csak nyári szezonban", ask: "Szezon: előbb érdeklődjön" } as Record<S, S>,
    season1: { year: "Egész évben", summer: "Nyáron", ask: "Érdeklődjön" } as Record<S, S>,
    yes: "Igen",
    checked: (d: S) => `Ellenőrizve: ${d} Az esték és a line-upok a szezonnal változnak, ezért indulás előtt nézze meg a hely Instagramját.`,
    photosH: (n: S) => `${n} az Instagramon`,
    load: "Instagram-posztok megtekintése",
    own: "A hely bejegyzése",
    guest: "Vendég bejegyzése",
    frame: (by: S) => `@${by} Instagram-bejegyzése`,
    faqH: (n: S) => `${n}: kérdések`,
    sourcesH: "Források",
    sourcesNote: "Mi magunk nem jártunk itt. Ez az oldal az alábbi forrásokból készült, saját szavainkkal.",
    kindSrc: {
      own: "a hely saját oldala", official: "hivatalos forrás", map: "térkép", site: "weboldal", instagram: "Instagram-bejegyzés",
      review: "értékelés", guide: "útikalauz", listing: "adatlap", news: "hírcikk",
    } as Record<S, S>,
    areas: { "ayia-napa": "Ayia Napa és Protaras", limassol: "Limassol", nicosia: "Nicosia", larnaca: "Larnaca", paphos: "Paphos" } as Record<S, S>,
    /** buttons of the filter and chips */
    tags: { year: "Télen is nyitva" } as Record<S, S>,
    music: { house: "House", techno: "Techno", rnb: "Hip hop és RnB", commercial: "Pop- és tánczenei slágerek", greek: "Görög zene", live: "Élő zenekarok" } as Record<S, S>,
    map: "Megnyitás a Google Térképen",
    moreH: "További klubok és bulihelyek",
    allCta: "Az összes klub és buli",
    weatherLink: (n: S) => `${n} időjárása havonta`,
  },
} satisfies NightDict;
