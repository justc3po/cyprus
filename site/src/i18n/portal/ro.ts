// Portal home page, Romanian. Same keys and signatures as en.ts. Terms follow ../ro.ts, ../rent/ro.ts and
// ../food/ro.ts: «închirieri auto», «temperatura mării», «cea mai bună perioadă», «munții Troodos»; the reader is «tu».
// Place names are never declined: they only follow prepositions («în Paphos», «la Capul Greco»).
import type { PortalDict } from "./en";

type S = string;
/** A count with its noun: singular for 1, otherwise plural, with "de" by the same rule as `de`; the number may contain spaces. */
const nr = (s: S, one: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), r = n % 100;
  return n === 1 ? `${s} ${one}` : `${s}${n !== 0 && (r === 0 || r >= 20) ? " de" : ""} ${many}`;
};
/** Romanian puts "de" between a number and its noun when the last two digits are 00 or 20–99: "504 sate", "640 de sate". */
const de = (x: S) => {
  if (!/^\d+$/.test(x)) return x;
  const r = Number(x) % 100;
  return Number(x) !== 0 && (r === 0 || r >= 20) ? `${x} de` : x;
};

export const portalRo = {
  seoTitle: "Cipru: închirieri auto, vremea, restaurante, day pass",
  desc: (n: S) => `Ciprul lună de lună: vremea în ${de(n)} orașe și sate, temperatura mării, prețuri la închirieri auto, restaurante, day pass la hoteluri și ATV-uri.`,
  heroKicker: "Ghidul insulei",
  heroSub: "Vremea în fiecare oraș și sat, închirieri auto la prețuri reale, unde să mănânci și piscine de hotel pe care le poți folosi o zi.",
  heroCta: "Vremea acum",
  welcomeH: "Bine ai venit în Cipru",
  /** o.n: places; o.food: restaurants; o.dp: hotels with a day pass; o.bikes: bike and quad rental companies. */
  welcome: (o: { julTx: S; janTx: S; swim: S; n: S; food: S; dp: S; bikes: S }) => [
    `Ciprul este a treia insulă ca mărime din Mediterana. Pe litoral, ziua sunt circa ${o.julTx} °C în iulie și circa ${o.janTx} °C în ianuarie, iar marea e destul de caldă pentru înot ${o.swim}.`,
    `Site-ul adună lucrurile practice într-un singur loc: vremea în toate cele ${de(o.n)} orașe și sate, acum și lună de lună; prețuri la închirieri auto dintr-o căutare în timp real; pagini despre ${nr(o.food, "restaurant", "restaurante")}, scrise din mai multe surse, cu sursele listate; ${nr(o.dp, "hotel care vinde", "hoteluri care vând")} day pass la piscine, cu prețuri date chiar de hoteluri; și ${nr(o.bikes, "loc", "locuri")} de unde poți închiria scuter, motocicletă sau ATV, împreună cu regulile de circulație.`,
  ],
  planH: "Planifică-ți călătoria",
  deep: {
    rent: { k: "Închirieri auto", h: "Ridici mașina la aeroport sau în oraș", s: (_n: S) => "oferte auto", cta: "Caută mașină",
      p: (o: { n: S; towns: S; from: S; nd: S }) => `${nr(o.n, "ofertă", "oferte")} în ${o.towns} orașe dintr-o singură căutare, de la ${o.from} pe zi; ${o.nd} dintre ele nu cer garanție. Aeroporturile din Larnaca și Paphos au pagini proprii, cu mașinile pe care le ridici imediat după aterizare.` },
    places: { k: "Locuri de vizitat", h: "Unde se filmează reels-urile", s: (_n: S) => "locuri", cta: "Toate locurile",
      p: (o: { n: S; areas: S }) => `${nr(o.n, "loc", "locuri")} din cele mai vizionate reels despre Cipru pe Instagram, în ${o.areas} zone: ce găsești acolo, prețul intrării, punctul pe Google Maps și reels-urile în sine.` },
    food: { k: "Restaurante", h: "Unde mănânci, oraș cu oraș", s: (_n: S) => "restaurante", cta: "Toate restaurantele",
      p: (o: { n: S; towns: S }) => `${nr(o.n, "restaurant", "restaurante")} în ${o.towns} orașe, fiecare descris din mai multe surse: povestea lui, ce să comanzi, sezonul, punctul exact pe Google Maps și fotografii de pe Instagram.` },
    daypass: { k: "Day pass la hoteluri", h: "Piscina unui hotel pentru o zi", s: (_n: S) => "hoteluri", cta: "Toate day pass-urile",
      p: (o: { n: S; towns: S; from: S }) => `${nr(o.n, "hotel", "hoteluri")} în ${o.towns} orașe vând o zi la piscină sau pe plajă fără cameră, de la ${o.from} de adult. Prețurile vin de la hoteluri, cele mai multe la telefon; unele le dau doar la cerere.` },
    bikes: { k: "Moto și ATV", h: "Scutere, ATV-uri și buggy", s: (_n: S) => "companii", cta: "Toate companiile",
      p: (o: { n: S; towns: S }) => `${nr(o.n, "companie", "companii")} de închiriere în ${o.towns} orașe: prețuri, garanții și permisul cerut, plus regulile de condus în Cipru.` },
    hikes: { k: "Drumeții", h: "Trasee din pădure până la mare", s: (_n: S) => "trasee", cta: "Toate traseele",
      p: (o: { n: S; areas: S; open: S }) => `${nr(o.n, "traseu", "trasee")} din listele Departamentului Pădurilor și ale Ministerului Turismului din Cipru, în ${o.areas} zone: lungime, durată, dificultate și punctul de plecare pe Google Maps. Acum ${nr(o.open, "traseu este deschis", "trasee sunt deschise")}; majoritatea traseelor din Troodos se închid iarna.` },
    byTown: "Pe orașe",
    byArea: "Pe zone",
    from: (x: S) => `de la ${x}`,
  },
  entries: {
    weather: { t: "Vremea pe luni", d: (n: S) => `Acum și pe luni în ${de(n)} localități, cu temperatura mării, ploile și indicele UV.` },
    rent: { t: "Închirieri auto", d: (from: S) => `Mașini de la ${from} pe zi în orașe și la ambele aeroporturi.` },
    food: { d: (n: S) => `${de(n)} restaurante: povestea lor, ce să comanzi, sezonul și fotografii.` },
    /** n: rental companies */
    bikes: { d: (n: S) => `${nr(n, "firmă care închiriază", "firme care închiriază")} scutere, motociclete, ATV-uri și buggy-uri: prețuri, garanții și permisul cerut.` },
    /** n: hotels; from: the lowest adult price */
    daypass: { d: (n: S, from: S) => `${nr(n, "hotel", "hoteluri")} unde poți petrece o zi la piscină sau pe plajă, de la ${from} de adult.` },
    /** n: places on the places-to-visit page */
    places: { d: (n: S) => `${nr(n, "loc", "locuri")} din cele mai văzute reels despre Cipru: plaje, sate, ruine, taverne, hoteluri și beach cluburi, cu punctul pe hartă.` },
    /** n: trails on the hikes page */
    hikes: { d: (n: S) => `${nr(n, "traseu", "trasee")} de drumeție de la Troodos la Capul Greco: lungime, durată, dificultate și care sunt deschise.` },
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
  /** Line under a town tile and on the "More for your trip" links. Each value is optional; the ones given are joined
   *  with " · ". food: restaurants; dp: hotels with a day pass; bikes: rental companies. */
  counts: (o: { food?: S; dp?: S; bikes?: S }) => [
    o.food && nr(o.food, "restaurant", "restaurante"),
    o.dp && nr(o.dp, "day pass", "day pass-uri"),
    o.bikes && nr(o.bikes, "închiriere moto", "închirieri moto"),
  ].filter(Boolean).join(" · "),
  /** "More for your trip" block. n: town name in the nominative, as the site shows it; p: a price. */
  explore: {
    h: "Util pentru călătorie",
    weatherIn: (n: S) => `Vremea în ${n} pe luni`,
    dpIn: (n: S) => `Day pass la hotelurile din ${n}`,
    /** n: area name as the places page shows it ("Paphos", "Latchi & Akamas") */
    placesIn: (n: S) => `Ce să vezi: ${n}`,
    hikesIn: (n: S) => `Drumeții: ${n}`,
    dpFrom: (p: S) => `de la ${p} de adult`,
  },
  monthsH: "Planifică pe luni",
  monthsLead: "Pentru fiecare lună: harta insulei, cele mai calde locuri, marea și la ce să te aștepți.",
  photosH: "Fotografii",
  photosNote: "Fotografii de pe Wikimedia Commons, redimensionate și decupate pentru web.",
  venuePhotosNote: "Fotografiile de pe cardurile restaurantelor, hotelurilor și ale altor localuri provin de pe site-urile lor proprii; linkul se află pe fiecare card.",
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
    "hikes-akamas": "Coasta Akamas văzută de pe un traseu de drumeție deasupra mării",
    "places-kourion": "Teatrul antic din Kourion, deasupra mării, lângă Limassol",
    "cape-greco-caves": "Peșteri marine la Capul Greco",
    "daypass-coral-bay-pool": "O piscină de hotel cu palmieri lângă mare, în Coral Bay, aproape de Paphos",
    "bikes-akamas-track": "Un drum de pământ prin peninsula Akamas, cu marea în depărtare",
  } as Record<string, S>,
} satisfies PortalDict;
