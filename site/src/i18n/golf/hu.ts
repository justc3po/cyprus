// Golf, Hungarian. Same keys and signatures as en.ts. Tone follows ../waterparks/hu.ts: formal or impersonal («Ön»,
// «érdemes»); town, village and club names never take a suffix, it goes on the word next to them («a Vikla pályáján»).
// Terms: handicap (handicaphatár, handicapigazolás), green fee, tee time explained as «kezdési idő», «golfautó» for a
// buggy, trolley, driving range, pro shop, «ütőállás» for a bay, «elütőhely» for a tee, «kör» for a round, «golfóra» for
// a lesson, «ütőszett» for a set of clubs. A noun after a number stays singular; prices are written «80 €».
import type { GolfDict, QA, S } from "./en";

export const golfHu = {
  nav: "Golf",
  /** /golf/: the courses, places to play without a handicap, two tables, general questions */
  index: {
    h1: "Golf Cipruson",
    seoTitle: "Golf Cipruson: pályák, green fee és handicapszabályok",
    desc: "Golf Cipruson: hat 18 lyukú pálya és négy hely, ahol handicap nélkül is játszhat. 2027-es green fee, handicaphatárok, öltözék, ütőbérlés és foglalás.",
    lead: "Hat 18 lyukú pálya, a legtöbb Paphos közelében, és négy hely, ahol handicap és saját ütő nélkül is üthet néhány labdát. Mindegyikről megtudja, mennyibe kerül, kit engednek a pályára, mit vegyen fel, és hogyan foglaljon.",
    groups: { course: "18 lyukú pályák", practice: "Handicap nélkül" },
    practiceP: "Egy driving range, vagyis gyakorlópálya az elütésekhez, egy rövid, par 3-as pálya és két beltéri szimulátor. Itt senki sem kér igazolást, és könnyen kiderül, tetszik-e Önnek a golf, mielőtt egy teljes körért fizetne.",
    /** the card that leads to /golf/how-to-play/ */
    needH: "Mi kell a játékhoz",
    needP: "Röviden, egy 18 lyukú pályára. A részletes útmutatóban az is benne van, mit csomagoljon, és mivel kezdje, ha még sosem volt golfütő a kezében.",
    need: [
      "Handicap: a legszigorúbb pályákon férfiaknak legfeljebb 28, nőknek legfeljebb 36, és egy igazolás, amelyet meg tud mutatni.",
      "Előre lefoglalt kezdési idő, golfos szóval tee time: online, e-mailben vagy telefonon.",
      "Galléros felső, szabott rövid- vagy hosszúnadrág, puha stoplis golfcipő. Farmerban és futballszerelésben nem lehet játszani.",
      "Ütők: minden pályán bérelhetők, körönként 10–60 €-ért.",
      "A nagy pályákon 18 lyuk 80–250 €, a Vikla pályáján 50 €.",
    ],
    needCta: "A részletes útmutató",
    tableH: "A golfpályák összehasonlítva",
    /** y: the year of the prices */
    tableNote: (y: S) => `A klubok saját díjai egy látogatónak 18 lyukra (${y}), a legolcsóbb szezontól a legdrágábbig. A kötőjel azt jelenti, hogy a klub nem teszi közzé az adatot. A névre kattintva megnyílik a hely oldala.`,
    cols: { club: "Pálya", fee: "18 lyuk", hcp: "Handicaphatár", cert: "Igazolás", buggy: "Golfautó", clubs: "Ütőbérlés", place: "Hol", par: "Par és hossz" },
    table2H: "Hol lehet handicap nélkül játszani",
    table2Note: "Ezeken a helyeken nem kérnek handicapigazolást. Az ár a legalacsonyabb, amelyet találtunk, mellette az áll, mit kap érte.",
    cols2: { club: "Hely", what: "Mi ez", from: "Legkisebb ár", clubs: "Ütők", place: "Hol" },
    howH: "Hogyan készülnek ezek az oldalak",
    how: [
      "Ezeken a pályákon nem játszottunk a portál nevében, és nem is értékeljük őket. Minden oldal összegyűjti a klub saját szabályait és árlistáit, a turisztikai minisztérium golfkiadványát, valamint a golfutakat árusító irodák dátummal ellátott árlistáit. Minden forrás fel van sorolva az oldal alján.",
      "Ahol a források eltérnek, például a Secret Valley handicaphatáránál, az oldal mindkét választ megadja, és azt tanácsolja, hogy kérdezze meg a klubot.",
      "A lista a Ciprusi Köztársaság által ellenőrzött területekre vonatkozik. A golfutakat árusító irodáknál ugyanaz a kör olcsóbb, mint a klubok saját díjszabása szerint, ezért foglalás előtt érdemes összehasonlítani az árakat.",
      "A fotók az Instagramon maradnak. A bejegyzések csak akkor jelennek meg az oldalon, ha megnyomja a „Instagram-posztok megtekintése” gombot; addig az oldal semmit sem tölt be az Instagramról.",
    ],
    faqH: "Golf Cipruson: kérdések",
    faq: [
      { q: "Hány golfpálya van Cipruson?", a: "A Köztársaság által ellenőrzött területeken hat 18 lyukú pálya van: az Aphrodite Hills, az Eléa, a Minthis és a Secret Valley Paphos közelében, a Limassol Greens Limassol városában, és a kisebb Vikla a Limassol fölötti dombokon. Van még egy 9 lyukú, par 3-as pálya is, a Marios Golf Park Chloraka településen." },
      { q: "Mennyibe kerül egy kör golf?", a: "2027-ben egy látogató 80–120 €-t fizet a Secret Valley, 105–160 €-t a Minthis, 130–160 €-t az Eléa, 115–185 €-t a Limassol Greens és 148–250 €-t az Aphrodite Hills pályáján. Az utóbbi kettőnél egy ülés a golfautóban is benne van az árban. A Vikla pályáján egy kör 2026-ban 50 €-ba került." },
      { q: "Játszhatok golfot Cipruson handicap nélkül?", a: "A Vikla pályáján igen, bármikor. A Minthis 11:30-tól igazolás nélkül is enged foglalni. A többi pályán van handicaphatár, ez általában 28 és 45 között van. A driving range-ek, az Aphrodite Hills akadémiai pályája, a Marios Golf Park és a szimulátorok mindenki előtt nyitva állnak." },
      { q: "Mikor a legjobb golfozni Cipruson?", a: "A pályák egész évben nyitva vannak. Márciustól májusig, valamint októberben és novemberben a legkellemesebb a játék, és ilyenkor a legdrágább is. Decembertől február közepéig enyhe az idő, és alacsonyabbak az árak: a Secret Valley pályáján például 120 € helyett 80 €. Júliusban és augusztusban a legkorábbi kezdési időt vagy az esti díjszabást válassza." },
      { q: "Van golfpálya Ayia Napa vagy Protaras közelében?", a: "Nincs, a sziget keleti részén nincs látogatók előtt nyitott pálya. A legközelebbi hely egy beltéri szimulátor Aradippou településen, Larnaca mellett. A legközelebbi 18 lyukú pályák, ahol látogatók is játszhatnak, a limassoli körzetben vannak: a Vikla és a Limassol Greens." },
      { q: "Játszhatnak látogatók a brit támaszpontokon?", a: "A Joint Services Golf Club Dhekelia a támaszponton belül van, és a nagyközönség előtt nem nyitott. Episkopi támaszpontján, a Happy Valley völgyben is van egy pálya. A látogatókra vonatkozó érvényes szabályokat nem találtunk, ezért indulás előtt kérdezze meg a klubot." },
    ] as QA[],
  },
  /** /golf/how-to-play/ */
  guide: {
    crumb: "Mi kell a golfhoz",
    h1: "Mi kell a golfozáshoz Cipruson",
    seoTitle: "Golfozás Cipruson: handicap, öltözék és foglalás",
    desc: "Mi kell a golfozáshoz Cipruson: handicapigazolás, tee time, öltözék, ütők és golfautó, árak és lemondás. Külön tervvel azoknak, akik most kezdik.",
    lead: "Egy 18 lyukú körhöz handicap, lefoglalt kezdési idő, megfelelő ruha és ütők kellenek, sajátok vagy béreltek. Ha még sosem játszott, ezek egyikére sincs szüksége: kezdje egy driving range-en, vagyis gyakorlópályán, vagy egy golfórával. Itt minden lépést sorra veszünk, a ciprusi klubok szabályaival.",
    steps: [
      { h: "1. Nézze meg a handicapjét", p: [
        "A handicap egy szám, amely megmutatja, milyen jól játszik valaki: minél kisebb, annál jobban. A klubok azért kérik, hogy a pályán ne akadjon meg a játék. Cipruson a szokásos felső határ férfiaknak 28, nőknek 36 az Aphrodite Hills és az Eléa pályáján, mindenkinek 36 a Minthis pályáján, férfiaknak 36, nőknek 45 a Limassol Greens pályáján. A Vikla nem szab határt. A Secret Valley esetében a források eltérnek, ezért kérdezze meg a klubot.",
        "Vigyen magával igazolást a saját klubjától vagy a szövetségtől, papíron vagy az alkalmazásukban. A Minthis mindenkitől érvényes igazolást kér, aki 11:30 előtt játszik. Az Aphrodite Hills és az Eléa pályáján ez csak ajánlott, nem kötelező, de a pálya személyzete előrébb lévő elütőhelyekre küldheti a lassú csoportot, vagy visszatérítés nélkül távozásra kérheti.",
      ] },
      { h: "2. Foglaljon kezdési időt", p: [
        "A pályára nem lehet csak úgy besétálni: előre le kell foglalni a kezdési időt, golfos szóval a tee time-ot. A csoportok 9 percenként indulnak, legfeljebb négy játékossal, és egy pároshoz egy másik párost is beoszthatnak. Foglalni a klub oldalán, e-mailben vagy telefonon lehet. Tavasszal, októberben és novemberben jó előre tegye meg, máskor néhány nap is elég.",
        "Legyen kéznél minden játékos neve és handicapje, és az, hogy mit szeretne bérelni: ütőket, golfautót (angolul buggy) vagy trolleyt, vagyis húzható táskakocsit. A bérelt ütőket és a golfautót a kezdési idővel együtt foglalja le, mert csak korlátozott számban vannak.",
      ] },
      { h: "3. Öltözzön a pályához", p: [
        "Minden nagy pályának vannak öltözködési szabályai, és ha nem tartja be őket, előfordulhat, hogy nem engedik játszani. Vegyen fel galléros, ujjas felsőt; nők ujjatlant is viselhetnek, ha van gallérja. A rövidnadrág, a hosszúnadrág és a szoknya legyen szabott, a rövidnadrág érjen nagyjából térdig. Farmer, melegítő, futballmez, strandruha és szandál nem megengedett.",
        "Golfcipőt vegyen fel, puha stoplival vagy stopli nélkül. A fémstopli tilos. A Minthis a tiszta sportcipőt is elfogadja, az Eléa nem. Driving range-en vagy golfórán általában megfelel a hétköznapi, kényelmes ruha és a sportcipő.",
      ] },
      { h: "4. Ütők, labdák és golfautó", p: [
        "Minden játékosnak saját táska és saját ütők kellenek: az Aphrodite Hills, a Minthis és a Limassol Greens pályáján nem lehet egy szetten osztozni. Egy bérelt szett a nagy pályákon körönként 40–60 €, a Vikla pályáján 10 €. Labdát és tee-t, vagyis a labda alá szúrható kis pöcköt a pro shopban, a klub üzletében vehet. Vegyen többet, mint amennyire szerinte szüksége lesz.",
        "Az Aphrodite Hills pályáján, ahol a golfautó kötelező, és a Limassol Greens pályáján egy ülés benne van az árban. Máshol egy kétszemélyes golfautó nagyjából 45–50 €, a Vikla pályáján 30 €, és gyalog is játszhat, trolleyval, 5–20 €-ért. A golfautót csak az vezetheti, aki betöltötte a 18. életévét; a Minthis jogosítványt is kér.",
      ] },
      { h: "5. Számoljon a költségekkel", p: [
        "Egy kör díját green fee-nek hívják. A szezontól függ: márciustól májusig és szeptember közepétől novemberig drága, télen és nyáron olcsóbb. 2027-ben a nagy pályákon 18 lyuk 80 és 250 € között van.",
        "Ha kevesebbet szeretne fizetni, játsszon csak kilenc lyukat, vagy kezdjen későn: erre szól a twilight-díj, gyakran 14:00-tól. A juniorok a felnőttdíj nagyjából 30%-át–kétharmadát fizetik. Egyes klubok előre kérik a teljes összeget: a Minthis klubnál 14 nappal a kör előtt kell kifizetni.",
      ] },
      { h: "6. Nézze meg a lemondási feltételeket", p: [
        "Klubonként nagyon eltérnek. Az Eléa visszatéríti a pénzt, ha legalább 4 nappal a kör előtt lemondja. A Minthis klubnál ez 14 nap, vagy 48 óra, ha kevesebb mint két héttel előre foglalt. Az Aphrodite Hills és a Limassol Greens 30 napot kér, egy hónapon belüli foglalásnál 7 napot, egy héten belülinél 24 órát. Ha nem jelenik meg, számítson arra, hogy a teljes árat ki kell fizetnie.",
        "Ha a pálya az időjárás miatt zárva van, a klubok általában nem pénzt adnak vissza, hanem utalványt egy másik körre.",
      ] },
      { h: "7. A játék napján", p: [
        "Érkezzen 45–60 perccel korábban: jelentkezzen be a pro shopban, vegye át az ütőket, és üssön néhány labdát a driving range-en. Egy kör nagyjából négy és fél óra. Vizet, sapkát és naptejet tavasszal is vigyen.",
        "Ne maradjon le az Önök előtt haladó csoporttól, a homokból való ütés után gereblyézze el a bunkert, és igazítsa el a labdája nyomát a greenen, a lyuk körüli rövid füvön. A gyerekek felnőttel játszanak: az Aphrodite Hills és a Limassol Greens pályáján 12, az Eléa pályáján 15, a Minthis pályáján 16 éves kor alatt.",
      ] },
    ],
    packH: "Mit vigyen magával",
    pack: [
      "Handicapigazolás papíron vagy a szövetsége alkalmazásában",
      "A foglalás visszaigazolása",
      "Galléros felső, szabott rövid- vagy hosszúnadrág",
      "Golfcipő puha stoplival vagy stopli nélkül",
      "Ütők saját táskában, vagy egy előre lefoglalt bérelt szett",
      "Labdák, tee-k, kesztyű és pitchvilla, amellyel a labda nyomát igazítja el a greenen",
      "Víz, sapka, napszemüveg és naptej",
      "Jogosítvány, ha a Minthis pályáján golfautót szeretne",
    ],
    firstH: "Még sosem játszott? Itt kezdje",
    firstP: "Az első próbához nem kell sem handicap, sem ütő, sem különleges ruha. Egy egyszerű sorrend, amely beválik:",
    /** the numbered plan for beginners; `to`: slug of the page the step links to */
    first: [
      { t: "Üssön el egy kosár labdát", p: "A Limassol Greens driving range-én ingyen adnak kölcsön ütőt, és csak a labdákért kell fizetni. A The Range nevű helyen, Peyia településen óránként bérelhet ütőállást, amelyet legfeljebb hatan használhatnak közösen.", to: "limassol-greens" },
      { t: "Vegyen egy golfórát", p: "A klubok teljesen kezdőknek is tartanak órákat, angolul, a Vikla klubnál oroszul is. A Vikla klubnál egy felnőttnek óránként 30 €, az Eléa klubnál 80 €-tól indul az ár, a Minthis klubnál 45 perc 85 €.", to: "vikla-golf" },
      { t: "Játsszon egy rövid pályán", p: "Az Aphrodite Hills hat lyukú akadémiai pályája és a Marios Golf Park kilenc rövid lyuka éppen erre való. Handicap nem kell.", to: "marios-golf-park" },
      { t: "Jöhet a teljes pálya", p: "A Vikla bármilyen szintű játékost fogad. A Minthis 11:30-tól igazolás nélkül is enged foglalni, de tartania kell a tempót. Kérdezze meg az oktatóját, készen áll-e rá.", to: "minthis-golf-club" },
    ],
    termsH: "Golfszavak az árlistán",
    terms: [
      { t: "Green fee", d: "egy kör ára látogatóknak" },
      { t: "Tee time", d: "az az időpont, amikor a csoportja kezd" },
      { t: "Twilight", d: "olcsóbb, késői kezdés; sötétedésig lehet játszani" },
      { t: "Golfautó (buggy)", d: "elektromos kocsi két játékosnak és két táskának" },
      { t: "Trolley", d: "kis kocsi egy táskának, amelyet kézzel húz, vagy amely magától gurul" },
      { t: "Par", d: "hány ütés kell egy jó játékosnak egy lyukhoz vagy az egész pályához" },
      { t: "Driving range", d: "gyakorlópálya a hosszú ütésekhez, ahol a labdákért kell fizetni" },
      { t: "Pro shop", d: "a klub üzlete és recepciója, itt kell bejelentkezni" },
    ],
    faqH: "Az első kör előtt: kérdések",
    faq: [
      { q: "Kell handicapigazolás Cipruson?", a: "Ha van, vigye magával. A Minthis 11:30 előtt megköveteli, az Aphrodite Hills és az Eléa ajánlja, a Limassol Greens férfiaknak 36-os, nőknek 45-ös határt szab, a Vikla pedig nem kéri." },
      { q: "Játszhat teljesen kezdő 18 lyukú pályán?", a: "Feltételek nélkül csak a Vikla pályáján. A többi klub azt kéri, hogy a kezdők golfórával, driving range-en vagy rövid pályán kezdjenek, hogy senkinek ne kelljen várnia mögöttük." },
      { q: "Mi történik, ha farmerban vagy gallér nélküli pólóban érkezem?", a: "Előfordulhat, hogy nem engedik a pályára. A pro shopokban lehet felsőt és rövidnadrágot venni, de olcsóbb egy galléros pólót és egy egyszerű rövidnadrágot csomagolni." },
      { q: "Saját ütőket kell vinnem?", a: "Nem. Minden pályán lehet ütőszettet bérelni. Foglaláskor mondja meg, hogy férfi, női vagy junior ütőkre van-e szüksége, és hogy jobbkezesre vagy balkezesre." },
      { q: "Játszhatok gyalog, golfautó nélkül?", a: "Az Eléa, a Minthis, a Secret Valley és a Vikla pályáján igen. Az Aphrodite Hills pályáján a golfautó kötelező, egy ülés ára pedig már benne van a díjban." },
    ] as QA[],
    checked: (d: S) => `A szabályok és az árak ellenőrizve: ${d} A klubok minden szezonban változtatnak rajtuk, ezért olvassa el a foglalásában szereplő feltételeket.`,
    note: "Az egyes klubok szabályait a saját oldalukon találja.",
    cta: "Az összes golfpálya",
  },
  /** home page tile and block */
  portal: {
    /** n: number of places in the section */
    d: (n: S) => `${n} hely golfozáshoz, a bajnoki pályáktól a szimulátorig: árak, handicaphatárok, és hogy mit vigyen magával.`,
    k: "Golf",
    h: "Golfpályák a tenger fölött",
    s: (_n: S) => "hely, ahol golfozni lehet",
    p: (v: { n: S; courses: S }) => `${v.courses} pálya 18 lyukkal, egy driving range, egy par 3-as pálya és két szimulátor: 2027-es green fee, handicaphatárok, öltözködési szabályok és a foglalás menete.`,
    cta: "Az összes golfpálya",
    alt: "Napfény egy homokbunker és olajfák fölött az Aphrodite Hills golfpályáján",
  },
  ui: {
    factsH: "Röviden",
    /** heading of the checklist on a club's page */
    needH: "Mi kell itt a játékhoz",
    /** row labels of that checklist */
    need: { handicap: "Handicap", book: "Foglalás", price: "Ár", wear: "Mit vegyen fel", clubs: "Ütők és golfautó", age: "Gyerekek", cancel: "Lemondás" } as Record<S, S>,
    guideLink: "Mi kell a golfozáshoz Cipruson: a részletes útmutató",
    since: "Nyitás éve",
    place: "Hol",
    address: "Cím",
    kind: "Típus",
    price: "Ár",
    hours: "Nyitvatartás",
    par: "Par és hossz",
    designer: "Tervező",
    extras: "Mit kínál",
    map: "Megnyitás a Google Térképen",
    website: "Weboldal",
    booking: "Kezdési idő foglalása",
    phone: "Telefon",
    checked: (d: S) => `Ellenőrizve: ${d} Az árak és a szabályok minden szezonban változnak: indulás előtt nézze meg a klub weboldalát, vagy telefonáljon.`,
    photosH: (n: S) => `${n} az Instagramon`,
    own: "A klub bejegyzése",
    guest: "Látogató bejegyzése",
    load: "Instagram-posztok megtekintése",
    frame: (by: S) => `@${by} Instagram-bejegyzése`,
    faqH: (n: S) => `${n}: kérdések`,
    sourcesH: "Források",
    sourcesNote: "Mi magunk nem játszottunk itt. Ez az oldal az alábbi forrásokból készült, saját szavainkkal.",
    kindSrc: {
      own: "a klub saját weboldala vagy oldalai", official: "hivatalos forrás", map: "térkép", site: "weboldal", instagram: "Instagram-bejegyzés",
      review: "értékelés", guide: "útikalauz", listing: "árlista vagy adatlap", news: "hírcikk",
    } as Record<S, S>,
    feature: {
      range: "Driving range", lessons: "Golfórák", "academy-course": "Rövid gyakorlópálya", simulator: "Szimulátor", floodlit: "Kivilágított lyukak", food: "Étkezés", "mini-golf": "Minigolf",
    } as Record<S, S>,
    /** m: par, l: length in metres */
    parLen: (m: S, l: S) => `Par ${m}, ${l} m`,
    /** men / women */
    hcp: (m: S, w: S) => `Férfiak: ${m}, nők: ${w}`,
    hcpOpen: "Nincs határ",
    hcpAsk: "Kérdezze meg a klubot",
    cert: { required: "Kötelező", bring: "Ajánlott", no: "Nem kell" } as Record<S, S>,
    included: "Az árban",
    /** chips on the cards; p: price or price range */
    feeChip: (p: S) => `18 lyuk ${p}`,
    hcpChip: (m: S, w: S) => `Handicap legfeljebb ${m} / ${w}`,
    noHcpChip: "Handicap nem kell",
    buggyChip: "Golfautó az árban",
    clubsChip: "Ütők az árban",
    /** what the lowest price of a practice place buys; p: the price */
    unit: { bay: (p: S) => `${p} egy ütőállás egy órára`, room: (p: S) => `${p} a különterem egy órára`, nine: (p: S) => `9 lyuk ${p}` } as Record<S, (p: S) => S>,
    moreH: "További golfozási lehetőségek Cipruson",
    weatherLink: (n: S) => `${n} időjárása havonta`,
    rentLink: (n: S) => `Autóbérlés ${n} városában`,
  },
} satisfies GolfDict;
