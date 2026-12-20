// Portal home page, Swedish. Same keys and signatures as en.ts. As in ../sv.ts, place names are never declined (no
// genitive -s on a name: «fortet i Larnaca»), months are lowercase inside sentences, and the reader is «du».
import type { PortalDict } from "./en";

type S = string;

export const portalSv = {
  seoTitle: "Guide till Cypern: väder, hyrbil, restauranger",
  desc: (n: S) => `Cypern månad för månad: vädret just nu och per månad i ${n} städer och byar, vattentemperatur, hyrbilspriser och restauranger.`,
  heroKicker: "Guide till ön",
  heroSub: "Väder för varje stad och by, hyrbil till verkliga priser och var du kan äta.",
  heroCta: "Vädret nu",
  welcomeH: "Välkommen till Cypern",
  welcome: (o: { julTx: S; janTx: S; swim: S; n: S }) => [
    `Cypern är Medelhavets tredje största ö. Vid kusten blir det omkring ${o.julTx} °C en dag i juli och omkring ${o.janTx} °C en dag i januari, och havet är tillräckligt varmt för bad ${o.swim}.`,
    `Här samlas det praktiska på ett ställe: vädret i alla ${o.n} städer och byar, just nu och månad för månad; hyrbilspriser från en sökning i realtid; och restaurangsidor skrivna utifrån flera källor, med källorna angivna.`,
  ],
  planH: "Planera resan",
  entries: {
    weather: { t: "Väder månad för månad", d: (n: S) => `Just nu och per månad för ${n} orter, med vattentemperatur, regn och UV-index.` },
    rent: { t: "Hyrbil", d: (from: S) => `Bilar från ${from} per dag i städerna och på båda flygplatserna.` },
    food: { t: "Restauranger i Ayia Napa", d: (n: S) => `${n} restauranger: historien, vad folk beställer, säsongen och bilder.` },
    best: "Bästa restiden",
    sea: "Vattentemperatur",
  },
  seasonsH: "Cypern årstid för årstid",
  seasonsLead: "Medelvärden för kusten. I Troodosbergen är det mycket svalare.",
  seasons: ["Vinter", "Vår", "Sommar", "Höst"],
  seasonText: [
    "Gröna kullar, tomma stränder och de första blommande mandelträden. Dagarna är milda vid kusten, och Troodosbergen får snö och en liten skidbacke.",
    "Vilda blommor, vandringsväder och långa kvällar. Havet är svalt ända till maj, men badsäsongen börjar redan till påsk.",
    "Hett, torrt och soligt, nästan utan regn. Bada på morgonen, vila mitt på dagen och kör upp till byarna för svalare kvällar.",
    "Havet behåller sommarvärmen in i oktober, hettan avtar och vinbyarna skördar sina druvor. De första regnen kommer oftast i november.",
  ],
  day: "Dag",
  sea: "Hav",
  rain: "Regndagar",
  monthsOf: "Månader",
  seeMonth: (m: S) => `Vädret i ${m.toLowerCase()}`,
  townsH: "Städer och orter",
  townsLead: "Normal eftermiddagstemperatur i juli och i januari.",
  monthsH: "Planera efter månad",
  monthsLead: "Varje månad: karta över ön, de varmaste platserna, havet och vad du kan vänta dig.",
  photosH: "Bilder",
  photosNote: "Bilder från Wikimedia Commons, förminskade och beskurna för webben.",
  alt: {
    "hero-petra-tou-romiou": "Petra tou Romiou, Afroditeklippan, på sydkusten nära Pafos",
    "weather-konnos": "Konnos Bay nära Ayia Napa en solig dag",
    "rent-road-faleia": "En röd pickup på en slingrande väg genom gröna vårkullar vid Faleia",
    "food-meze": "Cypriotisk meze: grillat kött, sallader och dippsåser på ett tavernabord",
    "winter-troodos": "Troodosbergen sedda från berget Tripylos",
    "spring-akamas": "Amphitheatre Bay på Akamashalvön efter en storm",
    "summer-konnos": "Stranden i Konnos Bay med solstolar och klart vatten",
    "autumn-palms": "Tre palmer i solnedgången vid Ayia Marina Chrysochous",
    "town-paphos": "Hamnen i Pafos och dess medeltida fort",
    "town-limassol": "Den palmkantade strandpromenaden i Limassol",
    "town-larnaca": "Det medeltida fortet vid strandpromenaden i Larnaca",
    "town-ayia-napa": "Fiskebåtar i hamnen i Ayia Napa",
    "town-omodos": "En kyrka och stenhus i byn Omodos",
    "cape-greco-caves": "Havsgrottor vid Kap Greko",
  } as Record<string, S>,
} satisfies PortalDict;
