// Beaches, Hungarian. Same keys and signatures as en.ts. Tone and terms follow ../places/hu.ts and ../hikes/hu.ts:
// formal or impersonal ("Ön", "érdemes"), "Cipruson", "Kék Zászló", "vízimentő", "Google Térkép", "Instagram-posztok megtekintése".
// Town, village and beach names never take a suffix: the suffix goes on the word next to them ("Paphos városától",
// "Latchi kikötőjétől", "a Fig Tree Bay öbölben"). Nouns stay singular after numbers. A year is passed as a number, so
// `blueFlagYear` uses «A 2026. évi listán», which needs no vowel harmony. Beach names, Instagram handles and
// organisation names (FEE, CYMEPA) stay as on the English page.
import type { BeachesDict, QA, S } from "./en";

export const beachesHu = {
  nav: "Strandok",
  /** /beaches/: areas, every beach in one table, how the pages are made, general questions */
  index: {
    h1: "Strandok Cipruson",
    seoTitle: "Ciprusi strandok: homok, Kék Zászló, vízimentők",
    desc: "Ciprusi strandok területenként: homok vagy kavics, a legutóbbi Kék Zászlós év, vízimentők, napozóágyak, zuhanyok és a pontos hely a Google Térképen.",
    lead: "Minden strandnak saját oldala van, partszakaszonként: napozóágyas, vízimentős városi strandok és vad öblök, ahová gyalog lehet lejutni. Homok vagy kavics, milyen gyorsan mélyül a víz, melyik évben kapott utoljára Kék Zászlót, mi van a strandon, és hogyan lehet odajutni.",
    areasH: "Területek",
    listH: "Strandok",
    count: (n: S) => `Strandok: ${n}`,
    tableH: "Az összes strand egy táblázatban",
    /** n: number of beaches in the table */
    tableNote: (n: S) => `${n} strand. Kék Zászló: a legutóbbi év, amikor a strand szerepelt a listán. Vízimentők: amit a források a nyári szezonról írnak. A strand nevére kattintva megnyílik az oldala.`,
    cols: { beach: "Strand", area: "Terület", surface: "Homok vagy kavics", blueFlag: "Kék Zászló", lifeguard: "Vízimentők", goodFor: "Mire jó" },
    howH: "Hogyan készülnek ezek az oldalak",
    how: [
      "Ezeket a strandokat nem próbáltuk ki a portál nevében, és nem is értékeljük őket. Minden oldal összegyűjti, mit mond róluk a Kék Zászló-lista, a hivatalos turisztikai oldalak, a térképek és a sajtó; minden forrás fel van sorolva az oldal alján.",
      "A Kék Zászlók és a vízimentők szezonról szezonra változnak. Minden oldal megadja a Kék Zászló-lista évét és a források dátumát; a helyszínen mindig a strandon kitűzött zászlók a mérvadók.",
      "A Google Térkép gomb a strand közepét nyitja meg, az OpenStreetMap vagy egy hivatalos forrás alapján, nem a legközelebbi szállodát vagy parkolót.",
      "A fotók az Instagramon maradnak. A bejegyzések csak akkor jelennek meg az oldalon, ha megnyomja a „Instagram-posztok megtekintése” gombot; addig az oldal semmit sem tölt be az Instagramról.",
    ],
    faqH: "Strandok Cipruson: kérdések",
    faq: [
      { q: "Mit jelent az, hogy egy strand Kék Zászlós?", a: "A Kék Zászló egy díj, amelyet a Foundation for Environmental Education (FEE) minden évben azoknak a strandoknak ítél oda, amelyek megfelelnek a vízminőségre, a biztonságra, a szolgáltatásokra és a környezet védelmére vonatkozó szabályainak. Cipruson a programot a CYMEPA (Cyprus Marine Environment Protection Association), a ciprusi tengeri környezet védelmével foglalkozó egyesület működteti. A zászlót mindig egy szezonra adják, így egy strand le is kerülhet a listáról; minden oldal azt a legutóbbi évet mutatja, amikor a strandot a listán találtuk." },
      { q: "Mikor vannak szolgálatban a vízimentők?", a: "A szervezett strandokon a vízimentők általában napközben dolgoznak a fürdőszezonban, nagyjából májustól októberig. A dátumok és az időpontok strandonként és évről évre eltérnek, ezért érkezéskor nézze meg a vízimentőtornyot és a strandon kitűzött zászlót. A vad öblökben többnyire egyáltalán nincs vízimentő." },
      { q: "Kell fizetni a strandokért Cipruson?", a: "A strandra bemenni és fürödni ingyenes. A szervezett strandokon a napozóágyakért és a napernyőkért kell fizetni, általában darabonként egy napra; ahol egy forrás megadja az árat, a strand oldala a dátumával együtt közli." },
      { q: "Mely strandok valók kisgyerekeknek?", a: "Keresse a táblázatban a „Családoknak” jelölésű homokos strandokat: a források szerint ezeken sekély a víz, és lassan mélyül, a legtöbbjükön pedig szezonban vízimentők is vannak. A sziklás öblök és a tengeri barlangok inkább a jó úszóknak valók." },
      { q: "Mikor elég meleg a tenger a fürdéshez?", a: "Cipruson a legtöbben júniustól novemberig fürdenek, amikor a tenger a legmelegebb; a portál vízhőmérséklet-oldala havonta megadja az átlagot a sziget körüli strandokon." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of beaches */
    d: (n: S) => `${n} strand területenként: homok vagy kavics, Kék Zászló, vízimentők és a pontos hely a térképen.`,
    k: "Strandok",
    h: "Homok, kavics és öblök",
    s: (_n: S) => "strand saját oldallal",
    p: (v: { n: S; areas: S }) => `${v.n} strand ${v.areas} területen, a vízimentős városi strandoktól a vad öblökig: homok vagy kavics, a legutóbbi Kék Zászlós év, mi van a strandon, és a pontos hely a Google Térképen.`,
    cta: "Az összes strand",
    alt: "Türkizkék víz, napozóágysorok és egy sziklás szigetecske a Fig Tree Bay öbölben, Protaras településen, felülről nézve",
  },
  ui: {
    factsH: "Röviden",
    place: "Hol",
    surface: "Homok vagy kavics",
    blueFlag: "Kék Zászló",
    /** y: the year of the latest Blue Flag list the beach is on */
    blueFlagYear: (y: S) => `A ${y}. évi listán`,
    noBlueFlag: "Nem szerepel a legutóbbi listákon",
    lifeguard: "Vízimentők",
    facilities: "A strandon",
    goodFor: "Mire jó",
    coords: "Koordináták",
    map: "Megnyitás a Google Térképen",
    checked: (d: S) => `Ellenőrizve: ${d} A zászlók, a vízimentők és a napozóágyak ára szezonról szezonra változik: érkezéskor nézze meg a strandon kitűzött zászlókat.`,
    photosH: (n: S) => `${n} az Instagramon`,
    own: "A strand saját bejegyzése",
    guest: "Látogató bejegyzése",
    load: "Instagram-posztok megtekintése",
    frame: (by: S) => `@${by} Instagram-bejegyzése`,
    faqH: (n: S) => `${n}: kérdések`,
    sourcesH: "Források",
    sourcesNote: "Ez az oldal az alábbi forrásokból készült, saját szavainkkal.",
    kindSrc: {
      official: "hivatalos forrás", map: "térkép", own: "a strand saját oldalai", site: "weboldal", instagram: "Instagram-bejegyzés",
      review: "értékelés", guide: "útikalauz", listing: "adatlap", news: "hírcikk",
    } as Record<S, S>,
    surfaces: { sand: "Homok", pebble: "Kavics", mixed: "Homok és kavics", rocky: "Sziklás" } as Record<S, S>,
    lifeguards: { summer: "Szezonban", none: "Nincs", unknown: "Nincs róla forrás" } as Record<S, S>,
    /** chip on a card when lifeguards work in season */
    lifeguardChip: "Vízimentők szezonban",
    /** chip on a card: the latest Blue Flag year */
    blueFlagChip: (y: S) => `Kék Zászló ${y}`,
    facility: {
      sunbeds: "Napozóágyak", umbrellas: "Napernyők", showers: "Zuhanyok", toilets: "Mosdók", changing: "Öltözőkabinok",
      parking: "Parkoló", bar: "Strandbár", restaurant: "Étterem", watersports: "Vízi sportok",
      accessible: "Kerekesszékkel megközelíthető", seatrac: "Seatrac-szék a vízbe jutáshoz",
    } as Record<S, S>,
    good: {
      families: "Családoknak", swimming: "Úszás", snorkelling: "Sznorkelezés", quiet: "Nyugalom", lively: "Strandbárok és zene",
      sunset: "Naplemente", wild: "Vad, szolgáltatások nélkül",
    } as Record<S, S>,
    turtles: { label: "Tengeri teknősök", how: "A „Tengeri teknősök” jelölést olyan strandok kapják, ahol a Halászati Hivatal és a sajtó szerint a teknősök minden évben fészkelnek, vagy gyakran látni őket a vízben. Tartsunk távolságot: megérinteni és etetni őket törvény tiltja." },
    weatherLink: (n: S) => `${n} időjárása havonta`,
    seaLink: "Vízhőmérséklet havonta",
    rentLink: (n: S) => `Autóbérlés ${n} városában`,
    foodLink: (n: S) => `${n} éttermei`,
  },
} satisfies BeachesDict;
