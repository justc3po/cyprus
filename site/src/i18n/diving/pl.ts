// Diving, Polish: keys and signatures as in en.ts.
// Words as Polish divers use them: «nurkowanie próbne» (try dive), «przesmyk» (swim-through), «bojka», «partner», «pianka»,
// «logbook», «centrum nurkowe». Nouns after a count agree with it through pl(), as in ../golf/pl.ts. Names passed into
// functions are not declined, so they stand first or after a colon. The reader is «ty», without gendered past forms.
import type { DiveDict } from "./en";
type S = string;

/** Polish plural for a formatted number: 1 / 2–4, 22–24… (not 12–14) / everything else. */
const pl = (s: S, one: S, few: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), a = n % 10, b = n % 100;
  return n === 1 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};
const sites = (n: S) => pl(n, "miejsce nurkowe", "miejsca nurkowe", "miejsc nurkowych");

export const divingPl = {
  nav: "Nurkowanie",
  /** /diving/: every dive site with filters, a table, the dive centres, general questions */
  index: {
    h1: "Nurkowanie na Cyprze",
    seoTitle: "Nurkowanie na Cyprze: wraki, rafy, jaskinie i ceny",
    desc: (n: S) => `${n} ${sites(n)} na Cyprze: Zenobia i inne wraki, rafy, jaskinie i podwodne muzeum. Głębokość, poziom, wejście do wody, ceny i centra nurkowe.`,
    lead: (n: S) => `Ciepła woda, bardzo przejrzyste morze i jeden z najsłynniejszych wraków świata. Oto ${n} ${sites(n)}, od spokojnej zatoki na pierwszy raz po głęboką rafę na otwartym morzu. Przy każdym piszemy, jak tam głęboko, kto może nurkować i jak wchodzi się do wody.`,
    needH: "Co jest potrzebne, żeby tu nurkować",
    need: [
      "Certyfikat nurka. Bez niego możesz zrobić nurkowanie próbne z instruktorem, od 10. roku życia.",
      "Centrum nurkowe: do większości miejsc potrzebna jest łódź albo przewodnik, który je zna.",
      "Dobre zdrowie. Wypełnia się formularz z pytaniami i przy niektórych odpowiedziach potrzebne jest najpierw zaświadczenie od lekarza.",
      "24 godziny bez nurkowania przed lotem do domu.",
      "70–105 € za nurkowanie próbne, 80–110 € za dwa nurkowania z brzegu, 140–175 € za dzień na Zenobii.",
    ],
    needCta: "Pełny poradnik: zasady, ceny, sezon",
    filterH: "Pokaż miejsca nurkowe",
    count: (n: S) => `Miejsca nurkowe: ${n}`,
    all: "Wszystkie",
    areaLabel: "Rejon",
    levelLabel: "Poziom",
    kindLabel: "Rodzaj",
    none: "Nie ma tu jeszcze miejsc nurkowych tego rodzaju.",
    tableH: "Porównanie miejsc nurkowych",
    tableNote: "Głębokość podajemy od najpłytszego do najgłębszego miejsca. Podany poziom to najniższy, z którym centra nurkowe tam zabierają. Do głębszych części może być potrzebny wyższy: sprawdź na stronie miejsca. Kliknij nazwę, aby otworzyć stronę miejsca.",
    cols: { site: "Miejsce", kind: "Co to jest", depth: "Głębokość", level: "Poziom", access: "Wejście do wody", snorkel: "Z maską", area: "Rejon" },
    centresH: "Centra nurkowe",
    centresP: "Te centra wymieniają na swoich stronach miejsca nurkowe z tej listy. Każdą z tych stron otworzyliśmy w grudniu 2026 roku. Nie bierzemy od centrów pieniędzy i nie wystawiamy im ocen. Niektóre zamykają się na zimę, więc najpierw napisz albo zadzwoń.",
    faqH: "Nurkowanie na Cyprze: pytania",
    faq: [
      { q: "Które miejsce nurkowe na Cyprze jest najlepsze?", a: "Większość nurków wymienia Zenobię, prom o długości 172 metrów, który leży koło Larnaki na głębokości od 16 do 42 metrów. Dla doświadczonych jest Jubilee Shoals, największa naturalna rafa wyspy. Na pierwsze nurkowanie jeździ się zwykle do Green Bay w Protaras." },
      { q: "Czy na Cyprze można nurkować bez certyfikatu?", a: "Tak, z instruktorem. Nazywa się to nurkowanie próbne albo Discover Scuba Diving, trwa około pół dnia i kosztuje od 70 do 105 €. Doświadczenie nie jest potrzebne, ale trzeba umieć pływać." },
      { q: "Kiedy najlepiej nurkować na Cyprze?", a: "Od maja do listopada morze ma 20 °C lub więcej. W sierpniu ma od 27 do 29 °C. Dobry czas to wrzesień, październik i początek listopada: woda jest jeszcze ciepła, a ludzi mniej. W lutym jest około 17 °C i niektóre centra są zamknięte." },
      { q: "Ile jest miejsc nurkowych?", a: "W badaniu dla państwa z 2026 roku naliczono ich 69: 45 z łodzi i 24 z brzegu. Opisujemy te, które potwierdza kilka źródeł. Centra z Pafos pływają też w inne miejsca: Roman Wall w porcie (6 metrów głębokości, miejsce pierwszych nurkowań), a także Cynthiana, White River i Devil's Head na Akamas." },
      { q: "Gdzie można coś zobaczyć z samą maską?", a: "Rzeźby MUSAN w Ayia Napie, stary port Amathus w Limassolu, żółwie w De Costa Bay w Protaras i skały wokół Błękitnej Laguny na Akamas. Wszystkie takie miejsca pokaże filtr „Z maską”." },
      { q: "Czy za nurkowanie płaci się państwu?", a: "Nie znaleźliśmy żadnej opłaty ani pozwolenia dla nurków. Płacisz centrum nurkowemu. Bez pisemnego pozwolenia nie wolno wpływać tylko do chronionych morskich jaskiń w Peyii, Ayia Napie, Agios Georgios Alamanou i Chalavro na Akamas." },
    ],
    howH: "Jak powstają te strony",
    how: [
      "Nie nurkowaliśmy w tych miejscach w imieniu portalu i nie wystawiamy im ocen. Każda strona zbiera informacje ze stron ministerstwa turystyki, opisów centrów nurkowych, rejestrów statków i prasy. Wszystkie źródła są wymienione na dole strony.",
      "Gdy źródła nie zgadzają się co do głębokości albo położenia, piszemy o tym na stronie. Punkt oznaczony jako przybliżony nie nadaje się do nawigacji.",
      "Lista obejmuje tereny kontrolowane przez Republikę Cypryjską. To informacje, które pomagają wybrać miejsce. Nie zastępują kursu ani odprawy przed nurkowaniem: ostatnie słowo zawsze mają instruktor i morze danego dnia.",
      "Zdjęcia zostają na Instagramie. Posty pojawiają się na stronie dopiero po naciśnięciu „Zobacz posty na Instagramie”; do tego momentu strona niczego z Instagrama nie wczytuje.",
    ],
  },
  /** /diving/how-to-dive/ */
  guide: {
    crumb: "Co jest potrzebne",
    h1: "Co jest potrzebne, żeby nurkować na Cyprze",
    seoTitle: "Nurkowanie na Cyprze: certyfikat, ceny, zasady, sezon",
    desc: "Nurkowanie na Cyprze: certyfikat lub nurkowanie próbne, formularz zdrowotny, zasady, morze miesiąc po miesiącu, ceny 2026 i 2027 i ważne telefony.",
    lead: "Na Cyprze można nurkować na dwa sposoby: z certyfikatem albo pierwszy raz z instruktorem. Na tej stronie jest to, co wszędzie jest takie samo: dokumenty, zasady, temperatura wody, ceny i co robić, gdy coś pójdzie nie tak.",
    steps: [
      { h: "1. Z certyfikatem albo bez", p: [
        "Bez certyfikatu rezerwujesz nurkowanie próbne. Instruktor objaśnia sprzęt, ćwiczysz w płytkiej wodzie, a potem schodzicie razem pod wodę. Trwa to około pół dnia. Dzieci mogą spróbować od 10. roku życia, a niektóre centra mają lekcję dla dzieci od 8 lat.",
        "Żeby nurkować z partnerem i przewodnikiem, potrzebujesz kursu. Pierwszy to Open Water, który pozwala schodzić do 18 metrów. Dzieci mogą go zrobić od 10 lat, z limitem 12 metrów, dopóki nie będą starsze. Advanced pozwala schodzić do 30 metrów i tego wymaga większość tutejszych wraków.",
        "Jeśli od ostatniego nurkowania minęło dużo czasu, powiedz o tym. Jedno z centrów w Pafos po roku przerwy wymaga nurkowania przypominającego.",
      ] },
      { h: "2. Zdrowie", p: [
        "W każdym centrum dostaniesz formularz z pytaniami o serce, płuca, uszy i leki. Odpowiadaj szczerze. Jeśli choć jedna odpowiedź brzmi „tak”, przed nurkowaniem potrzebny jest zwykle podpis lekarza, więc poproś o formularz jeszcze przed wyjazdem z domu.",
        "Nie nurkuj, gdy masz przeziębienie: nie uda ci się wyrównać ciśnienia w uszach.",
      ] },
      { h: "3. Jak wybrać centrum", p: [
        "Cypr nie ma jeszcze ustawy o centrach nurkowych. W listopadzie 2026 roku parlament wciąż o niej rozmawiał. Dlatego sprawdź samodzielnie kilka rzeczy: czy instruktor ma kartę znanej organizacji, na przykład PADI lub SSI, czy centrum ma ubezpieczenie i czy na łodzi jest tlen.",
        "Niektóre centra mają certyfikat ISO 24803. Jest dobrowolny i pokazuje, że sprawdził je ktoś z zewnątrz. Listę centrów z tym certyfikatem ma ministerstwo turystyki.",
      ] },
      { h: "4. Zasady w wodzie", ul: [
        "Nurkuj tylko w granicach swojego certyfikatu i nigdy w pojedynkę.",
        "Miej ze sobą czerwoną lub pomarańczową bojkę, żeby widziały cię łodzie.",
        "Żadnego alkoholu przez 24 godziny przed nurkowaniem.",
        "Niczego nie dotykaj i niczego nie karm. Za niepokojenie żółwia, foki lub delfina grozi grzywna do 20 000 €.",
        "Nie wpływaj do chronionych morskich jaskiń w Peyii, Ayia Napie, Agios Georgios Alamanou i Chalavro. Od marca 2026 roku trzeba mieć na to pisemne pozwolenie.",
        "Stare naczynia i kotwice zostaw tam, gdzie są. Należą do państwa. Jeśli znajdziesz coś nowego, zgłoś to policji albo w muzeum.",
        "Łowiectwo podwodne ma osobne zasady. Najpierw zapytaj w Departamencie Rybołówstwa.",
      ] },
      { h: "5. Kiedy przyjechać i co założyć", dl: [
        { t: "Od grudnia do kwietnia", d: "Morze ma od 17 do 20 °C. Potrzebna jest gruba pianka 7 mm. Łodzie wypływają rzadziej, a niektóre centra są zamknięte." },
        { t: "Maj i czerwiec", d: "Od 20 do 25 °C. Wygodna jest pianka 5 mm, później 3 mm." },
        { t: "Od lipca do września", d: "Od 26 do 29 °C. Wystarczy cienka pianka 3 mm. Ruch jest wtedy największy, więc rezerwuj kilka dni wcześniej." },
        { t: "Październik i listopad", d: "Na początku 26 °C, pod koniec 23 °C. Ciepła woda, przejrzyste morze i mniej ludzi." },
      ], p: ["Temperatury poniżej dotyczą powierzchni. Głębiej może być zimniej, przede wszystkim na początku lata. Piankę można wypożyczyć w centrum."] },
      { h: "6. Ile to kosztuje", dl: [
        { t: "Nurkowanie próbne", d: "70–105 €" },
        { t: "Dwa nurkowania z brzegu", d: "80–110 €" },
        { t: "Zenobia, dwa nurkowania ze sprzętem", d: "140–175 €" },
        { t: "Wraki w Limassolu, dwa nurkowania", d: "135–150 €" },
        { t: "Kurs Open Water", d: "450–695 €" },
        { t: "Kurs Advanced", d: "350–495 €" },
        { t: "Miejsce na łodzi dla osoby, która nie nurkuje", d: "50–70 €" },
      ], p: ["Ceny poniżej pochodzą ze stron siedmiu centrów z grudnia 2026 roku, a jedno z nich pokazuje już 2027 rok. Zapytaj, co jest w cenie: sprzęt, łódź, obiad, dojazd z hotelu, a przy kursie także sama karta nurka. Czasem karta kosztuje dodatkowo 100 €."] },
      { h: "7. Przed lotem", p: [
        "Przez ostatnie 24 godziny przed lotem nie nurkuj. Tak radzi ministerstwo turystyki. Międzynarodowa sieć DAN podaje minimum 12 godzin po jednym nurkowaniu i 18 godzin po kilku. Dlatego zaplanuj nurkowanie na początek urlopu, a nie na ostatni dzień.",
        "Jeśli tego samego dnia chcesz pojechać w góry Troodos, najpierw zapytaj w centrum: wysokość działa na organizm tak samo jak lot.",
      ] },
      { h: "8. Gdy coś pójdzie nie tak", p: [
        "Zadzwoń pod 112. Po nurkowaniu traktuj poważnie każdy dziwny objaw: ból stawów, mrowienie skóry, zawroty głowy, duże zmęczenie. Oddychaj tlenem, połóż się i nie czekaj do jutra.",
        "Komora hiperbaryczna dla nurków jest w szpitalu Ammochostos General Hospital w Paralimni. Przyjmuje osoby po wypadkach nurkowych z całego Cypru, w dzień i w nocy: +357 23 200000. Przed wyjazdem sprawdź, czy twoje ubezpieczenie turystyczne obejmuje nurkowanie i leczenie w komorze.",
      ] },
    ],
    packH: "Co ze sobą zabrać",
    pack: [
      "Karta nurka, na papierze lub w aplikacji organizacji",
      "Logbook, jeśli chcesz nurkować na Zenobii lub Jubilee Shoals",
      "Paszport lub dowód osobisty",
      "Ubezpieczenie, które obejmuje nurkowanie, z numerem telefonu",
      "Zaświadczenie od lekarza, jeśli wymaga go formularz zdrowotny",
      "Strój kąpielowy, ręcznik i coś ciepłego na łódź",
      "Woda, czapka i krem z filtrem",
      "Własna maska, jeśli masz dobrze dopasowaną",
    ],
    firstH: "Pierwszy raz? Krok po kroku",
    firstP: "Nie musisz decydować o wszystkim od razu. U większości osób sprawdza się taka kolejność:",
    /** the numbered plan for beginners; `to`: slug of the page the step links to */
    first: [
      { t: "Popatrz przez maskę", p: "Zacznij od powierzchni. W De Costa Bay w Protaras żółwie często pływają tam, gdzie woda ma od 2 do 4 metrów głębokości.", to: "de-costa-bay" },
      { t: "Zrób nurkowanie próbne", p: "Green Bay jest spokojna, ma od 8 do 10 metrów głębokości i posągi na piasku. Instruktor jest cały czas obok ciebie.", to: "green-bay" },
      { t: "Zrób kurs Open Water", p: "Trwa kilka dni. Potem możesz schodzić z partnerem do 18 metrów, na przykład na wrak Vera K w Pafos.", to: "amphorae-caves-vera-k" },
      { t: "Zobacz duży wrak", p: "Niektóre centra zabiorą Cię teraz z przewodnikiem na górną burtę Zenobii. Na resztę statku zrób kurs Advanced.", to: "zenobia" },
    ],
    termsH: "Słowa, które usłyszysz",
    terms: [
      { t: "Nurkowanie próbne (try dive)", d: "pierwsze nurkowanie z instruktorem, certyfikat nie jest potrzebny" },
      { t: "Open Water", d: "pierwszy pełny kurs, do 18 metrów" },
      { t: "Advanced", d: "drugi kurs, do 30 metrów" },
      { t: "Partner (buddy)", d: "osoba, z którą jesteś w wodzie: pilnujecie się nawzajem" },
      { t: "Widoczność", d: "na ile metrów widać pod wodą" },
      { t: "Przesmyk (swim-through)", d: "przejście w skale, w którym widzisz wyjście" },
      { t: "Nitrox", d: "powietrze z większą ilością tlenu: więcej czasu na tej samej głębokości, wymaga osobnego krótkiego kursu" },
      { t: "Bojka", d: "jaskrawy pływak, który pokazuje łodziom, gdzie jesteś" },
    ],
    faqH: "Przed pierwszym nurkowaniem: pytania",
    faq: [
      { q: "Czy na Cyprze potrzebne jest pozwolenie na nurkowanie?", a: "Nie znaleźliśmy żadnego państwowego pozwolenia. Potrzebujesz certyfikatu organizacji nurkowej albo instruktora obok siebie. Pisemne pozwolenie jest potrzebne tylko do chronionych morskich jaskiń." },
      { q: "Czy mogę nurkować samodzielnie, bez centrum?", a: "Nigdy w pojedynkę: według zasad policji nurkuje się w parach. Dwie osoby z certyfikatem mogą wypożyczyć butle i wejść do wody z brzegu, ale na nieznanym wybrzeżu bezpieczniej jest wziąć przewodnika." },
      { q: "Od ilu lat mogą nurkować dzieci?", a: "Nurkowanie próbne i kurs Open Water od 10 lat, krótka lekcja w płytkiej wodzie od 8 lat. Dokumenty podpisują rodzice." },
      { q: "Czy można nurkować zimą?", a: "Tak, ale łodzi jest mniej, a pianka musi być grubsza. Cydive w Pafos i Pissouri Bay Divers podają, że działają przez cały rok. Cyprus Diving Centre w Protaras zamyka się od grudnia do marca." },
      { q: "Czy ubezpieczenie turystyczne obejmuje nurkowanie?", a: "Nie zawsze, a niektóre polisy mają limit głębokości. Przeczytaj warunki albo wykup ubezpieczenie dla nurków na czas wyjazdu." },
    ],
    checked: (d: S) => `Zasady i ceny sprawdzone: ${d}. Jedne i drugie się zmieniają, więc przy rezerwacji zapytaj w centrum.`,
    cta: "Wszystkie miejsca nurkowe",
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} ${sites(n)}, od wraku Zenobia po spokojną zatokę na pierwsze nurkowanie: głębokość, poziom, ceny i centra nurkowe.`,
    k: "Nurkowanie",
    h: "W głąb, do wraków",
    s: (n: S) => sites(n),
    p: (v: { n: S; wrecks: S }) => `${v.n} ${sites(v.n)}, w tym ${v.wrecks} ${pl(v.wrecks, "wrak", "wraki", "wraków")}. Przy każdym: jak tam głęboko, jaki certyfikat jest potrzebny i jak wchodzi się do wody, z centrami nurkowymi i cenami.`,
    cta: "Wszystkie miejsca nurkowe",
    alt: "Nurkowie przy burcie wraku Zenobia koło Larnaki",
  },
  ui: {
    factsH: "W skrócie",
    f: { kind: "Co to jest", depth: "Głębokość", level: "Kto może nurkować", access: "Wejście do wody", conditions: "Woda", snorkel: "Warto z samą maską", rules: "Zasady", also: "Inne nazwy" },
    yes: "Tak",
    no: "Nie",
    /** label of the coordinates: the wreck itself, the place where one enters, or roughly the area */
    point: { spot: "Położenie", entry: "Miejsce wejścia do wody", about: "Położenie przybliżone" } as Record<S, S>,
    checked: (d: S) => `Sprawdzono: ${d}. Położenie służy do wyboru miejsca, a nie do nawigacji.`,
    photosH: (n: S) => `${n} na Instagramie`,
    load: "Zobacz posty na Instagramie",
    own: "Post centrum nurkowego",
    guest: "Post nurka",
    frame: (by: S) => `Post @${by} na Instagramie`,
    goesH: "Kto cię tam zabierze",
    goesP: "Te centra opisują to miejsce na swoich stronach. To, czy danego dnia będzie wyprawa, zależy od sezonu i morza, więc najpierw napisz.",
    guideLink: "Co jest potrzebne, żeby nurkować na Cyprze: zasady, ceny, sezon",
    faqH: (n: S) => `${n}: pytania`,
    sourcesH: "Źródła",
    sourcesNote: "Sami tu nie nurkowaliśmy. Ta strona powstała na podstawie poniższych źródeł, opisanych własnymi słowami.",
    kindSrc: {
      own: "strona centrum nurkowego", official: "źródło oficjalne", map: "mapa", site: "strona internetowa", instagram: "post na Instagramie",
      review: "opinia", guide: "przewodnik turystyczny", listing: "cennik lub wpis w katalogu", news: "artykuł prasowy",
    } as Record<S, S>,
    areas: { "ayia-napa": "Ayia Napa i Protaras", larnaca: "Larnaka", limassol: "Limassol", paphos: "Pafos", latchi: "Latchi i Akamas" } as Record<S, S>,
    /** buttons of the filter (plural) and the table (singular) */
    kinds: { wreck: "Wraki", reef: "Rafy i ściany", cave: "Jaskinie i tunele", museum: "Muzea i ruiny" } as Record<S, S>,
    kinds1: { wreck: "Wrak", reef: "Rafa lub ściana", cave: "Jaskinie", museum: "Muzeum lub ruiny" } as Record<S, S>,
    levels: { try: "Pierwsze nurkowanie", "open-water": "Open Water", advanced: "Advanced", expert: "Dla doświadczonych" } as Record<S, S>,
    access: { shore: "Z brzegu", boat: "Z łodzi", both: "Brzeg lub łódź" } as Record<S, S>,
    snorkelChip: "Z maską",
    shoreChip: "Z brzegu",
    /** a, b: metres */
    depth: (a: S, b: S) => `${a}–${b} m`,
    depthTo: (b: S) => `do ${b} m`,
    map: "Otwórz w Mapach Google",
    since: (y: S) => `od ${y} roku`,
    moreH: "Więcej miejsc nurkowych",
    weatherLink: (n: S) => `Pogoda i morze miesiąc po miesiącu: ${n}`,
  },
} satisfies DiveDict;
