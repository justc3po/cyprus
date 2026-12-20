// Portal home page, Hungarian. Same keys and signatures as en.ts. Tone and terms follow ../hu.ts, ../rent/hu.ts and
// ../food/hu.ts: formal or impersonal ("Ön", "érdemes"), "Cipruson", "autóbérlés", "vízhőmérséklet", "mikor érdemes
// utazni", "Troodos-hegység", "Cape Greko". Place names never take a suffix: the suffix goes on the word next to them
// ("Ayia Napa városában", "Paphos kikötője"). `swim` is a ready month phrase ("júniustól novemberig") used as is;
// `from` is a price ("11 €"), so it takes "-tól" after the euro sign, as in ../rent/hu.ts. No article right before a
// number (a/az would depend on how it is read): "az itt szereplő 640 város".
import type { PortalDict } from "./en";

type S = string;

export const portalHu = {
  seoTitle: "Ciprusi útikalauz: időjárás, autóbérlés, éttermek",
  desc: (n: S) => `Ciprus hónapról hónapra: aktuális és havi időjárás ${n} városban és faluban, vízhőmérséklet, autóbérlési árak és éttermek.`,
  heroKicker: "Szigetkalauz",
  heroSub: "Időjárás minden városban és faluban, autóbérlés valós árakon, és hogy hol érdemes enni.",
  heroCta: "Időjárás most",
  welcomeH: "Üdvözöljük Cipruson",
  welcome: (o: { julTx: S; janTx: S; swim: S; n: S }) => [
    `Ciprus a Földközi-tenger harmadik legnagyobb szigete. A parton júliusban nappal kb. ${o.julTx} °C, januárban kb. ${o.janTx} °C van, a tenger pedig ${o.swim} elég meleg a fürdéshez.`,
    `Ez az oldal egy helyen gyűjti össze a gyakorlati tudnivalókat: az itt szereplő ${o.n} város és falu mindegyikének időjárását, most és hónapról hónapra; az autóbérlési árakat egy élő keresésből; valamint éttermi oldalakat, amelyek több forrásból készültek, a források felsorolásával.`,
  ],
  planH: "Tervezze meg az útját",
  entries: {
    weather: { t: "Időjárás havonta", d: (n: S) => `Aktuális és havi időjárás ${n} helyen, vízhőmérséklettel, csapadékkal és UV-indexszel.` },
    rent: { t: "Autóbérlés", d: (from: S) => `Bérautók napi ${from}-tól a városokban és mindkét repülőtéren.` },
    food: { t: "Éttermek Ayia Napa városában", d: (n: S) => `${n} étterem: történetük, mit érdemes rendelni, szezonjuk és fotók.` },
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
  monthsH: "Hónapról hónapra",
  monthsLead: "Minden hónaphoz: a sziget térképe, a legmelegebb helyek, a tenger és hogy mire lehet számítani.",
  photosH: "Fotók",
  photosNote: "Fotók a Wikimedia Commonsról, a webhez átméretezve és körülvágva.",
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
    "cape-greco-caves": "Cape Greko tengeri barlangjai",
  } as Record<string, S>,
} satisfies PortalDict;
