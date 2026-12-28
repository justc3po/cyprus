// Beer bars, Polish: keys and signatures as in en.ts.
// Terms: «bar piwny», «pub», «bar sportowy», «piwo z beczki», «kran», «piwo kraftowe», «browar»; nouns after a count agree
// through pl(), as in ../rooftops/pl.ts. Names passed into functions are not declined, so they stand first or after a colon.
// The reader is «ty», without gendered past forms. Pafos and Protaras are not declined.
import type { BeerDict, S, QA } from "./en";

/** Polish plural for a formatted number: 1 / 2–4, 22–24… (not 12–14) / everything else. */
const pl = (s: S, one: S, few: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), a = n % 10, b = n % 100;
  return n === 1 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};
const barsPubs = (n: S) => pl(n, "bar piwny lub pub", "bary piwne i puby", "barów piwnych i pubów");

export const beerPl = {
  nav: "Bary piwne",
  /** /beer-bars/: every bar with filters, short tips, a table, general questions */
  index: {
    h1: "Bary piwne i puby na Cyprze",
    seoTitle: "Bary piwne, puby i bary sportowe na Cyprze",
    desc: (n: S) => `${n} ${pl(n, "bar piwny, pub lub browar", "bary piwne, puby i browary", "barów piwnych, pubów i browarów")} na Cyprze z filtrem sportu na żywo w telewizji: co jest z beczki, jedzenie, godziny i które działają zimą.`,
    lead: (n: S) => `Piwo kraftowe z cypryjskich browarów, irlandzki pub z meczem na każdym ekranie albo pinta nad morzem. Oto ${n} ${barsPubs(n)}. Przy każdym piszemy, co jest z beczki, czy jest kuchnia, czy pokazują sport i kiedy jest otwarty.`,
    pickH: "Jaki bar na jaką okazję",
    /** `to`: slugs of the bars the line links to */
    picks: [
      { t: "Piwo warzone na miejscu", p: "Golem Brewhouse na starym mieście w Nikozji warzy własne piwo: czeskiego pilznera, stout i kilka IPA. The Brewery w Larnace leje piwo z beczki pod własną nazwą.", to: ["golem-brewhouse", "the-brewery-larnaca"] },
      { t: "Kraft z wielu kranów", p: "Zmieniające się piwa kraftowe: 12 kranów w BrewFellas w Nikozji, 10 w Beeroom w Pafos i około 9 w The Brewing Hand w Larnace.", to: ["brewfellas", "beeroom", "the-brewing-hand"] },
      { t: "Wielki mecz", p: "Bary, które układają wieczory pod piłkę nożną, rugby i Formułę 1: dużo ekranów, a w wieczory wielkich meczów lepiej zarezerwować stolik.", to: ["nags-head-limassol", "moondogs", "oneills-paphos", "tamala-kitchen-bar"] },
      { t: "Irlandzka muzyka co wieczór", p: "W Paddy's w Ayia Napie przez cały sezon, od końca marca do początku listopada, co wieczór gra irlandzka muzyka na żywo.", to: ["paddys-ayia-napa"] },
      { t: "Zimą nad morzem", p: "W Protaras i Pernerze wiele barów zamyka się na zimę. Pig n' Whistle w Kapparis i Tipsy O'Turtle w Pernerze działają dalej.", to: ["pig-n-whistle-kapparis", "tipsy-o-turtle"] },
    ] as { t: S; p: S; to: S[] }[],
    filterH: "Pokaż bary",
    count: (n: S) => `Bary: ${n}`,
    all: "Wszystkie",
    areaLabel: "Rejon",
    tagLabel: "Czego szukasz",
    none: "Nie ma tu jeszcze takich barów.",
    tableH: "Porównanie barów",
    tableNote: "Godziny pochodzą ze stron barów, z Map Google albo z katalogów sprawdzonych w grudniu 2026 roku. Przy wielkich meczach godziny się zmieniają, więc zanim pójdziesz, zadzwoń. Kliknij nazwę, aby otworzyć stronę baru.",
    cols: { bar: "Bar", town: "Miasto", kind: "Rodzaj", sport: "Sport na żywo", hours: "Godziny", beer: "Piwo" },
    faqH: "Bary piwne i puby na Cyprze: pytania",
    faq: [
      { q: "Gdzie na Cyprze obejrzeć mecz przy piwie?", a: "W każdym mieście są bary, które pokazują sport na żywo: zaznacz „Sport na żywo” w filtrze powyżej. The Nags Head w Limassolu podaje, że ma 50 ekranów, O'Neills w Pafos 12, a Tamala w Kiti koło Larnaki 16. Na wielki mecz zarezerwuj stolik." },
      { q: "Jakie cypryjskie piwa są z beczki?", a: "KEO, Carlsberg i Leon są prawie w każdym menu, które przeczytaliśmy. Bary z kraftem dokładają do nich piwa małych cypryjskich browarów, takich jak Pivo, Octo czy Sandy, a obok piwa z zagranicy." },
      { q: "Ile kosztuje pinta?", a: "W menu, które czytaliśmy w 2026 roku, pinta albo 50 cl KEO kosztowała od około 3,90 do 5,20 €, a Guinness od 6,50 do 7,50 €. Na stronie każdego baru są jego ceny z datą." },
      { q: "Czy bary działają zimą?", a: "W Nikozji, Limassolu, Larnace i Pafos większość barów jest otwarta cały rok. W Ayia Napie i Protaras kilka zamyka się od listopada do wiosny: zaznacz „Otwarte zimą” w filtrze." },
      { q: "Czy można przyjść z dziećmi?", a: "Wiele tutejszych pubów podaje jedzenie i w ciągu dnia chętnie przyjmuje rodziny, a niektóre mają menu dla dzieci. Późnym wieczorem, w meczowe wieczory i w barach z muzyką na żywo robi się głośno i tłoczno." },
    ] as QA[],
    howH: "Jak powstają te strony",
    how: [
      "Nie odwiedzaliśmy tych barów w imieniu portalu i nie wystawiamy im ocen. Każda strona zbiera to, co podaje strona internetowa albo menu baru, wiadomości, bazy piw i to, co pokazują Mapy Google. Wszystkie źródła są wymienione na dole każdej strony.",
      "Bar dostaje oznaczenie „Sport na żywo” tylko wtedy, gdy on sam albo inne źródło podaje, że pokazuje mecze. To, jakie mecze lecą, zależy od wieczoru: przed wielkim meczem zapytaj w barze.",
      "Każdy bar sprawdziliśmy w grudniu 2026 roku i pominęliśmy miejsca, które się zamknęły. Lista obejmuje tereny kontrolowane przez Republikę Cypryjską.",
      "Zdjęcia zostają na Instagramie. Posty pojawiają się na stronie dopiero po naciśnięciu „Zobacz posty na Instagramie”; do tego momentu strona niczego z Instagrama nie wczytuje.",
    ],
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} ${barsPubs(n)}: co jest z beczki, sport na żywo w telewizji, godziny.`,
    k: "Bary piwne",
    h: "Piwo i mecz",
    s: (n: S) => barsPubs(n),
    p: (v: { n: S; sport: S }) => `${v.n} ${pl(v.n, "browar, bar z kraftem lub pub", "browary, bary z kraftem i puby", "browarów, barów z kraftem i pubów")}, w tym ${v.sport} ze sportem na ekranach. Przy każdym: co jest z beczki, co można zjeść i kiedy jest otwarty.`,
    cta: "Wszystkie bary piwne",
    alt: "Szklanki piwa na stoliku w barze",
  },
  ui: {
    factsH: "W skrócie",
    f: { kind: "Rodzaj", beer: "Z beczki", food: "Jedzenie", sport: "Sport na żywo", hours: "Godziny", season: "Sezon", phone: "Telefon", address: "Adres" },
    kind: { brewery: "Browar z barem", craft: "Bar z piwem kraftowym", pub: "Pub", sports: "Bar sportowy" } as Record<S, S>,
    taps: (n: S) => `${n} ${pl(n, "kran", "krany", "kranów")}`,
    daily: "codziennie",
    slot: { bar: "Bar", kitchen: "Kuchnia", happy: "Happy hour" } as Record<S, S>,
    hoursFrom: { site: "ze strony baru", maps: "z Map Google", listing: "z katalogów, grudzień 2026" } as Record<S, S>,
    askHours: "Bar nie podaje godzin, najpierw zadzwoń",
    /** chips and the facts box */
    winter: { open: "Otwarte cały rok", closed: "Zamknięte zimą", ask: "Zimą najpierw zadzwoń" } as Record<S, S>,
    winter1: { open: "Otwarte", closed: "Zamknięte", ask: "Zadzwoń" } as Record<S, S>,
    yes: "Tak",
    season: (m: S) => `Sezon: ${m}`,
    checked: (d: S) => `Sprawdzono: ${d}. Godziny zmieniają się w dni meczów i wraz z sezonem, więc zanim pójdziesz, zadzwoń.`,
    photosH: (n: S) => `${n} na Instagramie`,
    load: "Zobacz posty na Instagramie",
    own: "Post baru",
    guest: "Post gościa",
    frame: (by: S) => `Post @${by} na Instagramie`,
    faqH: (n: S) => `${n}: pytania`,
    sourcesH: "Źródła",
    sourcesNote: "Sami tu nie byliśmy. Ta strona powstała na podstawie poniższych źródeł, opisanych własnymi słowami.",
    kindSrc: {
      own: "strona baru", official: "źródło oficjalne", map: "mapa", site: "strona internetowa", instagram: "post na Instagramie",
      review: "recenzja", guide: "przewodnik", listing: "wpis w katalogu", news: "artykuł prasowy",
    } as Record<S, S>,
    areas: { nicosia: "Nikozja", limassol: "Limassol", larnaca: "Larnaka", "ayia-napa": "Ayia Napa i Protaras", paphos: "Pafos" } as Record<S, S>,
    /** buttons of the filter and chips */
    tags: { sport: "Sport na żywo", own: "Własne piwo", winter: "Otwarte zimą", food: "Kuchnia", terrace: "Taras lub ogród", music: "Muzyka na żywo", quiz: "Wieczory quizowe", games: "Bilard lub rzutki" } as Record<S, S>,
    map: "Otwórz w Mapach Google",
    moreH: "Więcej barów piwnych",
    allCta: "Wszystkie bary piwne",
    weatherLink: (n: S) => `Pogoda miesiąc po miesiącu: ${n}`,
  },
} satisfies BeerDict;
