// Golf, Polish. Same keys and signatures as en.ts.
// Golf words are the ones Polish clubs use: «handicap», «certyfikat handicapowy», «green fee», «tee time» (godzina startu),
// «buggy» (indeclinable, explained once as «meleks»), «driving range» (pole treningowe), «pro shop», «dołek», «kije»;
// a trolley is «wózek na kije», a bay on a range or simulator «stanowisko». Nouns after a count agree with it through
// pl(), as in ../waterparks/pl.ts. Names passed into functions are not declined, so they stand first or after a colon.
// Club, hotel, designer and street names and Instagram handles stay in Latin script.
import type { GolfDict, QA, S } from "./en";

/** Polish plural for a formatted number: 1 / 2–4, 22–24… (not 12–14) / everything else («5 miejsc», «22 miejsca»). */
const pl = (s: S, one: S, few: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), a = n % 10, b = n % 100;
  return n === 1 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};
const places = (n: S) => pl(n, "miejsce", "miejsca", "miejsc");

export const golfPl = {
  nav: "Golf",
  /** /golf/: the courses, places to play without a handicap, two tables, general questions */
  index: {
    h1: "Golf na Cyprze",
    seoTitle: "Golf na Cyprze: pola, ceny green fee i wymagany handicap",
    desc: "Golf na Cyprze: sześć pól 18-dołkowych i cztery miejsca do gry bez handicapu. Green fee na 2027 rok, limity handicapu, dress code, kije i rezerwacja.",
    lead: "Sześć pól 18-dołkowych, w większości koło Pafos, i cztery miejsca, w których odbijesz piłkę bez handicapu i bez własnych kijów. Przy każdym piszemy, ile kosztuje gra, kogo wpuszczają na pole, jak się ubrać i jak zarezerwować.",
    groups: { course: "Pola 18-dołkowe", practice: "Bez handicapu" },
    practiceP: "Driving range, czyli pole treningowe, krótkie pole par 3 i dwa symulatory pod dachem. Nikt nie pyta tu o certyfikat, więc łatwo sprawdzić, czy golf ci się podoba, zanim zapłacisz za pełną rundę.",
    /** the card that leads to /golf/how-to-play/ */
    needH: "Co jest potrzebne do gry",
    needP: "Tak to wygląda w skrócie na polu 18-dołkowym. W pełnym poradniku jest lista rzeczy do spakowania i plan dla osób, które nigdy nie trzymały kija w ręku.",
    need: [
      "Handicap do 28 dla mężczyzn i do 36 dla kobiet na najbardziej wymagających polach, z certyfikatem do okazania.",
      "Tee time, czyli godzina startu zarezerwowana z wyprzedzeniem: online, e-mailem lub telefonicznie.",
      "Koszulka z kołnierzykiem, szorty lub spodnie o klasycznym kroju, buty do golfa z miękkimi kolcami. Bez dżinsu i strojów piłkarskich.",
      "Kije: wypożyczysz je na każdym polu, za 10–60 € na rundę.",
      "80–250 € za 18 dołków na dużych polach, 50 € w Vikla.",
    ],
    needCta: "Pełny poradnik",
    tableH: "Porównanie pól golfowych",
    /** y: the year of the prices */
    tableNote: (y: S) => `Ceny pochodzą z cenników samych klubów (${y}): za 18 dołków dla jednego gościa, od najtańszego sezonu do najdroższego. Kreska oznacza, że klub tej informacji nie podaje. Kliknij nazwę, aby otworzyć stronę pola.`,
    cols: { club: "Pole", fee: "18 dołków", hcp: "Limit handicapu", cert: "Certyfikat", buggy: "Buggy", clubs: "Wynajem kijów", place: "Gdzie", par: "Par i długość" },
    table2H: "Gdzie zagrać bez handicapu",
    table2Note: "W żadnym z tych miejsc nie trzeba pokazywać certyfikatu handicapowego. Podajemy najniższą cenę, jaką znaleźliśmy, i to, co za nią dostajesz.",
    cols2: { club: "Miejsce", what: "Co to jest", from: "Cena od", clubs: "Kije", place: "Gdzie" },
    howH: "Jak powstają te strony",
    how: [
      "Nie graliśmy na tych polach w imieniu portalu i nie wystawiamy im ocen. Każda strona zbiera zasady i cenniki samego klubu, broszurę golfową cypryjskiego Wiceministerstwa Turystyki i cenniki golfowych biur podróży z datami. Wszystkie źródła są wymienione na dole strony.",
      "Gdy źródła się nie zgadzają, na przykład co do limitu handicapu w Secret Valley, podajemy obie wersje i radzimy zapytać w klubie.",
      "Lista obejmuje tereny kontrolowane przez Republikę Cypryjską. Golfowe biura podróży sprzedają te same rundy taniej niż same kluby, więc przed rezerwacją warto porównać ceny.",
      "Zdjęcia zostają na Instagramie. Posty pojawiają się na stronie dopiero po naciśnięciu „Zobacz posty na Instagramie”; do tego momentu strona niczego z Instagrama nie wczytuje.",
    ],
    faqH: "Golf na Cyprze: pytania",
    faq: [
      { q: "Ile pól golfowych jest na Cyprze?", a: "Na terenach kontrolowanych przez Republikę Cypryjską jest sześć pól 18-dołkowych: Aphrodite Hills, Eléa, Minthis i Secret Valley koło Pafos, Limassol Greens w Limassolu i mniejsze Vikla na wzgórzach nad Limassolem. Jest też 9-dołkowe pole par 3, Marios Golf Park w Chlorakas." },
      { q: "Ile kosztuje runda golfa?", a: "W 2027 roku gość płaci 80–120 € w Secret Valley, 105–160 € w Minthis, 130–160 € w Eléa, 115–185 € w Limassol Greens i 148–250 € w Aphrodite Hills. Na dwóch ostatnich polach w cenie jest miejsce w buggy. Runda w Vikla kosztowała w 2026 roku 50 €." },
      { q: "Czy na Cyprze można grać w golfa bez handicapu?", a: "W Vikla tak, o każdej porze. W Minthis gracze bez certyfikatu mogą rezerwować start od 11:30. Pozostałe pola mają limit handicapu, zwykle od 28 do 45. Driving range, pole akademii w Aphrodite Hills, Marios Golf Park i symulatory są otwarte dla każdego." },
      { q: "Kiedy najlepiej przyjechać na golfa na Cypr?", a: "Pola są otwarte przez cały rok. Najprzyjemniej, ale i najdrożej jest od marca do maja oraz w październiku i listopadzie. Od grudnia do połowy lutego jest łagodnie i taniej: na przykład w Secret Valley 80 € zamiast 120 €. W lipcu i sierpniu zarezerwuj najwcześniejszy start albo stawkę wieczorną." },
      { q: "Czy koło Ayia Napy lub Protaras jest pole golfowe?", a: "Nie, na wschodzie wyspy nie ma pola otwartego dla gości. Najbliżej jest symulator pod dachem w Aradippou, tuż obok Larnaki. Najbliższe pola 18-dołkowe otwarte dla gości to Vikla i Limassol Greens w dystrykcie Limassol." },
      { q: "Czy goście mogą grać w brytyjskich bazach?", a: "Joint Services Golf Club Dhekelia leży na terenie bazy i nie jest ogólnodostępny. Jest też pole w dolinie Happy Valley w Episkopi. Nie znaleźliśmy aktualnych zasad dla gości, więc zanim tam pojedziesz, zapytaj w klubie." },
    ] as QA[],
  },
  /** /golf/how-to-play/ */
  guide: {
    crumb: "Co jest potrzebne",
    h1: "Co jest potrzebne, żeby zagrać w golfa na Cyprze",
    seoTitle: "Jak zagrać w golfa na Cyprze: handicap, strój, rezerwacja",
    desc: "Co jest potrzebne do gry w golfa na Cyprze: certyfikat handicapowy, tee time, strój, kije i buggy, ceny i odwołanie rezerwacji. Z planem dla początkujących.",
    lead: "Żeby zagrać 18 dołków, potrzebujesz handicapu, zarezerwowanej godziny startu, odpowiedniego stroju i kijów, własnych lub wypożyczonych. Jeśli to twój pierwszy raz, nic z tego nie jest konieczne: zacznij od pola treningowego albo lekcji. Oto wszystkie kroki po kolei, z zasadami cypryjskich klubów.",
    steps: [
      { h: "1. Sprawdź swój handicap", p: [
        "Handicap to liczba, która mówi, jak dobrze grasz: im niższa, tym lepiej. Kluby pytają o niego, żeby gra na polu szła sprawnie. Typowy limit na Cyprze to 28 dla mężczyzn i 36 dla kobiet w Aphrodite Hills i Eléa, 36 dla wszystkich w Minthis oraz 36 dla mężczyzn i 45 dla kobiet w Limassol Greens. Vikla nie ma limitu. W przypadku Secret Valley źródła podają różne liczby, więc zapytaj w klubie.",
        "Weź ze sobą potwierdzenie: certyfikat z macierzystego klubu lub federacji, na papierze albo w aplikacji. Minthis wymaga aktualnego certyfikatu od wszystkich, którzy grają przed 11:30. W Aphrodite Hills i Eléa jest zalecany, a nie obowiązkowy, ale obsługa pola może przenieść wolną grupę na przednie tee, bliżej dołka, albo poprosić ją o zejście z pola bez zwrotu pieniędzy.",
      ] },
      { h: "2. Zarezerwuj tee time", p: [
        "Na pole nie można wejść ot tak: rezerwuje się godzinę startu, czyli tee time. Grupy ruszają co 9 minut, najwyżej cztery osoby razem, a do pary może dołączyć druga para. Rezerwuj na stronie klubu, e-mailem lub telefonicznie. Wiosną, w październiku i listopadzie zrób to z dużym wyprzedzeniem, w innych miesiącach wystarczy kilka dni.",
        "Przygotuj nazwiska wszystkich graczy, ich handicapy i listę tego, co chcesz wypożyczyć: kije, buggy lub wózek na kije. Kije i buggy rezerwuj razem z godziną startu, bo ich liczba jest ograniczona.",
      ] },
      { h: "3. Ubierz się odpowiednio", p: [
        "Na wszystkich dużych polach obowiązuje dress code i klub może nie dopuścić cię do gry. Załóż koszulkę z kołnierzykiem i rękawami; kobiety mogą grać w koszulce bez rękawów, jeśli ma kołnierzyk. Szorty, spodnie i spódnice powinny mieć klasyczny krój, a szorty sięgać mniej więcej do kolan. Dżins, dresy, koszulki piłkarskie, stroje plażowe i sandały są niedozwolone.",
        "Załóż buty do golfa z miękkimi kolcami albo bez kolców. Metalowe kolce są zakazane. Minthis dopuszcza też czyste buty sportowe, Eléa nie. Na polu treningowym i na lekcji zwykle wystarczy wygodne codzienne ubranie i buty sportowe.",
      ] },
      { h: "4. Kije, piłki i buggy", p: [
        "Każdy gracz musi mieć osobną torbę i osobne kije: w Aphrodite Hills, Minthis i Limassol Greens nie wolno dzielić się jednym zestawem. Wypożyczony zestaw kosztuje 40–60 € za rundę na dużych polach i 10 € w Vikla. Piłki i kołeczki (tee) kupisz w pro shopie, czyli sklepie klubowym. Weź więcej, niż ci się wydaje potrzebne.",
        "Buggy to elektryczny wózek golfowy, po polsku często meleks. Miejsce w nim jest w cenie w Aphrodite Hills, gdzie jazda jest obowiązkowa, i w Limassol Greens. Gdzie indziej buggy dla dwóch osób kosztuje około 45–50 €, w Vikla 30 €, a jeśli wolisz iść pieszo, wózek na kije wypożyczysz za 5–20 €. Kierowca musi mieć co najmniej 18 lat, a w Minthis także prawo jazdy.",
      ] },
      { h: "5. Sprawdź, ile zapłacisz", p: [
        "Opłata za rundę nazywa się green fee i zależy od sezonu: od marca do maja i od połowy września do listopada jest drogo, zimą i latem taniej. W 2027 roku duże pola biorą od 80 do 250 € za 18 dołków.",
        "Żeby zapłacić mniej, zagraj dziewięć dołków albo wybierz późny start, czyli tak zwaną stawkę twilight, często od 14:00. Juniorzy płacą od około 30% do dwóch trzecich ceny dla dorosłych. Niektóre kluby pobierają całą kwotę z góry: w Minthis trzeba zapłacić 14 dni przed rundą.",
      ] },
      { h: "6. Sprawdź warunki odwołania", p: [
        "Bardzo się różnią. Eléa zwraca pieniądze, jeśli odwołasz najpóźniej 4 dni przed rundą. Minthis wymaga 14 dni albo 48 godzin, jeśli rezerwujesz na mniej niż dwa tygodnie przed grą. Aphrodite Hills i Limassol Greens wymagają 30 dni, przy rezerwacji zrobionej w ostatnim miesiącu 7 dni, a w ostatnim tygodniu 24 godzin. Jeśli się nie pojawisz, licz się z zapłatą całej kwoty.",
        "Gdy pole jest zamknięte z powodu pogody, kluby zwykle dają voucher na inną rundę zamiast pieniędzy.",
      ] },
      { h: "7. W dniu gry", p: [
        "Przyjedź 45–60 minut wcześniej: zamelduj się w pro shopie, odbierz kije, odbij kilka piłek na polu treningowym. Runda trwa około czterech i pół godziny. Weź wodę, czapkę i krem z filtrem, nawet wiosną.",
        "Trzymaj tempo grupy przed tobą, po uderzeniu z bunkra zagrab piasek, a na greenie, czyli krótko strzyżonej trawie wokół dołka, napraw ślady po swojej piłce. Dzieci grają z osobą dorosłą: poniżej 12 lat w Aphrodite Hills i Limassol Greens, poniżej 15 lat w Eléa i poniżej 16 lat w Minthis.",
      ] },
    ],
    packH: "Co ze sobą zabrać",
    pack: [
      "Certyfikat handicapowy, na papierze lub w aplikacji swojej federacji",
      "Potwierdzenie rezerwacji",
      "Koszulka z kołnierzykiem, szorty lub spodnie o klasycznym kroju",
      "Buty do golfa z miękkimi kolcami lub bez kolców",
      "Kije we własnej torbie albo zarezerwowany zestaw z wypożyczalni",
      "Piłki, kołeczki (tee), rękawiczka i widełki do naprawiania śladów na greenie",
      "Woda, czapka, okulary przeciwsłoneczne i krem z filtrem",
      "Prawo jazdy, jeśli chcesz wziąć buggy w Minthis",
    ],
    firstH: "Pierwszy raz? Zacznij tutaj",
    firstP: "Na pierwszą próbę nie potrzebujesz handicapu, kijów ani specjalnego stroju. Sprawdza się taka prosta kolejność:",
    /** the numbered plan for beginners; `to`: slug of the page the step links to */
    first: [
      { t: "Odbij kosz piłek", p: "Na driving range w Limassol Greens kije wypożyczają za darmo i płacisz tylko za piłki. The Range w Peyii wynajmuje stanowiska na godziny, a z jednego może korzystać do sześciu osób.", to: "limassol-greens" },
      { t: "Weź lekcję", p: "Kluby prowadzą lekcje dla zupełnie początkujących po angielsku, a Vikla także po rosyjsku. Vikla bierze 30 € za godzinę dla jednej osoby dorosłej, Eléa od 80 €, a Minthis 85 € za 45 minut.", to: "vikla-golf" },
      { t: "Zagraj na krótkim polu", p: "Sześciodołkowe pole akademii w Aphrodite Hills i dziewięć krótkich dołków w Marios Golf Park powstały właśnie po to. Handicap nie jest potrzebny.", to: "marios-golf-park" },
      { t: "Wyjdź na pełne pole", p: "Vikla przyjmuje graczy na każdym poziomie. W Minthis bez certyfikatu zarezerwujesz start od 11:30, ale musisz utrzymać tempo. Zapytaj trenera, czy to już pora.", to: "minthis-golf-club" },
    ],
    termsH: "Golfowe słowa z cennika",
    terms: [
      { t: "Green fee", d: "cena rundy dla gościa" },
      { t: "Tee time", d: "godzina, o której startuje twoja grupa" },
      { t: "Twilight", d: "tańszy późny start; gra się do zmroku" },
      { t: "Buggy", d: "elektryczny wózek (meleks) na dwóch graczy i dwie torby" },
      { t: "Trolley", d: "mały wózek na jedną torbę z kijami, ciągnięty ręcznie albo z silnikiem" },
      { t: "Par", d: "liczba uderzeń, jakiej dobry gracz potrzebuje na dołek albo na całe pole" },
      { t: "Driving range", d: "pole treningowe, na którym ćwiczy się długie uderzenia i płaci za piłki" },
      { t: "Pro shop", d: "sklep i recepcja klubu, tu meldujesz się przed grą" },
    ],
    faqH: "Przed pierwszą rundą: pytania",
    faq: [
      { q: "Czy na Cyprze potrzebny jest certyfikat handicapowy?", a: "Weź go, jeśli masz. Minthis wymaga go przed 11:30, Aphrodite Hills i Eléa zalecają, Limassol Greens ma limit 36 dla mężczyzn i 45 dla kobiet, a Vikla nie pyta." },
      { q: "Czy osoba zupełnie początkująca może grać na polu 18-dołkowym?", a: "Bez żadnych warunków tylko w Vikla. Pozostałe kluby proszą, żeby zacząć od lekcji, pola treningowego albo krótkiego pola, tak by nikt nie musiał czekać za początkującymi." },
      { q: "Co się stanie, jeśli przyjdę w dżinsach albo T-shircie?", a: "Mogą cię nie wpuścić na pole. Pro shopy sprzedają koszulki i szorty, ale taniej jest spakować koszulkę polo i zwykłe szorty." },
      { q: "Czy muszę przywieźć własne kije?", a: "Nie. Na wszystkich polach można wypożyczyć zestaw. Przy rezerwacji powiedz, czy potrzebujesz kijów męskich, damskich czy juniorskich, dla osoby prawo- czy leworęcznej." },
      { q: "Czy mogę iść pieszo zamiast brać buggy?", a: "W Eléa, Minthis, Secret Valley i Vikla tak. W Aphrodite Hills buggy jest obowiązkowe, a miejsce w nim jest już w cenie." },
    ] as QA[],
    checked: (d: S) => `Zasady i ceny sprawdzone: ${d}. Kluby zmieniają je co sezon, więc przeczytaj warunki swojej rezerwacji.`,
    note: "Zasady każdego klubu są na jego stronie.",
    cta: "Wszystkie pola golfowe",
  },
  /** home page tile and block */
  portal: {
    /** n: number of places in the section */
    d: (n: S) => `${n} ${places(n)} do gry, od pól mistrzowskich po symulator: ceny, limity handicapu i co ze sobą zabrać.`,
    k: "Golf",
    h: "Golf z widokiem na morze",
    s: (n: S) => `${places(n)} do gry w golfa`,
    p: (v: { n: S; courses: S }) => `${v.courses} ${pl(v.courses, "pole 18-dołkowe", "pola 18-dołkowe", "pól 18-dołkowych")}, driving range, pole par 3 i dwa symulatory: green fee na 2027 rok, limity handicapu, dress code i sposób rezerwacji.`,
    cta: "Wszystkie pola golfowe",
    alt: "Słońce nad bunkrem i drzewami oliwnymi na polu golfowym Aphrodite Hills",
  },
  ui: {
    factsH: "W skrócie",
    /** heading of the checklist on a club's page */
    needH: "Co jest potrzebne, żeby tu zagrać",
    /** row labels of that checklist */
    need: { handicap: "Handicap", book: "Rezerwacja", price: "Cena", wear: "Strój", clubs: "Kije i buggy", age: "Dzieci", cancel: "Odwołanie" } as Record<S, S>,
    guideLink: "Co jest potrzebne, żeby zagrać w golfa na Cyprze: pełny poradnik",
    since: "Działa od",
    place: "Gdzie",
    address: "Adres",
    kind: "Rodzaj",
    price: "Cena",
    hours: "Godziny",
    par: "Par i długość",
    designer: "Projektant",
    extras: "Co jest na miejscu",
    map: "Otwórz w Mapach Google",
    website: "Strona internetowa",
    booking: "Zarezerwuj tee time",
    phone: "Telefon",
    checked: (d: S) => `Sprawdzono: ${d}. Ceny i zasady zmieniają się co sezon: przed wyjazdem zajrzyj na stronę klubu albo zadzwoń.`,
    photosH: (n: S) => `${n} na Instagramie`,
    own: "Post klubu",
    guest: "Post gościa",
    load: "Zobacz posty na Instagramie",
    frame: (by: S) => `Post @${by} na Instagramie`,
    faqH: (n: S) => `${n}: pytania`,
    sourcesH: "Źródła",
    sourcesNote: "Sami tu nie graliśmy. Ta strona powstała na podstawie poniższych źródeł, opisanych własnymi słowami.",
    kindSrc: {
      own: "strona lub profile klubu", official: "źródło oficjalne", map: "mapa", site: "strona internetowa", instagram: "post na Instagramie",
      review: "opinia", guide: "przewodnik turystyczny", listing: "cennik lub wpis w katalogu", news: "artykuł prasowy",
    } as Record<S, S>,
    feature: {
      range: "Driving range", lessons: "Lekcje", "academy-course": "Krótkie pole treningowe", simulator: "Symulator", floodlit: "Oświetlone dołki", food: "Jedzenie", "mini-golf": "Minigolf",
    } as Record<S, S>,
    /** m: par, l: length in metres */
    parLen: (m: S, l: S) => `Par ${m}, ${l} m`,
    /** men / women */
    hcp: (m: S, w: S) => `mężczyźni ${m}, kobiety ${w}`,
    hcpOpen: "Bez limitu",
    hcpAsk: "Zapytaj w klubie",
    cert: { required: "Wymagany", bring: "Zalecany", no: "Niepotrzebny" } as Record<S, S>,
    included: "W cenie",
    /** chips on the cards; p: price or price range */
    feeChip: (p: S) => `18 dołków ${p}`,
    hcpChip: (m: S, w: S) => `Handicap do ${m} / ${w}`,
    noHcpChip: "Bez handicapu",
    buggyChip: "Buggy w cenie",
    clubsChip: "Kije w cenie",
    /** what the lowest price of a practice place buys; p: the price */
    unit: { bay: (p: S) => `${p} za stanowisko na godzinę`, room: (p: S) => `${p} za salę na godzinę`, nine: (p: S) => `${p} za 9 dołków` } as Record<S, (p: S) => S>,
    moreH: "Więcej golfa na Cyprze",
    weatherLink: (n: S) => `Pogoda miesiąc po miesiącu: ${n}`,
    rentLink: (n: S) => `Wynajem samochodów: ${n}`,
  },
} satisfies GolfDict;
