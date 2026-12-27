// Portal home page, Hungarian. Same keys and signatures as en.ts. Tone and terms follow ../hu.ts, ../rent/hu.ts and
// ../food/hu.ts: formal or impersonal ("Ön", "érdemes"), "Cipruson", "autóbérlés", "vízhőmérséklet", "mikor érdemes
// utazni", "Troodos-hegység", "Cape Greko". Place names never take a suffix: the suffix goes on the word next to them
// ("Ayia Napa városában", "Paphos kikötője"). `swim` is a ready month phrase ("júniustól novemberig") used as is;
// `from` is a price ("11 €"), so it takes "-tól" after the euro sign, as in ../rent/hu.ts. No article right before a
// number (a/az would depend on how it is read): "az itt szereplő 640 város".
import type { PortalDict } from "./en";

type S = string;

export const portalHu = {
  seoTitle: "Ciprus: autóbérlés, időjárás, éttermek, szállodai napijegyek",
  desc: (n: S) => `Ciprus hónapról hónapra: időjárás ${n} városban és faluban, vízhőmérséklet, autóbérlési árak, éttermek, szállodai napijegyek és quadbérlés.`,
  heroKicker: "Szigetkalauz",
  heroSub: "Időjárás minden városban és faluban, autóbérlés valós árakon, hogy hol érdemes enni, és szállodai medencék, amelyeket egy napra is igénybe vehet.",
  heroCta: "Időjárás most",
  welcomeH: "Üdvözöljük Cipruson",
  /** o.n: places; o.food: restaurants; o.dp: hotels with a day pass; o.bikes: bike and quad rental companies. */
  welcome: (o: { julTx: S; janTx: S; swim: S; n: S; food: S; dp: S; bikes: S }) => [
    `Ciprus a Földközi-tenger harmadik legnagyobb szigete. A parton júliusban nappal kb. ${o.julTx} °C, januárban kb. ${o.janTx} °C van, a tenger pedig ${o.swim} elég meleg a fürdéshez.`,
    `Ez az oldal egy helyen gyűjti össze a gyakorlati tudnivalókat: az itt szereplő ${o.n} város és falu mindegyikének időjárását, most és hónapról hónapra; az autóbérlési árakat egy élő keresésből; ${o.food} étterem több forrásból készült leírását, a források felsorolásával; ${o.dp} szálloda napijegyét, amely egy napra szól a medencékhez, a szállodáktól kapott árakkal; valamint ${o.bikes} céget, ahol robogót, motort vagy quadot lehet bérelni, a közlekedési szabályokkal együtt.`,
  ],
  planH: "Tervezze meg az útját",
  deep: {
    rent: { k: "Autóbérlés", h: "Átvétel a reptéren vagy a városban", s: (_n: S) => "autóajánlat", cta: "Autó keresése",
      p: (o: { n: S; towns: S; from: S; nd: S }) => `${o.n} ajánlat ${o.towns} városban egyetlen keresésből, napi ${o.from}-tól; ezek ${o.nd}-a nem kér kauciót. A larnakai és a paphosi reptérnek saját oldala van az érkezéskor átvehető autókkal.` },
    places: { k: "Látnivalók", h: "Ahol a reelek készülnek", s: (_n: S) => "hely", cta: "Az összes hely",
      p: (o: { n: S; areas: S }) => `${o.n} hely a legnézettebb ciprusi Instagram-reelekből, ${o.areas} tájegységben: mit találsz ott, mennyi a belépő, a pont a Google Térképen és maguk a reelek.` },
    food: { k: "Éttermek", h: "Hol együnk, városról városra", s: (_n: S) => "étterem", cta: "Az összes étterem",
      p: (o: { n: S; towns: S }) => `${o.n} étterem ${o.towns} városban, mindegyik több forrásból megírva: a története, mit érdemes rendelni, a szezon, a pontos hely a Google Térképen és fotók az Instagramról.` },
    daypass: { k: "Szállodai napijegy", h: "Egy szálloda medencéje egy napra", s: (_n: S) => "szálloda", cta: "Az összes napijegy",
      p: (o: { n: S; towns: S; from: S }) => `${o.n} szálloda ${o.towns} városban árul egy napot a medencéjénél vagy a strandján szoba nélkül, felnőttenként ${o.from}-tól. Az árak a szállodáktól származnak, a legtöbb telefonon; néhányan csak kérésre adnak árat.` },
    bikes: { k: "Motorok és quadok", h: "Robogók, quadok és buggyk", s: (_n: S) => "kölcsönző", cta: "Az összes kölcsönző",
      p: (o: { n: S; towns: S }) => `${o.n} kölcsönző ${o.towns} városban: árak, kauciók és a kért jogosítvány, valamint a ciprusi közlekedés szabályai.` },
    hikes: { k: "Túrázás", h: "Ösvények az erdőtől a tengerig", s: (_n: S) => "ösvény", cta: "Az összes ösvény",
      p: (o: { n: S; areas: S; open: S }) => `${o.n} tanösvény a ciprusi Erdészeti Hivatal és a Turisztikai Minisztérium listáiról, ${o.areas} tájegységben: hossz, menetidő, nehézség és a kiindulópont a Google Térképen. Most ${o.open} van nyitva; a Troodos ösvényeinek többségét télen lezárják.` },
    byTown: "Városonként",
    byArea: "Tájegységenként",
    from: (x: S) => `${x}-tól`,
  },
  entries: {
    weather: { t: "Időjárás havonta", d: (n: S) => `Aktuális és havi időjárás ${n} helyen, vízhőmérséklettel, csapadékkal és UV-indexszel.` },
    rent: { t: "Autóbérlés", d: (from: S) => `Bérautók napi ${from}-tól a városokban és mindkét repülőtéren.` },
    food: { d: (n: S) => `${n} étterem: történetük, mit érdemes rendelni, szezonjuk és fotók.` },
    /** n: rental companies */
    bikes: { d: (n: S) => `${n} cég, amely robogót, motort, quadot vagy buggyt ad bérbe: árak, kauciók és a kért jogosítvány.` },
    /** n: hotels; from: the lowest adult price ("25 €"), so it takes "-tól" */
    daypass: { d: (n: S, from: S) => `${n} szálloda, ahol egy napot tölthet a medencénél vagy a strandon, felnőttenként ${from}-tól.` },
    /** n: places on the places-to-visit page */
    places: { d: (n: S) => `${n} hely a Ciprusról szóló legnézettebb reelekből: strandok, falvak, romok, tavernák, szállodák és strandklubok, a térképen megjelölt ponttal.` },
    /** n: trails on the hikes page */
    hikes: { d: (n: S) => `${n} tanösvény a Troodos-hegységtől Cape Greko környékéig: hossz, menetidő, nehézség és hogy melyik van nyitva.` },
    best: "Mikor érdemes utazni",
    sea: "Vízhőmérséklet",
  },
  seasonsH: "Ciprus évszakonként",
  seasonsLead: "Átlagok a tengerparton. A Troodos-hegységben jóval hűvösebb van.",
  seasons: ["Tél", "Tavasz", "Nyár", "Ősz"],
  seasonText: [
    "Zöld dombok, üres strandok és az első virágzó mandulafák. A parton enyhék a nappalok, a Troodos-hegységben pedig hó esik, és egy kis sípálya is működik.",
    "Vadvirágok, túrázásra való idő és hosszú esték. A tenger májusig még hűvös, de a strandszezon már húsvétra elkezdődik.",
    "Forró, száraz és napfényes, szinte eső nélkül. Reggel érdemes fürdeni, délben pihenni, estére pedig felautózni a falvakba, ahol hűvösebb van.",
    "A tenger októberig megőrzi nyári melegét, a hőség enyhül, a borvidéki falvakban pedig szüretelnek. Az első esők általában novemberben érkeznek.",
  ],
  day: "Nappal",
  sea: "Tenger",
  rain: "Esős napok",
  monthsOf: "Hónapok",
  /** m: month name ("Január"); the adjective form ("Januári") needs no vowel harmony. */
  seeMonth: (m: S) => `${m}i időjárás`,
  townsH: "Városok és falvak",
  townsLead: "Jellemző délutáni hőmérséklet júliusban és januárban.",
  /** Line under a town tile and on the "More for your trip" links. Each value is optional; the ones given are joined
   *  with " · ". food: restaurants; dp: hotels with a day pass; bikes: rental companies. */
  // A noun after a number stays singular in Hungarian («1 étterem», «12 étterem»).
  counts: (o: { food?: S; dp?: S; bikes?: S }) => [
    o.food && `${o.food} étterem`,
    o.dp && `${o.dp} napijegy`,
    o.bikes && `${o.bikes} motorkölcsönző`,
  ].filter(Boolean).join(" · "),
  /** "More for your trip" block. n: town name in the nominative, as the site shows it; p: a price. */
  explore: {
    h: "Hasznos az utazáshoz",
    weatherIn: (n: S) => `${n} időjárása havonta`,
    dpIn: (n: S) => `Szállodai napijegyek: ${n}`,
    /** n: area name as the places page shows it ("Paphos", "Latchi & Akamas") */
    placesIn: (n: S) => `Látnivalók: ${n}`,
    hikesIn: (n: S) => `Túrázás: ${n}`,
    dpFrom: (p: S) => `felnőttenként ${p}-tól`,
  },
  monthsH: "Hónapról hónapra",
  monthsLead: "Minden hónaphoz: a sziget térképe, a legmelegebb helyek, a tenger és hogy mire lehet számítani.",
  photosH: "Fotók",
  photosNote: "Fotók a Wikimedia Commonsról, a webhez átméretezve és körülvágva.",
  venuePhotosNote: "Az éttermek, szállodák és más helyek kártyáin látható fotók a helyek saját honlapjáról származnak; a hivatkozás minden kártyán ott van.",
  alt: {
    "hero-petra-tou-romiou": "A Petra tou Romiou, Aphrodité sziklája a déli parton, Paphos közelében",
    "weather-konnos": "A Konnos-öböl Ayia Napa közelében egy napsütéses napon",
    "rent-road-faleia": "Piros pickup kanyargós úton zöld tavaszi dombok között Faleia közelében",
    "food-meze": "Ciprusi meze: grillezett hús, saláták és mártogatósok egy taverna asztalán",
    "winter-troodos": "A Troodos-hegység a Tripylos-hegyről nézve",
    "spring-akamas": "Az Amfiteátrum-öböl az Akamas-félszigeten egy vihar után",
    "summer-konnos": "A Konnos-strand napozóágyakkal és tiszta vízzel",
    "autumn-palms": "Három pálmafa naplementekor, Ayia Marina Chrysochous partján",
    "town-paphos": "Paphos kikötője és középkori erődje",
    "town-limassol": "Limassol pálmafákkal szegélyezett tengerparti sétánya",
    "town-larnaca": "Larnaca középkori erődje a tengerparton",
    "town-ayia-napa": "Halászhajók Ayia Napa kikötőjében",
    "town-omodos": "Templom és kőházak Omodos faluban",
    "hikes-akamas": "Az Akamas-félsziget partja egy tenger fölötti túraösvényről",
    "places-kourion": "Kourion ókori színháza a tenger fölött, Limassol közelében",
    "cape-greco-caves": "Cape Greko tengeri barlangjai",
    "daypass-coral-bay-pool": "Szállodai medence pálmafákkal a tengerparton: Coral Bay, Paphos közelében",
    "bikes-akamas-track": "Földút az Akamas-félszigeten, háttérben a tenger",
  } as Record<string, S>,
} satisfies PortalDict;
