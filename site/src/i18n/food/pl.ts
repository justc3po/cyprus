// Restaurants section, Polish. Same keys and signatures as en.ts.
import type { FoodDict, RestaurantText, S } from "./en";

export const foodPl = {
  nav: "Restauracje",
  crumb: "Restauracje w Ayia Napie",
  hub: {
    h1: "Restauracje w Ayia Napie",
    seoTitle: "Restauracje w Ayia Napie: tawerny i ryby przy porcie",
    desc: "Restauracje w Ayia Napie jedna po drugiej: historia, co się zamawia, kiedy są otwarte oraz zdjęcia z ich Instagrama i od gości.",
    lead: "Każda restauracja ma osobną stronę: jak długo działa, co się w niej zamawia, czy jest otwarta zimą oraz zdjęcia z Instagrama restauracji i od jej gości.",
    listH: "Restauracje",
    howH: "Jak powstają te strony",
    how: [
      "Nie jedliśmy w tych miejscach w imieniu portalu i nie wystawiamy im ocen. Każda strona zbiera to, co restauracja mówi o sobie, co publikowali jej goście i blogerzy kulinarni, oraz opublikowane recenzje, a wszystkie źródła są wymienione na dole strony.",
      "Zdjęcia zostają na Instagramie. Posty pojawiają się na stronie dopiero po naciśnięciu „Pokaż zdjęcia”; do tego momentu strona niczego z Instagrama nie wczytuje.",
      "Wiele lokali w Ayia Napie zamyka się na zimę. Zaznaczamy to na każdej stronie wraz z datą ostatniego sprawdzenia.",
    ],
  },
  ui: {
    factsH: "W skrócie",
    since: "Działa od",
    cuisine: "Kuchnia",
    season: "Otwarte",
    address: "Adres",
    map: "Otwórz w Mapach Google",
    website: "Strona internetowa",
    checked: (d: S) => `Sprawdzono: ${d}. Godziny otwarcia się zmieniają – przed wizytą zajrzyj na Instagram restauracji.`,
    photosH: (n: S) => `${n} na Instagramie`,
    own: "Post restauracji",
    guest: "Post gościa",
    load: "Pokaż zdjęcia",
    frame: (by: S) => `Post @${by} na Instagramie`,
    faqH: (n: S) => `${n}: pytania`,
    sourcesH: "Źródła",
    sourcesNote: "Sami tu nie jedliśmy. Ta strona powstała na podstawie poniższych źródeł, opisanych własnymi słowami.",
    kind: { own: "Instagram restauracji", site: "strona restauracji", instagram: "post gościa na Instagramie", review: "recenzja restauracji", guide: "przewodnik po restauracjach", listing: "wpis w katalogu" } as Record<S, S>,
    moreH: "Więcej restauracji w Ayia Napie",
    nearH: "Również w Ayia Napie",
    weatherLink: (n: S) => `Pogoda ${n} miesiąc po miesiącu`,
    rentLink: (n: S) => `Wynajem samochodów ${n}`,
    allYear: "Otwarte cały rok",
    seasonal: "Zamknięte zimą",
  },
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Posty z Instagrama</h2>
<p>Nic nie jest wczytywane z Instagrama, dopóki nie naciśniesz „Pokaż zdjęcia”. Wtedy posty są wczytywane w ramkach z serwerów Instagrama: Instagram (Meta Platforms) widzi Twój adres IP i może zapisywać pliki cookie w Twojej przeglądarce zgodnie z własną polityką prywatności. Linki do Instagrama otwierają post w serwisie Instagram.</p>`,
  r: {
    "taverna-napa": {
      kicker: "Cypryjska tawerna od 1976 roku",
      seoTitle: "Taverna Napa, Ayia Napa: cypryjska tawerna od 1976 roku",
      desc: "Taverna Napa w Ayia Napie: rodzinna tawerna w starym kamiennym domu od 1976 roku. Meze, stifado i kleftiko; zimą zamknięta, wraca w marcu.",
      lead: "Rodzinna tawerna w starym kamiennym domu przy ulicy Demokratias, działająca od 1976 roku i – według samej rodziny – pierwsza tawerna w Ayia Napie. To miejsce na wieczór i długie cypryjskie kolacje; na zimę jest zamykana.",
      cuisine: "Cypryjska: meze, potrawy duszone, grill, ryby",
      season: "Wieczorami, od wiosny do jesieni. Zimą zamknięta; ponowne otwarcie w marcu 2027",
      body: [
        { h: "Pięćdziesiąt lat przy ulicy Demokratias", p: [
          "Christos (Chris) Ashiotis otworzył tawernę w 1976 roku, gdy Ayia Napa była jeszcze wioską rybacką. Rodzina nazywa ją pierwszą tawerną w mieście; to jej własne twierdzenie i nie znaleźliśmy innego źródła, które by je potwierdzało.",
          "Tawernę wciąż prowadzi rodzina. Posty na Instagramie są podpisane „Assiotis Family”, na stronie internetowej nazwisko zapisano jako Ashiotis, a kuchnią kieruje ciocia Niki, która wiele dań gotuje według rodzinnych przepisów. Tawerna lubi powtarzać, że goście, którzy po raz pierwszy przyszli tu jako dzieci z rodzicami, dziś wracają z własnymi dziećmi.",
        ] },
        { h: "Dom", p: [
          "Tawerna zajmuje tradycyjny cypryjski dom przy północnym wjeździe do centrum. Dom ma około stu lat: strona rodziny datuje go na 1918 rok, a wpis w serwisie Exodos i post z 2026 roku na Instagramie tawerny podają rok 1932.",
          "Zachowano kamienne ściany, drewniane detale i układ dawnych pomieszczeń, a w salach i na dziedzińcu stoją gliniane garnki, jakich kiedyś używano w każdej cypryjskiej kuchni.",
        ] },
        { h: "Co zamówić", p: [
          "Menu obejmuje przystawki i cypryjskie specjały, ryby, dania z grilla, sałatki, domowy makaron i desery. Najprościej zacząć od meze: 18 ciepłych i zimnych dań dla co najmniej dwóch osób. Gość, który w październiku 2026 roku opublikował zdjęcie mięsnego meze, wybrał je właśnie po to, by spróbować wszystkiego po trochu.",
          "Spośród pojedynczych dań ludzie piszą przede wszystkim o potrawach duszonych. Blogerka kulinarna, która przyszła we wrześniu 2026 roku, zamówiła stifado i mieszany grill i wyróżniła stifado – mięso rozpadało się w gęstym sosie; danie z glinianego garnka, które chciał jej partner, tego wieczoru już się skończyło. W menu jest też kleftiko z jagnięcej goleni (450 g), musaka i keftedes, a posty samej tawerny pokazują koupepia (liście winorośli faszerowane ryżem i mielonym mięsem) oraz cypryjskie ravioli posypane tartym halloumi.",
          "Z darów morza są grillowana dorada, ośmiornica i kalmary, a sałatka domowa podawana jest z sucharami z chleba świętojańskiego i serem anari. Wegetarianie dostaną talerz wegetariański i wegański oraz domowe makaronia w wersji wegańskiej. Menu online nie podaje cen.",
        ] },
        { h: "Rezerwacja i sezon", p: [
          "Warto zarezerwować stolik. Ta sama blogerka przyszła w dzień powszedni około 20:00 bez rezerwacji: na stolik trzeba było czekać, a późniejszych gości bez rezerwacji odprawiano. Stolik na ten sam dzień albo dla grupy powyżej 12 osób tawerna prosi rezerwować telefonicznie: +357 23 721280. Organizuje też imprezy prywatne.",
          "Godziny otwarcia różnią się w zależności od katalogu, ale wszystkie opisują wieczorną tawernę: otwarcie o 16:00 lub 17:00 i zamknięcie między 23:00 a 1:00, a według jednego wpisu w poniedziałki jest zamknięta. Sezon 2026 zakończył się 15 listopada; według strony internetowej tawerna wraca w marcu 2027 roku.",
        ] },
      ],
      posts: {
        "DfHo-1PAdnD": "Tawerna pokazuje swój dom: kamienne ściany, drewniane detale i dawne pomieszczenia.",
        DdoqwergCKe: "Stifado i mieszany grill oraz uwaga o czekaniu na stolik bez rezerwacji.",
        DecOapSDPzZ: "Mięsne meze dla dwojga, opublikowane po rumuńsku przez gościa w październiku 2026 roku.",
        DfR8GKvDflE: "Koupepia: liście winorośli faszerowane ryżem i mielonym mięsem.",
      },
      photosText: "Tawerna pokazuje swój stary kamienny dom i koupepię, blogerka kulinarna stifado i mieszany grill, a gość mięsne meze dla dwojga.",
      faq: [
        { q: "Czy Taverna Napa jest otwarta zimą?", a: "Nie. Sezon 2026 zakończył się 15 listopada, a według strony internetowej tawerna zostanie ponownie otwarta w marcu 2027 roku." },
        { q: "Czy w Taverna Napa trzeba rezerwować stolik?", a: "Warto. We wrześniu 2026 roku blogerka kulinarna zastała komplet o 20:00 w dzień powszedni, a goście bez rezerwacji musieli czekać albo byli odprawiani. Stoliki na ten sam dzień i dla grup powyżej 12 osób rezerwuje się telefonicznie." },
        { q: "Czy jest coś dla wegetarian?", a: "Tak: w menu jest talerz wegetariański i wegański oraz domowe makaronia w wersji wegańskiej." },
        { q: "Gdzie jest Taverna Napa?", a: "Pod adresem Demokratias 15, w starym kamiennym domu przy północnym wjeździe do centrum Ayia Napy." },
      ],
    },
    "vassos-psarolimano": {
      kicker: "Tawerna rybna w porcie od 1962 roku",
      seoTitle: "Vassos Psarolimano, Ayia Napa: tawerna rybna od 1962",
      desc: "Vassos Psarolimano: tawerna rybna w porcie Ayia Napy od 1962 roku. Rybę wybierasz z lady, cena według wagi; sushi i homary. Otwarta cały rok.",
      lead: "Tawerna rybna w porcie rybackim Ayia Napy, działająca od 1962 roku. Rybę wybierasz z lady, jest ważona i przyrządzana tak, jak sobie życzysz, a ze stolików widać łodzie. Jest otwarta przez cały rok.",
      cuisine: "Ryby i owoce morza, dania cypryjskie, sushi",
      season: "Cały rok, od późnego przedpołudnia do północy",
      body: [
        { h: "Od kawiarni rybaków do dużej tawerny w porcie", p: [
          "Psarolimano to po grecku „port rybacki” i właśnie tam tawerna stoi od 1962 roku, kiedy otworzył ją miejscowy rybak o imieniu Vassos. Jeden z katalogów dodaje, że zaczynała jako kawiarnia dla rybaków, w której jego żona Zympoullou gotowała ich połów; tę historię podaje tylko to jedno źródło.",
          "Dziś to duży lokal: według tego samego katalogu ma około 400 miejsc, stoliki na zewnątrz wzdłuż portu, lounge bar i wieczory z muzyką na żywo, którym tawerna poświęca osobne sekcje na swoim Instagramie.",
        ] },
        { h: "Jak się zamawia", p: [
          "Ryby leżą na ladzie. Wybierasz jedną, jest ważona, płacisz według wagi i mówisz, jak ją przyrządzić. Grecka wersja wpisu w serwisie Exodos podaje, że ryby są łowione tego samego dnia przez miejscowych rybaków.",
          "Własne posty tawerny z jesieni 2026 roku pokazują, co trafia do kuchni: barwena, pagrus, tuńczyk błękitnopłetwy (który Exodos nazywa specjalnością lokalu), labraks podawany jako carpaccio, ostrygi, małże i małe krewetki. Jest też sushi, o którym – jak twierdzi sama tawerna – mówią wszyscy, oraz homar: gość opublikował go z koktajlem w listopadzie 2026 roku.",
          "Zestawienie cypryjskich tawern rybnych, które konto społecznościowe opublikowało w listopadzie 2026 roku, stawia Vassos na pierwszym miejscu i wymienia świeże ryby, makaron z homarem, sushi oraz talerze wyglądające nowocześniej niż w zwykłej tawernie, a do tego klasyczny widok na port.",
        ] },
        { h: "Ceny", p: [
          "W internecie nie ma cennika. Ponieważ za rybę płaci się według wagi, rachunek zależy od tego, co wybierzesz, więc zapytaj o cenę ryby, zanim trafi na grill.",
        ] },
        { h: "Kiedy się wybrać", p: [
          "Tawerna pisze na Instagramie, że jest otwarta przez cały rok, a katalogi podają godziny od 11:00 do północy, więc nadaje się też na długi obiad nad wodą. Jeśli chcesz mieć wieczorem stolik z widokiem na port, zarezerwuj go z wyprzedzeniem: +357 23 721884.",
        ] },
      ],
      posts: {
        DdqkSnKjmTU: "Carpaccio z labraksa z profilu samej tawerny.",
        DgXQ_LciAJh: "Homar i koktajl nad portem, od gościa w listopadzie 2026 roku.",
        DgHlBFjjUl4: "Zestawienie pięciu tawern rybnych na Cyprze, które otwiera Vassos (po ukraińsku).",
        DdQbNCxDKce: "Poranek nad portem rybackim widziany z tawerny.",
      },
      photosText: "Tawerna publikuje carpaccio z labraksa i poranki nad portem rybackim; goście dokładają homara nad wodą i zestawienie tawern rybnych na Cyprze, które otwiera Vassos.",
      faq: [
        { q: "Czy tawerna Vassos Psarolimano jest otwarta zimą?", a: "Tak. Tawerna pisze na Instagramie, że jest otwarta przez cały rok, a katalogi podają godziny od 11:00 do północy." },
        { q: "Jak liczona jest cena ryby w tawernie Vassos?", a: "Wybierasz rybę z lady, jest ważona, płacisz według wagi, a przyrządza się ją tak, jak sobie życzysz. Zapytaj o cenę, zanim zostanie przyrządzona." },
        { q: "Czy tawerna Vassos Psarolimano serwuje sushi?", a: "Tak. Oprócz ryb i owoców morza tawerna serwuje sushi; widać je w jej własnych postach i w postach gości." },
        { q: "Gdzie jest Vassos Psarolimano?", a: "W porcie rybackim Ayia Napy, pod adresem Archbishop Makarios III Street 51, ze stolikami zwróconymi w stronę łodzi." },
      ],
    },
    "old-village-tavern": {
      kicker: "Tawerna z meze i muzyką na żywo",
      seoTitle: "Old Village Tavern, Ayia Napa: meze i muzyka na żywo",
      desc: "Old Village Tavern przy Nissi Avenue w Ayia Napie: meze w wiejskim stylu, grecka muzyka na żywo, tańce i tłuczenie talerzy. Działa od 2017 roku.",
      lead: "Mimo nazwy tawerna jest młoda: otwarto ją w 2017 roku przy Nissi Avenue, na skraju centrum. Urządzono ją na wzór wiejskiej tawerny, z kamiennymi łukami i bugenwillami, a wieczorami gra grecka muzyka na żywo, są tańce i tłuczenie talerzy.",
      cuisine: "Cypryjskie meze, potrawy duszone i grill; meze wegetariańskie",
      season: "Cały rok (informacja z 2023 roku), od 16:00 do północy",
      body: [
        { h: "Nowa tawerna w starym stylu", p: [
          "Old Village Tavern otwarto w 2017 roku. Według What's On Cyprus przez mniej więcej trzydzieści lat wcześniej w budynku działała chińska restauracja tego samego właściciela. Strona tawerny podaje, że jej właściciele to Chris i Nicholas, a przepisy pochodzą od babć z „czerwonych wiosek” – rolniczych wsi w dystrykcie Famagusta, nazwanych tak od czerwonej ziemi.",
          "Instagram tawerny nie publikuje niczego od 2020 roku, więc zdjęcia na tej stronie pochodzą od gości.",
        ] },
        { h: "Otoczenie", p: [
          "Tawerna stoi w miejscu, gdzie od Nissi Avenue odchodzi ulica Ayias Mavris, z dala od najbardziej ruchliwej części centrum. Recenzent Cyprus Mail opisał w 2021 roku kamienne łuki, stare koła od wozów i bugenwille; artykuł z 2023 roku dodaje antyki we wnętrzu i różową londyńską budkę telefoniczną. Gość, który przyszedł w grudniu 2023 roku, pisał o wentylatorach sufitowych, mnóstwie roślin i mężczyźnie śpiewającym przy gitarze.",
        ] },
        { h: "Na stole", p: [
          "Meze występuje w trzech wersjach: mięsnej, rybnej (dziewięć dań z owoców morza) i wegetariańskiej. Spośród pojedynczych dań źródła wymieniają kleftiko, stifado, afelię, musakę i musakę wegetariańską, a na deser galaktoboureko i baklawę. Dla tych, którzy wolą coś innego, są steki z wołowiny Angus, burgery i domowa pizza.",
          "Ceny, które znaleźliśmy, mają już kilka lat. W 2021 roku Cyprus Mail zapłacił 18,90 € od osoby za meze i 15 € za butelkę wina. W grudniu 2023 roku gość opublikował półmisek sześciu dipów z ciepłą pitą i piklami za 7,90 €, dużą musakę za 15 € i domową lemoniadę za 9 €.",
        ] },
        { h: "Muzyka, tańce i talerze", p: [
          "Źródła podają różny harmonogram. Artykuł z 2023 roku mówi o muzyce na żywo co wieczór od 18:30, z buzuki i akordeonem; CyprusAlive podaje muzykę na żywo we wtorki, piątki i soboty oraz tradycyjne tańce w czwartki i niedziele. Zapytaj przy rezerwacji. Tłuczenie talerzy jest częścią programu: w 2021 roku komplet 12 talerzy kosztował 15 €.",
          "Strona tawerny podaje godziny od 16:00 do północy codziennie i ma formularz rezerwacji; można też zadzwonić: +357 23 723950. Na wieczory z tańcami zarezerwuj stolik.",
        ] },
      ],
      posts: {
        C1KreTssxqh: "Szczegółowa recenzja gościa z cenami: półmisek dipów, musaka i domowa lemoniada (grudzień 2023).",
        DYT0CgCDENC: "Zdjęcia z kolacji gościa w maju 2026 roku.",
        C2ac1ubt7rn: "Konto z katalogiem lokali na Cyprze dodaje tawernę, ze zdjęciami jedzenia (styczeń 2024).",
      },
      photosText: "Są tu tylko zdjęcia gości, bo konto tawerny milczy od 2020 roku: szczegółowa recenzja z półmiskiem dipów, musaką i domową lemoniadą, kolacja z maja 2026 roku i jedzenie na koncie z katalogiem lokali na Cyprze.",
      faq: [
        { q: "Czy w Old Village Tavern muzyka na żywo gra co wieczór?", a: "Źródła się różnią: artykuł z 2023 roku mówi o każdym wieczorze od 18:30, CyprusAlive podaje muzykę we wtorki, piątki i soboty oraz tańce w czwartki i niedziele. Zapytaj przy rezerwacji." },
        { q: "Ile kosztuje meze w Old Village Tavern?", a: "Najnowsza opublikowana cena pochodzi z 2021 roku: 18,90 € od osoby, a wino 15 € za butelkę. Od tego czasu ceny prawdopodobnie wzrosły." },
        { q: "Czy Old Village Tavern to dobre miejsce dla wegetarian?", a: "Jest meze wegetariańskie i musaka wegetariańska." },
        { q: "Czy Old Village Tavern jest otwarta zimą?", a: "Artykuł z 2023 roku podaje, że jest otwarta przez cały rok, a jej strona – godziny od 16:00 do północy codziennie. Nie udało nam się potwierdzić godzin na zimę 2026 roku, więc przed wizytą zadzwoń." },
      ],
    },
  } as Record<S, RestaurantText>,
} satisfies FoodDict;
