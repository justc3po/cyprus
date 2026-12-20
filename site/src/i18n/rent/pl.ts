// Car rental section, Polish. Same keys and signatures as ./en.ts. Place names passed in as parameters are not
// declined (as in ../pl.ts): they stand after a colon or in the nominative («Wynajem samochodów Larnaka»,
// «Larnaka: samochody od …»). In fixed text, established Polish exonyms are declined (w Larnace, w Nikozji).
// Car counts go through `cars()` for number agreement; percentages and «spośród N» take the genitive.
import type { RentDict, St, S, QA, Mt, Dp } from "./en";

/** Nominative, lower case: "najtańszy miesiąc to styczeń". */
const NOM = ["styczeń", "luty", "marzec", "kwiecień", "maj", "czerwiec", "lipiec", "sierpień", "wrzesień", "październik", "listopad", "grudzień"];
/** Locative, after «w»: "w lipcu". */
const LOC = ["styczniu", "lutym", "marcu", "kwietniu", "maju", "czerwcu", "lipcu", "sierpniu", "wrześniu", "październiku", "listopadzie", "grudniu"];
const inM = (m: number) => `${m === 8 ? "we" : "w"} ${LOC[m]}`;
/** Polish plural: 1 samochód, 2–4 samochody, 5+ samochodów (12–14 too). */
const plural = (n: number, one: string, few: string, many: string) =>
  n === 1 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? few : many;
const cars = (n: number) => `${n} ${plural(n, "samochód", "samochody", "samochodów")}`;

