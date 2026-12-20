// Portal home page, Romanian. Same keys and signatures as en.ts. Terms follow ../ro.ts, ../rent/ro.ts and
// ../food/ro.ts: «închirieri auto», «temperatura mării», «cea mai bună perioadă», «munții Troodos»; the reader is «tu».
// Place names are never declined: they only follow prepositions («în Paphos», «la Capul Greco»).
import type { PortalDict } from "./en";

type S = string;
/** Romanian puts "de" between a number and its noun when the last two digits are 00 or 20–99: "504 sate", "640 de sate". */
const de = (x: S) => {
  if (!/^\d+$/.test(x)) return x;
  const r = Number(x) % 100;
  return Number(x) !== 0 && (r === 0 || r >= 20) ? `${x} de` : x;
};

export const portalRo = {
  seoTitle: "Ghidul Ciprului: vremea, închirieri auto, restaurante",
  desc: (n: S) => `Ciprul lună de lună: vremea acum și pe luni în ${de(n)} orașe și sate, temperatura mării, prețuri la închirieri auto și restaurante.`,
  heroKicker: "Ghidul insulei",
  heroSub: "Vremea în fiecare oraș și sat, închirieri auto la prețuri reale și unde să mănânci.",
  heroCta: "Vremea acum",
  welcomeH: "Bine ai venit în Cipru",
  welcome: (o: { julTx: S; janTx: S; swim: S; n: S }) => [
    `Ciprul este a treia insulă ca mărime din Mediterana. Pe litoral, ziua sunt circa ${o.julTx} °C în iulie și circa ${o.janTx} °C în ianuarie, iar marea e destul de caldă pentru înot ${o.swim}.`,
    `Site-ul adună lucrurile practice într-un singur loc: vremea în toate cele ${de(o.n)} orașe și sate, acum și lună de lună; prețuri la închirieri auto dintr-o căutare în timp real; și pagini despre restaurante scrise din mai multe surse, cu sursele listate.`,
  ],
  planH: "Planifică-ți călătoria",
  entries: {
    weather: { t: "Vremea pe luni", d: (n: S) => `Acum și pe luni în ${de(n)} localități, cu temperatura mării, ploile și indicele UV.` },
    rent: { t: "Închirieri auto", d: (from: S) => `Mașini de la ${from} pe zi în orașe și la ambele aeroporturi.` },
    food: { t: "Restaurante în Ayia Napa", d: (n: S) => `${de(n)} restaurante: povestea lor, ce să comanzi, sezonul și fotografii.` },
    best: "Cea mai bună perioadă",
    sea: "Temperatura mării",
  },
  seasonsH: "Ciprul în fiecare anotimp",
  seasonsLead: "Medii pentru litoral. În munții Troodos e mult mai răcoare.",
  seasons: ["Iarna", "Primăvara", "Vara", "Toamna"],
  seasonText: [
    "Dealuri verzi, plaje goale și primii migdali înfloriți. Pe litoral zilele sunt blânde, iar în Troodos ninge și se deschide o mică pârtie de schi.",
    "Flori sălbatice, vreme bună de drumeții și seri lungi. Marea rămâne răcoroasă până în mai, dar sezonul de plajă începe încă de pe la Paște.",
    "Cald, uscat și luminos, aproape fără ploaie. Înoată dimineața, odihnește-te la prânz și urcă cu mașina la sate pentru serile mai răcoroase.",
    "Marea își păstrează căldura de vară până în octombrie, arșița scade, iar în satele viticole se culeg strugurii. Primele ploi vin de obicei în noiembrie.",
  ],
  day: "Ziua",
  sea: "Marea",
  rain: "Zile cu ploaie",
  monthsOf: "Luni",
  seeMonth: (m: S) => `Vremea în ${m.toLowerCase()}`,
  townsH: "Orașe și sate",
  townsLead: "Temperatura obișnuită după-amiaza, în iulie și în ianuarie.",
  monthsH: "Planifică pe luni",
  monthsLead: "Pentru fiecare lună: harta insulei, cele mai calde locuri, marea și la ce să te aștepți.",
  photosH: "Fotografii",
  photosNote: "Fotografii de pe Wikimedia Commons, redimensionate și decupate pentru web.",
  alt: {
    "hero-petra-tou-romiou": "Petra tou Romiou, stânca Afroditei, pe coasta de sud, lângă Paphos",
    "weather-konnos": "Golful Konnos, lângă Ayia Napa, într-o zi însorită",
    "rent-road-faleia": "O camionetă roșie pe un drum șerpuit printre dealuri verzi de primăvară, lângă Faleia",
    "food-meze": "Meze cipriot: carne la grătar, salate și sosuri pe masa unei taverne",
    "winter-troodos": "Munții Troodos văzuți de pe muntele Tripylos",
    "spring-akamas": "Golful Amfiteatru din peninsula Akamas, după o furtună",
    "summer-konnos": "Plaja Konnos, cu șezlonguri și apă limpede",
    "autumn-palms": "Trei palmieri la apus, la Ayia Marina Chrysochous",
    "town-paphos": "Portul din Paphos și fortul său medieval",
    "town-limassol": "Promenada cu palmieri de pe faleza din Limassol",
    "town-larnaca": "Fortul medieval din Larnaca, pe malul mării",
    "town-ayia-napa": "Bărci de pescuit în portul din Ayia Napa",
    "town-omodos": "O biserică și case de piatră în satul Omodos",
    "cape-greco-caves": "Peșteri marine la Capul Greco",
  } as Record<string, S>,
} satisfies PortalDict;
