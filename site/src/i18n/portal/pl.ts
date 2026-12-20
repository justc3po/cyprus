// Portal home page, Polish. Same keys and signatures as en.ts. As in ../pl.ts, counts stand where the noun form does
// not depend on the number («w 120 miejscowościach», «opisy 3 restauracji»); Pafos and Omodos are not declined.
import type { PortalDict } from "./en";
import { pl as plWeather } from "../pl";
const plMN: readonly string[] = plWeather.monthName;
const plIn = (i: number) => plWeather.inM(i);

type S = string;

export const portalPl = {
  seoTitle: "Przewodnik po Cyprze: pogoda, wynajem auta, restauracje",
  desc: (n: S) => `Cypr miesiąc po miesiącu: pogoda teraz i w każdym miesiącu w ${n} miejscowościach, temperatura wody, ceny wynajmu samochodów i restauracje.`,
  heroKicker: "Przewodnik po wyspie",
  heroSub: "Pogoda w każdym mieście i każdej wsi, wynajem samochodów po prawdziwych cenach i miejsca, gdzie zjeść.",
  heroCta: "Pogoda teraz",
  welcomeH: "Witamy na Cyprze",
  welcome: (o: { julTx: S; janTx: S; swim: S; n: S }) => [
    `Cypr jest trzecią co do wielkości wyspą Morza Śródziemnego. Na wybrzeżu w lipcu jest w dzień około ${o.julTx} °C, w styczniu około ${o.janTx} °C, a morze jest wystarczająco ciepłe do kąpieli ${o.swim}.`,
    `Ten serwis zbiera praktyczne informacje w jednym miejscu: pogodę we wszystkich ${o.n} miejscowościach, teraz i w poszczególnych miesiącach; ceny wynajmu samochodów z aktualnego wyszukiwania; oraz strony restauracji napisane na podstawie kilku źródeł, z ich listą.`,
  ],
  planH: "Zaplanuj podróż",
  entries: {
    weather: { t: "Pogoda miesiąc po miesiącu", d: (n: S) => `Teraz i w każdym miesiącu dla ${n} miejscowości, z temperaturą wody, opadami i indeksem UV.` },
    rent: { t: "Wynajem samochodów", d: (from: S) => `Samochody od ${from} za dzień w miastach i na obu lotniskach.` },
    food: { t: "Restauracje w Ayia Napie", d: (n: S) => `Opisy ${n} restauracji: historia, co zamówić, kiedy są otwarte, zdjęcia.` },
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
  monthsH: "Planuj według miesięcy",
  monthsLead: "Każdy miesiąc: mapa wyspy, najcieplejsze miejsca, morze i czego się spodziewać.",
  photosH: "Zdjęcia",
  photosNote: "Zdjęcia z Wikimedia Commons, pomniejszone i przycięte na potrzeby strony.",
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
    "cape-greco-caves": "Morskie jaskinie na przylądku Greko",
  } as Record<string, S>,
} satisfies PortalDict;
