// Car rental section, Hungarian. Same keys and signatures as ./en.ts. Tone and terms follow ../hu.ts: formal or
// impersonal ("érdemes", "Ön"), "Cipruson", "Észak-Ciprus", "Troodos-hegység". SEO terms: "autóbérlés" for the
// service, "bérautó" for the car, "autókölcsönző" for the company, "kaució" for the deposit.
// Place names arriving as variables never take a suffix (see ../hu.ts): they stand in the nominative, with the suffix
// on a word next to them ("Larnaca városában", "a Larnaca repülőtéren", "Paphos környékén") or in an "X: …" structure.
// `place` in the ui functions can be a town ("Larnaca"), the country ("Ciprus") or an airport ("Larnaca repülőtér").
// Percentages arrive as "34%"; the suffix after them is always that of "százalék" ("34%-a", "34%-ához").
import type { RentDict, St, S, QA, Mt, Dp } from "./en";

/** Inessive: "júliusban". */
const IN = ["januárban", "februárban", "márciusban", "áprilisban", "májusban", "júniusban", "júliusban", "augusztusban", "szeptemberben", "októberben", "novemberben", "decemberben"];
const LC = ["január", "február", "március", "április", "május", "június", "július", "augusztus", "szeptember", "október", "november", "december"];
/** Month with its article: "a július", "az augusztus". */
const the = (m: number) => `${[3, 7, 9].includes(m) ? "az" : "a"} ${LC[m]}`;
/** "Cipruson", "a Larnaca repülőtéren", "Larnaca városában" */
const at = (p: S) => (p === "Ciprus" ? "Cipruson" : p.endsWith(" repülőtér") ? `a ${p}en` : `${p} városában`);

