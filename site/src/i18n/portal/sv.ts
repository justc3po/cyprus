// Portal home page, Swedish. Same keys and signatures as en.ts. As in ../sv.ts, place names are never declined (no
// genitive -s on a name: «fortet i Larnaca»), months are lowercase inside sentences, and the reader is «du».
import type { PortalDict } from "./en";

type S = string;
/** Exactly 1, for singular nouns («1 restaurang», «2 restauranger»). */
const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;

export const portalSv = {
  seoTitle: "Guide till Cypern: hyrbil, väder, restauranger, dagspass",
  desc: (n: S) => `Cypern månad för månad: vädret i ${n} städer och byar, vattentemperatur, hyrbilspriser, restauranger, dagspass på hotell och uthyrning av fyrhjulingar.`,
  heroKicker: "Guide till ön",
  heroSub: "Väder för varje stad och by, hyrbil till verkliga priser, var du kan äta och hotellpooler som du kan använda under en dag.",
  heroCta: "Vädret nu",
  welcomeH: "Välkommen till Cypern",
  /** o.n: places; o.food: restaurants; o.dp: hotels with a day pass; o.bikes: bike and quad rental companies. */
  welcome: (o: { julTx: S; janTx: S; swim: S; n: S; food: S; dp: S; bikes: S }) => [
    `Cypern är Medelhavets tredje största ö. Vid kusten blir det omkring ${o.julTx} °C en dag i juli och omkring ${o.janTx} °C en dag i januari, och havet är tillräckligt varmt för bad ${o.swim}.`,
    `Här samlas det praktiska på ett ställe: vädret i alla ${o.n} städer och byar, just nu och månad för månad; hyrbilspriser från en sökning i realtid; ${o.food} ${one(o.food) ? "restaurangsida skriven" : "restaurangsidor skrivna"} utifrån flera källor, med källorna angivna; ${o.dp} hotell som säljer dagspass till sina pooler, med priser från hotellen själva; och ${o.bikes} ${one(o.bikes) ? "ställe" : "ställen"} där du kan hyra scooter, motorcykel eller fyrhjuling, med trafikreglerna.`,
  ],
  planH: "Planera resan",
  deep: {
    rent: { k: "Hyrbil", h: "Hämta på flygplatsen eller i stan", s: (_n: S) => "bilerbjudanden", cta: "Sök bil",
      p: (o: { n: S; towns: S; from: S; nd: S }) => `${o.n} erbjudanden i ${o.towns} städer från en sökning, från ${o.from} per dag; ${o.nd} av dem kräver ingen deposition. Flygplatserna i Larnaca och Pafos har egna sidor med bilarna du kan hämta direkt när du landar.` },
    places: { k: "Sevärdheter", h: "Där reelsen filmas", s: (_n: S) => "platser", cta: "Alla platser",
      p: (o: { n: S; areas: S }) => `${o.n} platser från de mest sedda reelsen om Cypern på Instagram, i ${o.areas} områden: vad som finns där, entréavgifter, punkten på Google Maps och själva reelsen.` },
    food: { k: "Restauranger", h: "Var du äter, stad för stad", s: (_n: S) => "restauranger", cta: "Alla restauranger",
      p: (o: { n: S; towns: S }) => `${o.n} restauranger i ${o.towns} städer, var och en beskriven utifrån flera källor: historia, vad du ska beställa, säsong, den exakta punkten på Google Maps och bilder från Instagram.` },
    daypass: { k: "Dagspass på hotell", h: "En hotellpool för en dag", s: (_n: S) => "hotell", cta: "Alla dagspass",
      p: (o: { n: S; towns: S; from: S }) => `${o.n} hotell i ${o.towns} städer säljer en dag vid poolen eller stranden utan rum, från ${o.from} per vuxen. Priserna kommer från hotellen, de flesta per telefon; en del ger dem bara på förfrågan.` },
    bikes: { k: "Skoter & fyrhjulingar", h: "Skotrar, fyrhjulingar och buggies", s: (_n: S) => "uthyrare", cta: "Alla uthyrare",
      p: (o: { n: S; towns: S }) => `${o.n} uthyrare i ${o.towns} städer: priser, depositioner och vilket körkort de kräver, plus reglerna för att köra på Cypern.` },
    hikes: { k: "Vandring", h: "Leder från skogen till havet", s: (_n: S) => "leder", cta: "Alla leder",
      p: (o: { n: S; areas: S; open: S }) => `${o.n} naturstigar från listorna hos Cyperns skogsdepartement och turistministerium, i ${o.areas} områden: längd, gångtid, svårighetsgrad och starten på Google Maps. Just nu är ${o.open} öppna; de flesta lederna i Troodos stänger över vintern.` },
    byTown: "Per stad",
    byArea: "Per område",
    from: (x: S) => `från ${x}`,
  },
  entries: {
    weather: { t: "Väder månad för månad", d: (n: S) => `Just nu och per månad för ${n} orter, med vattentemperatur, regn och UV-index.` },
    rent: { t: "Hyrbil", d: (from: S) => `Bilar från ${from} per dag i städerna och på båda flygplatserna.` },
    food: { d: (n: S) => `${n} restauranger: historien, vad folk beställer, säsongen och bilder.` },
    /** n: rental companies */
    bikes: { d: (n: S) => `${n} ${one(n) ? "firma" : "firmor"} som hyr ut scootrar, motorcyklar, fyrhjulingar och buggyar: priser, depositioner och vilket körkort som krävs.` },
    /** n: hotels; from: the lowest adult price */
    daypass: { d: (n: S, from: S) => `${n} hotell där du kan tillbringa en dag vid poolen eller på stranden, från ${from} per vuxen.` },
    /** n: places on the places-to-visit page */
    places: { d: (n: S) => `${n} platser från de mest sedda reelsen om Cypern: stränder, byar, ruiner, tavernor, hotell och beach clubs, med punkten på kartan.` },
    /** n: trails on the hikes page */
    hikes: { d: (n: S) => `${n} naturstigar från Troodos till Kap Greco: längd, tid, svårighetsgrad och vilka som är öppna.` },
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
  /** Line under a town tile and on the "More for your trip" links. Each value is optional; the ones given are joined
   *  with " · ". food: restaurants; dp: hotels with a day pass; bikes: rental companies. */
  counts: (o: { food?: S; dp?: S; bikes?: S }) => [
    o.food && `${o.food} ${one(o.food) ? "restaurang" : "restauranger"}`,
    o.dp && `${o.dp} dagspass`,
    o.bikes && `${o.bikes} ${one(o.bikes) ? "MC-uthyrning" : "MC-uthyrningar"}`,
  ].filter(Boolean).join(" · "),
  /** "More for your trip" block. n: town name in the nominative, as the site shows it; p: a price. */
  explore: {
    h: "Mer för resan",
    weatherIn: (n: S) => `Vädret i ${n} månad för månad`,
    dpIn: (n: S) => `Dagspass på hotell i ${n}`,
    /** n: area name as the places page shows it ("Paphos", "Latchi & Akamas") */
    placesIn: (n: S) => `Sevärt: ${n}`,
    hikesIn: (n: S) => `Vandring: ${n}`,
    dpFrom: (p: S) => `från ${p} per vuxen`,
  },
  monthsH: "Planera efter månad",
  monthsLead: "Varje månad: karta över ön, de varmaste platserna, havet och vad du kan vänta dig.",
  photosH: "Bilder",
  photosNote: "Bilder från Wikimedia Commons, förminskade och beskurna för webben.",
  venuePhotosNote: "Bilderna på korten för restauranger, hotell och andra ställen kommer från ställenas egna webbplatser; länken finns på varje kort.",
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
    "hikes-akamas": "Akamaskusten sedd från en vandringsled ovanför havet",
    "places-kourion": "Den antika teatern i Kourion ovanför havet nära Limassol",
    "cape-greco-caves": "Havsgrottor vid Kap Greko",
    "daypass-coral-bay-pool": "En hotellpool med palmer vid havet i Coral Bay nära Pafos",
    "bikes-akamas-track": "En grusväg genom Akamashalvön, med havet i bakgrunden",
  } as Record<string, S>,
} satisfies PortalDict;
