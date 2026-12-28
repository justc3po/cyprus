// Spas, hammams, banyas and saunas, Polish. Same keys and signatures as en.ts.
// A hammam is «hammam» throughout (not «łaźnia turecka»); a banya is «bania» («ruska bania»); a venue is «obiekt».
// Nouns after a count agree with it through pl() (as in ../portal/pl.ts). Place and hotel names, Instagram handles and
// street names stay in Latin script.
import type { SpaDict, S } from "./en";

/** Polish plural for a formatted number: 1 / 2–4, 22–24… (not 12–14) / everything else («5 miejsc», «21 miejsc»). */
const pl = (s: S, one: S, few: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), a = n % 10, b = n % 100;
  return n === 1 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};

export const spaPl = {
  nav: "Spa i sauny",
  /** /spa/: towns and how the pages are made */
  index: {
    h1: "Spa, hammamy i sauny na Cyprze",
    seoTitle: "Spa, hammamy, banie i sauny na Cyprze według miast",
    desc: "Hammamy, ruskie banie, sauny i day spa na Cyprze, miasto po mieście: co jest w środku, ceny z datami, rezerwacje i miesiące otwarcia.",
    lead: "Osobna strona dla każdego miejsca, według miast: tureckie i osmańskie hammamy, ruskie banie, kompleksy saun, day spa i spa hotelowe, które przyjmują gości z zewnątrz. Co jest w środku, jak wygląda wizyta, ceny w takiej postaci, w jakiej je opublikowano, i czy obiekt działa zimą.",
    townsH: "Miasta",
    listH: "Miejsca",
    count: (n: S) => `Miejsca: ${n}`,
    howH: "Jak powstają te strony",
    how: [
      "Nie odwiedzaliśmy tych miejsc w imieniu portalu i nie wystawiamy im ocen. Każda strona zbiera to, co obiekt publikuje o sobie, co publikowali goście i co pisała prasa, a wszystkie źródła są wymienione na dole strony.",
      "Ceny i godziny otwarcia się zmieniają. Każda cena na tych stronach ma datę i źródło; przed wizytą sprawdź wszystko bezpośrednio w obiekcie i zarezerwuj, jeśli tego wymaga.",
      "Zdjęcia zostają na Instagramie. Posty pojawiają się na stronie dopiero po naciśnięciu „Zobacz posty na Instagramie”; do tego momentu strona niczego z Instagrama nie wczytuje.",
    ],
    tableH: "Wszystkie spa i sauny w jednej tabeli",
    tableNote: "Ceny w takiej postaci, w jakiej opublikowało je dane miejsce, z datą. Przed wizytą sprawdź je u źródła.",
    cols: { place: "Miejsce", town: "Miasto", type: "Rodzaj", price: "Ceny", season: "Otwarte" },
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} ${pl(n, "miejsce", "miejsca", "miejsc")}: hammamy, banie, sauny i spa, miasto po mieście`,
    k: "Spa i sauny",
    h: "Hammamy, banie i spa",
    s: (n: S) => `${pl(n, "miejsce", "miejsca", "miejsc")} z własną stroną`,
    p: (v: { n: S; towns: S }) => `${v.n} ${pl(v.n, "miejsce", "miejsca", "miejsc")} w ${v.towns} ${pl(v.towns, "mieście", "miastach", "miastach")}: osmańskie hammamy, ruskie banie, kompleksy saun, day spa i spa hotelowe otwarte dla gości z zewnątrz. Co jest w środku, ceny z datami i czy trzeba rezerwować.`,
    cta: "Wszystkie spa i sauny",
    alt: "Kopuły i kamienne mury osmańskiego hammamu Hamam Omerye na starym mieście w Nikozji",
    count: (n: S) => `spa: ${n}`,
  },
  ui: {
    factsH: "W skrócie",
    since: "Działa od",
    kind: "Co to jest",
    hotel: "Hotel",
    price: "Ceny",
    season: "Otwarte",
    address: "Adres",
    map: "Otwórz w Mapach Google",
    website: "Strona internetowa",
    phone: "Telefon",
    checked: (d: S) => `Sprawdzono: ${d}. Ceny i godziny otwarcia się zmieniają – przed wizytą zajrzyj na stronę lub Instagram obiektu.`,
    checkedNoIg: (d: S) => `Sprawdzono: ${d}. Ceny i godziny otwarcia się zmieniają – przed wizytą zadzwoń do obiektu.`,
    photosH: (n: S) => `${n} na Instagramie`,
    own: "Post obiektu",
    guest: "Post gościa",
    load: "Zobacz posty na Instagramie",
    frame: (by: S) => `Post @${by} na Instagramie`,
    faqH: (n: S) => `${n}: pytania`,
    sourcesH: "Źródła",
    sourcesNote: "Sami tu nie byliśmy. Ta strona powstała na podstawie poniższych źródeł, opisanych własnymi słowami.",
    kindSrc: {
      own: "Instagram lub Facebook obiektu", site: "strona obiektu", instagram: "post gościa na Instagramie", review: "opinia",
      guide: "przewodnik turystyczny", listing: "wpis w katalogu", news: "artykuł prasowy",
    } as Record<S, S>,
    kinds: { hammam: "Hammam", banya: "Bania", sauna: "Sauna", spa: "Spa" } as Record<S, S>,
    weatherLink: (n: S) => `Pogoda ${n} miesiąc po miesiącu`,
    rentLink: (n: S) => `Wynajem samochodów ${n}`,
    foodLink: (n: S) => `Restauracje ${n}`,
    allYear: "Otwarte cały rok",
    seasonal: "Zamknięte zimą",
  },
} satisfies SpaDict;