export const rentPl = {
  nav: "Wynajem samochodów",
  look: {
    navHub: "Wynajem auta",
    short: { "no-deposit": "Bez kaucji", "no-credit-card": "Bez karty kredytowej", automatic: "Automat" } as Record<string, S>,
    k: { towns: "Miasta", steps: "Jak to działa", numbers: "W liczbach", prices: "Ceny", month: "Według miesięcy", supply: "Dostępność", terms: "Warunki", docs: "Dokumenty", weather: "Pogoda", faq: "Pytania", rules: "Przepisy" },
    carsMonthH: (place: S) => `${place}: ile samochodów jest dostępnych w poszczególnych miesiącach`,
    carsMonthNote: "Liczba samochodów w wyszukiwarce przy wynajmie na 7 dni od 15. dnia każdego miesiąca. Mniej aut w odległych terminach oznacza, że wypożyczalnie jeszcze ich nie otworzyły.",
    about: "Przewodnik po Cyprze: pogoda według miast i miesięcy oraz wynajem samochodów z aktualnymi cenami lokalnych wypożyczalni przez Localrent.",
  },
  crumb: "Wynajem samochodów",
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Wyszukiwarka wynajmu samochodów</h2>
<p>Strony o wynajmie samochodów zawierają wyszukiwarkę <a href="https://www.localrent.com/" rel="noopener">Localrent</a>, wczytywaną z serwerów Localrent. Podczas korzystania z niej Localrent widzi Twój adres IP i może zapisywać dane w Twojej przeglądarce, a rezerwacje zawierasz z Localrent na jego własnych warunkach i zgodnie z jego polityką prywatności. Pozostałe strony serwisu jej nie wczytują. Zdjęcia samochodów na tych stronach również są wczytywane z Localrent.</p>`,

  /* ---------- shared blocks ---------- */
  ui: {
    /** H1 of a town page */
    cityH1: (n: S) => `Wynajem samochodów ${n}`,
    widgetH: "Wyszukaj i zarezerwuj",
    widgetNote: "Aktualne ceny i dostępność z Localrent – serwisu z ofertami lokalnych cypryjskich wypożyczalni. Przy rezerwacji płacisz online 15–20%, a resztę przy odbiorze.",
    fleetH: (place: S) => `Najtańsze samochody: ${place}`,
    fleetNote: (date: S, days: number) => `Przykładowe oferty z wyszukiwania na ${days} ${days === 1 ? "dzień" : "dni"} od ${date}. Wyszukiwarka powyżej zawsze pokazuje dzisiejsze ceny.`,
    perDay: "za dzień", from: "od",
    seats: (n: number) => `${n} ${plural(n, "miejsce", "miejsca", "miejsc")}`, auto: "Automat", manual: "Manualna",
    deposit: (v: S) => `Kaucja ${v} €`, noDeposit: "Bez kaucji", noCard: "Bez karty kredytowej", freeCancel: "Bezpłatne anulowanie", delivery: "Bezpłatna dostawa",
    toSearch: "Sprawdź terminy",
    statsH: (place: S) => `${place}: wynajem samochodów w liczbach`,
    stats: { cars: "samochodów w wyszukiwarce", from: "najniższa cena za dzień", noDeposit: "bez kaucji", noCard: "bez karty kredytowej", automatic: "z automatyczną skrzynią", freeCancel: "z bezpłatnym anulowaniem" },
    classesH: "Ceny według klasy samochodu",
    classes: { compact: "Ekonomiczna", family: "Standardowa", suv: "SUV", premium: "Premium", minivan: "Minivan", cabriolet: "Kabriolet" },
    classCols: ["Klasa", "Samochody", "Od, € za dzień"],
    classCap: (place: S) => `${place}: liczba samochodów do wynajęcia i najniższa cena za dzień według klasy`,
    monthsH: (place: S) => `${place}: ceny wynajmu samochodów w poszczególnych miesiącach`,
    monthsNote: "Najniższa cena za dzień i liczba samochodów przy wynajmie na 7 dni od 15. dnia każdego miesiąca. Kreska oznacza, że zbyt mało wypożyczalni opublikowało ceny z takim wyprzedzeniem.",
    monthCols: ["Miesiąc", "Samochody", "Od, € za dzień"],
    monthCap: (place: S) => `${place}: najniższa cena wynajmu samochodu za dzień i liczba samochodów w poszczególnych miesiącach`,
    weatherH: (place: S) => `Pogoda ${place}`,
    weatherLink: (place: S) => `Pogoda ${place} miesiąc po miesiącu`,
    bestLink: "Kiedy najlepiej jechać na Cypr",
    citiesH: "Wynajem samochodów w miastach",
    airportsH: "Lotniska",
    moreH: "Popularne wyszukiwania",
    guidesH: "Zanim ruszysz w drogę",
    termsH: "Warunki wynajmu na Cyprze",
    docsH: "Co jest potrzebne przy odbiorze",
    stepsH: "Jak wygląda rezerwacja",
    rulesH: "Jazda po Cyprze: najważniejsze zasady",
    faqTitle: (place: S) => `${place}: wynajem samochodów – najczęstsze pytania`,
    source: (date: S) => `Dane o samochodach: wyszukiwanie w Localrent z dnia ${date}. Ceny zmieniają się codziennie; wyszukiwarka na tej stronie pokazuje aktualne.`,
    rentNear: (place: S) => `Wynajem samochodów w okolicy: ${place}`,
    rentFrom: (town: S, from: S) => `${town}: samochody od ${from} € dziennie`,
    /** The sample under every numbers block. `count` only for the whole island (largest single town search). `where` stays in the nominative (after the dash). */
    sample: (o: { date: S; pickup: S; days: number; offers: S; where: S; count?: S }) => `Wyszukiwanie w Localrent z dnia ${o.date}, wynajem na ${o.days} ${o.days === 1 ? "dzień" : "dni"} od ${o.pickup}. ${o.where} – liczba ofert: ${o.offers}. Wartości procentowe liczone są od tych ofert.${o.count ? ` Liczba samochodów to wynik największego pojedynczego wyszukiwania w jednym mieście (${o.count}), bo te same auta są oferowane w kilku miastach.` : ""}`,
    methodLink: "Jak powstają te liczby",
    dataLink: "Pobierz dane (CSV)",
    compareH: "Porównanie miast na Cyprze",
    compareNote: "Każde miasto to osobne wyszukiwanie. Wypożyczalnie dostarczają samochody na terenie całej wyspy, więc ten sam samochód może pojawić się w kilku miastach.",
    compareSort: { cars: "Posortowano według liczby samochodów.", noDeposit: "Posortowano według odsetka samochodów bez kaucji.", noCard: "Posortowano według odsetka samochodów bez karty kredytowej.", automatic: "Posortowano według odsetka samochodów z automatyczną skrzynią." } as Record<string, S>,
    compareCols: ["Miasto", "Samochody", "Od, € za dzień", "Typowa cena, € za dzień", "Kaucja, połowa samochodów", "Bez kaucji", "Bez karty kredytowej", "Automat", "Bezpłatne anulowanie"],
    compareCap: (date: S) => `Wynajem samochodów na Cyprze według miast: liczba samochodów w wyszukiwarce, najniższa i typowa (mediana) cena za dzień, kwota kaucji, w której mieści się połowa samochodów, oraz odsetek samochodów spełniających każdy z warunków. Wyszukiwanie w Localrent z dnia ${date}.`,
    /** `place` stays in the nominative (before the colon). */
    deepH: (place: S) => `${place}: ile naprawdę kosztuje wynajem samochodu`,
    /** One paragraph an answer engine can quote. Leave out every clause whose value is null. Place names stay in the nominative. */
    deep: (o: Dp) => [
      `${o.place}: najtańszy samochód kosztuje ${o.from} dziennie, ale typowa oferta (mediana) to ${o.median} dziennie${o.p25 && o.p75 ? `, a połowa wszystkich ofert mieści się w przedziale od ${o.p25} do ${o.p75}` : ""}.`,
      o.under30 && `${o.under30} ofert kosztuje ${o.thirty} dziennie lub mniej.`,
      o.depositHalf && `Połowa samochodów wymaga kaucji nie wyższej niż ${o.depositHalf}${o.noDeposit ? `; ${o.noDeposit} nie wymaga żadnej kaucji` : ""}.`,
      o.yearHalf && `Połowa samochodów to roczniki ${o.yearHalf} i nowsze.`,
      o.automatic && o.manual && `Typowy samochód z automatyczną skrzynią biegów kosztuje ${o.automatic} dziennie, z manualną – ${o.manual}.`,
      o.august && `Przy wynajmie na tydzień w połowie sierpnia typowa cena wynosi ${o.august} dziennie${o.ratio ? ` (×${o.ratio})` : ""}.`,
      o.full && `${o.full} ofert ma w cenie pełne ubezpieczenie.`,
      o.other && o.otherName && (o.airport ? `W samym mieście ${o.otherName} typowa cena wynosi ${o.other}.` : `${o.otherName} – typowa cena: ${o.other}.`),
    ].filter(Boolean).join(" "),
    deepCards: { median: "typowa cena za dzień", middle: "środkowa połowa ofert", deposit: "kaucja, połowa samochodów", year: "połowa samochodów to roczniki", august: "typowo w sierpniu", manual: "manualna skrzynia, typowo" },
    deepNote: "Typowa cena = mediana: połowa ofert kosztuje mniej, połowa więcej. To samo wyszukiwanie co wyżej.",
    atMost: (v: S) => `do ${v}`,
    orNewer: (y: S) => `${y} i nowsze`,
  },
  /** Country-wide rental terms (Localrent terms for Cyprus). */
  terms: [
    "Na Cyprze obowiązuje ruch lewostronny; samochody z wypożyczalni mają kierownicę po prawej stronie.",
    "Minimalny okres wynajmu to 24 godziny; rozpoczęta doba liczy się jako pełna.",
    "Zasada paliwa: samochód zwraca się z takim samym poziomem paliwa jak przy odbiorze.",
    "Standardowe ubezpieczenie nie obejmuje kół, podwozia, przedniej szyby ani wnętrza samochodu.",
    "Po wypadku od razu zadzwoń do wypożyczalni i uzyskaj raport policyjny – w przeciwnym razie ubezpieczenie przestaje obowiązywać.",
    "Wynajętym samochodem można jeździć tylko po drogach asfaltowych. Drogi gruntowe są zakazane, w tym na półwyspie Akamas, w wąwozie Avakas, w zatoce Lara, przy Błękitnej Lagunie i Łaźniach Adonisa oraz szlaki parku narodowego na przylądku Greko.",
    "Wjazd wynajętym samochodem na Cypr Północny jest niedozwolony.",
    "Mandaty, parkingi i paliwo opłaca kierowca.",
  ],
  docs: [
    "Ważne krajowe prawo jazdy z danymi zapisanymi alfabetem łacińskim, ważne do końca wynajmu. Kopie i cyfrowe prawa jazdy nie są akceptowane.",
    "Międzynarodowe prawo jazdy, jeśli Twoje prawo jazdy jest ważne tylko w kraju, który je wydał.",
    "Fizyczna karta kredytowa na nazwisko głównego kierowcy, jeśli wymaga jej rezerwowany samochód; niektóre wypożyczalnie przyjmują kartę debetową lub kaucję w gotówce – informacja jest w ofercie.",
    "Minimalny wiek i staż za kierownicą są ustalane dla każdego samochodu i podane w ofercie.",
  ],
  steps: [
    "Wybierz daty i miejsce odbioru: lotnisko, biuro wypożyczalni lub dostawę do hotelu.",
    "Porównaj samochody pod względem ceny całkowitej, kaucji, ubezpieczenia i tego, czy potrzebna jest karta kredytowa.",
    "Zarezerwuj online i zapłać 15–20% ceny; resztę płacisz wypożyczalni przy odbiorze.",
    "Bezpłatne anulowanie do 7 dni przed odbiorem (30 dni w przypadku aut luksusowych i kabrioletów) albo do 24 godzin przed odbiorem z opcją bezpłatnego anulowania.",
  ],
  rules: [
    "Trzymaj się lewej strony. Po rondach jeździ się zgodnie z ruchem wskazówek zegara, a pierwszeństwo mają pojazdy, które już są na rondzie.",
    "Ograniczenia prędkości: 100 km/h na autostradach (minimum 65), 80 km/h na pozostałych drogach, 50 km/h w miastach, chyba że znaki stanowią inaczej. Fotoradarów jest dużo.",
    "Pasy bezpieczeństwa są obowiązkowe z przodu i z tyłu; małe dzieci muszą jechać w foteliku. Z telefonu podczas jazdy można korzystać tylko przez zestaw głośnomówiący.",
    "Limity alkoholu są surowe, a kontrole drogowe częste.",
    "Znaki drogowe są po grecku i po angielsku. Samochody z wypożyczalni mają czerwone tablice rejestracyjne.",
    "Wiele stacji benzynowych w nocy i w niedziele działa jako automaty na kartę i gotówkę.",
  ],

  /* ---------- pages ---------- */
  hub: {
    seoTitle: "Wynajem samochodu na Cyprze: ceny w miastach i miesiącach",
    h1: "Wynajem samochodów na Cyprze",
    desc: (o: St) => `Wynajem samochodu na Cyprze od ${o.from} € dziennie: ${cars(o.count)} lokalnych wypożyczalni, odbiór na lotnisku w Larnace i Pafos, auta bez kaucji i z automatem.`,
    lead: (o: St) => `${cars(o.count)} lokalnych wypożyczalni z całego Cypru, od ${o.from} € za dzień. Odbiór na lotnisku w Larnace lub Pafos, w biurze wypożyczalni albo z dostawą do hotelu.`,
    body: `
<h2>Dlaczego warto wynająć samochód na Cyprze</h2>
<p>Autobusy łączą główne miasta, ale na plaże, do górskich wiosek i na stanowiska archeologiczne znacznie łatwiej dotrzeć własnym samochodem. Autostrady łączą Pafos, Limassol, Larnakę, Nikozję i Ayia Napę, więc całe południe wyspy jest w zasięgu dwóch godzin jazdy, a góry Troodos leżą niecałą godzinę od Limassolu.</p>
<h2>Gdzie odebrać samochód</h2>
<p>Większość przyjezdnych odbiera auto na lotnisku: Larnaka (LCA) obsługuje wschód wyspy i Nikozję, a Pafos (PFO) – zachód. W Larnace wybór samochodów jest większy. Limassol, który nie ma lotniska, leży pomiędzy nimi, więc sprawdzi się każde z nich. W kurortach takich jak Ayia Napa, Protaras i Coral Bay wiele wypożyczalni dostarcza samochód do hotelu.</p>
<h2>Na co zwrócić uwagę przed rezerwacją</h2>
<p>Porównuj cenę całkowitą, a nie stawkę dzienną, i sprawdź wysokość kaucji, zakres ubezpieczenia oraz to, czy wypożyczalnia wymaga karty kredytowej. Samochody mają tu kierownicę po prawej stronie, więc jeśli nie jeździsz na co dzień lewą stroną, auto z automatyczną skrzynią biegów bardzo ułatwi pierwsze dni.</p>`,
    faq: (o: St) => [
      { q: "Ile kosztuje wynajem samochodu na Cyprze?", a: `Najtańsze samochody kosztują od około ${o.from} € dziennie przy wynajmie na tydzień.${o.low && o.high ? ` Najniższe ceny są ${inM(o.low.m)} (od ${o.low.from} €), a najwyższe ${inM(o.high.m)} (od ${o.high.from} €).` : ""} Na lipiec i sierpień warto zarezerwować wcześniej.` },
      { q: "Czy można wynająć samochód na Cyprze bez karty kredytowej?", a: `Tak: ${o.noCard} samochodów w wyszukiwarce nie wymaga karty kredytowej, a ${o.noDeposit} nie wymaga żadnej kaucji. W ofercie widać, w jaki sposób można wpłacić kaucję.` },
      { q: "Po której stronie drogi jeździ się na Cyprze?", a: "Po lewej, jak w Wielkiej Brytanii, a samochody z wypożyczalni mają kierownicę po prawej stronie. Jeśli nie masz w tym wprawy, wybierz automat, żeby nie zmieniać biegów lewą ręką." },
      { q: "Czy wynajętym samochodem można wjechać na Cypr Północny?", a: "Nie samochodem zarezerwowanym przez Localrent: warunki wynajmu nie pozwalają na wjazd na północ. Możesz przejść na drugą stronę pieszo w Nikozji albo wynająć osobny samochód na północy." },
      { q: "Co jest potrzebne do wynajmu samochodu na Cyprze?", a: "Ważne prawo jazdy z danymi zapisanymi alfabetem łacińskim, międzynarodowe prawo jazdy, jeśli Twoje prawo jazdy jest ważne tylko w kraju wydania, oraz karta płatnicza wymagana w ofercie. Limity wieku i stażu kierowcy są podane przy każdym samochodzie." },
    ],
  },

  /** Town pages. Each body is unique: what the town is like to drive in and where to go from it. */
  city: {
    larnaca: {
      seoTitle: "Wynajem samochodu Larnaka: lotnisko i miasto, ceny",
      desc: (o: St) => `Wynajem samochodu w Larnace od ${o.from} € dziennie: ${cars(o.count)}, odbiór na lotnisku lub w mieście, auta bez kaucji i z automatem, ceny w miesiącach.`,
      lead: (o: St) => `Larnaka ma największy wybór samochodów do wynajęcia na Cyprze: ${cars(o.count)} od ${o.from} € za dzień. Większość odbiera się na lotnisku, 5 km od centrum miasta.`,
      body: `
<h2>Jazda po Larnace i okolicy</h2>
<p>Larnaka jest niewielka i łatwo się po niej jeździ: lotnisko leży 5 km na południowy zachód od nabrzeża, a autostrada A3 biegnie na północ od miasta. W centrum ulice w pobliżu promenady Finikoudes i kościoła św. Łazarza są wąskie, a wieczorem trudno o wolne miejsce do parkowania, więc korzystaj z parkingów miejskich wzdłuż nabrzeża.</p>
<h2>Dokąd pojechać z Larnaki</h2>
<p>Do Ayia Napy i Protaras jedzie się około 45 minut na wschód autostradą A3, do Nikozji około 40 minut na północ autostradą A2, a do Limassolu około 50 minut na zachód. Bliżej, przy drodze na lotnisko, leżą Słone Jezioro, na którym od listopada do marca zimują flamingi, i Hala Sultan Tekke, a dalej słynąca z koronek wioska Lefkara na wzgórzach oraz plaże Mazotos i Kiti na południowym zachodzie.</p>`,
      faq: (o: St) => [
        { q: "Ile kosztuje wynajem samochodu w Larnace?", a: `Od około ${o.from} € dziennie przy wynajmie na tydzień; liczba samochodów w naszym wyszukiwaniu: ${o.count}.${o.high ? ` Najwyższe ceny są ${inM(o.high.m)} (od ${o.high.from} € dziennie).` : ""}` },
        { q: "Lepiej odebrać samochód na lotnisku w Larnace czy w mieście?", a: "Na lotnisku jest więcej samochodów i nie trzeba brać taksówki do miasta; wiele wypożyczalni dostarcza też auto bezpłatnie do hoteli w Larnace. Porównaj w wyszukiwarce cenę całkowitą dla obu miejsc odbioru." },
        { q: "Ile jedzie się z Larnaki do Ayia Napy, Limassolu czy Pafos?", a: "Około 45 minut do Ayia Napy, 40 minut do Nikozji, 50 minut do Limassolu i około godziny i 40 minut do Pafos – przez cały czas autostradą." },
      ],
    },
    paphos: {
      seoTitle: "Wynajem samochodu Pafos: lotnisko, Coral Bay, ceny",
      desc: (o: St) => `Wynajem samochodu w Pafos od ${o.from} € dziennie: ${cars(o.count)}, odbiór na lotnisku, w mieście lub z dostawą do Coral Bay, auta bez kaucji i z automatem.`,
      lead: (o: St) => `${cars(o.count)} do wynajęcia w Pafos od ${o.from} € za dzień – z odbiorem na lotnisku, 15 km od miasta, lub z dostawą do hotelu w Kato Pafos, Coral Bay albo Peyia.`,
      body: `
<h2>Jazda po Pafos i okolicy</h2>
<p>Pafos rozciąga się wzdłuż wybrzeża: port i Kato Pafos z mozaikami i Grobowcami Królewskimi leżą nad morzem, stare miasto – na wzgórzu, a hotele ciągną się na północ w stronę Coral Bay. Samochód oszczędza wielu kursów taksówką. Autostrada A6 zaczyna się na wschód od miasta i prowadzi do Limassolu, dokąd jedzie się około 45 minut.</p>
<h2>Dokąd pojechać z Pafos</h2>
<p>Skała Afrodyty leży 25 km na wschód przy starej drodze nadmorskiej, Coral Bay 12 km na północ, a Polis i Latchi około 45 minut na północ przez wzgórza. Na półwysep Akamas, do wąwozu Avakas i do zatoki Lara prowadzą wyłącznie drogi gruntowe, po których nie wolno jeździć wynajętym samochodem: zaparkuj na końcu asfaltu albo wybierz się na wycieczkę jeepem. Winnice na wzgórzach wokół Pafos i góry Troodos są w zasięgu godziny jazdy.</p>`,
      faq: (o: St) => [
        { q: "Ile kosztuje wynajem samochodu w Pafos?", a: `Od około ${o.from} € dziennie przy wynajmie na tydzień; liczba samochodów w naszym wyszukiwaniu: ${o.count}.${o.low ? ` Najtańszy miesiąc to ${NOM[o.low.m]} (od ${o.low.from} € dziennie).` : ""}` },
        { q: "Czy wynajętym samochodem można dojechać na półwysep Akamas lub do Błękitnej Laguny?", a: "Tylko do końca drogi asfaltowej. Warunki wynajmu zakazują jazdy po drogach gruntowych, w tym na półwyspie Akamas, w wąwozie Avakas, w zatoce Lara i do Błękitnej Laguny; szkody powstałe w tych miejscach nie są objęte ubezpieczeniem." },
        { q: "Jak daleko jest z lotniska w Pafos do miasta i do Coral Bay?", a: "Około 15 km do Pafos i 25 km do Coral Bay, czyli 20–30 minut samochodem." },
      ],
    },
    limassol: {
      seoTitle: "Wynajem samochodu Limassol: ceny, dostawa, porady",
      desc: (o: St) => `Wynajem samochodu w Limassolu od ${o.from} € dziennie: ${cars(o.count)} z dostawą do hotelu lub odbiorem w biurze, między lotniskami w Larnace i Pafos.`,
      lead: (o: St) => `${cars(o.count)} do wynajęcia w Limassolu od ${o.from} € za dzień. Miasto nie ma lotniska, więc większość wypożyczalni dostarcza samochód do hotelu lub do mariny.`,
      body: `
<h2>Jazda po Limassolu i okolicy</h2>
<p>Limassol to najbardziej ruchliwe miasto na wyspie, a na nadmorskiej drodze i w centrum w godzinach szczytu jedzie się wolno. Hotele ciągną się wzdłuż wybrzeża przez 15 km, więc samochód przydaje się, by dojechać na stare miasto, do zamku i do mariny. Lotnisko w Larnace jest oddalone o około 50 minut jazdy autostradami A1 i A5, a lotnisko w Pafos – o około 45 minut autostradą A6.</p>
<h2>Dokąd pojechać z Limassolu</h2>
<p>Starożytne Kourion i plaża u jego stóp leżą 20 minut na zachód, a góry Troodos niecałą godzinę na północ: Platres, Kakopetria i malowane kościoły to dobry pomysł na jednodniową wycieczkę, a latem jest tam wyraźnie chłodniej. Po drodze leżą winiarskie wioski – Omodos i wsie regionu Commandaria. Do Nikozji jedzie się około 50 minut autostradą A1.</p>`,
      faq: (o: St) => [
        { q: "Ile kosztuje wynajem samochodu w Limassolu?", a: `Od około ${o.from} € dziennie przy wynajmie na tydzień; liczba samochodów w naszym wyszukiwaniu: ${o.count}.` },
        { q: "Które lotnisko jest bliżej Limassolu: Larnaka czy Pafos?", a: "Oba są podobnie oddalone: do Pafos jedzie się około 45 minut, a do Larnaki 50 minut. Z Larnaki jest więcej lotów i więcej samochodów do wynajęcia; samochód można też zamówić z dostawą do hotelu w Limassolu." },
        { q: "Czy małym samochodem da się dojechać z Limassolu w góry Troodos?", a: "Tak. Drogi do Platres, na plac Troodos i do Kakopetrii są asfaltowe i kręte; wystarczy każdy samochód, ale mocniejszy silnik ułatwia podjazdy." },
      ],
    },
    "ayia-napa": {
      seoTitle: "Wynajem samochodu Ayia Napa: ceny, dostawa do hotelu",
      desc: (o: St) => `Wynajem samochodu w Ayia Napie od ${o.from} € dziennie: ${cars(o.count)} z dostawą do hotelu lub odbiorem na lotnisku w Larnace, 45 minut jazdy.`,
      lead: (o: St) => `${cars(o.count)} do wynajęcia w Ayia Napie od ${o.from} € za dzień, zwykle z dostawą do hotelu. Lotnisko w Larnace jest oddalone o około 45 minut jazdy autostradą A3.`,
      body: `
<h2>Jazda po Ayia Napie i okolicy</h2>
<p>Ayia Napa jest niewielka, a wieczorem centrum wokół placu przy klasztorze wypełniają piesi, więc samochód lepiej zostawić przy hotelu. Auto przydaje się za to na plaże: Nissi, Makronissos, Konnos i zatoczki w stronę Protaras są rozrzucone wzdłuż wybrzeża.</p>
<h2>Dokąd pojechać z Ayia Napy</h2>
<p>Przylądek Greko leży 15 minut na wschód; do morskich jaskiń i punktów widokowych prowadzą drogi asfaltowe, ale tamtejsze drogi gruntowe są dla wynajętych samochodów zakazane. Do Protaras i Fig Tree Bay jest 20 minut, do Larnaki 45 minut, a do Nikozji około godziny. Jeśli planujesz wieczorne wyjście, pamiętaj, że policja często kontroluje trzeźwość kierowców.</p>`,
      faq: (o: St) => [
        { q: "Ile kosztuje wynajem samochodu w Ayia Napie?", a: `Od około ${o.from} € dziennie przy wynajmie na tydzień; liczba samochodów w naszym wyszukiwaniu: ${o.count}. Wiele wypożyczalni bezpłatnie dostarcza auto do hoteli w Ayia Napie.` },
        { q: "Czy wynajętym samochodem można zwiedzać przylądek Greko?", a: "Drogami asfaltowymi do punktów widokowych i morskich jaskiń – tak. Warunki wynajmu zakazują jazdy po drogach gruntowych parku narodowego na przylądku Greko." },
        { q: "Odebrać auto na lotnisku w Larnace czy zamówić dostawę do Ayia Napy?", a: "Jeśli samochód jest potrzebny od pierwszego dnia, odbierz go na lotnisku, 45 minut jazdy od kurortu. Jeśli chcesz go tylko na kilka dni, dostawa do hotelu pozwala zaoszczędzić na transferze za te dni." },
      ],
    },
    protaras: {
      seoTitle: "Wynajem samochodu Protaras: ceny, dostawa do hotelu",
      desc: (o: St) => `Wynajem samochodu w Protaras od ${o.from} € dziennie: ${cars(o.count)} z dostawą do hoteli w Protaras i Paralimni lub odbiorem na lotnisku w Larnace.`,
      lead: (o: St) => `${cars(o.count)} do wynajęcia w Protaras od ${o.from} € za dzień, z dostawą do hoteli w Protaras, Pernera i Kapparis lub z odbiorem na lotnisku w Larnace, około 50 minut jazdy stąd.`,
      body: `
<h2>Jazda po Protaras i okolicy</h2>
<p>Protaras to spokojny kurort rodzinny rozciągnięty wzdłuż wybrzeża na północ od przylądka Greko; tuż w głębi lądu leży Paralimni. Hotele i plaże ciągną się wzdłuż jednej długiej drogi, więc łatwo się tu poruszać, a latem trudno zaparkować jedynie w okolicy Fig Tree Bay.</p>
<h2>Dokąd pojechać z Protaras</h2>
<p>Zatoka Konnos i punkty widokowe przylądka Greko są 10 minut na południe, a Ayia Napa – 20 minut. Na północ od Protaras widać za linią podziału ogrodzoną dzielnicę Varosha w Famaguście; samochodem wynajętym na południu nie wolno wjechać na północ, więc można się tam wybrać pieszo lub z wycieczką. Do Larnaki jedzie się około 50 minut, a do Nikozji około godziny.</p>`,
      faq: (o: St) => [
        { q: "Ile kosztuje wynajem samochodu w Protaras?", a: `Od około ${o.from} € dziennie przy wynajmie na tydzień; liczba samochodów w naszym wyszukiwaniu: ${o.count}.` },
        { q: "Czy z Protaras można pojechać samochodem do Famagusty?", a: "Nie samochodem wynajętym na południu przez Localrent: warunki wynajmu nie pozwalają na wjazd na Cypr Północny." },
        { q: "Czy w Protaras opłaca się wynająć samochód?", a: "Na plażę przy hotelu – nie. Na przylądek Greko, do Ayia Napy, Larnaki czy w góry – tak, a często wystarczy wynajem na kilka dni z dostawą do hotelu." },
      ],
    },
    nicosia: {
      seoTitle: "Wynajem samochodu Nikozja: ceny, parkingi, porady",
      desc: (o: St) => `Wynajem samochodu w Nikozji od ${o.from} € dziennie: ${cars(o.count)} w biurach lub z dostawą, 40 minut od lotniska w Larnace. Parkingi, stare miasto, wycieczki.`,
      lead: (o: St) => `${cars(o.count)} do wynajęcia w Nikozji od ${o.from} € za dzień. Stolica leży w głębi wyspy, 40 minut od lotniska w Larnace autostradą A2.`,
      body: `
<h2>Jazda po Nikozji</h2>
<p>Stare miasto w obrębie weneckich murów najlepiej zwiedzać pieszo: zaparkuj na jednym z parkingów wzdłuż murów i wejdź do środka. Ulica Ledra prowadzi do przejścia pieszego do północnej części miasta. Poza murami Nikozja to rozległe nowoczesne miasto z obwodnicami i dużym ruchem w godzinach szczytu. Latem to najgorętsze miejsce na wyspie, więc przy odbiorze samochodu sprawdź, czy działa klimatyzacja.</p>
<h2>Dokąd pojechać z Nikozji</h2>
<p>Tu zaczynają się wszystkie autostrady: do Larnaki jest 40 minut, do Limassolu 50 minut, do Ayia Napy około godziny. Góry Troodos z Kakopetrią i malowanymi kościołami doliny Solea leżą około godziny na zachód, a klasztor Machairas – około 45 minut na południowy zachód.</p>`,
      faq: (o: St) => [
        { q: "Ile kosztuje wynajem samochodu w Nikozji?", a: `Od około ${o.from} € dziennie przy wynajmie na tydzień; liczba samochodów w naszym wyszukiwaniu: ${o.count}.` },
        { q: "Gdzie zaparkować przy starym mieście w Nikozji?", a: "Na parkingach wzdłuż weneckich murów; ulice wewnątrz murów są wąskie, a wiele z nich to deptaki." },
        { q: "Czy wynajętym samochodem można wjechać do północnej Nikozji?", a: "Nie: warunki wynajmu Localrent nie pozwalają na wjazd samochodem na Cypr Północny. Zamiast tego przejdź pieszo przez przejście przy ulicy Ledra." },
      ],
    },
  } as Record<string, { seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  airport: {
    "larnaca-airport": {
      name: "Lotnisko Larnaka",
      seoTitle: "Wynajem samochodu na lotnisku Larnaka (LCA): ceny",
      desc: (o: St) => `Wynajem samochodu na lotnisku w Larnace (LCA) od ${o.from} € dziennie: ${cars(o.count)} lokalnych wypożyczalni, odbiór w hali przylotów, auta bez kaucji.`,
      lead: (o: St) => `${cars(o.count)} na międzynarodowym lotnisku w Larnace (LCA) od ${o.from} € za dzień. Większość lokalnych wypożyczalni czeka na klientów w hali przylotów lub w biurze obok parkingów przy terminalu.`,
      body: `
<h2>Odbiór samochodu na lotnisku w Larnace</h2>
<p>Larnaka to główne lotnisko wyspy, 5 km od miasta. Lokalne wypożyczalnie albo czekają w hali przylotów z tabliczką z nazwiskiem, albo mają biuro w pobliżu parkingów przy terminalu – informacja jest na voucherze rezerwacji. Przygotuj prawo jazdy, paszport i kartę płatniczą wskazaną w ofercie, a przed odjazdem sprawdź razem z pracownikiem wypożyczalni, czy samochód nie ma zarysowań.</p>
<h2>Z lotniska</h2>
<p>Droga wyjazdowa łączy się z autostradą A3: do Ayia Napy i Protaras jedzie się około 45–50 minut na wschód, do Limassolu 50 minut na zachód, do Nikozji 40 minut na północ autostradą A2, a do Pafos około godziny i 40 minut. Do Larnaki jest 10 minut.</p>`,
      faq: (o: St) => [
        { q: "Ile kosztuje wynajem samochodu na lotnisku w Larnace?", a: `Od około ${o.from} € dziennie przy wynajmie na tydzień; liczba samochodów dostępnych na lotnisku w naszym wyszukiwaniu: ${o.count}.` },
        { q: "Gdzie spotkam się z wypożyczalnią na lotnisku w Larnace?", a: "W hali przylotów, gdzie pracownik czeka z tabliczką z nazwiskiem, albo w biurze wypożyczalni w pobliżu parkingów przy terminalu. Voucher, który dostaniesz po rezerwacji, podaje, które z tych miejsc obowiązuje, oraz numer telefonu." },
        { q: "Czy mogę zwrócić samochód na lotnisku w Pafos?", a: "Niektóre wypożyczalnie za dodatkową opłatą pozwalają na wynajem w jedną stronę między lotniskami; ustaw w wyszukiwarce inne miejsce zwrotu, aby zobaczyć, które samochody to umożliwiają." },
      ],
    },
    "paphos-airport": {
      name: "Lotnisko Pafos",
      seoTitle: "Wynajem samochodu na lotnisku Pafos (PFO): ceny",
      desc: (o: St) => `Wynajem samochodu na lotnisku w Pafos (PFO) od ${o.from} € dziennie: ${cars(o.count)} lokalnych wypożyczalni, odbiór w hali przylotów, auta bez kaucji.`,
      lead: (o: St) => `${cars(o.count)} na międzynarodowym lotnisku w Pafos (PFO) od ${o.from} € za dzień, z odbiorem w hali przylotów, 15 km od miasta.`,
      body: `
<h2>Odbiór samochodu na lotnisku w Pafos</h2>
<p>Lotnisko w Pafos jest niewielkie, a pracownicy wypożyczalni czekają w hali przylotów lub przy swoich stanowiskach przy wyjściu – informacja jest na voucherze. Loty czarterowe często lądują późno, więc przy rezerwacji podaj numer lotu, aby pracownik zaczekał, jeśli samolot się opóźni.</p>
<h2>Z lotniska</h2>
<p>Do Pafos jest około 20 minut, do Coral Bay i Peyia 30 minut, a do Polis i Latchi około godziny. Limassol leży 45 minut na wschód autostradą A6, Larnaka około godziny i 40 minut, a góry Troodos około godziny i 15 minut.</p>`,
      faq: (o: St) => [
        { q: "Ile kosztuje wynajem samochodu na lotnisku w Pafos?", a: `Od około ${o.from} € dziennie przy wynajmie na tydzień; liczba samochodów dostępnych na lotnisku w naszym wyszukiwaniu: ${o.count}.` },
        { q: "Co zrobić, jeśli mój lot do Pafos się opóźni?", a: "Podaj numer lotu w rezerwacji. Pracownicy wypożyczalni śledzą przyloty, a na voucherze jest numer telefonu wypożyczalni na wypadek bardzo późnego lądowania." },
        { q: "Jak daleko jest z lotniska w Pafos do Coral Bay i Polis?", a: "Około 30 minut do Coral Bay i godzina do Polis i Latchi." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  landing: {
    "no-deposit": {
      name: "Wynajem samochodu bez kaucji",
      seoTitle: "Wynajem samochodu bez kaucji na Cyprze: ceny",
      desc: (o: St) => `Wynajem samochodu na Cyprze bez kaucji: ${o.noDeposit} spośród ${o.count} samochodów nie wymaga żadnej kaucji. Ceny, na co uważać i jak działa ubezpieczenie.`,
      lead: (o: St) => `${o.noDeposit} samochodów do wynajęcia na Cyprze nie wymaga żadnej kaucji. Wyszukiwarka poniżej pokazuje tylko te samochody.`,
      body: `
<h2>Jak działa wynajem bez kaucji</h2>
<p>Zwykle wypożyczalnia przy odbiorze blokuje kaucję na karcie i zwalnia ją, gdy samochód wróci nieuszkodzony. W ofercie bez kaucji nic nie jest blokowane, co pomaga, jeśli podróżujesz z kartą debetową albo masz niski limit na karcie. Wypożyczalnia zabezpiecza swoje ryzyko ubezpieczeniem wliczonym w cenę, dlatego takie samochody są zwykle nieco droższe za dzień.</p>
<h2>Na co zwrócić uwagę</h2>
<p>Sprawdź, co obejmuje ubezpieczenie: na Cyprze standardowe ubezpieczenie nie obejmuje kół, podwozia, przedniej szyby i wnętrza samochodu, a jazda po drogach gruntowych jest całkowicie zakazana. Zwróć samochód z tym samym poziomem paliwa i zrób zdjęcia przy odbiorze i zwrocie.</p>`,
      faq: (o: St) => [
        { q: "Czy na Cyprze można wynająć samochód bez kaucji?", a: `Tak: ${o.noDeposit} spośród ${o.count} samochodów w naszym wyszukiwaniu nie wymaga żadnej kaucji.` },
        { q: "Dlaczego w niektórych ofertach kaucja wynosi zero, a w innych nie?", a: "Wypożyczalnie, które rezygnują z kaucji, wliczają ryzyko w ubezpieczenie i cenę. Inne wymagają kaucji blokowanej na karcie kredytowej i zwalnianej po zakończeniu wynajmu." },
      ],
    },
    "no-credit-card": {
      name: "Wynajem samochodu bez karty kredytowej",
      seoTitle: "Wynajem samochodu na Cyprze bez karty kredytowej",
      desc: (o: St) => `Wynajem samochodu na Cyprze bez karty kredytowej: ${o.noCard} spośród ${o.count} samochodów jest dostępnych z kartą debetową lub kaucją w gotówce.`,
      lead: (o: St) => `${o.noCard} samochodów do wynajęcia na Cyprze można odebrać bez karty kredytowej. Wyszukiwarka poniżej pokazuje tylko te samochody.`,
      body: `
<h2>Wynajem bez karty kredytowej</h2>
<p>Wiele międzynarodowych sieci wypożyczalni wymaga karty kredytowej z wytłoczonymi danymi na nazwisko głównego kierowcy. Lokalne cypryjskie wypożyczalnie są często bardziej elastyczne: w ofercie widać, czy akceptują kartę debetową, czy przyjmują kaucję w gotówce. Niezależnie od sposobu karta lub gotówka musi należeć do głównego kierowcy, a karta musi być fizyczna.</p>
<h2>Co zabrać</h2>
<p>Prawo jazdy z danymi zapisanymi alfabetem łacińskim, paszport lub dowód osobisty oraz kartę albo gotówkę na kaucję wskazaną w ofercie. Jeśli w ofercie jest napisane „bez kaucji”, przy odbiorze płacisz tylko pozostałą część ceny wynajmu.</p>`,
      faq: (o: St) => [
        { q: "Czy na Cyprze można wynająć samochód z kartą debetową?", a: `Często tak: ${o.noCard} spośród ${o.count} samochodów w naszym wyszukiwaniu nie wymaga karty kredytowej. W ofercie widać, czy akceptowana jest karta debetowa, czy kaucja w gotówce.` },
        { q: "Czy karta musi być na moje nazwisko?", a: "Tak – na nazwisko głównego kierowcy – i musi to być karta fizyczna: karty cyfrowe w telefonie nie są akceptowane." },
      ],
    },
    automatic: {
      name: "Wynajem samochodu z automatyczną skrzynią biegów",
      seoTitle: "Wynajem auta z automatem na Cyprze: ceny",
      desc: (o: St) => `Wynajem auta z automatem na Cyprze: ${o.automatic} spośród ${o.count} samochodów, od małych miejskich po SUV-y. Dlaczego to ułatwia jazdę lewą stroną.`,
      lead: (o: St) => `${o.automatic} samochodów do wynajęcia na Cyprze ma automatyczną skrzynię biegów. Wyszukiwarka poniżej pokazuje tylko samochody z automatem.`,
      body: `
<h2>Dlaczego automat na Cyprze</h2>
<p>Na Cyprze obowiązuje ruch lewostronny, a samochody z wypożyczalni mają kierownicę po prawej stronie. Jeśli na co dzień jeździsz prawą stroną, automatyczna skrzynia zdejmuje z Ciebie najtrudniejsze zadanie – zmianę biegów lewą ręką – i pozwala skupić się na trzymaniu się lewej strony i na rondach, po których jeździ się zgodnie z ruchem wskazówek zegara. Na górskich drogach w Troodos i na wzgórzach wokół Pafos często trzeba też ruszać pod górę.</p>
<h2>Wskazówki dotyczące rezerwacji</h2>
<p>Na Cyprze samochody z automatem stanowią większość, ale latem najtańsze małe auta znikają jako pierwsze. Sprawdź rodzaj skrzyni biegów w ofercie: wyszukiwarka poniżej pokazuje już tylko automaty.</p>`,
      faq: (o: St) => [
        { q: "Czy w wypożyczalniach na Cyprze łatwo o samochód z automatem?", a: `Tak: ${o.automatic} spośród ${o.count} samochodów w naszym wyszukiwaniu ma automatyczną skrzynię biegów.` },
        { q: "Czy jazda lewą stroną jest trudna?", a: "Pierwsza godzina wymaga skupienia, zwłaszcza na rondach, po których jeździ się zgodnie z ruchem wskazówek zegara. Automat i krótka pierwsza jazda poza miastem bardzo to ułatwiają." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  guide: {
    "driving-in-cyprus": {
      name: "Jazda samochodem po Cyprze",
      seoTitle: "Jazda po Cyprze: przepisy, drogi i porady",
      desc: "Jazda po Cyprze: ruch lewostronny, ograniczenia prędkości, ronda, parkowanie, paliwo, drogi zakazane dla wynajętych aut i co zrobić po wypadku.",
      lead: "Po Cyprze jeździ się łatwo, gdy przyzwyczaisz się do ruchu lewostronnego. Oto przepisy, drogi i warunki wynajmu, które naprawdę mają znaczenie.",
      body: `
<h2>Ruch lewostronny</h2>
<p>Na Cyprze obowiązuje ruch lewostronny, a samochody mają kierownicę po prawej stronie. Po rondach jeździ się zgodnie z ruchem wskazówek zegara; pierwszeństwo mają pojazdy, które już są na rondzie. Na autostradach lewy pas służy do jazdy, a prawy do wyprzedzania.</p>
<h2>Ograniczenia prędkości i kontrole</h2>
<p>Obowiązują limity 100 km/h na autostradach (minimum 65 km/h), 80 km/h na pozostałych drogach i 50 km/h w miastach, chyba że znaki stanowią inaczej. Stacjonarnych i mobilnych fotoradarów jest dużo, podobnie jak policyjnych kontroli trzeźwości, zapięcia pasów i korzystania z telefonu.</p>
<h2>Drogi</h2>
<p>Autostrady łączą Pafos, Limassol, Nikozję, Larnakę i Ayia Napę. Górskie drogi w Troodos są asfaltowe, ale wąskie i kręte. Wynajętym samochodem można jeździć tylko po drogach asfaltowych: półwysep Akamas, wąwóz Avakas, zatoka Lara, Błękitna Laguna, Łaźnie Adonisa i szlaki parku na przylądku Greko są wyłączone, a ubezpieczenie nie obejmuje powstałych tam szkód.</p>
<h2>Parkowanie i paliwo</h2>
<p>W centrach miast korzystaj z parkingów miejskich; żółte linie przy krawężniku oznaczają zakaz parkowania. Wiele stacji benzynowych w nocy i w niedziele działa jako automaty na kartę i gotówkę.</p>
<h2>Po wypadku</h2>
<p>Od razu zadzwoń do wypożyczalni i uzyskaj raport policyjny: bez niego ubezpieczenie nie obowiązuje. Nie przestawiaj samochodu przed przyjazdem policji, chyba że w niebezpieczny sposób blokuje ruch.</p>`,
      faq: [
        { q: "Czy trudno jeździ się po Cyprze?", a: "Nie, gdy przyzwyczaisz się do ruchu lewostronnego. Autostrady są dobre, znaki są po grecku i po angielsku, a automat ułatwia pierwsze dni." },
        { q: "Jakie są ograniczenia prędkości na Cyprze?", a: "100 km/h na autostradach (minimum 65 km/h), 80 km/h na pozostałych drogach i 50 km/h w miastach, chyba że znaki stanowią inaczej." },
        { q: "Czy wynajętym samochodem można jeździć po drogach gruntowych na Cyprze?", a: "Nie. Warunki wynajmu dopuszczają tylko drogi asfaltowe i wymieniają z nazwy półwysep Akamas, wąwóz Avakas, zatokę Lara, Błękitną Lagunę, Łaźnie Adonisa i szlaki na przylądku Greko." },
      ],
    },
    "north-cyprus": {
      name: "Wynajęty samochód a Cypr Północny",
      seoTitle: "Czy wynajętym autem można wjechać na Cypr Północny?",
      desc: "Czy wynajętym samochodem można pojechać z Republiki Cypryjskiej na Cypr Północny? Co mówią warunki wynajmu, gdzie przejść pieszo i jak zwiedzić północ.",
      lead: "Samochodami wynajętymi w Republice Cypryjskiej przez Localrent nie wolno wjeżdżać na Cypr Północny. Oto jak mimo to odwiedzić północ wyspy.",
      body: `
<h2>Co mówią warunki wynajmu</h2>
<p>Warunki wynajmu Localrent na Cyprze nie pozwalają na wjazd samochodem na Cypr Północny, a ubezpieczenie tego nie obejmuje. Jeśli mimo to tam pojedziesz, w razie jakiegokolwiek zdarzenia odpowiadasz za całą wartość samochodu.</p>
<h2>Jak odwiedzić północ</h2>
<p>W Nikozji zaparkuj poza murami i przejdź pieszo przez przejście przy ulicy Ledra do północnej części starego miasta; zabierz paszport lub dowód osobisty. Do Kirenii, Bellapais czy Famagusty wybierz się na jednodniową wycieczkę albo weź taksówkę po północnej stronie przejścia. Jeśli planujesz spędzić na północy kilka dni, wynajmij tam osobny samochód.</p>
<h2>Z powrotem na południu</h2>
<p>Odbierz wynajęty samochód tam, gdzie go zaparkowałeś. Towary kupione na północy podlegają limitom, gdy przewozisz je z powrotem przez linię podziału.</p>`,
      faq: [
        { q: "Czy wynajętym samochodem można pojechać z Larnaki lub Pafos na Cypr Północny?", a: "Nie samochodem zarezerwowanym przez Localrent: warunki wynajmu tego zabraniają, a ubezpieczenie nie obejmowałoby tam samochodu." },
        { q: "Jak zwiedzić Kirenię lub Famagustę bez samochodu?", a: "Przejdź pieszo na drugą stronę w Nikozji przy ulicy Ledra i po północnej stronie weź taksówkę lub autobus albo wybierz się na jednodniową wycieczkę, której autokar przekracza linię podziału." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: S; lead: S; body: S; faq: QA[] }>,

  /** Methodology: how the car numbers are made. Facts only from scripts/rental/README.md and src/lib/rental.ts. */
  method: {
    name: "Jak powstają dane o wynajmie samochodów",
    seoTitle: "Wynajem aut na Cyprze: jak liczymy samochody i ceny",
    desc: (m: Mt) => `Skąd są dane o wynajmie aut na Cyprze: wyszukiwanie w Localrent z dnia ${m.date} w ${m.n} miastach i na 2 lotniskach, co znaczą odsetki, czego nie liczymy.`,
    lead: (m: Mt) => `Każda liczba dotycząca samochodów na tych stronach pochodzi z jednego wyszukiwania w Localrent z dnia ${m.date}: ${m.n} miast i 2 lotniska, wynajem na ${m.days} dni od ${m.pickup}. Wyjaśniamy, jak liczymy.`,
    /** HTML fragment. Keep the tags and links; translate the text. */
    body: (m: Mt) => `
<h2>Skąd pochodzą dane</h2>
<p>Localrent prezentuje samochody lokalnych cypryjskich wypożyczalni. Wyniki jego wyszukiwania pobieramy przez oficjalny konektor danych Localrent; aktualne dane pochodzą z dnia ${m.date}.</p>
<ul>
<li><strong>Miasta.</strong> Dla każdego z ${m.n} miast (${m.towns}) przeprowadzamy wyszukiwanie na ${m.days} dni z odbiorem w dniu ${m.pickup}, około sześciu tygodni po dniu pobrania danych. Lotniska w Larnace (LCA) i Pafos (PFO) wyszukujemy osobno, z odbiorem na lotnisku.</li>
<li><strong>Liczby.</strong> Liczymy wszystkie oferty zwrócone przez wyszukiwarkę, a za pomocą jej własnych filtrów – ile z nich nie wymaga kaucji, nie wymaga karty kredytowej, ma automatyczną skrzynię biegów, oferuje bezpłatne anulowanie lub dostawę w mieście oraz ile przypada na każdą klasę samochodu.</li>
<li><strong>Najtańsze samochody.</strong> Karty samochodów pokazują najtańsze oferty w każdym mieście, po jednej karcie na model.</li>
<li><strong>Typowe ceny, kaucje i wiek samochodów.</strong> Wyszukiwarka potrafi policzyć oferty poniżej danej ceny, poniżej danej kaucji lub od danego rocznika. Liczymy w stałych krokach (15, 20, 25 … 150 € za dzień; kaucje od 0 do 2000 €; roczniki od 2015) i ustalamy cenę z dokładnością do 1 €, więc mediana i środkowa połowa ofert są dokładne dla każdego miasta i lotniska. Dla całej wyspy odczytujemy je z łącznych wyników wszystkich miast, między dwoma najbliższymi krokami. Tak samo liczymy tydzień od 15 sierpnia oraz osobno samochody z automatyczną i manualną skrzynią biegów.</li>
<li><strong>Ceny według miesięcy.</strong> Dwanaście dodatkowych wyszukiwań dla każdego miasta, każde na wynajem na ${m.days} dni od 15. dnia miesiąca. Miesiąc jest oznaczony kreską, gdy wyszukiwanie zwróciło mniej niż jedną czwartą zwykłej dla danego miasta liczby ofert: odległe terminy otwiera niewiele wypożyczalni, a ich najniższa cena nie jest typowa.</li>
</ul>
<h2>Dane dla całej wyspy</h2>
<p>Odsetki dla całego Cypru liczone są łącznie ze wszystkich ofert z miast (liczba ofert: ${m.offers}). Liczba samochodów dla wyspy to wynik największego pojedynczego wyszukiwania w mieście (${m.count}), a nie suma: wiele wypożyczalni dostarcza auta na terenie całej wyspy, więc ten sam samochód pojawia się w kilku miastach.</p>
<h2>Co oznaczają poszczególne odsetki</h2>
<ul>
<li><strong>Bez kaucji:</strong> wypożyczalnia nie blokuje kaucji przy odbiorze. Przy rezerwacji nadal płacisz online 15–20% ceny.</li>
<li><strong>Bez karty kredytowej:</strong> wypożyczalnia nie wymaga karty kredytowej; w ofercie widać, jak można wpłacić ewentualną kaucję.</li>
<li><strong>Bezpłatne anulowanie:</strong> oferta jest oznaczona w wyszukiwarce jako oferta z bezpłatnym anulowaniem; termin podano w ofercie.</li>
<li><strong>Automat:</strong> automatyczna skrzynia biegów.</li>
</ul>
<h2>Czego nie uwzględniamy</h2>
<p>Nie oceniamy ani nie recenzujemy wypożyczalni i nie publikujemy opinii. Nie uśredniamy kaucji: kilka bardzo wysokich kwot zawyżyłoby średnią, więc podajemy kwotę, w której mieści się połowa samochodów. Limity wieku i udział własny różnią się w zależności od samochodu; każda oferta pokazuje własne. Ceny zmieniają się codziennie; wyszukiwarka na każdej stronie pokazuje dzisiejsze.</p>
<h2>Kto finansuje ten serwis</h2>
<p>Localrent płaci temu serwisowi prowizję od rezerwacji dokonanych przez wyszukiwarkę na tych stronach. Prowizja nie wpływa na liczby, które pochodzą bezpośrednio z wyszukiwania.</p>
<h2>Dane</h2>
<p>Dane dla miast są dostępne również w formie tabeli: <a href="${m.csv}">cyprus-car-rental.csv</a> (UTF-8, jeden wiersz na każde miasto i lotnisko, z typowymi cenami, kaucjami i wiekiem samochodów).</p>`,
    faq: (m: Mt) => [
      { q: "Jak aktualne są dane o wynajmie samochodów?", a: `Pochodzą z wyszukiwania w Localrent z dnia ${m.date}. Ceny zmieniają się codziennie; wyszukiwarka na każdej stronie pokazuje dzisiejsze ceny i samochody.` },
      { q: "Dlaczego dla całego Cypru samochodów jest mniej niż łącznie we wszystkich miastach?", a: `Każde miasto to osobne wyszukiwanie, a wiele wypożyczalni dostarcza auta na terenie całej wyspy, więc ten sam samochód pojawia się w kilku miastach. Dla Cypru pokazujemy wynik największego wyszukiwania w mieście (liczba samochodów: ${m.count}); odsetki liczone są łącznie ze wszystkich ofert z miast (liczba ofert: ${m.offers}).` },
      { q: "Czy oceniacie lub recenzujecie wypożyczalnie?", a: "Nie. Publikujemy tylko liczby z wyszukiwarki i warunki wynajmu. Każda oferta pokazuje własne zasady wypożyczalni dotyczące kaucji, ubezpieczenia i anulowania." },
    ],
  },
} satisfies RentDict;
