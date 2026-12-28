// Water parks, Hungarian. Same keys and signatures as en.ts. Tone and terms follow ../beaches/hu.ts, ../daypass/hu.ts
// and ../beachclubs/hu.ts: formal or impersonal («Ön», «érdemes»). A water park is «vízi park», as on the home page; a
// lazy river is «lassú folyó», a splash park «vízi játszótér», a day pass «napijegy». Town, park and slide names never
// take a suffix: it goes on the word next to them. A noun after a number stays singular.
import type { ParksDict, QA, S } from "./en";

export const parksHu = {
  nav: "Vízi parkok",
  /** /water-parks/: the parks, the sea parks, hotels with slides, one table, general questions */
  index: {
    h1: "Vízi parkok Cipruson",
    seoTitle: "Vízi parkok Cipruson: jegyárak, csúszdák és szezon",
    desc: "Ciprusi vízi parkok összehasonlítva: WaterWorld, Fasouri Watermania, Aphrodite, úszó parkok és csúszdás szállodák. Jegyárak, magassághatárok és szezon.",
    lead: "Cipruson három nagy vízi park van, egy-egy Ayia Napa, Limassol és Paphos közelében, emellett úszó parkok a tengeren és olyan szállodák, amelyek napi vendégeknek is megnyitják a csúszdáikat. Itt egymás mellett láthatja őket: jegyárak dátummal, magassághatárok, nyitvatartási hónapok, és hogy mi várja a kisgyerekeket.",
    groups: { park: "Nagy vízi parkok", sea: "Vízi parkok a tengeren", hotel: "Szállodák csúszdákkal" },
    hotelP: "Ezek a szállodák olyanoknak is árulnak napijegyet, akik nem ott szállnak meg. Az ár a teljes napijegyre vonatkozik, a tartalma pedig szállodánként eltér.",
    tableH: "Az összes vízi park összehasonlítva",
    /** n: number of rows in the table */
    tableNote: (n: S) => `${n} hely. Az árak egész napos belépőre vagy szállodai napijegyre vonatkoznak, mellettük az évvel, amelyből származnak; a kötőjel azt jelenti, hogy nem találtunk árat. A névre kattintva megnyílik a hely oldala.`,
    cols: { park: "Park vagy szálloda", place: "Hol", kind: "Típus", adult: "Felnőtt", child: "Gyerek", extras: "Mit kínál", season: "Szezon" },
    /** a price for less than a day; p: the price */
    halfHour: (p: S) => `${p} fél órára`,
    howH: "Hogyan készülnek ezek az oldalak",
    how: [
      "Ezeket a parkokat nem látogattuk meg a portál nevében, és nem is értékeljük őket. Minden oldal összegyűjti, amit a park saját magáról közzétesz, valamint a sajtó és a dátummal ellátott látogatói értékelések adatait; minden forrás fel van sorolva az oldal alján.",
      "A szállodák árait mi magunk kérdeztük meg telefonon 2026 decemberében. A parkok árai a legutóbb közzétett árak; a 2027-es szezonra a legtöbben újakat fognak megadni.",
      "Minden park a maga módján számolja a csúszdáit, gyakran a medencékkel együtt, ezért ezeket a számokat a park saját állításaként közöljük.",
      "A fotók az Instagramon maradnak. A bejegyzések csak akkor jelennek meg az oldalon, ha megnyomja a „Instagram-posztok megtekintése” gombot; addig az oldal semmit sem tölt be az Instagramról.",
    ],
    faqH: "Vízi parkok Cipruson: kérdések",
    faq: [
      { q: "Mennyibe kerül egy vízi park Cipruson?", a: "2026 nyarán a felnőttjegy 50 € volt a WaterWorld parkban, Ayia Napa városában (online 47 €), és 36 € a páfoszi Aphrodite Waterpark pénztáránál, ahol a 3–11 éves gyerekek 20 €-t fizettek. A limassoli Fasouri Watermania nem tett közzé napijegyárat. A csúszdás szállodai napijegyek ára felnőtteknek 20 €-tól indul, a King Evelthon szállodában." },
      { q: "Mikor vannak nyitva a vízi parkok?", a: "Az év melegebbik felében. 2026-ban az Aphrodite március végén, a WaterWorld április 2-án, a Fasouri május 8-án nyitott; a Fasouri október 11-én, a másik kettő október végén zárt be. Télen egyik sem működik a három közül." },
      { q: "Melyik vízi park a legjobb kisgyerekeknek?", a: "Mindhárom nagy parkban van külön gyerekrész sekély medencékkel és kis csúszdákkal, a WaterWorld és az Aphrodite parkba pedig 3 éves kor alatt ingyenes a belépés. A legtöbb nagy csúszdához kb. 1,20 m-es testmagasság kell, ezért a legkisebbeknek egy vízi játszóteres szálloda is elég lehet." },
      { q: "Van magassághatár a csúszdákon?", a: "Igen, a nagyok többségén: általában 1,20 m, a WaterWorld legmeredekebb csúszdáin pedig 1,40 m. Némelyikre súly- vagy korhatár is vonatkozik. Az egyes parkok oldalán felsoroljuk azokat, amelyeket megtaláltunk." },
      { q: "Használhatom egy szálloda csúszdáit, ha nem ott szállok meg?", a: "Néhány szállodában igen, napijeggyel. A Paphos közelében lévő King Evelthon és Leonardo Laura Beach & Splash saját vízi parkkal rendelkezik, Limassol városában pedig több szállodának van egy vagy két csúszdás medencéje." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of places in the table */
    d: (n: S) => `${n} csúszdás hely: nagy parkok, úszó parkok a tengeren és szállodák, árakkal és szezonnal.`,
    k: "Vízi parkok",
    h: "Csúszdák, hullámok és lassú folyók",
    s: (_n: S) => "hely vízicsúszdával vagy vízi játszótérrel",
    p: (v: { n: S; hotels: S }) => `Három nagy vízi park, úszó parkok a tengeren és ${v.hotels} szálloda, amely napi vendégeknek is megnyitja a csúszdáit vagy a vízi játszóterét: jegyárak dátummal, magassághatárok és nyitvatartási hónapok.`,
    cta: "Az összes vízi park",
    alt: "Hullámmedence és csúszdák a WaterWorld vízi parkban, Ayia Napa városában",
  },
  ui: {
    factsH: "Röviden",
    since: "Nyitás éve",
    place: "Hol",
    address: "Cím",
    kind: "Típus",
    tickets: "Jegyek",
    hours: "Nyitvatartás",
    season: "Szezon",
    extras: "Mit kínál",
    map: "Megnyitás a Google Térképen",
    website: "Weboldal",
    phone: "Telefon",
    checked: (d: S) => `Ellenőrizve: ${d} Az árak és a nyitvatartás minden szezonban változnak: indulás előtt érdemes megnézni a park weboldalát vagy odatelefonálni.`,
    photosH: (n: S) => `${n} az Instagramon`,
    own: "A park bejegyzése",
    guest: "Látogató bejegyzése",
    load: "Instagram-posztok megtekintése",
    frame: (by: S) => `@${by} Instagram-bejegyzése`,
    faqH: (n: S) => `${n}: kérdések`,
    sourcesH: "Források",
    sourcesNote: "Mi magunk nem jártunk itt. Ez az oldal az alábbi forrásokból készült, saját szavainkkal.",
    kindSrc: {
      own: "a park saját weboldala vagy oldalai", official: "hivatalos forrás", map: "térkép", site: "weboldal", instagram: "Instagram-bejegyzés",
      review: "értékelés", guide: "útikalauz", listing: "adatlap", news: "hírcikk",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    kinds: { park: "Vízi park", "sea-park": "Úszó vízi park", hotel: "Szálloda" } as Record<S, S>,
    feature: {
      slides: "Csúszdák", "wave-pool": "Hullámmedence", "lazy-river": "Lassú folyó", "kids-area": "Gyerekrész", food: "Étkezés",
      lockers: "Értékmegőrzők", sunbeds: "Napozóágyak", parking: "Parkoló", transfer: "Szállodai transzfer",
    } as Record<S, S>,
    /** chips with prices; p: the price ("€36") */
    adultChip: (p: S) => `Felnőtt ${p}`,
    childChip: (p: S) => `Gyerek ${p}`,
    allYear: "Egész évben nyitva",
    seasonal: "Télen zárva",
    /** chip on a hotel's card; p: the adult price of its day pass */
    dayPass: (p: S) => `Napijegy ${p}`,
    moreH: "További vízi parkok Cipruson",
    weatherLink: (n: S) => `${n} időjárása havonta`,
    rentLink: (n: S) => `Autóbérlés ${n} városában`,
    beachLink: (n: S) => `A strand: ${n}`,
  },
} satisfies ParksDict;
