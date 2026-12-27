// Portal home page, Polish. Same keys and signatures as en.ts. As in ../pl.ts, counts stand where the noun form does
// not depend on the number («w 120 miejscowościach», «opisy 3 restauracji»); Pafos and Omodos are not declined.
import type { PortalDict } from "./en";
import { pl as plWeather } from "../pl";
const plMN: readonly string[] = plWeather.monthName;
const plIn = (i: number) => plWeather.inM(i);

type S = string;
/** Polish plural for a formatted number: 1 / 2–4, 22–24… (not 12–14) / everything else («5 hoteli», «21 hoteli»). */
const pl = (s: S, one: S, few: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), a = n % 10, b = n % 100;
  return n === 1 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};

export const portalPl = {
  seoTitle: "Cypr: wynajem auta, pogoda, restauracje, day pass w hotelu",
  desc: (n: S) => `Cypr miesiąc po miesiącu: pogoda w ${n} miejscowościach, temperatura wody, ceny wynajmu aut, restauracje, karnety dzienne w hotelach i wynajem quadów.`,
  heroKicker: "Przewodnik po wyspie",
  heroSub: "Pogoda w każdym mieście i każdej wsi, wynajem samochodów po prawdziwych cenach, miejsca, gdzie zjeść, i hotelowe baseny, z których można skorzystać przez jeden dzień.",
  heroCta: "Pogoda teraz",
  welcomeH: "Witamy na Cyprze",
  /** o.n: places; o.food: restaurants; o.dp: hotels with a day pass; o.bikes: bike and quad rental companies. */
  welcome: (o: { julTx: S; janTx: S; swim: S; n: S; food: S; dp: S; bikes: S }) => [
    `Cypr jest trzecią co do wielkości wyspą Morza Śródziemnego. Na wybrzeżu w lipcu jest w dzień około ${o.julTx} °C, w styczniu około ${o.janTx} °C, a morze jest wystarczająco ciepłe do kąpieli ${o.swim}.`,
    `Ten serwis zbiera praktyczne informacje w jednym miejscu: pogodę we wszystkich ${o.n} miejscowościach, teraz i w poszczególnych miesiącach; ceny wynajmu samochodów z aktualnego wyszukiwania; opisy ${o.food} restauracji napisane na podstawie kilku źródeł, z ich listą; ${o.dp} ${pl(o.dp, "hotel, który sprzedaje", "hotele, które sprzedają", "hoteli, które sprzedają")} karnety dzienne na swoje baseny, z cenami od samych hoteli; oraz ${o.bikes} ${pl(o.bikes, "wypożyczalnię", "wypożyczalnie", "wypożyczalni")} skuterów, motocykli i quadów, wraz z przepisami ruchu drogowego.`,
  ],
  planH: "Zaplanuj podróż",
  deep: {
    rent: { k: "Wynajem samochodu", h: "Odbiór na lotnisku lub w mieście", s: (n: S) => pl(n, "oferta", "oferty", "ofert"), cta: "Szukaj auta",
      p: (o: { n: S; towns: S; from: S; nd: S }) => `${o.n} ${pl(o.n, "oferta", "oferty", "ofert")} w ${o.towns} miastach z jednego wyszukiwania, od ${o.from} za dzień; ${o.nd} z nich nie wymaga kaucji. Lotniska w Larnace i Pafos mają własne strony z autami, które odbierzesz zaraz po przylocie.` },
    places: { k: "Co zobaczyć", h: "Gdzie kręci się rolki", s: (n: S) => pl(n, "miejsce", "miejsca", "miejsc"), cta: "Wszystkie miejsca",
      p: (o: { n: S; areas: S }) => `${o.n} ${pl(o.n, "miejsce", "miejsca", "miejsc")} z najchętniej oglądanych rolek o Cyprze na Instagramie, w ${o.areas} regionach: co tam jest, ceny biletów, punkt w Mapach Google i same rolki.` },
    food: { k: "Restauracje", h: "Gdzie zjeść, miasto po mieście", s: (n: S) => pl(n, "restauracja", "restauracje", "restauracji"), cta: "Wszystkie restauracje",
      p: (o: { n: S; towns: S }) => `${o.n} ${pl(o.n, "restauracja", "restauracje", "restauracji")} w ${o.towns} miastach, każda opisana na podstawie kilku źródeł: historia, co zamówić, sezon, dokładny punkt w Mapach Google i zdjęcia z Instagrama.` },
    daypass: { k: "Day pass w hotelach", h: "Hotelowy basen na jeden dzień", s: (n: S) => pl(n, "hotel", "hotele", "hoteli"), cta: "Wszystkie day passy",
      p: (o: { n: S; towns: S; from: S }) => `${o.n} ${pl(o.n, "hotel", "hotele", "hoteli")} w ${o.towns} miastach: dzień przy basenie lub na plaży bez pokoju, od ${o.from} za osobę dorosłą. Ceny pochodzą od hoteli, większość z rozmów telefonicznych; niektóre podają je tylko na zapytanie.` },
    bikes: { k: "Skutery i quady", h: "Skutery, quady i buggy", s: (n: S) => pl(n, "wypożyczalnia", "wypożyczalnie", "wypożyczalni"), cta: "Wszystkie firmy",
      p: (o: { n: S; towns: S }) => `${o.n} ${pl(o.n, "wypożyczalnia", "wypożyczalnie", "wypożyczalni")} w ${o.towns} miastach: ceny, kaucje i wymagane prawo jazdy, a do tego zasady jazdy na Cyprze.` },
    hikes: { k: "Wędrówki", h: "Szlaki od lasu po morze", s: (n: S) => pl(n, "szlak", "szlaki", "szlaków"), cta: "Wszystkie szlaki",
      p: (o: { n: S; areas: S; open: S }) => `${o.n} ${pl(o.n, "szlak", "szlaki", "szlaków")} z list Departamentu Leśnictwa i Ministerstwa Turystyki Cypru, w ${o.areas} regionach: długość, czas przejścia, trudność i start w Mapach Google. Teraz otwartych jest ${o.open}; większość szlaków w Troodos zamyka się na zimę.` },
    byTown: "Według miast",
    byArea: "Według regionów",
    from: (x: S) => `od ${x}`,
  },
  entries: {
    weather: { t: "Pogoda miesiąc po miesiącu", d: (n: S) => `Teraz i w każdym miesiącu dla ${n} miejscowości, z temperaturą wody, opadami i indeksem UV.` },
    rent: { t: "Wynajem samochodów", d: (from: S) => `Samochody od ${from} za dzień w miastach i na obu lotniskach.` },
    food: { d: (n: S) => `Opisy ${n} restauracji: historia, co zamówić, kiedy są otwarte, zdjęcia.` },
    /** n: rental companies */
    bikes: { d: (n: S) => `${n} ${pl(n, "wypożyczalnia", "wypożyczalnie", "wypożyczalni")} skuterów, motocykli, quadów i buggy: ceny, kaucje i wymagane prawo jazdy.` },
    /** n: hotels; from: the lowest adult price */
    daypass: { d: (n: S, from: S) => `${n} ${pl(n, "hotel, w którym", "hotele, w których", "hoteli, w których")} można spędzić dzień na basenie lub na plaży, od ${from} za osobę dorosłą.` },
    /** n: places on the places-to-visit page */
    places: { d: (n: S) => `${n} ${pl(n, "miejsce", "miejsca", "miejsc")} z najpopularniejszych rolek o Cyprze: plaże, wioski, ruiny, tawerny, hotele i beach cluby, z punktem na mapie.` },
    /** n: trails on the hikes page */
    hikes: { d: (n: S) => `${n} ${pl(n, "szlak", "szlaki", "szlaków")} od Troodos po przylądek Greco: długość, czas, trudność i które są otwarte.` },
    best: "Kiedy jechać na Cypr",
    sea: "Temperatura wody",
  },
  seasonsH: "Cypr o każdej porze roku",
  seasonsLead: "Średnie dla wybrzeża. W górach Troodos jest znacznie chłodniej.",
  seasons: ["Zima", "Wiosna", "Lato", "Jesień"],
  seasonText: [
    "Zielone wzgórza, puste plaże i pierwsze kwitnące migdałowce. Na wybrzeżu dni są łagodne, a w górach Troodos pada śnieg i działa niewielki stok narciarski.",
    "Dzikie kwiaty, pogoda na wędrówki i długie wieczory. Do maja morze jest jeszcze chłodne, ale sezon plażowy zaczyna się już na Wielkanoc.",
    "Gorąco, sucho i słonecznie, prawie bez deszczu. Rano pływaj, w południe odpoczywaj, a na chłodniejsze wieczory jedź w góry, do wiosek.",
    "Morze zachowuje letnie ciepło aż do października, upał słabnie, a w winiarskich wioskach trwa winobranie. Pierwsze deszcze przychodzą zwykle w listopadzie.",
  ],
  day: "Dzień",
  sea: "Morze",
  rain: "Dni z deszczem",
  monthsOf: "Miesiące",
  // m arrives in the nominative ("Lipiec"); the locative after «w» comes from the weather dictionary's month order.
  seeMonth: (m: S) => { const i = plMN.indexOf(m); return i < 0 ? `Pogoda: ${m}` : `Pogoda ${plIn(i)}`; },
  townsH: "Miasta i miejsca",
  townsLead: "Typowa temperatura po południu w lipcu i w styczniu.",
  /** Line under a town tile and on the "More for your trip" links. Each value is optional; the ones given are joined
   *  with " · ". food: restaurants; dp: hotels with a day pass; bikes: rental companies. */
  counts: (o: { food?: S; dp?: S; bikes?: S }) => [
    o.food && `${o.food} ${pl(o.food, "restauracja", "restauracje", "restauracji")}`,
    o.dp && `${o.dp} ${pl(o.dp, "karnet dzienny", "karnety dzienne", "karnetów dziennych")}`,
    o.bikes && `${o.bikes} ${pl(o.bikes, "wypożyczalnia motocykli", "wypożyczalnie motocykli", "wypożyczalni motocykli")}`,
  ].filter(Boolean).join(" · "),
  /** "More for your trip" block. n: town name in the nominative, as the site shows it; p: a price. */
  explore: {
    h: "Przyda się w podróży",
    weatherIn: (n: S) => `Pogoda ${n} miesiąc po miesiącu`,
    dpIn: (n: S) => `${n}: karnety dzienne w hotelach`,
    /** n: area name as the places page shows it ("Paphos", "Latchi & Akamas") */
    placesIn: (n: S) => `Co zobaczyć: ${n}`,
    hikesIn: (n: S) => `Wędrówki: ${n}`,
    dpFrom: (p: S) => `od ${p} za osobę dorosłą`,
  },
  monthsH: "Planuj według miesięcy",
  monthsLead: "Każdy miesiąc: mapa wyspy, najcieplejsze miejsca, morze i czego się spodziewać.",
  photosH: "Zdjęcia",
  photosNote: "Zdjęcia z Wikimedia Commons, pomniejszone i przycięte na potrzeby strony.",
  venuePhotosNote: "Zdjęcia na kartach restauracji, hoteli i innych miejsc pochodzą z ich własnych stron; link do strony jest na każdej karcie.",
  alt: {
    "hero-petra-tou-romiou": "Petra tou Romiou, skała Afrodyty, na południowym wybrzeżu w pobliżu Pafos",
    "weather-konnos": "Zatoka Konnos koło Ayia Napy w słoneczny dzień",
    "rent-road-faleia": "Czerwony pikap na krętej drodze wśród zielonych wiosennych wzgórz koło Falii",
    "food-meze": "Cypryjskie meze: mięso z grilla, sałatki i dipy na stole w tawernie",
    "winter-troodos": "Góry Troodos widziane ze szczytu Tripylos",
    "spring-akamas": "Zatoka Amfiteatr na półwyspie Akamas po burzy",
    "summer-konnos": "Plaża Konnos z leżakami i przejrzystą wodą",
    "autumn-palms": "Trzy palmy o zachodzie słońca w Ayia Marina Chrysochous",
    "town-paphos": "Port w Pafos i jego średniowieczny fort",
    "town-limassol": "Nadmorska promenada z palmami w Limassolu",
    "town-larnaca": "Średniowieczny fort na nabrzeżu w Larnace",
    "town-ayia-napa": "Łodzie rybackie w porcie w Ayia Napie",
    "town-omodos": "Kościół i kamienne domy we wsi Omodos",
    "hikes-akamas": "Wybrzeże Akamas widziane ze szlaku nad morzem",
    "places-kourion": "Antyczny teatr w Kourion nad morzem koło Limassolu",
    "cape-greco-caves": "Morskie jaskinie na przylądku Greko",
    "daypass-coral-bay-pool": "Hotelowy basen z palmami nad morzem w Coral Bay koło Pafos",
    "bikes-akamas-track": "Polna droga przez półwysep Akamas, w tle morze",
  } as Record<string, S>,
} satisfies PortalDict;
