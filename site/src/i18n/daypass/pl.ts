// Hotel day passes, Polish. Same keys and signatures as en.ts.
// The term is „karnet dzienny” (with „day pass” in the nav and once in the lead, as Polish travellers search for it).
// Names passed into functions are not declined: they go after a noun or before a colon («Pogoda Limassol…»,
// «Amara: pytania»), as in ../bikes/pl.ts. The month in `v` comes in the nominative («grudzień 2026»), so `inM` turns it
// into «w grudniu 2026». Hotel names, Instagram handles and street names stay in Latin script.
import type { DaypassDict, IndexV, QA, S } from "./en";

/** Month names in the locative, after «w». */
const LOC: Record<string, string> = {
  styczeń: "styczniu", luty: "lutym", marzec: "marcu", kwiecień: "kwietniu", maj: "maju", czerwiec: "czerwcu",
  lipiec: "lipcu", sierpień: "sierpniu", wrzesień: "wrześniu", październik: "październiku", listopad: "listopadzie", grudzień: "grudniu",
};
/** «grudzień 2026» → «w grudniu 2026» */
const inM = (m: S) => "w " + m.replace(/^\S+/, (w) => LOC[w.toLowerCase()] ?? w);

export const daypassPl = {
  nav: "Day pass w hotelach",
  index: {
    h1: "Karnety dzienne w hotelach na Cyprze",
    seoTitle: "Day pass w hotelach na Cyprze: ceny karnetów dziennych",
    desc: (v: IndexV) => `Karnety dzienne w hotelach na Cyprze z cenami podanymi przez same hotele (${v.month}): baseny, plaża, all inclusive i spa, hotele tylko dla dorosłych.`,
    lead: (v: IndexV) => `Karnet dzienny (day pass) pozwala przez jeden dzień korzystać z basenów, plaży i leżaków hotelu bez nocowania w nim. Poniżej znajdziesz hotele w Pafos, Limassolu, Larnace, Ayia Napie, Protaras, Nikozji i w górach, z cenami od samych hoteli (${v.month}).`,
    tableH: "Wszystkie hotele i ceny",
    tableNote: (v: IndexV) => `Cena za osobę za jeden dzień, w euro, podana przez hotel telefonicznie ${inM(v.month)}. ${v.fromSite}: cena ze strony hotelu. Zapytaj w hotelu, do jakiego wieku obowiązuje cena dla dzieci. Kreska w kolumnie „Dzieci” oznacza, że hotel nie podał ceny dla dzieci – często dlatego, że przyjmuje tylko dorosłych.`,
    cols: { hotel: "Hotel", town: "Miasto", stars: "Gwiazdki", adult: "Dorośli", child: "Dzieci", ai: "All inclusive", spa: "Spa", adultsOnly: "Tylko dla dorosłych" },
    yes: "Tak",
    no: "—",
    onRequest: "Na zapytanie",
    townsH: "Według miast",
    howH: "Jak powstają te strony",
    how: [
      "Ceny podały nam hotele telefonicznie w grudniu 2026 roku. Dla Ayã Resort, The Agora Hotel, Pendeli Resort i Semiramis wzięliśmy je w tym samym miesiącu ze strony hotelu. Hotele zmieniają je w zależności od sezonu, więc przed wyjazdem zadzwoń do hotelu lub napisz e-mail; większość prosi o rezerwację dzień wcześniej, a niektóre sprzedają tylko kilka karnetów dziennie.",
      "Informacje o tym, co obejmuje karnet, o godzinach i zasadach pochodzą ze stron samych hoteli, od sprzedawców karnetów dziennych, z opinii i lokalnych przewodników. Wszystkie źródła są wymienione na dole strony każdego hotelu. Nie korzystaliśmy z tych karnetów w imieniu portalu i nie wystawiamy hotelom ocen.",
      "Zdjęcia zostają na Instagramie. Posty pojawiają się na stronie dopiero po naciśnięciu „Zobacz posty na Instagramie”; do tego momentu strona niczego z Instagrama nie wczytuje.",
    ],
    faqH: "Karnety dzienne: pytania",
    faq: (v: IndexV): QA[] => [
      { q: "Czym jest hotelowy karnet dzienny?", a: "To bilet na jeden dzień do hotelu, w którym nie nocujesz: korzystasz z basenów i zwykle z leżaka i ręcznika, czasem też z plaży, lunchu, napojów lub spa. Przyjeżdżasz rano i wyjeżdżasz wieczorem, bez pokoju." },
      { q: "Ile kosztuje karnet dzienny na Cyprze?", a: `Na tej liście od ${v.cheapest} do ${v.dearest} za osobę dorosłą; typowa cena to ${v.median}. Ceny hotele podały telefonicznie albo publikują je na swoich stronach (${v.month}).` },
      { q: "Które hotele sprzedają karnet dzienny all inclusive?", a: `${v.allInclusive}. Jedzenie i napoje są wtedy wliczone w cenę.` },
      { q: "Które karnety dzienne są tylko dla dorosłych?", a: `${v.adultsOnly}. Te hotele nie sprzedają karnetów dzieciom.` },
    ],
  },
  ui: {
    factsH: "W skrócie",
    stars: "Kategoria",
    starsN: (n: S) => `Hotel ${n}-gwiazdkowy`,
    price: "Cena",
    includes: "W cenie",
    hours: "Godziny",
    booking: "Rezerwacja",
    season: "Kiedy",
    address: "Adres",
    map: "Otwórz w Mapach Google",
    website: "Strona internetowa",
    phone: "Telefon",
    perAdult: "za osobę dorosłą, za cały dzień",
    perPair: "za dwie osoby, za cały dzień",
    adult: (p: S) => `Dorośli ${p}`,
    pair: (p: S) => `${p} za dwie osoby`,
    /** the cheapest session of a hotel that sells sessions and not a day */
    session: (p) => `Sesja od ${p}`,
    child: (p: S) => `dzieci ${p}`,
    checked: (d: S) => `Sprawdzono: ${d}. Ceny i zasady się zmieniają – przed wizytą zadzwoń do hotelu lub zajrzyj na jego Instagram.`,
    checkedNoIg: (d: S) => `Sprawdzono: ${d}. Ceny i zasady się zmieniają – przed wizytą zadzwoń do hotelu.`,
    photosH: (n: S) => `${n} na Instagramie`,
    own: "Post hotelu",
    guest: "Post gościa",
    load: "Zobacz posty na Instagramie",
    frame: (by: S) => `Post @${by} na Instagramie`,
    faqH: (n: S) => `${n}: pytania`,
    sourcesH: "Źródła",
    sourcesNote: "Sami nie korzystaliśmy z tego karnetu dziennego. Ta strona powstała na podstawie poniższych źródeł, opisanych własnymi słowami.",
    kind: {
      phone: "cena podana przez hotel telefonicznie", own: "Instagram lub Facebook hotelu", site: "strona hotelu", review: "opinia",
      guide: "przewodnik turystyczny", listing: "wpis w katalogu", news: "artykuł prasowy", reseller: "sprzedawca karnetów dziennych", instagram: "post gościa na Instagramie",
    } as Record<S, S>,
    allInclusive: "All inclusive",
    spa: "Spa w cenie",
    adultsOnly: "Tylko dla dorosłych",
    moreH: (n: S) => `${n}: inne karnety dzienne`,
    moreAll: "Wszystkie karnety dzienne w hotelach na Cyprze",
    weatherLink: (n: S) => `Pogoda ${n} miesiąc po miesiącu`,
    foodLink: (n: S) => `Restauracje ${n}`,
  },
} satisfies DaypassDict;
