// Water parks, Polish. Same keys and signatures as en.ts.
// A water park is «park wodny», a floating one «pływający park», a splash park «wodny plac zabaw», a lazy river «leniwa
// rzeka»; a hotel day pass is «karnet dzienny», as in ../daypass/pl.ts. Nouns after a count agree with it through pl()
// (as in ../wineries/pl.ts). Park, slide and hotel names, street names and Instagram handles stay in Latin script.
import type { ParksDict, QA, S } from "./en";

/** Polish plural for a formatted number: 1 / 2–4, 22–24… (not 12–14) / everything else («5 miejsc», «22 miejsca»). */
const pl = (s: S, one: S, few: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), a = n % 10, b = n % 100;
  return n === 1 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};
const places = (n: S) => pl(n, "miejsce", "miejsca", "miejsc");

export const parksPl = {
  nav: "Parki wodne",
  /** /water-parks/: the parks, the sea parks, hotels with slides, one table, general questions */
  index: {
    h1: "Parki wodne na Cyprze",
    seoTitle: "Parki wodne na Cyprze: ceny biletów, zjeżdżalnie i sezon",
    desc: "Porównanie parków wodnych na Cyprze: WaterWorld, Fasouri Watermania, Aphrodite, pływające parki i hotele ze zjeżdżalniami. Ceny biletów, limity wzrostu, sezon.",
    lead: "Cypr ma trzy duże parki wodne, po jednym koło Ayia Napy, Limassolu i Pafos, a do tego pływające parki na morzu i hotele, które wpuszczają na swoje zjeżdżalnie gości jednodniowych. Tutaj zestawiamy je obok siebie: ceny biletów z datami, wymagany wzrost, miesiące otwarcia i to, co czeka na małe dzieci.",
    groups: { park: "Duże parki wodne", sea: "Parki na morzu", hotel: "Hotele ze zjeżdżalniami" },
    hotelP: "Te hotele sprzedają karnet dzienny (day pass) osobom, które w nich nie nocują. Cena dotyczy całego karnetu, a to, co obejmuje, w każdym hotelu wygląda inaczej.",
    tableH: "Porównanie wszystkich parków wodnych",
    /** n: number of rows in the table */
    tableNote: (n: S) => `${n} ${places(n)}. Ceny dotyczą biletu całodziennego lub hotelowego karnetu dziennego, z rokiem, z którego pochodzą; kreska oznacza, że ceny nie znaleźliśmy. Kliknij nazwę, aby otworzyć stronę miejsca.`,
    cols: { park: "Park lub hotel", place: "Gdzie", kind: "Rodzaj", adult: "Dorośli", child: "Dzieci", extras: "Co jest na miejscu", season: "Sezon" },
    /** a price for less than a day; p: the price */
    halfHour: (p: S) => `${p} za pół godziny`,
    howH: "Jak powstają te strony",
    how: [
      "Nie odwiedzaliśmy tych parków w imieniu portalu i nie wystawiamy im ocen. Każda strona zbiera to, co park publikuje o sobie, artykuły prasowe i opinie gości z datami, a wszystkie źródła są wymienione na dole strony.",
      "Ceny hotelowe znamy z naszych telefonów do hoteli w grudniu 2026 roku. Ceny parków to ostatnie, jakie parki opublikowały; większość ustali nowe na sezon 2027.",
      "Każdy park liczy zjeżdżalnie po swojemu, często razem z basenami, dlatego podajemy te liczby jako informację samego parku.",
      "Zdjęcia zostają na Instagramie. Posty pojawiają się na stronie dopiero po naciśnięciu „Zobacz posty na Instagramie”; do tego momentu strona niczego z Instagrama nie wczytuje.",
    ],
    faqH: "Parki wodne na Cyprze: pytania",
    faq: [
      { q: "Ile kosztuje park wodny na Cyprze?", a: "Latem 2026 roku bilet dla osoby dorosłej kosztował 50 € w WaterWorld w Ayia Napie (47 € online) i 36 € w Aphrodite Waterpark w Pafos, gdzie dzieci od 3 do 11 lat płaciły 20 €. Fasouri Watermania w Limassolu nie opublikowała ceny biletu dziennego. Hotelowe karnety dzienne ze zjeżdżalniami zaczynają się od 20 € za osobę dorosłą w King Evelthon." },
      { q: "Kiedy parki wodne są otwarte?", a: "W ciepłej połowie roku. W 2026 roku Aphrodite otworzył się pod koniec marca, WaterWorld 2 kwietnia, a Fasouri 8 maja; Fasouri zakończył sezon 11 października, a dwa pozostałe pod koniec października. Żaden z tej trójki nie działa zimą." },
      { q: "Który park wodny jest najlepszy dla małych dzieci?", a: "Wszystkie trzy duże parki mają osobną strefę dla dzieci z płytkimi basenami i małymi zjeżdżalniami, a do WaterWorld i Aphrodite dzieci poniżej 3 lat wchodzą za darmo. Na większość dużych zjeżdżalni trzeba mieć około 1,20 m wzrostu, więc dla maluchów może wystarczyć hotel z wodnym placem zabaw." },
      { q: "Czy na zjeżdżalniach obowiązuje minimalny wzrost?", a: "Tak, na większości dużych: zwykle 1,20 m, a na najbardziej stromych w WaterWorld 1,40 m. Niektóre mają też limit wagi lub wieku. Na stronie każdego parku są te ograniczenia, które znaleźliśmy." },
      { q: "Czy można korzystać z hotelowych zjeżdżalni bez noclegu w hotelu?", a: "W niektórych hotelach tak, z karnetem dziennym. King Evelthon i Leonardo Laura Beach & Splash koło Pafos mają własne parki wodne, a w kilku hotelach w Limassolu jest basen z jedną lub dwiema zjeżdżalniami." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of places in the table */
    d: (n: S) => `${n} ${places(n)} ze zjeżdżalniami: duże parki, parki na morzu i hotele, z cenami i sezonem.`,
    k: "Parki wodne",
    h: "Zjeżdżalnie, fale i leniwe rzeki",
    s: (n: S) => `${places(n)} ze zjeżdżalniami lub wodnym placem zabaw`,
    p: (v: { n: S; hotels: S }) => `Trzy duże parki wodne, pływające parki na morzu oraz ${v.hotels} ${pl(v.hotels, "hotel, który wpuszcza", "hotele, które wpuszczają", "hoteli, które wpuszczają")} gości jednodniowych na swoje zjeżdżalnie lub wodny plac zabaw: ceny biletów z datami, wymagany wzrost i miesiące otwarcia.`,
    cta: "Wszystkie parki wodne",
    alt: "Basen z falami i zjeżdżalnie w WaterWorld w Ayia Napie",
  },
  ui: {
    factsH: "W skrócie",
    since: "Działa od",
    place: "Gdzie",
    address: "Adres",
    kind: "Rodzaj",
    tickets: "Bilety",
    hours: "Godziny",
    season: "Sezon",
    extras: "Co jest na miejscu",
    map: "Otwórz w Mapach Google",
    website: "Strona internetowa",
    phone: "Telefon",
    checked: (d: S) => `Sprawdzono: ${d}. Ceny i godziny zmieniają się co sezon – przed wyjazdem zajrzyj na stronę parku albo zadzwoń.`,
    photosH: (n: S) => `${n} na Instagramie`,
    own: "Post parku",
    guest: "Post gościa",
    load: "Zobacz posty na Instagramie",
    frame: (by: S) => `Post @${by} na Instagramie`,
    faqH: (n: S) => `${n}: pytania`,
    sourcesH: "Źródła",
    sourcesNote: "Sami tu nie byliśmy. Ta strona powstała na podstawie poniższych źródeł, opisanych własnymi słowami.",
    kindSrc: {
      own: "strona lub profile parku", official: "źródło oficjalne", map: "mapa", site: "strona internetowa", instagram: "post na Instagramie",
      review: "opinia", guide: "przewodnik turystyczny", listing: "wpis w katalogu", news: "artykuł prasowy",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    kinds: { park: "Park wodny", "sea-park": "Park na morzu", hotel: "Hotel" } as Record<S, S>,
    feature: {
      slides: "Zjeżdżalnie", "wave-pool": "Basen z falami", "lazy-river": "Leniwa rzeka", "kids-area": "Strefa dla dzieci", food: "Jedzenie",
      lockers: "Szafki", sunbeds: "Leżaki", parking: "Parking", transfer: "Transfer z hotelu",
    } as Record<S, S>,
    /** chips with prices; p: the price ("€36") */
    adultChip: (p: S) => `Dorośli ${p}`,
    childChip: (p: S) => `Dzieci ${p}`,
    allYear: "Otwarte cały rok",
    seasonal: "Zamknięte zimą",
    /** chip on a hotel's card; p: the adult price of its day pass */
    dayPass: (p: S) => `Karnet dzienny ${p}`,
    moreH: "Inne parki wodne na Cyprze",
    weatherLink: (n: S) => `Pogoda ${n} miesiąc po miesiącu`,
    rentLink: (n: S) => `Wynajem samochodów ${n}`,
    beachLink: (n: S) => `Plaża: ${n}`,
  },
} satisfies ParksDict;
