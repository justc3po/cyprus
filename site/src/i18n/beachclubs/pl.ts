// Beach clubs, Polish. Same keys and signatures as en.ts.
// The term is «beach club» (declined: «beach cluby», «beach clubów»), as Polish travellers write and search for it; a
// beach bar is «bar plażowy», a cabana is «cabana» («cabany»). Nouns after a count agree with it through pl() (as in
// ../wineries/pl.ts). Club, hotel and street names and Instagram handles stay in Latin script.
import type { ClubsDict, QA, S } from "./en";

/** Polish plural for a formatted number: 1 / 2–4, 22–24… (not 12–14) / everything else («5 barów», «22 bary»). */
const pl = (s: S, one: S, few: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), a = n % 10, b = n % 100;
  return n === 1 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};
const clubs = (n: S) => pl(n, "beach club lub bar plażowy", "beach cluby i bary plażowe", "beach clubów i barów plażowych");

export const clubsPl = {
  nav: "Beach cluby",
  /** /beach-clubs/: every club by area, one table, how the pages are made, general questions */
  index: {
    h1: "Beach cluby na Cyprze",
    seoTitle: "Beach cluby na Cyprze: ceny leżaków, baseny i DJ-e",
    desc: "Beach cluby i bary plażowe na Cyprze z własnymi leżakami, według rejonów: ceny leżaków, baseny, muzyka, jedzenie, rezerwacja i to, co działa zimą.",
    lead: "Osobna strona dla każdego beach clubu i baru plażowego, który ma własne leżaki i przyjmuje gości z zewnątrz, od Nissi Bay po Latchi. Ile kosztuje leżak i co jest w cenie, czy jest basen lub DJ, jak zarezerwować miejsce i kiedy kończy się sezon – a przy każdej cenie data.",
    areasH: "Rejony",
    marksH: "Wyróżnienie",
    listH: "Beach cluby",
    count: (n: S) => `Beach cluby: ${n}`,
    tableH: "Porównanie wszystkich beach clubów",
    /** n: number of clubs in the table */
    tableNote: (n: S) => `${n} ${clubs(n)}. Leżaki: ostatnia cena, jaką znaleźliśmy, co się za nią dostaje i z którego roku pochodzi; kreska oznacza, że ceny nie znaleźliśmy. Kliknij nazwę, aby otworzyć stronę miejsca.`,
    cols: { club: "Beach club", place: "Gdzie", kind: "Rodzaj", beds: "Leżaki", extras: "Co jest na miejscu", booking: "Rezerwacja", season: "Sezon" },
    howH: "Jak powstają te strony",
    how: [
      "Nie odwiedzaliśmy tych miejsc w imieniu portalu i nie wystawiamy im ocen. Każda strona zbiera to, co klub publikuje o sobie, doniesienia lokalnej prasy i opinie gości z datami, a wszystkie źródła są wymienione na dole strony.",
      "Żeby trafić na listę, miejsce musi mieć własne leżaki, przyjmować osoby, które nie są gośćmi hotelu, i dawać znaki życia w sezonie 2026. Hotele, które sprzedają dzień przy basenie, są w dziale karnetów dziennych (day pass).",
      "Ceny zmieniają się co sezon i często są inne w dni powszednie, a inne w weekendy. Mniej więcej dla jednej trzeciej klubów nie znaleźliśmy żadnej ceny; wtedy piszemy o tym wprost, zamiast zgadywać. Zanim pojedziesz, zadzwoń albo napisz, zwłaszcza w lipcu i sierpniu.",
      "Zdjęcia zostają na Instagramie. Posty pojawiają się na stronie dopiero po naciśnięciu „Zobacz posty na Instagramie”; do tego momentu strona niczego z Instagrama nie wczytuje.",
    ],
    faqH: "Beach cluby na Cyprze: pytania",
    faq: [
      { q: "Ile kosztuje dzień w beach clubie na Cyprze?", a: "Rozpiętość jest duża. W 2026 roku leżak albo para leżaków kosztowały od 3,50 € do 10 € w prostych barach plażowych, 20–30 € za osobę w klubie z pełną obsługą, takim jak Antasia w Pafos, 50–70 € za dwie osoby w Riva Beachouse w Ayia Napie i 50 € za osobę w Nammos w Limassolu. Jedzenie i napoje prawie wszędzie są płatne osobno." },
      { q: "Czy leżak trzeba rezerwować z wyprzedzeniem?", a: "W klubach w Ayia Napie i Limassolu warto to zrobić w lipcu i sierpniu oraz w weekendy przez całe lato. Kilka z nich przyjmuje rezerwacje online i prosi o zaliczkę albo całą kwotę z góry. W mniejszych barach plażowych zwykle po prostu się przychodzi." },
      { q: "Czy na Cyprze są bezpłatne leżaki?", a: "Niektóre bary plażowe pozwalają korzystać z leżaków za darmo gościom, którzy zamawiają jedzenie lub napoje, na przykład dwa w Argace koło Polis. Na plażach publicznych zawsze można za darmo rozłożyć własny ręcznik, a leżaki gminne mają urzędowe ceny maksymalne." },
      { q: "Które beach cluby działają zimą?", a: "Większość zamyka się między listopadem a marcem lub kwietniem. Kilka w Larnace i Limassolu działa przez cały rok jako restauracje, czasem z kilkoma leżakami w ciepłe dni. Tabela pokazuje, co każdy klub podaje o swoim sezonie." },
      { q: "Czy można przyjść z dziećmi?", a: "Zwykle tak, a kilka klubów ma plac zabaw albo płytką wodę przed sobą. W niektórych basen lub strefa przy barze są tylko dla dorosłych, a dni imprezowe z DJ-ami są głośne, więc sprawdź stronę klubu i jego wydarzenia na dany dzień." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of clubs */
    d: (n: S) => `${n} ${clubs(n)}: ceny leżaków, baseny, muzyka i sezon.`,
    k: "Beach cluby",
    h: "Wybierz swoje miejsce nad morzem",
    s: (n: S) => `${pl(n, "beach club", "beach cluby", "beach clubów")} z własną stroną`,
    p: (v: { n: S; areas: S }) => `${v.n} ${clubs(v.n)} w ${v.areas} ${pl(v.areas, "rejonie", "rejonach", "rejonach")}: ile kosztuje leżak i co jest w cenie, gdzie jest basen lub DJ, jak zarezerwować miejsce i kto działa zimą.`,
    cta: "Wszystkie beach cluby",
    alt: "Parasole ze strzechy, leżaki i palmy nad morzem koło Pafos",
  },
  ui: {
    factsH: "W skrócie",
    since: "Działa od",
    place: "Plaża",
    address: "Adres",
    kind: "Rodzaj",
    hotel: "Hotel",
    beds: "Leżaki",
    booking: "Rezerwacja",
    hours: "Godziny",
    season: "Sezon",
    minAge: "Wiek",
    /** n: minimum age */
    minAgeV: (n: S) => `Od ${n} lat`,
    map: "Otwórz w Mapach Google",
    website: "Strona internetowa",
    phone: "Telefon",
    checked: (d: S) => `Sprawdzono: ${d}. Godziny i ceny się zmieniają – przed wyjazdem zajrzyj na stronę lub Instagram klubu albo zadzwoń.`,
    checkedNoIg: (d: S) => `Sprawdzono: ${d}. Godziny i ceny się zmieniają – przed wyjazdem zadzwoń do klubu.`,
    photosH: (n: S) => `${n} na Instagramie`,
    own: "Post klubu",
    guest: "Post gościa",
    load: "Zobacz posty na Instagramie",
    frame: (by: S) => `Post @${by} na Instagramie`,
    faqH: (n: S) => `${n}: pytania`,
    sourcesH: "Źródła",
    sourcesNote: "Sami tu nie byliśmy. Ta strona powstała na podstawie poniższych źródeł, opisanych własnymi słowami.",
    kindSrc: {
      own: "strona lub profile klubu", official: "źródło oficjalne", map: "mapa", site: "strona internetowa", instagram: "post na Instagramie",
      review: "opinia", guide: "przewodnik turystyczny", listing: "wpis w katalogu", news: "artykuł prasowy",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    kinds: { "beach-club": "Beach club", "beach-bar": "Bar plażowy" } as Record<S, S>,
    feature: { cabanas: "Cabany", pool: "Basen", dj: "DJ-e", events: "Wydarzenia", watersports: "Sporty wodne", kids: "Dla dzieci", parking: "Parking" } as Record<S, S>,
    /** what a published price buys; p: the price ("€30" or "€50 – €70") */
    per: {
      bed: (p: S) => `${p} za leżak`, two: (p: S) => `${p} za dwie osoby`, set: (p: S) => `${p} za zestaw`,
      person: (p: S) => `${p} za osobę`, group: (p: S) => `${p} za 2–4 osoby`,
    },
    bedFree: "Bezpłatne dla gości, którzy coś zamówią",
    /** chip on a card; p: the price with its unit */
    bedChip: (p: S) => `Leżaki: ${p}`,
    bookings: { required: "Wymagana", advised: "Zalecana", "walk-in": "Bez rezerwacji", unknown: "Zapytaj wcześniej" } as Record<S, S>,
    allYear: "Otwarte cały rok",
    seasonal: "Zamknięte zimą",
    weatherLink: (n: S) => `Pogoda ${n} miesiąc po miesiącu`,
    rentLink: (n: S) => `Wynajem samochodów ${n}`,
    /** link from a club's page to our page about the beach it stands on; n: beach name */
    beachLink: (n: S) => `Plaża: ${n}`,
    /** link to our restaurant page of the same place; n: its name */
    foodPageLink: (n: S) => `${n} jako restauracja`,
    /** link from our restaurant page to the club page of the same place; n: its name */
    clubPageLink: (n: S) => `${n}: leżaki i beach club`,
  },
} satisfies ClubsDict;