export const rentHu = {
  nav: "Autóbérlés",
  look: {
    navHub: "Autóbérlés",
    short: { "no-deposit": "Kaució nélkül", "no-credit-card": "Hitelkártya nélkül", automatic: "Automata" } as Record<string, S>,
    k: { towns: "Városok", steps: "Így működik", numbers: "Számokban", prices: "Árak", month: "Havonta", supply: "Kínálat", terms: "Feltételek", docs: "Iratok", weather: "Időjárás", faq: "Kérdések", rules: "Szabályok" },
    carsMonthH: (place: S) => `Hány autó bérelhető ${at(place)} havonta`,
    carsMonthNote: "Az autók száma a keresőben 7 napos bérlésre, minden hónap 15-étől. A távoli dátumoknál azért kevesebb az autó, mert a kölcsönzők még nem nyitották meg őket.",
    about: "Ciprusi útikalauz: időjárás városonként és havonta, valamint autóbérlés helyi kölcsönzők aktuális áraival a Localrenten keresztül.",
  },
  crumb: "Autóbérlés",
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Autóbérlés-kereső</h2>
<p>Az autóbérlési oldalakba a <a href="https://www.localrent.com/" rel="noopener">Localrent</a> keresője van beágyazva, amely a Localrent szervereiről töltődik be. Használata közben a Localrent látja az Ön IP-címét, és adatokat tárolhat a böngészőjében; a foglalásokra a Localrent saját feltételei és adatvédelmi szabályzata vonatkozik. Az oldal többi része nem tölti be a keresőt. Az autók fotói ezeken az oldalakon szintén a Localrent szervereiről töltődnek be.</p>`,

  /* ---------- shared blocks ---------- */
  ui: {
    /** H1 of a town page */
    cityH1: (n: S) => `Autóbérlés ${n} városában`,
    widgetH: "Keresés és foglalás",
    widgetNote: "Aktuális árak és szabad autók a Localrent kínálatából, ahol helyi ciprusi autókölcsönzők kínálják autóikat. Foglaláskor az ár 15–20%-át kell online kifizetni, a többit az autó átvételekor.",
    fleetH: (place: S) => `A legolcsóbb bérautók ${at(place)}`,
    fleetNote: (date: S, days: number) => `Példák egy ${days} napos bérlésre szóló keresésből (átvétel: ${date}). A fenti kereső mindig a mai árakat mutatja.`,
    perDay: "/ nap", from: "már",
    seats: (n: number) => `${n} személyes`, auto: "Automata váltó", manual: "Kézi váltó",
    deposit: (v: S) => `Kaució: ${v} €`, noDeposit: "Kaució nélkül", noCard: "Hitelkártya nélkül", freeCancel: "Ingyenes lemondás", delivery: "Ingyenes kiszállítás",
    toSearch: "Időpontok megadása",
    statsH: (place: S) => `${place}: autóbérlés számokban`,
    stats: { cars: "autó a keresésben", from: "legolcsóbb napi ár", noDeposit: "kaució nélkül", noCard: "hitelkártya nélkül", automatic: "automata váltós", freeCancel: "ingyenesen lemondható" },
    classesH: "Árak autókategóriánként",
    classes: { compact: "Gazdaságos", family: "Középkategória", suv: "SUV", premium: "Prémium", minivan: "Egyterű", cabriolet: "Kabrió" },
    classCols: ["Kategória", "Autók", "Legolcsóbb, €/nap"],
    classCap: (place: S) => `${place}: a bérautók száma és a legolcsóbb napi ár kategóriánként`,
    monthsH: (place: S) => `Autóbérlési árak ${at(place)} havonta`,
    monthsNote: "A legolcsóbb napi ár és az autók száma 7 napos bérlésre, minden hónap 15-étől. A gondolatjel azt jelenti, hogy ilyen messzire előre még túl kevés autókölcsönző tett közzé árat.",
    monthCols: ["Hónap", "Autók", "Legolcsóbb, €/nap"],
    monthCap: (place: S) => `${place}: a legolcsóbb napi bérleti díj és az autók száma havonta`,
    weatherH: (place: S) => `${place} időjárása`,
    weatherLink: (place: S) => `${place} időjárása havonta`,
    bestLink: "Mikor érdemes Ciprusra utazni",
    citiesH: "Autóbérlés városonként",
    airportsH: "Repülőterek",
    moreH: "Népszerű keresések",
    guidesH: "Mielőtt volán mögé ül",
    termsH: "Bérleti feltételek Cipruson",
    docsH: "Mire lesz szükség az átvételkor",
    stepsH: "Így működik a foglalás",
    rulesH: "Vezetés Cipruson: a legfontosabbak",
    faqTitle: (place: S) => `Autóbérlés ${at(place)}: gyakori kérdések`,
    source: (date: S) => `Autóadatok: Localrent-keresés (${date}). Az árak naponta változnak; az oldalon lévő kereső az aktuálisakat mutatja.`,
    rentNear: (place: S) => `Autóbérlés ${place} közelében`,
    rentFrom: (town: S, from: S) => `${town}: bérautók napi ${from} €-tól`,
    /** The sample under every numbers block. `count` only for the whole island (largest single town search). */
    sample: (o: { date: S; pickup: S; days: number; offers: S; where: S; count?: S }) => `Localrent-keresés (${o.date}) ${o.days} napos bérlésre (átvétel: ${o.pickup}). ${o.where}: ${o.offers} ajánlat. A százalékok ezen ajánlatok arányát mutatják.${o.count ? ` Az autók száma a legnagyobb egyetlen városi keresés eredménye (${o.count}), mert ugyanazokat az autókat több városban is kínálják.` : ""}`,
    methodLink: "Hogyan készülnek ezek a számok",
    dataLink: "A számok letöltése (CSV)",
    compareH: "Ciprusi városok összehasonlítása",
    compareNote: "Minden város külön keresés. Az autókölcsönzők az egész szigeten szállítanak, így ugyanaz az autó több városnál is megjelenhet.",
    compareSort: { cars: "Az autók száma szerint rendezve.", noDeposit: "A kaució nélküli autók aránya szerint rendezve.", noCard: "A hitelkártya nélkül bérelhető autók aránya szerint rendezve.", automatic: "Az automata váltós autók aránya szerint rendezve." } as Record<string, S>,
    compareCols: ["Város", "Autók", "Legolcsóbb, €/nap", "Jellemző, €/nap", "Kaució, az autók fele", "Kaució nélkül", "Hitelkártya nélkül", "Automata", "Ingyenes lemondás"],
    compareCap: (date: S) => `Autóbérlés Cipruson városonként: autók a keresésben, a legolcsóbb és a jellemző (medián) napi ár, az az összeg, amelynél az autók felének kauciója nem magasabb, valamint az egyes feltételeknek megfelelő autók aránya. Localrent-keresés: ${date}`,
    deepH: (place: S) => `${place}: mennyibe kerül valójában egy bérautó`,
    /** One paragraph an answer engine can quote. Leave out every clause whose value is null. `place` and `otherName` stay
     *  in the nominative: before a colon or in parentheses. */
    deep: (o: Dp) => [
      `${o.place}: a legolcsóbb bérautó ára napi ${o.from}, a jellemző (medián) ajánlaté viszont napi ${o.median}${o.p25 && o.p75 ? `, az ajánlatok felének ára pedig napi ${o.p25} és ${o.p75} közé esik` : ""}.`,
      o.under30 && `Az ajánlatok ${o.under30}-ánál a napi ár legfeljebb ${o.thirty}.`,
      o.depositHalf && `Az autók felénél a kaució legfeljebb ${o.depositHalf}${o.noDeposit ? `, az autók ${o.noDeposit}-ánál pedig egyáltalán nincs kaució` : ""}.`,
      o.yearHalf && `Az autók felének évjárata ${o.yearHalf} vagy újabb.`,
      o.automatic && o.manual && `Egy automata váltós autó jellemző ára napi ${o.automatic}, egy kézi váltósé napi ${o.manual}.`,
      o.august && `Augusztus közepén egyhetes bérlésnél a jellemző ár napi ${o.august}${o.ratio ? ` (×${o.ratio})` : ""}.`,
      o.full && `Az ajánlatok ${o.full}-ában az ár a teljes körű biztosítást is tartalmazza.`,
      o.other && o.otherName && (o.airport ? `Magában a városban (${o.otherName}) a jellemző ár ${o.other}.` : `A repülőtéren (${o.otherName}) a jellemző ár ${o.other}.`),
    ].filter(Boolean).join(" "),
    deepCards: { median: "jellemző napi ár", middle: "az ajánlatok középső fele", deposit: "kaució, az autók fele", year: "az autók felének évjárata", august: "jellemző ár augusztusban", manual: "kézi váltós, jellemző ár" },
    deepNote: "Jellemző = medián: az ajánlatok fele olcsóbb, fele drágább. Ugyanaz a keresés, mint fent.",
    atMost: (v: S) => `legfeljebb ${v}`,
    orNewer: (y: S) => `${y} vagy újabb`,
  },
  /** Country-wide rental terms (Localrent terms for Cyprus). */
  terms: [
    "Cipruson bal oldali közlekedés van; a bérautók jobbkormányosak.",
    "A minimális bérleti idő 24 óra; a megkezdett nap egész napnak számít.",
    "Üzemanyag: az autót ugyanazzal a tankszinttel kell visszaadni, mint amivel átvették.",
    "Az alapbiztosítás nem fedezi a kerekeket, az autó alját, a szélvédőt és az utasteret.",
    "Baleset után azonnal fel kell hívni az autókölcsönzőt, és rendőrségi jegyzőkönyvet kell kérni, különben a biztosítás érvényét veszti.",
    "A bérautókkal csak aszfaltozott úton szabad közlekedni. A földutak tiltottak, így az Akamas-félsziget, az Avakas-szurdok, a Lara-öböl, a Kék-lagúna, az Adonisz-fürdő és a Cape Greko Nemzeti Park földútjai is.",
    "A bérautóval nem szabad átmenni Észak-Ciprusra.",
    "A bírságokat, a parkolást és az üzemanyagot a sofőr fizeti.",
  ],
  docs: [
    "Érvényes nemzeti jogosítvány latin betűs adatokkal, amely a bérlés végéig érvényes. Másolatot és digitális jogosítványt nem fogadnak el.",
    "Nemzetközi vezetői engedély, ha a jogosítvány csak a kiállító országban érvényes.",
    "A fő sofőr nevére szóló fizikai hitelkártya, ha a lefoglalt autóhoz szükséges; egyes cégek betéti kártyát vagy készpénzes kauciót is elfogadnak, ez az ajánlatban látható.",
    "A minimális életkort és a szükséges vezetési gyakorlatot autónként határozzák meg, és minden ajánlatnál fel van tüntetve.",
  ],
  steps: [
    "Válassza ki az időpontot és az átvétel helyét: repülőtér, kölcsönzőiroda vagy kiszállítás a szállodához.",
    "Hasonlítsa össze az autókat a teljes ár, a kaució, a biztosítás alapján, és nézze meg, kell-e hitelkártya.",
    "Foglaljon online, és fizesse ki az ár 15–20%-át; a többit átvételkor kell kifizetni az autókölcsönzőnek.",
    "Ingyenes lemondás legkésőbb 7 nappal az átvétel előtt (luxusautóknál és kabrióknál 30 nappal), az ingyenes lemondási opcióval pedig akár 24 órával előtte.",
  ],
  rules: [
    "Balra tarts! A körforgalomban az óramutató járásával megegyező irányban kell haladni, és a körforgalomban már bent lévő autóknak van elsőbbségük.",
    "Sebességhatárok: autópályán 100 km/h (minimum 65), egyéb utakon 80 km/h, lakott területen 50 km/h, ha a táblák mást nem jeleznek. Sok a traffipax.",
    "Elöl és hátul is kötelező a biztonsági öv; kisgyermekeknek gyerekülés kell. Vezetés közben telefonálni csak kihangosítóval szabad.",
    "Az ittas vezetésre szigorú határértékek vonatkoznak, és gyakoriak a közúti ellenőrzések.",
    "A közúti táblák görög és angol nyelvűek. A bérautóknak piros a rendszámtáblájuk.",
    "Sok benzinkút éjszaka és vasárnap kártyás és készpénzes automatákkal üzemel.",
  ],

  /* ---------- pages ---------- */
  hub: {
    seoTitle: "Autóbérlés Cipruson: árak városonként és havonta",
    h1: "Autóbérlés Cipruson",
    desc: (o: St) => `Autóbérlés Cipruson napi ${o.from} €-tól: ${o.count} autó helyi cégektől, átvétel Larnaca és Paphos repülőterén, kaució nélkül, automata váltóval, havi árak.`,
    lead: (o: St) => `${o.count} autó helyi autókölcsönzőktől egész Cipruson, napi ${o.from} €-tól. Átvétel Larnaca vagy Paphos repülőterén, kölcsönzőirodában vagy kiszállítással a szállodához.`,
    body: `
<h2>Miért érdemes autót bérelni Cipruson</h2>
<p>A nagyobb városok között busszal is el lehet jutni, de a strandok, a hegyi falvak és a régészeti lelőhelyek saját autóval sokkal könnyebben elérhetők. Autópályák kötik össze a nagyobb városokat (Paphos, Limassol, Larnaca, Nicosia és Ayia Napa), így a sziget egész déli része két órán belül elérhető autóval, a Troodos-hegység pedig Limassol felől kevesebb mint egy óra alatt.</p>
<h2>Hol érdemes átvenni az autót</h2>
<p>A legtöbb látogató a repülőtéren veszi át az autót: Larnaca (LCA) repülőtere a sziget keleti részét és Nicosiát szolgálja ki, Paphos (PFO) repülőtere a nyugatit. Larnaca repülőterén nagyobb az autóválaszték. Limassol, amelynek nincs repülőtere, a kettő között fekszik, így bármelyik megfelel. Az olyan üdülőhelyeken, mint Ayia Napa, Protaras és Coral Bay, sok cég a szállodához szállítja az autót.</p>
<h2>Mit érdemes ellenőrizni foglalás előtt</h2>
<p>A napi díj helyett a teljes árat érdemes összehasonlítani, és megnézni a kauciót, a biztosítás szintjét, valamint azt, hogy a cég kér-e hitelkártyát. Az autók itt jobbkormányosak, így aki nem szokott a bal oldali közlekedéshez, annak az első napokban sokkal könnyebb dolga lesz automata váltóval.</p>`,
    faq: (o: St) => [
      { q: "Mennyibe kerül autót bérelni Cipruson?", a: `A legolcsóbb autók egyhetes bérlésnél napi kb. ${o.from} €-tól kaphatók.${o.low && o.high ? ` Az árak ${IN[o.low.m]} a legalacsonyabbak (${o.low.from} €-tól), ${IN[o.high.m]} a legmagasabbak (${o.high.from} €-tól).` : ""} Júliusra és augusztusra érdemes korán foglalni.` },
      { q: "Lehet autót bérelni Cipruson hitelkártya nélkül?", a: `Igen: a keresésben szereplő autók ${o.noCard}-ához nem kell hitelkártya, ${o.noDeposit}-ához pedig egyáltalán nem kell kaució. Az ajánlatban látható, hogyan fizethető a kaució.` },
      { q: "Melyik oldalon kell vezetni Cipruson?", a: "A bal oldalon, mint az Egyesült Királyságban, és a bérautók jobbkormányosak. Aki nem szokott hozzá, válasszon automata váltós autót, hogy ne bal kézzel kelljen sebességet váltania." },
      { q: "Át lehet menni bérautóval Észak-Ciprusra?", a: "A Localrent oldalán foglalt autóval nem: a bérleti feltételek nem engedik az átlépést északra. Nicosiában gyalog át lehet kelni, vagy északon külön autót lehet bérelni." },
      { q: "Mi kell az autóbérléshez Cipruson?", a: "Érvényes, latin betűs jogosítvány, nemzetközi vezetői engedély, ha a jogosítvány csak otthon érvényes, valamint az ajánlatban előírt fizetési kártya. Az életkorra és a vezetési gyakorlatra vonatkozó feltételek minden autónál fel vannak tüntetve." },
    ],
  },

  /** Town pages. Each body is unique: what the town is like to drive in and where to go from it. */
  city: {
    larnaca: {
      seoTitle: "Larnaca autóbérlés: repülőtér és város, árak",
      desc: (o: St) => `Larnaca autóbérlés napi ${o.from} €-tól: ${o.count} autó, átvétel a repülőtéren vagy a városban, kaució nélküli és automata autók, havi árak.`,
      lead: (o: St) => `Cipruson Larnaca kínálja a legnagyobb bérautó-választékot: ${o.count} autó napi ${o.from} €-tól. A legtöbbet a repülőtéren veszik át, 5 km-re a városközponttól.`,
      body: `
<h2>Larnaca és környéke autóval</h2>
<p>Larnaca kompakt város, könnyű benne vezetni: a repülőtér 5 km-re délnyugatra van a tengerparttól, az A3-as autópálya pedig a várostól északra halad el. A központban, a Finikoudes sétány és a Szent Lázár-templom környékén szűkek az utcák, és este megtelnek a parkolóhelyek, ezért érdemes a tengerpart menti önkormányzati parkolókat használni.</p>
<h2>Úti célok Larnaca környékén</h2>
<p>Ayia Napa és Protaras kb. 45 percnyire van keletre az A3-ason, Nicosia kb. 40 percnyire északra az A2-esen, Limassol kb. 50 percnyire nyugatra. Közelebb esik a Sós-tó és a Hala Sultan Tekke a repülőtéri út mentén, ahol novembertől márciusig flamingók telelnek, a csipkéiről híres Lefkara falu a dombok között, valamint Mazotos és Kiti strandjai délnyugaton.</p>`,
      faq: (o: St) => [
        { q: "Mennyibe kerül az autóbérlés Larnaca városában?", a: `Egyhetes bérlésnél napi kb. ${o.from} €-tól; keresésünkben ${o.count} autó szerepelt.${o.high ? ` Az árak ${IN[o.high.m]} a legmagasabbak (napi ${o.high.from} €-tól).` : ""}` },
        { q: "Larnaca repülőterén vagy a városban érdemesebb átvenni az autót?", a: "A repülőtéren nagyobb a választék, és nem kell taxival bemenni a városba; sok cég ráadásul ingyen kiszállítja az autót Larnaca szállodáiba. A keresőben érdemes mindkét átvételi helyre összehasonlítani a teljes árat." },
        { q: "Mennyi a menetidő Larnaca városából Ayia Napa, Limassol és Paphos felé?", a: "Ayia Napa kb. 45 perc, Nicosia 40 perc, Limassol 50 perc, Paphos pedig kb. 1 óra 40 perc, végig autópályán." },
      ],
    },
    paphos: {
      seoTitle: "Paphos autóbérlés: repülőtér, Coral Bay, árak",
      desc: (o: St) => `Paphos autóbérlés napi ${o.from} €-tól: ${o.count} autó, átvétel a repülőtéren vagy a városban, kiszállítás Coral Bay szállodáiba, kaució nélkül, automata váltóval.`,
      lead: (o: St) => `${o.count} bérautó Paphos környékén napi ${o.from} €-tól. Az autó átvehető a várostól 15 km-re lévő repülőtéren, vagy kérhető kiszállítás a szállodához Kato Paphos, Coral Bay vagy Peyia területén.`,
      body: `
<h2>Paphos és környéke autóval</h2>
<p>Paphos hosszan elnyúlik a part mentén: a kikötő és Kato Paphos a mozaikokkal és a Királysírokkal a tenger mellett fekszik, az óváros fent a dombon, a szállodák pedig észak felé, Coral Bay irányába húzódnak. Autóval sok taxiút megspórolható. Az A6-os autópálya a várostól keletre indul, és Limassol kb. 45 perc alatt elérhető rajta.</p>
<h2>Úti célok Paphos környékén</h2>
<p>Aphrodité sziklája 25 km-re keletre van a régi parti úton, Coral Bay 12 km-re északra, Polis és Latchi kb. 45 percnyire északra, a dombokon át. Az Akamas-félszigetre, az Avakas-szurdokhoz és a Lara-öbölhöz csak földút vezet, ezeken pedig bérautóval nem szabad közlekedni: az aszfalt végén érdemes leparkolni, vagy dzsiptúrára jelentkezni. A Paphos környéki dombok szőlőültetvényei és a Troodos-hegység egy órán belül elérhetők.</p>`,
      faq: (o: St) => [
        { q: "Mennyibe kerül az autóbérlés Paphos városában?", a: `Egyhetes bérlésnél napi kb. ${o.from} €-tól, keresésünkben ${o.count} autóval.${o.low ? ` A legolcsóbb hónap ${the(o.low.m)} (napi ${o.low.from} €-tól).` : ""}` },
        { q: "Elmehetek bérautóval az Akamas-félszigetre vagy a Kék-lagúnához?", a: "Csak az aszfaltozott út végéig. A bérleti feltételek tiltják a földutakat, köztük az Akamas-félszigetet, az Avakas-szurdokot, a Lara-öblöt és a Kék-lagúnát; az ott keletkezett károkra nem vonatkozik a biztosítás." },
        { q: "Milyen messze van Paphos városa és Coral Bay a repülőtértől?", a: "Paphos városa kb. 15 km-re, Coral Bay 25 km-re van tőle: autóval 20–30 perc." },
      ],
    },
    limassol: {
      seoTitle: "Limassol autóbérlés: árak, kiszállítás, tippek",
      desc: (o: St) => `Limassol autóbérlés napi ${o.from} €-tól: ${o.count} autó kiszállítással a szállodához vagy átvétellel az irodában, Larnaca és Paphos repülőtere között.`,
      lead: (o: St) => `${o.count} bérautó Limassol városában napi ${o.from} €-tól. A városnak nincs repülőtere, ezért a legtöbb cég a szállodához vagy a jachtkikötőhöz szállítja az autót.`,
      body: `
<h2>Limassol és környéke autóval</h2>
<p>Limassol a sziget legforgalmasabb városa, a tengerparti út és a központ csúcsidőben lassú. A szállodák 15 km hosszan sorakoznak a parton, így autóval kényelmes eljutni az óvárosba, a várhoz és a jachtkikötőhöz. Larnaca repülőtere kb. 50 percnyire van az A1-esen és az A5-ösön, Paphos repülőtere kb. 45 percnyire az A6-oson.</p>
<h2>Úti célok Limassol környékén</h2>
<p>Az ókori Kourion és az alatta fekvő strand 20 percnyire van nyugatra, a Troodos-hegység kevesebb mint egy órányira északra: Platres, Kakopetria és a festett templomok remek egynapos kirándulást kínálnak, és nyáron érezhetően hűvösebb van ott. Útba esnek Omodos és a Commandaria-vidék borosfalvai. Nicosia kb. 50 percnyire van az A1-esen.</p>`,
      faq: (o: St) => [
        { q: "Mennyibe kerül az autóbérlés Limassol városában?", a: `Egyhetes bérlésnél napi kb. ${o.from} €-tól; keresésünk ${o.count} autót talált.` },
        { q: "Melyik repülőtér van közelebb Limassol városához, Larnaca vagy Paphos?", a: "Nagyjából egyforma messze vannak: Paphos kb. 45, Larnaca 50 percnyire. Larnaca repülőterére több járat érkezik, és ott több a bérautó is; az autót a limassoli szállodához is kérheti." },
        { q: "Fel lehet jutni kis autóval Limassol felől a Troodos-hegységbe?", a: "Igen. A Platres, a Troodos tér és Kakopetria felé vezető utak aszfaltozottak és kanyargósak; bármilyen autó megfelel, de az emelkedőkön jól jön az erősebb motor." },
      ],
    },
    "ayia-napa": {
      seoTitle: "Ayia Napa autóbérlés: árak, kiszállítás szállodába",
      desc: (o: St) => `Ayia Napa autóbérlés napi ${o.from} €-tól: ${o.count} autó kiszállítással a szállodához vagy átvétellel Larnaca repülőterén, 45 percnyire.`,
      lead: (o: St) => `${o.count} bérautó Ayia Napa környékén napi ${o.from} €-tól, általában kiszállítással a szállodához. Larnaca repülőtere kb. 45 percnyire van az A3-ason.`,
      body: `
<h2>Ayia Napa és környéke autóval</h2>
<p>Ayia Napa kicsi, a kolostor körüli tér este tele van gyalogosokkal, ezért ilyenkor jobb az autót a szállodánál hagyni. A strandokhoz viszont megéri az autó: Nissi, Makronissos, Konnos és a Protaras felé eső öblök a part mentén szétszórva találhatók.</p>
<h2>Úti célok Ayia Napa környékén</h2>
<p>Cape Greko 15 percnyire van keletre, tengeri barlangokkal és kilátópontokkal, amelyekhez aszfaltozott út vezet; földútjain bérautóval nem szabad közlekedni. Protaras és a Fig Tree Bay 20 percnyire van, Larnaca 45 percnyire, Nicosia kb. egy órányira. Ha esti kimozdulást tervez, ne feledje, hogy gyakoriak a rendőrségi alkoholszondás ellenőrzések.</p>`,
      faq: (o: St) => [
        { q: "Mennyibe kerül az autóbérlés Ayia Napa városában?", a: `Egyhetes bérlésnél napi kb. ${o.from} €-tól, keresésünkben ${o.count} autóval. Sok cég ingyen kiszállítja az autót Ayia Napa szállodáiba.` },
        { q: "Be lehet járni bérautóval Cape Greko környékét?", a: "A kilátópontokhoz és a tengeri barlangokhoz vezető aszfaltozott utakon igen. A Cape Greko Nemzeti Park földútjait a bérleti feltételek tiltják." },
        { q: "Larnaca repülőterén vegyem át az autót, vagy kérjem a szállodához Ayia Napa városában?", a: "Ha már az első naptól szükség van autóra, érdemes a 45 percnyire lévő repülőtéren átvenni. Ha csak néhány napra kell, a szállodába kért kiszállítással csak ezekre a napokra kell fizetni." },
      ],
    },
    protaras: {
      seoTitle: "Protaras autóbérlés: árak, kiszállítás szállodába",
      desc: (o: St) => `Protaras autóbérlés napi ${o.from} €-tól: ${o.count} autó kiszállítással Protaras és Paralimni szállodáiba, vagy átvétellel Larnaca repülőterén.`,
      lead: (o: St) => `${o.count} bérautó Protaras környékén napi ${o.from} €-tól, kiszállítással Protaras, Pernera és Kapparis szállodáiba, vagy átvétellel Larnaca repülőterén, kb. 50 percnyire.`,
      body: `
<h2>Protaras és környéke autóval</h2>
<p>Protaras csendes, családias üdülőhely, amely Cape Greko után északra húzódik a part mentén; Paralimni kicsit beljebb fekszik. A szállodák és a strandok egyetlen hosszú út mentén sorakoznak, így könnyű közlekedni; nyáron csak a Fig Tree Bay környékén nehéz parkolni.</p>
<h2>Úti célok Protaras környékén</h2>
<p>A Konnos-öböl és Cape Greko kilátópontjai 10 percnyire vannak délre, Ayia Napa 20 percnyire. Protaras északi részéről a demarkációs vonalon túl látni Famagusta lezárt Varosha negyedét; a délen bérelt autóval nem szabad átmenni északra, ezért oda gyalog vagy szervezett túrával lehet eljutni. Larnaca kb. 50 percnyire, Nicosia kb. egy órányira van.</p>`,
      faq: (o: St) => [
        { q: "Mennyibe kerül az autóbérlés Protaras környékén?", a: `Egyhetes bérlésnél napi kb. ${o.from} €-tól; keresésünk ${o.count} autót talált.` },
        { q: "Eljuthatok bérautóval Protaras felől Famagusta városába?", a: "A délen, a Localrent oldalán bérelt autóval nem: a bérleti feltételek nem engedik az átlépést Észak-Ciprusra." },
        { q: "Megéri autót bérelni Protaras környékén?", a: "A szálloda melletti strandhoz nem. Cape Greko, Ayia Napa, Larnaca vagy a hegyek felé igen, és gyakran elég néhány napos bérlés kiszállítással a szállodához." },
      ],
    },
    nicosia: {
      seoTitle: "Nicosia autóbérlés: árak, parkolás, tippek",
      desc: (o: St) => `Nicosia autóbérlés napi ${o.from} €-tól: ${o.count} autó irodai átvétellel vagy kiszállítással, 40 percre Larnaca repülőterétől. Parkolás, óváros, kirándulások.`,
      lead: (o: St) => `${o.count} bérautó Nicosiában napi ${o.from} €-tól. A főváros a sziget belsejében fekszik, 40 percnyire Larnaca repülőterétől az A2-esen.`,
      body: `
<h2>Vezetés Nicosiában</h2>
<p>A velencei városfalakon belüli óvárost gyalog érdemes bejárni: hagyja az autót a falak mentén lévő parkolók egyikében, és onnan sétáljon be. A Ledra utca a város északi részébe vezető gyalogos átkelőhöz visz. A falakon kívül Nicosia szétterülő, modern város körgyűrűkkel és erős csúcsidei forgalommal. Nyáron itt a legmelegebb a szigeten, ezért átvételkor ellenőrizze, hogy működik-e a légkondicionáló.</p>
<h2>Úti célok Nicosia környékén</h2>
<p>Minden autópálya innen indul: Larnaca 40 percnyire, Limassol 50 percnyire, Ayia Napa kb. egy órányira van. A Troodos-hegység (Kakopetria falu és a Solea-völgy festett templomai) kb. egy órányira van nyugatra, a Machairas-kolostor kb. 45 percnyire délnyugatra.</p>`,
      faq: (o: St) => [
        { q: "Mennyibe kerül az autóbérlés Nicosiában?", a: `Egyhetes bérlésnél napi kb. ${o.from} €-tól, keresésünkben ${o.count} autóval.` },
        { q: "Hol lehet parkolni Nicosia óvárosában?", a: "A velencei városfalak mentén lévő parkolókban; a falakon belül szűkek az utcák, és sok közülük sétálóutca." },
        { q: "Átmehetek bérautóval Észak-Nicosiába?", a: "Nem: a Localrent bérleti feltételei nem engedik, hogy az autót Észak-Ciprusra vigyék. Helyette a Ledra utcánál gyalog lehet átkelni." },
      ],
    },
  } as Record<string, { seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  airport: {
    "larnaca-airport": {
      name: "Larnaca repülőtér",
      seoTitle: "Autóbérlés a Larnaca repülőtéren (LCA): árak",
      desc: (o: St) => `Autóbérlés a Larnaca repülőtéren (LCA) napi ${o.from} €-tól: ${o.count} autó helyi cégektől, átadás az érkezési csarnokban, kaució nélkül, automata váltóval.`,
      lead: (o: St) => `${o.count} autó a Larnaca nemzetközi repülőtéren (LCA) napi ${o.from} €-tól. A legtöbb helyi cég az érkezési csarnokban vár, vagy a terminál parkolói melletti irodájában.`,
      body: `
<h2>Autóátvétel a Larnaca repülőtéren</h2>
<p>Larnaca a sziget fő repülőtere, 5 km-re Larnaca városától. A helyi cégek vagy névtáblával várják az ügyfelet az érkezési csarnokban, vagy a terminál parkolói közelében van irodájuk; hogy melyik, az a foglalási voucherben szerepel. Készítse elő a jogosítványát, az útlevelét és az ajánlatban megadott fizetési kártyát, és indulás előtt az ügyintézővel együtt nézze át, nincs-e karcolás az autón.</p>
<h2>Indulás a repülőtérről</h2>
<p>A kivezető út az A3-as autópályára csatlakozik: Ayia Napa és Protaras kb. 45–50 percnyire van keletre, Limassol 50 percnyire nyugatra, Nicosia 40 percnyire északra az A2-esen, Paphos kb. 1 óra 40 percnyire. Larnaca városa 10 percnyire van.</p>`,
      faq: (o: St) => [
        { q: "Mennyibe kerül az autóbérlés a Larnaca repülőtéren?", a: `Egyhetes bérlésnél napi kb. ${o.from} €-tól; keresésünkben ${o.count} autó volt elérhető a repülőtéren.` },
        { q: "Hol találkozom az autókölcsönzővel a Larnaca repülőtéren?", a: "Vagy az érkezési csarnokban, ahol az ügyintéző névtáblával vár, vagy a cég irodájában a terminál parkolói közelében. A foglalás után kapott voucherben szerepel, melyik, és a cég telefonszáma is." },
        { q: "Leadhatom az autót a Paphos repülőtéren?", a: "Egyes cégek felár ellenében engedélyezik az egyirányú bérlést a két repülőtér között; adjon meg eltérő leadási helyet a keresőben, és látni fogja, mely autóknál lehetséges." },
      ],
    },
    "paphos-airport": {
      name: "Paphos repülőtér",
      seoTitle: "Autóbérlés a Paphos repülőtéren (PFO): árak",
      desc: (o: St) => `Autóbérlés a Paphos repülőtéren (PFO) napi ${o.from} €-tól: ${o.count} autó helyi cégektől, átvétel az érkezési csarnokban, kaució nélkül, automata váltóval.`,
      lead: (o: St) => `${o.count} autó a Paphos nemzetközi repülőtéren (PFO) napi ${o.from} €-tól, átvétel az érkezési csarnokban, 15 km-re Paphos városától.`,
      body: `
<h2>Autóátvétel a Paphos repülőtéren</h2>
<p>Paphos repülőtere kicsi, az autókölcsönzők ügyintézői az érkezési csarnokban vagy a kijárat melletti pultjuknál várnak; hogy melyik, az a voucherben szerepel. A charterjáratok gyakran késve érkeznek, ezért foglaláskor adja meg a járatszámot, hogy az ügyintéző megvárja, ha késik a gép.</p>
<h2>Indulás a repülőtérről</h2>
<p>Paphos városa kb. 20 percnyire van, Coral Bay és Peyia 30 percnyire, Polis és Latchi kb. egy órányira. Limassol 45 percnyire van keletre az A6-oson, Larnaca kb. 1 óra 40 percnyire, a Troodos-hegység nagyjából 1 óra 15 percnyire.</p>`,
      faq: (o: St) => [
        { q: "Mennyibe kerül az autóbérlés a Paphos repülőtéren?", a: `Egyhetes bérlésnél napi kb. ${o.from} €-tól; keresésünkben ${o.count} autó volt elérhető a repülőtéren.` },
        { q: "Mi történik, ha késve érkezik a gépem a Paphos repülőtérre?", a: "Adja meg a járatszámot a foglalásban. Az ügyintézők figyelik az érkezéseket, és ha nagyon későn szállna le, a voucheren megtalálja a cég telefonszámát." },
        { q: "Milyen messze van Coral Bay és Polis a Paphos repülőtértől?", a: "Coral Bay kb. 30 percnyire, Polis és Latchi egy órányira van." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  landing: {
    "no-deposit": {
      name: "Autóbérlés kaució nélkül",
      seoTitle: "Autóbérlés kaució nélkül Cipruson: árak",
      desc: (o: St) => `Autóbérlés kaució nélkül Cipruson: ${o.count} autó közül ${o.noDeposit} kaució nélkül bérelhető. Árak, tudnivalók és hogyan működik a biztosítás.`,
      lead: (o: St) => `Cipruson a bérautók ${o.noDeposit}-ához egyáltalán nem kell kaució. Az alábbi kereső csak ezeket az autókat mutatja.`,
      body: `
<h2>Hogyan működik a kaució nélküli bérlés</h2>
<p>Általában az autókölcsönző átvételkor zárolja a kaució összegét a kártyáján, és akkor oldja fel, amikor az autó sérülésmentesen visszakerül hozzá. Kaució nélküli ajánlatnál semmit sem zárolnak, ami jól jön, ha betéti kártyával utazik, vagy alacsony a kártyalimitje. A cég a díjban foglalt biztosítással fedezi a kockázatát, ezért ezeknek az autóknak a napi díja általában valamivel magasabb.</p>
<h2>Mire figyeljünk</h2>
<p>Olvassa el, mit fedez a biztosítás: Cipruson az alapbiztosítás nem terjed ki a kerekekre, az autó aljára, a szélvédőre és az utastérre, a földutak pedig teljesen tiltottak. Az autót ugyanazzal a tankszinttel adja vissza, és átvételkor és leadáskor is készítsen fotókat.</p>`,
      faq: (o: St) => [
        { q: "Lehet autót bérelni Cipruson kaució nélkül?", a: `Igen: a keresésünkben szereplő ${o.count} autó ${o.noDeposit}-ához egyáltalán nem kell kaució.` },
        { q: "Miért nulla a kaució egyes ajánlatoknál, másoknál pedig nem?", a: "Azok a cégek, amelyek eltekintenek a kauciótól, a kockázatot a biztosításba és az árba építik be. Mások hitelkártyán zárolt kauciót kérnek, amelyet a bérlés után feloldanak." },
      ],
    },
    "no-credit-card": {
      name: "Autóbérlés hitelkártya nélkül",
      seoTitle: "Autóbérlés hitelkártya nélkül Cipruson",
      desc: (o: St) => `Autóbérlés Cipruson hitelkártya nélkül: ${o.count} autó közül ${o.noCard} betéti kártyával vagy készpénzes kaucióval is bérelhető. Árak, mit vigyünk.`,
      lead: (o: St) => `Cipruson a bérautók ${o.noCard}-a hitelkártya nélkül is átvehető. Az alábbi kereső csak ezeket az autókat mutatja.`,
      body: `
<h2>Bérlés hitelkártya nélkül</h2>
<p>Sok nemzetközi autókölcsönző-lánc ragaszkodik a fő sofőr nevére szóló, dombornyomott hitelkártyához. A helyi ciprusi cégek gyakran rugalmasabbak: az ajánlatban látható, hogy elfogadnak-e betéti kártyát, vagy készpénzben is átveszik-e a kauciót. Bármelyik módot választja, a kártyának vagy a készpénznek a fő sofőrhöz kell tartoznia, és csak fizikai kártya fogadható el.</p>
<h2>Mit vigyünk magunkkal</h2>
<p>Latin betűs jogosítványt, útlevelet vagy személyi igazolványt, valamint az ajánlatban megadott kaucióhoz szükséges kártyát vagy készpénzt. Ha az ajánlatban „kaució nélkül” szerepel, átvételkor csak a bérleti díj fennmaradó részét kell kifizetni.</p>`,
      faq: (o: St) => [
        { q: "Lehet Cipruson betéti kártyával autót bérelni?", a: `Gyakran igen: a keresésünkben szereplő ${o.count} autó ${o.noCard}-ához nem kell hitelkártya. Az ajánlatban látható, hogy elfogadnak-e betéti kártyát vagy készpénzes kauciót.` },
        { q: "A saját nevemre kell szólnia a kártyának?", a: "Igen, a fő sofőr nevére, és fizikai kártyának kell lennie: a telefonban tárolt digitális kártyákat nem fogadják el." },
      ],
    },
    automatic: {
      name: "Automata váltós autóbérlés",
      seoTitle: "Automata váltós autóbérlés Cipruson: árak",
      desc: (o: St) => `Automata váltós autóbérlés Cipruson: ${o.count} autó közül ${o.automatic} automata, a kis városi autóktól a SUV-okig. Miért segít a bal oldali közlekedésben.`,
      lead: (o: St) => `Cipruson a bérautók ${o.automatic}-a automata váltós. Az alábbi kereső csak automata autókat mutat.`,
      body: `
<h2>Miért érdemes automatát választani Cipruson</h2>
<p>Cipruson bal oldali a közlekedés, a bérautók jobbkormányosak. Aki a jobb oldali közlekedéshez szokott, annak az automata váltó leveszi a válláról a legnehezebb részt, a bal kézzel való sebességváltást, így a balra tartásra és az óramutató járásával megegyező irányú körforgalmakra koncentrálhat. A Troodos-hegység és a Paphos környéki dombok útjain ráadásul gyakran kell emelkedőn elindulni.</p>
<h2>Foglalási tippek</h2>
<p>Cipruson az automata autók vannak többségben, de nyáron a legolcsóbb kis autók fogynak el először. Ellenőrizze a váltó típusát az ajánlatban: az alábbi kereső már csak automata autókat mutat.</p>`,
      faq: (o: St) => [
        { q: "Gyakoriak az automata váltós bérautók Cipruson?", a: `Igen: a keresésünkben szereplő ${o.count} autó ${o.automatic}-a automata.` },
        { q: "Nehéz a bal oldali közlekedés?", a: "Az első óra odafigyelést igényel, főleg a körforgalmakban, ahol az óramutató járásával megegyező irányban kell haladni. Automata váltóval és egy rövid, városon kívüli első úttal könnyebb." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  guide: {
    "driving-in-cyprus": {
      name: "Vezetés Cipruson",
      seoTitle: "Vezetés Cipruson: szabályok, utak, tippek",
      desc: "Vezetés Cipruson: bal oldali közlekedés, sebességhatárok, körforgalmak, parkolás, tankolás, a bérautóval tiltott utak és a teendők baleset után.",
      lead: "Cipruson könnyű vezetni, ha az ember megszokta a bal oldali közlekedést. Íme a szabályok, az utak és a bérleti feltételek, amelyekre figyelni kell.",
      body: `
<h2>Bal oldali közlekedés</h2>
<p>Cipruson bal oldali a közlekedés, az autók jobbkormányosak. A körforgalmakban az óramutató járásával megegyező irányban kell haladni; a körforgalomban már bent lévő járműveknek van elsőbbségük. Az autópályán a bal sáv a haladósáv, a jobb sáv az előzésre szolgál.</p>
<h2>Sebességhatárok és ellenőrzések</h2>
<p>A sebességhatár autópályán 100 km/h (a minimum 65 km/h), egyéb utakon 80 km/h, lakott területen 50 km/h, ha a táblák mást nem jeleznek. Gyakoriak a fix és mobil traffipaxok, valamint a rendőrségi ellenőrzések alkoholra, biztonsági övre és telefonhasználatra.</p>
<h2>Utak</h2>
<p>Autópálya köti össze a következő városokat: Paphos, Limassol, Nicosia, Larnaca és Ayia Napa. A Troodos hegyi útjai aszfaltozottak, de keskenyek és kanyargósak. Bérautóval csak aszfaltozott úton szabad közlekedni: az Akamas-félsziget, az Avakas-szurdok, a Lara-öböl, a Kék-lagúna, az Adonisz-fürdő és a Cape Greko park földútjai tiltottak, és az ott keletkezett károkra nem vonatkozik a biztosítás.</p>
<h2>Parkolás és tankolás</h2>
<p>A városközpontokban az önkormányzati parkolókat érdemes használni; a járdaszegély melletti sárga vonal parkolási tilalmat jelent. Sok benzinkút éjszaka és vasárnap kártyás és készpénzes automatákkal működik.</p>
<h2>Baleset után</h2>
<p>Azonnal hívja fel az autókölcsönzőt, és kérjen rendőrségi jegyzőkönyvet: enélkül a biztosítás nem érvényes. A rendőrség kiérkezése előtt ne mozdítsa el az autót, kivéve, ha veszélyesen akadályozza a forgalmat.</p>`,
      faq: [
        { q: "Nehéz Cipruson vezetni?", a: "Nem, ha az ember megszokta a bal oldali közlekedést. Az autópályák jók, a táblák görög és angol nyelvűek, az első napokat pedig megkönnyíti egy automata váltós autó." },
        { q: "Mik a sebességhatárok Cipruson?", a: "Autópályán 100 km/h (minimum 65 km/h), egyéb utakon 80 km/h, lakott területen 50 km/h, ha a táblák mást nem jeleznek." },
        { q: "Lehet bérautóval földúton közlekedni Cipruson?", a: "Nem. A bérleti feltételek csak aszfaltozott utat engednek meg, és név szerint említik az Akamas-félszigetet, az Avakas-szurdokot, a Lara-öblöt, a Kék-lagúnát, az Adonisz-fürdőt és a Cape Greko földútjait." },
      ],
    },
    "north-cyprus": {
      name: "Bérautó és Észak-Ciprus",
      seoTitle: "Át lehet menni bérautóval Észak-Ciprusra?",
      desc: "Át lehet menni a Ciprusi Köztársaságban bérelt autóval Észak-Ciprusra? Mit mondanak a bérleti feltételek, hol lehet gyalog átkelni, hogyan juthat el északra.",
      lead: "A Ciprusi Köztársaságban a Localrent oldalán bérelt autókkal nem szabad Észak-Ciprusra menni. Így látogathat el mégis északra.",
      body: `
<h2>Mit mondanak a bérleti feltételek</h2>
<p>A Localrent ciprusi bérleti feltételei nem engedik, hogy az autóval átmenjenek Észak-Ciprusra, és a biztosítás sem terjed ki rá. Aki mégis átmegy, baj esetén az autó teljes értékéért maga felel.</p>
<h2>Hogyan látogathat el északra</h2>
<p>Nicosiában parkoljon a falakon kívül, és a Ledra utcai átkelőnél gyalog menjen át az óváros északi részébe; vigye magával az útlevelét vagy a személyi igazolványát. Kyrenia, Bellapais vagy Famagusta felé csatlakozzon egy egynapos túrához, vagy üljön taxiba az átkelő északi oldalán. Ha több napot tölt északon, béreljen ott külön autót.</p>
<h2>Vissza délen</h2>
<p>A bérautót ott veheti fel, ahol leparkolta. Az északon vásárolt árukra korlátozások vonatkoznak, amikor visszahozza őket a vonalon át.</p>`,
      faq: [
        { q: "Átmehetek Larnaca vagy Paphos felől bérautóval Észak-Ciprusra?", a: "A Localrent oldalán foglalt autóval nem: a bérleti feltételek tiltják, és ott a biztosítás sem fedezné az autót." },
        { q: "Hogyan juthatok el autó nélkül Kyrenia vagy Famagusta városába?", a: "Nicosiában a Ledra utcánál gyalog kell átkelni, majd az északi oldalon taxiba vagy buszra szállni, vagy csatlakozni egy egynapos, busszal átkelő túrához." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: S; lead: S; body: S; faq: QA[] }>,

  /** Methodology: how the car numbers are made. Facts only from scripts/rental/README.md and src/lib/rental.ts. */
  method: {
    name: "Hogyan készülnek az autóbérlési adatok",
    seoTitle: "Autóbérlés Cipruson: így számoljuk az autókat és az árakat",
    desc: (m: Mt) => `Így készülnek a ciprusi autóbérlési adatok: Localrent-keresés (${m.date}) ${m.n} városban és 2 repülőtéren, mit jelentenek az arányok, mit hagyunk ki.`,
    lead: (m: Mt) => `Az oldalakon szereplő minden autós adat egyetlen Localrent-keresésből származik (${m.date}): ${m.n} város és 2 repülőtér, ${m.days} napos bérlés (átvétel: ${m.pickup}). Az alábbiakban leírjuk, hogyan számolunk.`,
    /** HTML fragment. Keep the tags and links; translate the text. */
    body: (m: Mt) => `
<h2>Honnan származnak a számok</h2>
<p>A Localrent helyi ciprusi autókölcsönzők autóit listázza. A keresési eredményeket a Localrent hivatalos adatcsatlakozóján keresztül gyűjtjük; az aktuális számok gyűjtésének dátuma: ${m.date}</p>
<ul>
<li><strong>Városok.</strong> ${m.n} város mindegyikére (${m.towns}) ${m.days} napos keresést futtatunk (átvétel: ${m.pickup}), körülbelül hat héttel az adatgyűjtés után. Larnaca (LCA) és Paphos (PFO) repülőterére külön keresünk, repülőtéri átvétellel.</li>
<li><strong>Számlálás.</strong> Megszámoljuk a keresés által visszaadott összes ajánlatot, és a kereső saját szűrőivel azt is, hány nem kér kauciót, hány nem kér hitelkártyát, hány automata váltós, hány kínál ingyenes lemondást vagy kiszállítást a városon belül, és hány tartozik az egyes autókategóriákba.</li>
<li><strong>A legolcsóbb autók.</strong> Az autókártyák az egyes városok legolcsóbb ajánlatait mutatják, modellenként egy kártyát.</li>
<li><strong>Jellemző árak, kauciók és az autók kora.</strong> A kereső meg tudja számolni, hány ajánlat van egy adott ár vagy kaució alatt, illetve egy adott évjárattól kezdve. Rögzített lépésekben számolunk (napi 15 €, 20 €, 25 € … 150 €; kaució 0 és 2000 € között; évjárat 2015-től), az árat pedig euróra pontosan leszűkítjük, így a medián és az ajánlatok középső fele minden városra és repülőtérre pontos. Az egész szigetre az összes városi számlálásból együtt olvassuk ki őket, a két legközelebbi lépés között. Ugyanígy járunk el az augusztus 15-étől kezdődő egy hétre, valamint külön az automata és a kézi váltós autókra.</li>
<li><strong>Havi árak.</strong> Városonként további tizenkét keresés, mindegyik ${m.days} napos bérlésre a hónap 15-étől. Egy hónapnál gondolatjel áll, ha a keresés a város szokásos ajánlatszámának kevesebb mint negyedét adta vissza: a távoli dátumokat kevés autókölcsönző nyitja meg, és a legolcsóbb áruk nem jellemző.</li>
</ul>
<h2>Az egész szigetre vonatkozó számok</h2>
<p>Az egész Ciprusra vonatkozó arányok az összes városi ajánlatot együtt számolják (${m.offers} ajánlat). A sziget autószáma a legnagyobb egyetlen városi keresés eredménye (${m.count}), nem az összeg: sok autókölcsönző az egész szigeten szállít, így ugyanaz az autó több városnál is megjelenik.</p>
<h2>Mit jelentenek az arányok</h2>
<ul>
<li><strong>Kaució nélkül:</strong> az autókölcsönző az átvételkor nem zárol kauciót. Foglaláskor az ár 15–20%-át ekkor is online kell kifizetni.</li>
<li><strong>Hitelkártya nélkül:</strong> az autókölcsönző nem kér hitelkártyát; az ajánlatban látható, hogyan fizethető ki az esetleges kaució.</li>
<li><strong>Ingyenes lemondás:</strong> az ajánlat a keresőben ingyenes lemondással van megjelölve; a határidő az ajánlatban szerepel.</li>
<li><strong>Automata:</strong> automata sebességváltó.</li>
</ul>
<h2>Amit kihagyunk</h2>
<p>Nem értékeljük az autókölcsönzőket, és nem teszünk közzé véleményeket. A kauciókat nem átlagoljuk: néhány nagyon magas kaució torzítaná az átlagot, ezért azt adjuk meg, mekkora összegen belül marad az autók fele. A korhatárok és az önrész autónként eltérnek; minden ajánlat a sajátját mutatja. Az árak naponta változnak; az egyes oldalakon lévő kereső a mai árakat mutatja.</p>
<h2>Ki fizeti ezt az oldalt</h2>
<p>A Localrent jutalékot fizet ennek az oldalnak az itteni keresőn keresztül létrejött foglalások után. A jutalék nem változtat a számokon, amelyek közvetlenül a keresésből származnak.</p>
<h2>Adatok</h2>
<p>A városonkénti számok táblázatként is elérhetők: <a href="${m.csv}">cyprus-car-rental.csv</a> (UTF-8, városonként és repülőterenként egy sor, a jellemző árakkal, a kauciókkal és az autók korával).</p>`,
    faq: (m: Mt) => [
      { q: "Mennyire frissek az autóbérlési adatok?", a: `Egy Localrent-keresésből származnak (${m.date}). Az árak naponta változnak; az egyes oldalakon lévő kereső a mai árakat és autókat mutatja.` },
      { q: "Miért kevesebb Ciprus autószáma, mint a városoké összesen?", a: `Minden város külön keresés, és sok autókölcsönző az egész szigeten szállít, így ugyanaz az autó több városnál is megjelenik. Ciprusra a legnagyobb városi keresést mutatjuk (${m.count} autó); az arányok az összes városi ajánlatot (${m.offers}) együtt számolják.` },
      { q: "Értékelik az autókölcsönzőket, vagy közzétesznek róluk véleményeket?", a: "Nem. Csak a keresésből származó darabszámokat és a bérleti feltételeket tesszük közzé. Minden ajánlat az autókölcsönző saját kaució-, biztosítási és lemondási szabályait mutatja." },
    ],
  },
} satisfies RentDict;
