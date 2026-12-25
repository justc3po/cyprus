// Hikes, Polish. Same keys and signatures as en.ts.
// As in ../places/pl.ts: `index.count` is also rendered in the browser from the template "{n}" (HikesView), so its noun
// form must not depend on the number («Liczba szlaków: 12»); `desc`, `lead` and the FAQ get a real number and use the
// plural helper. Pafos is not declined; place names follow Polish usage (Nikozja, Larnaka, przylądek Greco, Łaźnie
// Afrodyty). Trail names keep the official transliteration from the signposts (Artemis, Atalanti, Persephone...).
import type { HikeText, HikesDict, IndexV, QA, S } from "./en";

/** Polish plural for a formatted number: 1 / 2–4, 22–24… (not 12–14) / everything else, as in ../portal/pl.ts. */
const pl = (s: S, one: S, few: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), a = n % 10, b = n % 100;
  return n === 1 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};
const trails = (n: S) => `${n} ${pl(n, "szlak", "szlaki", "szlaków")}`;

const WINTER = "Zamknięty przez Departament Leśnictwa na zimę od 17 grudnia 2026 roku.";

export const hikesPl = {
  nav: "Szlaki",
  index: {
    h1: "Szlaki piesze na Cyprze",
    seoTitle: "Szlaki piesze na Cyprze: Troodos, Akamas, przylądek Greco",
    desc: (v: IndexV) => `${trails(v.n)} na Cyprze według Departamentu Leśnictwa i Cyprus Tourism: długość, czas, trudność, zamknięcia i start w Mapach Google.`,
    lead: (v: IndexV) => `${v.n} ${pl(v.n, "szlak przyrodniczy", "szlaki przyrodnicze", "szlaków przyrodniczych")}, od sosnowych lasów Troodos po półwysep Akamas i morskie jaskinie przylądka Greco. Każda karta podaje oficjalną długość, czas przejścia i trudność, mówi, czy szlak jest otwarty, i otwiera jego początek w Mapach Google.`,
    filterH: "Pokaż szlaki",
    regionLabel: "Region",
    levelLabel: "Trudność",
    all: "Wszystkie",
    count: (n: S) => `Liczba szlaków: ${n}`,
    none: "Na razie nie ma tu szlaków tego rodzaju.",
    closedNote: "Większość szlaków w Troodos jest co zimę zamykana z powodu śniegu, lodu i osuwisk; Departament Leśnictwa otwiera je ponownie wiosną.",
    howH: "Jak powstała ta lista",
    how: [
      "Zaczęliśmy od listy szlaków przyrodniczych Departamentu Leśnictwa, obejmującej około 115 szlaków w lasach państwowych i poza nimi, oraz od 32 szlaków, które Cyprus Tourism przedstawia na visitcyprus.com. Dodaliśmy do nich szlaki, które najczęściej pojawiają się w aplikacjach turystycznych i w wyspiarskich społecznościach miłośników wędrówek.",
      "Długość, czas, trudność, punkt startowy i zamknięcia pochodzą przede wszystkim ze stron i danych mapowych Departamentu Leśnictwa, a dopiero potem z Cyprus Tourism. Gdy źródła się różnią, podajemy dane Departamentu Leśnictwa. Wszystkie informacje sprawdziliśmy 25 grudnia 2026 roku; szlaki bywają zamykane bez uprzedzenia, więc przed wyjściem sprawdź najnowszy komunikat Departamentu Leśnictwa.",
      "Nie rysujemy całych przebiegów szlaków: pinezka na mapie pokazuje tylko miejsce, w którym szlak się zaczyna. Nie oceniamy szlaków; trudność jest oficjalna.",
    ],
    faqH: "Wędrówki po Cyprze: pytania",
    faq: (v: IndexV): QA[] => [
      { q: "Kiedy najlepiej wędrować po Cyprze?", a: "Szlaki nadmorskie na Akamas i przylądku Greco są dostępne przez cały rok, choć latem w południe jest bardzo gorąco. W Troodos Departament Leśnictwa poleca okres od marca do listopada, a na szlaku dla wózków w Livadi od kwietnia do października. Wiosną na przylądku Greco kwitną dzikie storczyki." },
      { q: "Czy szlaki w Troodos są otwarte zimą?", a: "Zwykle nie wszystkie. 17 grudnia 2026 roku Departament Leśnictwa zamknął do odwołania 15 szlaków w okolicach Troodos z powodu śniegu, mrozu, erozji i osuwisk, w tym Artemis, Atalanti, Persephone, Kalidonia, Psilo Dentro – Pouziaris, Teisia tis Madaris i odcinek E4 w Troodos. Tak dzieje się niemal każdej zimy, a szlaki są otwierane ponownie wiosną." },
      { q: "Które szlaki są najłatwiejsze?", a: "Wśród szlaków oznaczonych przez Departament Leśnictwa jako łatwe są: Artemis, niemal płaska pętla na wysokości około 1850 m; Persephone i Livadi koło placu Troodos; ścieżki nadmorskie na przylądku Greco, takie jak Sea Caves – Agioi Anargyroi i Konnoi – Cyclops Cave; Petra tou Romiou; oraz Oroklini koło Larnaki." },
      { q: "Czy wąwóz Avakas jest otwarty?", a: "Nie. Departament Leśnictwa zamknął go 6 grudnia 2025 roku po obrywach skalnych i wysokim stanie wody, a Cyprus Tourism nadal podaje, że jest tymczasowo zamknięty. W marcu 2026 roku trzeba było tam ratować 31 turystów." },
      { q: "Czy potrzebny jest przewodnik, bilet lub pozwolenie?", a: "Nie. Szlaki przyrodnicze Departamentu Leśnictwa i szlaki gminne są bezpłatne i otwarte dla wszystkich, a na rozwidleniach stoją drewniane drogowskazy. Trzymaj się wyznakowanej ścieżki, powiedz komuś, dokąd idziesz, a w nagłym wypadku dzwoń pod 112." },
      { q: "Czy na szlakach jest woda pitna?", a: "Rzadko. Na większości szlaków w Troodos jej nie ma. Krany z wodą pitną są na szlaku Atalanti, 3 km od startu, w Doxa soi o Theos na grzbiecie Madari, na miejscu piknikowym Kionia i na miejscu piknikowym Petra tou Romiou. Woda z kranów na szlakach Aphrodite i Adonis na Akamas nie nadaje się do picia. Zabierz co najmniej litr lub dwa, latem więcej." },
      { q: "Czy mogę zabrać psa?", a: "Żaden ze szlaków na tej stronie nie jest oznaczony w danych Departamentu Leśnictwa jako odpowiedni dla psów. Departament ma specjalne ścieżki dla psów w narodowych parkach leśnych Athalassa (Nikozja) i Polemidia (Limassol)." },
      { q: "Jak wybrano szlaki na tę listę?", a: `Wzięliśmy szlaki, które przedstawia Cyprus Tourism, dodaliśmy te, którymi według aplikacji turystycznych i wyspiarskich grup wędrowców chodzi się najczęściej, i zostawiliśmy tylko szlaki z oficjalnymi danymi: razem ${trails(v.n)}. Zamknięte szlaki zostają na liście wraz ze swoim statusem, bo ludzie wciąż ich szukają.` },
    ],
    sourcesH: "Źródła",
    credit: "Dane o szlakach: Departament Leśnictwa Republiki Cypryjskiej; cypryjskie Wiceministerstwo Turystyki.",
  },
  ui: {
    regions: { paphos: "Pafos", latchi: "Akamas i Polis", limassol: "Limassol", troodos: "Troodos", nicosia: "Nikozja", larnaca: "Larnaka", "ayia-napa": "Ayia Napa i Greco" } as Record<S, S>,
    levels: { easy: "Łatwy", moderate: "Średni", hard: "Trudny" } as Record<S, S>,
    km: (n: S) => `${n} km`,
    time: (a: S, b: S) => (a === b ? `${a} godz.` : `${a}–${b} godz.`),
    loop: "Pętla",
    linear: "W jedną stronę",
    alt: (a: S, b: S) => `${a}–${b} m`,
    water: "Woda pitna po drodze",
    start: "Start w Mapach Google",
    startLabel: (n: S) => `${n}: początek w Mapach Google`,
    open: "Otwarty",
    closed: (d: S) => `Zamknięty od ${d}`,
    partly: (d: S, u?: S) => (u ? `Częściowo zamknięty od ${d} do ${u}` : `Częściowo zamknięty od ${d}`),
    seeH: "Po drodze",
    popular: "Popularny",
  },
  hikes: {
    // ───── Troodos ─────
    "kalidonia-caledonia-waterfall": {
      name: "Szlak do wodospadu Kalidonia (Caledonia)",
      kicker: "Leśna ścieżka wzdłuż potoku do wodospadu nad Platres",
      desc: "Jedna z najbardziej znanych tras na Cyprze: 3-kilometrowa ścieżka w dół doliny Kryos Potamos, Zimnej Rzeki, która płynie przez cały rok, między starą drogą Troodos – Platres a Psilo Dentro nad Pano Platres. Po drodze mija wodospad Kalidonia. Od górnego startu do wodospadu jest częścią europejskiego szlaku E4.",
      see: ["Potok Kryos Potamos", "Wodospad Kalidonia (Caledonia)", "Gęsty las w wąskiej dolinie", "Przejścia przez potok po kamieniach"],
      tip: `${WINTER} Gdy jest otwarty: start na górze, 2–3 km od placu Troodos przy starej drodze poniżej letniej rezydencji prezydenta, albo na dole, w Psilo Dentro koło Pano Platres. Nie ma wody pitnej, a kamienie w potoku są śliskie; najlepiej od marca do listopada.`,
    },
    atalanti: {
      name: "Szlak Atalanti",
      kicker: "Długa pętla wokół góry Olimp z placu Troodos",
      desc: "14-kilometrowa pętla wokół Chionistry, szczytu góry Olimp, na wysokości około 1700–1800 m, z początkiem i końcem na placu Troodos. Prowadzi przez lasy sosny czarnej i jałowca troodoskiego z widokami na dużą część wyspy i jest jednym ze szlaków geologicznych Geoparku Troodos.",
      see: ["Jałowiec liczący około 800 lat, jeden z największych na wyspie", "Wejście do sztolni kopalni chromu, zamkniętej od 1982 roku", "Las sosny czarnej", "Widoki niemal we wszystkich kierunkach"],
      tip: `${WINTER} Gdy jest otwarty, najlepsze miesiące to marzec–listopad. Kran z wodą pitną jest 3 km od startu. Po około 9 km ścieżka dochodzi do drogi Troodos – Prodromos: przejdź przez nią i idź około 200 m drogą leśną w stronę Agios Nikolaos tis Stegis, gdzie drewniany drogowskaz pokazuje drogę z powrotem na plac.`,
    },
    artemis: {
      name: "Szlak Artemis",
      kicker: "Łatwa wysokogórska pętla wokół szczytu Olimpu",
      desc: "Najwyżej położony szlak na Cyprze: 7-kilometrowa pętla wokół Chionistry, wierzchołka góry Olimp, na wysokości około 1850 m. Jest niemal płaska i biegnie przez las sosny czarnej powyżej szlaku Atalanti; w miejscach, gdzie oba szlaki się zbliżają, można je połączyć. To szlak geologiczny Geoparku Troodos.",
      see: ["Dwie sosny czarne liczące około 500 lat", "Pozostałości prowizorycznych umocnień zbudowanych przez weneckich oficerów w 1571 roku", "Rzadkie rośliny górskie i skały", "Widoki we wszystkich kierunkach"],
      tip: `${WINTER} Start przy drodze na Chionistrę, 300 m od drogi Troodos – Prodromos. Po drodze nie ma wody pitnej; najlepiej od marca do listopada.`,
    },
    persephone: {
      name: "Szlak Persephone",
      kicker: "Krótki leśny spacer do punktu widokowego koło placu Troodos",
      desc: "3-kilometrowa ścieżka, która zaczyna się 150 m na południe od placu Troodos, w stronę posterunku policji, i kończy w punkcie widokowym Makria Kontarka. Pierwsze 2 km biegną przez gęsty las sosny czarnej. Jest częścią europejskiego szlaku E4.",
      see: ["Las sosny czarnej", "Szerokie widoki na południe i południowy zachód z końca szlaku", "Połączenia ze szlakami Pouziaris i Kalidonia"],
      tip: `${WINTER} To szlak w jedną stronę, więc tam i z powrotem licz około 2 godzin. Łagodne nachylenia, brak wody pitnej; najlepiej od marca do listopada.`,
    },
    "millomeris-waterfall": {
      name: "Szlak do wodospadu Millomeris",
      kicker: "Krótkie, strome zejście do wodospadu poniżej Pano Platres",
      desc: "1,2-kilometrowa ścieżka gminna z Pano Platres w dół do wodospadu Millomeris. Pierwsza połowa biegnie wzdłuż Kryos Potamos przez gęstą roślinność, druga przecina otwarte zbocze z niskimi zaroślami i widokami na południe.",
      see: ["Wodospad Millomeris", "Bujna roślinność nad potokiem", "Otwarte górskie zarośla z widokiem na południe"],
      tip: "Start między kościołem Faneromeni a centrum Pano Platres, bliżej kościoła. Do miejsca tuż przed wodospadem prowadzi też droga gruntowa od drogi Platres – Limassol. Stromo, z przejściami przez potok i śliskimi kamieniami, bez wody pitnej. Szlaku nie ma na liście zimowych zamknięć z 17 grudnia 2026 roku.",
    },
    "psilo-dentro-pouziaris": {
      name: "Szlak Psilo Dentro – Pouziaris",
      kicker: "Stroma leśna pętla nad Platres",
      desc: "9-kilometrowa pętla z Psilo Dentro nad Pano Platres na grzbiet Pouziaris i z powrotem, z różnicą około 500 m między najniższym a najwyższym punktem. Pierwszy kilometr biegnie przez las sosny kalabryjskiej, wyżej szlak przecina gęsty, wysoki las sosny czarnej.",
      see: ["Lasy sosny kalabryjskiej i sosny czarnej", "Panoramiczne widoki na południowe wybrzeże z najwyższych punktów", "Połączenie ze szlakiem Kalidonia koło Psilo Dentro"],
      tip: `${WINTER} Start w miejscu, gdzie droga leśna Platres – Mesa Potamos łączy się z drogą Moniatis – Platres – Troodos. Strome podejścia i zejścia, brak wody pitnej; najlepiej od marca do listopada.`,
    },
    "madari-ridge-loop": {
      name: "Pętla grzbietem Madari",
      kicker: "Wędrówka grzbietem wokół szczytu Adelfoi w Pitsilii",
      desc: "Cztery połączone szlaki tworzą 13-kilometrową pętlę wzdłuż grzbietu Madari, głównie na wysokości 1400–1600 m, z widokami na Troodos, pasmo Pentadaktylos, zatokę Morfou i południowe wybrzeże. Prowadzi przez dąb złoty, cedr cypryjski i sosnę kalabryjską w Mavra Dasi, Czarnych Lasach, jednych z najmniej przekształconych lasów wyspy. Dwa z jej szlaków są częścią E4.",
      see: ["Widoki dookoła z grzbietu", "Szczyt Adelfoi (1613 m) i wieża obserwacyjna przeciwpożarowa Madari", "Dąb złoty, drzewo rosnące tylko na Cyprze, i cedr cypryjski", "Ogromny dąb kermesowy przy krótkiej ścieżce bocznej"],
      tip: "Odcinek Doxa soi o Theos – wieża Madari jest zamknięty na zimę od 17 grudnia 2026 roku, więc do jego otwarcia nie da się przejść całej pętli. Starty: Doxa soi o Theos przy drodze Kyperounta – Spilia, z kranem z wodą pitną; Moutti tis Choras nad Spilią; Selladi tou Karamanli; albo wieża obserwacyjna. Trudny, około 5,5 godziny na całą pętlę.",
    },
    "teisia-tis-madaris": {
      name: "Szlak Teisia tis Madaris",
      kicker: "Pętla wśród klifów poniżej wieży obserwacyjnej Madari",
      desc: "3-kilometrowa pętla, która zaczyna się tuż poniżej wieży obserwacyjnej przeciwpożarowej Madari na szczycie Adelfoi (1613 m). Biegnie obok wysokich urwisk i nietypowych skał i jest szlakiem geologicznym Geoparku Troodos.",
      see: ["Wysokie urwiska wzdłuż ścieżki", "Skały interesujące pod względem geologicznym", "Widoki na równinę Mesaoria i zatokę Morfou", "Wieża obserwacyjna przeciwpożarowa Madari"],
      tip: `${WINTER} Samochodem jedź drogą Chandria – Polystypos w stronę szczytu Adelfoi, 3 km; ostatnie 800 m do startu to droga gruntowa. Departament Leśnictwa ocenia szlak jako średni, Cyprus Tourism jako trudny.`,
    },
    "doxa-soi-o-theos-madari": {
      name: "Doxa soi o Theos – wieża Madari",
      kicker: "Podejście do wieży obserwacyjnej Madari od drogi do Kyperounty",
      desc: "3,8-kilometrowa ścieżka, która wspina się o około 270 m z Doxa soi o Theos, między Kyperountą a Spilią, do wieży obserwacyjnej przeciwpożarowej na Madari. To jeden z czterech szlaków pętli grzbietem Madari i część E4.",
      see: ["Grzbiet Madari i widoki z niego", "Dąb złoty i las sosnowy", "Wieża obserwacyjna koło szczytu Adelfoi"],
      tip: `${WINTER} Doxa soi o Theos leży 2 km od Kyperounty i 5 km od Spilii i ma kran z wodą pitną. To szlak w jedną stronę: wróć tą samą ścieżką albo umów się na odbiór koło wieży.`,
    },
    livadi: {
      name: "Szlak Livadi",
      kicker: "Krótka pętla przystosowana dla wózków koło placu Troodos",
      desc: "1,5-kilometrowa pętla po płaskiej żwirowej nawierzchni, przygotowana tak, by osoby na wózkach mogły dotrzeć do punktu widokowego nad doliną Solea. Zaczyna się około 300 m w górę wąskiej asfaltowej drogi do miejsca piknikowego Kampos tou Livadiou.",
      see: ["Las sosny czarnej i jałowca", "Punkt widokowy nad doliną Solea", "Miejsce piknikowe Kampos tou Livadiou"],
      tip: `${WINTER} Najlepiej od kwietnia do października. Aby zamknąć pętlę, zawróć przy punkcie widokowym, przejdź około 100 m tą samą drogą i skręć w prawo przy tablicy. Brak wody pitnej.`,
    },
    "kampos-tou-livadiou": {
      name: "Szlak Kampos tou Livadiou",
      kicker: "Krótka leśna pętla przy miejscu piknikowym koło Troodos",
      desc: "3-kilometrowa pętla odchodząca od drogi do miejsca piknikowego Kampos tou Livadiou, 1,5 km od placu Troodos w stronę Karvounas. Mija wiele bardzo starych sosen czarnych i łączy się ze szlakami Livadi i Mnimata Piskopon.",
      see: ["Wielowiekowe sosny czarne", "Zarośla jałowca", "Widoki na dolinę Solea", "Miejsce piknikowe Kampos tou Livadiou"],
      tip: `${WINTER} Na początku ścieżka przecina drogi leśne, więc trzymaj się oznakowania. Brak wody pitnej; najlepiej od marca do listopada.`,
    },
    "mnimata-piskopon": {
      name: "Szlak Mnimata Piskopon",
      kicker: "Długie zejście z Troodos w stronę Agios Nikolaos tis Stegis",
      desc: "8-kilometrowa ścieżka, która zaczyna się płasko koło miejsca piknikowego Kampos tou Livadiou, a potem schodzi o około 900 m skrajem urwisk nad rzeką Chromio. Kończy się na drodze gruntowej między Platanią a kościołem Agios Nikolaos tis Stegis.",
      see: ["Las sosny czarnej", "Widoki znad urwisk na dolinę Solea, zatokę Morfou i Chionistrę", "Na dole XI-wieczny kościół Agios Nikolaos tis Stegis, obiekt UNESCO"],
      tip: `${WINTER} To szlak w jedną stronę, kończący się daleko od startu: z drogi gruntowej można iść dalej do Agios Nikolaos tis Stegis, Kakopetrii lub Platanii, więc zorganizuj transport powrotny. Pierwszy kilometr jest wspólny ze szlakiem Kampos tou Livadiou. Brak wody pitnej.`,
    },
    "kannoures-agios-nikolaos-tis-stegis": {
      name: "Szlak Kannoures – Agios Nikolaos tis Stegis",
      kicker: "Zejście doliną z Troodos w stronę Kakopetrii",
      desc: "9-kilometrowe zejście o prawie 800 m od źródeł rzeki Karkotis, 1 km przed placem Troodos przy drodze do Karvounas, w dół doliny do kościoła Agios Nikolaos tis Stegis. Stamtąd można przejść jeszcze około 3 km drogą do Kakopetrii.",
      see: ["Źródło rzeki Karkotis", "Nietknięty las w dolinie Karkotis", "Zamknięta kopalnia chromu", "XI-wieczny malowany kościół Agios Nikolaos tis Stegis, obiekt UNESCO"],
      tip: `${WINTER} Strome zejście w jedną stronę z częstymi przejściami przez potok, więc umów się na odbiór na dole. Brak wody pitnej.`,
    },
    "prodromos-dam-stavroulia": {
      name: "Szlak Prodromos Dam – Stavroulia",
      kicker: "Strome leśne zejście poniżej zapory Prodromos",
      desc: "Ścieżka, która zaczyna się przy drodze Troodos – Prodromos tuż nad zaporą Prodromos, 8 km od placu Troodos, i schodzi o około 300 m przez gęsty las sosny czarnej. Ma dwa zakończenia, 4,5 km lub 5,5 km od startu, oba przy drodze schodzącej północnym zboczem góry.",
      see: ["Widoki na zatokę Morfou i pasmo Troodos", "Opuszczone sztolnie kopalni chromu na wschodzie", "Las sosny czarnej", "Zapora Prodromos i jej miejsce piknikowe"],
      tip: `${WINTER} Zejście jest bardzo strome. Oba zakończenia leżą przy drodze Pedoulas – Kakopetria, więc zaplanuj transport powrotny. Brak wody pitnej.`,
    },
    "prodromos-zoumi": {
      name: "Szlak Prodromos – Zoumi",
      kicker: "Leśna ścieżka z widokami na doliny z Prodromos",
      desc: "3-kilometrowa ścieżka od placu zabaw w Prodromos przez las sosny czarnej do okolicy Zoumi, gdzie łączy się ze szlakiem Prodromos Dam – Stavroulia. Punkty widokowe po drodze wychodzą na dolinę Marathasa i zatokę Morfou.",
      see: ["Las sosny czarnej", "Widoki na dolinę Marathasa, zatokę Morfou, klasztor Kykkos i Tripylos", "Vouni Panagias w oddali"],
      tip: `${WINTER} Żeby zrobić z niego pętlę, wróć drogą Prodromos – Troodos, to dodatkowe 2,7 km. Oficjalne źródła podają różne długości, od 3 do 12 km, więc kieruj się oznakowaniem. Brak wody pitnej.`,
    },
    "trooditissa-foini": {
      name: "Szlak Trooditissa – Foini",
      kicker: "Zejście obok wodospadu do wioski Foini",
      desc: "4,3-kilometrowe zejście spod klasztoru Trooditissa do wioski Foini, położonej około 400 m niżej, głównie drogą leśną. Około 3 km od klasztoru mija wodospad Chantara.",
      see: ["Wodospad Chantara", "Bujna roślinność górska", "Widoki na Foini"],
      tip: "Start przy drodze Platres – Prodromos koło klasztoru Trooditissa; można też iść pod górę od Foini. Droga leśna jest otwarta dla samochodów, więc uważaj na ruch. Brak wody pitnej; najlepiej od marca do listopada. Szlaku nie ma na liście zimowych zamknięć z 17 grudnia 2026 roku.",
    },
    chrysovrysi: {
      name: "Szlak Chrysovrysi",
      kicker: "Krótkie zejście od górskiego źródła przy drodze Karvounas – Troodos",
      desc: "1,5-kilometrowa ścieżka, która zaczyna się 300 m od źródła Chrysovrysi przy drodze Karvounas – Troodos i schodzi o około 250 m przez las w stronę Amiantos.",
      see: ["Źródło Chrysovrysi koło startu", "Las na zboczach nad Amiantos", "Krótkie, równe zejście"],
      tip: "Woda pitna przy źródle koło startu. To szlak w jedną stronę i w dół, więc droga powrotna prowadzi pod górę. Szlaku nie ma na liście zimowych zamknięć z 17 grudnia 2026 roku.",
    },
    "loumata-ton-aeton": {
      name: "Szlak Loumata ton Aeton",
      kicker: "Spacer wzdłuż rzeki w Kato Amiantos",
      desc: "2,5-kilometrowa ścieżka, która przecina zbocze na zachód od Kato Amiantos i biegnie wzdłuż rzeki przez gęstą roślinność do parku w Amiantos. Mija odrestaurowaną kryjówkę bojowników EOKA.",
      see: ["Potok Loumata ton Aeton", "Odrestaurowana kryjówka EOKA", "Bujna roślinność nad potokiem"],
      tip: `${WINTER} Start przy drodze między Kato Amiantos a ośrodkiem wypoczynkowym SEK; drogami we wsi można zrobić pętlę. Szlak przechodzi przez rzekę, która zimą ma wysoki stan wody; najlepiej od kwietnia do listopada.`,
    },
    "panagia-tou-araka-stavros-tou-agiasmati": {
      name: "Szlak Panagia tou Araka – Stavros tou Agiasmati",
      kicker: "Wędrówka między dwoma malowanymi kościołami UNESCO w Pitsilii",
      desc: "7-kilometrowa ścieżka między dwoma malowanymi kościołami z obiektu UNESCO w Troodos: Panagia tou Araka w Lagouderze, z 1192 roku, i Stavros tou Agiasmati, z 1494 roku. Prowadzi przez las sosnowy, winnice i sady migdałowe wzdłuż starych murków z kamienia układanego na sucho.",
      see: ["Panagia tou Araka i jej XII-wieczne freski", "Dąb liczący około 700 lat przy wejściu do kościoła", "Stavros tou Agiasmati, 8 km od Platanistasy", "Widoki na Kionię, równinę Morfou, Pentadaktylos, Olimp i Madari"],
      tip: "W jedną stronę, około 3 godzin; start przy dowolnym z kościołów. Według Departamentu Leśnictwa Stavros tou Agiasmati jest otwarty codziennie 10:00–17:00. Ścieżka łączy się ze szlakami Lagoudera – Agros – Madari.",
    },
    "agia-eirini-limeria": {
      name: "Szlak Agia Eirini – Limeria",
      kicker: "Strome podejście do kryjówek Limeria nad Agia Eirini",
      desc: "5-kilometrowa ścieżka, która wspina się o około 300 m z wioski Agia Eirini przez las sosny kalabryjskiej do Limerii, gdzie bojownicy walki z lat 1955–1959 mieli swoje kryjówki. Otwierają się stąd widoki na zatokę Morfou.",
      see: ["Kryjówki z walki z lat 1955–1959", "Las sosny kalabryjskiej", "Widoki na zatokę Morfou"],
      tip: "Strome podejście. Na krótszy spacer podjedź około 2 km drogą gruntową ze Spilii do Selladi tis Straorouthkias i przejdź ostatnie 2 km do Limerii, wspólne ze szlakiem Kourdali – Limeria.",
    },
    "xyliatos-dam": {
      name: "Szlak wokół zapory Xyliatos",
      kicker: "Pętla wokół zbiornika u podnóża Troodos",
      desc: "3,8-kilometrowa pętla wokół zapory Xyliatos, około 2 km na południe od wioski, wzdłuż najwyższej linii wody zbiornika.",
      see: ["Zbiornik widziany ze wszystkich stron", "Miejsce piknikowe przy zaporze, do którego prowadzą schody"],
      tip: "Start nad przelewem zapory lub przy miejscu piknikowym. Szlaku nie ma na liście zimowych zamknięć z 17 grudnia 2026 roku.",
    },

    // ───── Akamas & Polis ─────
    "aphrodite-akamas": {
      name: "Szlak Aphrodite (Akamas)",
      kicker: "Nadmorska pętla po wzgórzach od Łaźni Afrodyty",
      desc: "7,5-kilometrowa pętla od Łaźni Afrodyty, na zachód od Latchi, w górę do lasu Akamas i z powrotem. Wspina się o około 300 m, mija Moutti tis Sotiras i ruiny Pyrgos tis Rigainas, Wieży Królowej, i ma widok na zatokę Chrysochou.",
      see: ["Łaźnie Afrodyty i ogród botaniczny Akamas na starcie", "Pyrgos tis Rigainas, ruiny, które mogą należeć do średniowiecznego klasztoru", "Wielowiekowy dąb koło ruin", "Widoki na przylądek Arnaoutis, Polis i las Pafos"],
      tip: "Od 9 listopada do 31 grudnia 2026 roku odcinek od Moutti tis Sotiras przez Kakoskali do Łaźni jest zamknięty z powodu prac na drodze leśnej; w styczniu przed wyjściem sprawdź, czy nie ma nowego komunikatu. Woda z kranów po drodze nie nadaje się do picia, więc zabierz własną. Miejscami kamieniście; dostępny przez cały rok.",
    },
    adonis: {
      name: "Szlak Adonis",
      kicker: "Leśna pętla od Łaźni Afrodyty do Wieży Królowej",
      desc: "7,5-kilometrowa pętla, która zaczyna się 400 m przed Łaźniami Afrodyty na drodze z Latchi i wspina się o około 280 m do lasu Akamas. Odcinek do Pyrgos tis Rigainas dzieli ze szlakiem Aphrodite i jest częścią E4.",
      see: ["Pyrgos tis Rigainas, ruiny Wieży Królowej", "Wielowiekowy dąb przy ruinach", "Źródło Kefalovrysia", "Widoki na Polis, las Pafos i Akamas"],
      tip: "Ostatnie 400 m prowadzą drogą z powrotem do startu. Woda z kranu w Kefalovrysii nie nadaje się do picia. Miejscami kamieniście i ślisko. Sąsiedni szlak Aphrodite jest częściowo zamknięty do 31 grudnia 2026 roku.",
    },
    "avakas-gorge": {
      name: "Szlak wąwozem Avakas",
      kicker: "Wapienny wąwóz na zachodnim wybrzeżu Akamas",
      desc: "Wąwóz wyżłobiony przez potok Avgas w wapieniach południowo-zachodniej części Akamas, niedaleko zatoki Toxeftra. Wyznakowana trasa prowadzi około 1,1 km w głąb wąwozu, gdzie ściany zbliżają się nad głową.",
      see: ["Pionowe wapienne ściany", "Koryto potoku, którym się idzie", "Chaber z Akamas, rzadka roślina rosnąca tylko tutaj", "Zatoka Toxeftra koło startu"],
      tip: "Zamknięty od 6 grudnia 2025 roku po obrywach skalnych i wysokim stanie wody i nadal zamknięty. Kto wchodzi, robi to na własne ryzyko: w marcu 2026 roku trzeba było tam ratować 31 turystów. Gdy zostanie otwarty, najpierw sprawdź pogodę, bo w czasie burzy woda szybko się podnosi.",
    },
    smigies: {
      name: "Szlak Smigies",
      kicker: "Pętle grzbietem nad Neo Chorio z widokiem na oba wybrzeża Akamas",
      desc: "Dwie pętle od miejsca piknikowego Smigies, 2,5 km na zachód od Neo Chorio: krótka, 2,5 km, i długa, 7,5 km. Obie mijają wieżę obserwacyjną przeciwpożarową Piana i mają widok na zatokę Lara na zachodzie i zatokę Chrysochou na wschodzie. Szlak jest częścią E4.",
      see: ["Widoki na zatokę Lara, Latchi, Polis i las Pafos", "Stare kopalnie i opuszczone piece na długiej pętli", "Gęsty las Akamas", "Wieża obserwacyjna przeciwpożarowa Piana"],
      tip: "Woda pitna na miejscu piknikowym; woda z kranu w Kefalovrysii na długiej pętli nie nadaje się do picia. Źródła podają dla długiej pętli 6 lub 7,5 km i od 2 do 3 godzin. Miejscami kamieniście i ślisko; dostępny przez cały rok.",
    },
    pissouromoutti: {
      name: "Szlak Pissouromoutti",
      kicker: "Krótka pętla po wzgórzu od miejsca piknikowego Smigies",
      desc: "3-kilometrowa pętla wokół i przez wzgórze Pissouromoutti, z początkiem na miejscu piknikowym Smigies koło Neo Chorio. Wspina się przez sosny, jałowce i lentyszki na szczyt z widokiem dookoła.",
      see: ["Widoki na zatokę Chrysochou na północnym wschodzie i plaże Akamas na zachodzie", "Częściowo zacieniony las sosnowy", "Szczyt z panoramą"],
      tip: "Woda pitna na miejscu piknikowym. Podejścia i zejścia wokół wzgórza; dostępny przez cały rok. Obok zaczynają się pętle Smigies.",
    },

    // ───── Paphos ─────
    "venetian-bridges": {
      name: "Szlak Mostów Weneckich",
      kicker: "Długa leśna trasa łącząca trzy średniowieczne mosty",
      desc: "17-kilometrowa, sześciogodzinna ścieżka przez las Pafos z Kaminarii do Vretsii, łącząca trzy średniowieczne kamienne mosty: Elia, Kelefos i Roudias. Przez większość drogi widoki są rozległe.",
      see: ["Mosty Elia, Kelefos i Roudias", "Zapora Arminou", "Miejsce piknikowe Pera Vasa z wystawionym fragmentem pnia olbrzymiej sosny", "Saouris, gospodarstwo klasztoru Kykkos, i jego jaskinia", "Punkt obserwacji sępów"],
      tip: "Długi i trudny, a źródła nie wspominają o wodzie pitnej, więc zabierz jej dużo. Można go przejść etapami: Kaminaria – most Elia 3,2 km (1 godz.), Elia – Kelefos 3,9 km (2 godz.), Kelefos – Roudias 6,9 km (2 godz.), Roudias – Vretsia 3 km (1 godz.). To szlak w jedną stronę, więc zorganizuj transport.",
    },
    "vouni-panagias": {
      name: "Szlak Vouni Panagias",
      kicker: "Pętla wśród winnic i wzgórz z Pano Panagia",
      desc: "9,8-kilometrowy szlak gminny z wioski Pano Panagia przez winnice i obszar Natura 2000 Vouni Panagias. Pod koniec można wrócić prosto do wioski albo wybrać dłuższą drogę przez klasztor Chrysorrogiatissa.",
      see: ["Widoki na Panagię, półwysep Akamas, las Pafos i Troodos", "Winnice", "Wieża obserwacyjna przeciwpożarowa Vouni", "Klasztor Chrysorrogiatissa na dłuższym wariancie"],
      tip: "Start w Pano Panagia, naprzeciwko domu kultury tuż poniżej kościoła. Departament Leśnictwa ocenia go jako trudny z powodu podejść; około 3 godzin.",
    },
    "petra-tou-romiou": {
      name: "Szlak Petra tou Romiou",
      kicker: "Łatwy spacer po wzgórzach nad Skałą Afrodyty",
      desc: "7,1-kilometrowa ścieżka przez narodowy park leśny nad Petra tou Romiou, głównie drogami leśnymi, ze skałą w zasięgu wzroku niemal przez całą drogę. Kończy się na parkingu na zachodnim skraju parku.",
      see: ["Petra tou Romiou, według legendy miejsce narodzin Afrodyty", "Nadmorskie zarośla i nowe nasadzenia Departamentu Leśnictwa", "Miejsce piknikowe w parku, z wodą pitną i toaletami"],
      tip: "Start przy pawilonie turystycznym koło skały, przy drodze nadmorskiej. Drogi leśne pozwalają zrobić krótsze lub dłuższe pętle, a do parku można też dojść z sąsiedniego ośrodka Aphrodite Hills.",
    },
    ezousa: {
      name: "Szlak Ezousa",
      kicker: "Pętla w dolinie z wioski Episkopi koło Pafos",
      desc: "7,6-kilometrowa pętla od Centrum Informacji Ekologicznej w Episkopi, wiosce w dolinie Ezousa na północny wschód od Pafos. Schodzi do doliny i wraca pod górę.",
      see: ["Dolina rzeki Ezousa", "Centrum Informacji Ekologicznej na starcie", "Podejścia i zejścia wokół doliny"],
      tip: "Około 3 godzin, według Cyprus Tourism średni. Nie należy do sieci szlaków Departamentu Leśnictwa.",
    },
    "moutti-tou-stavrou": {
      name: "Szlak Moutti tou Stavrou",
      kicker: "Łatwa pętla w lesie Pafos nad Stavros tis Psokas",
      desc: "2,5-kilometrowa pętla od Selladi tou Stavrou, skrzyżowania dróg do Kykkos, Stavros tis Psokas i Pyrgos Tyllirias, przez naturalny las sosny kalabryjskiej w samym sercu lasu Pafos.",
      see: ["Widoki na zatokę Morfou i wschodnią stronę Akamas", "Las sosny kalabryjskiej", "Ścieżka do wieży obserwacyjnej przeciwpożarowej Zacharou", "Odgałęzienie do lądowiska śmigłowców Stavros tis Psokas, 1,5 km"],
      tip: "Około 500 m od startu trzymaj się prawej strony na rozwidleniu, by zostać na pętli. Leśniczówka Stavros tis Psokas jest 3 km poniżej startu.",
    },

    // ───── Limassol ─────
    "kyparissia-germasogeia-dam": {
      name: "Szlak Kyparissia – zapora Germasogeia",
      kicker: "Zejście przez rzadki las cyprysowy do zapory Germasogeia",
      desc: "11-kilometrowa ścieżka w lesie Limassolu, która zaczyna się na wzgórzach przy drodze Parekklisia – Kellaki i schodzi o około 550 m do zapory Germasogeia. Biegnie krótko wzdłuż rzeki Kyparissia i przez rzadkie naturalne skupiska cyprysów o rozłożystych gałęziach.",
      see: ["Naturalny las cyprysowy", "Krótki odcinek wzdłuż rzeki Kyparissia", "Widoki na zaporę Germasogeia i Limassol"],
      tip: "Do startu dojeżdża się drogami gruntowymi i leśnymi od drogi Parekklisia – Kellaki. Na początku bardzo strome zejście. Do zapory szlak prowadzi w jedną stronę, więc zorganizuj transport powrotny; 3,7-kilometrowa pętla z tego samego startu zajmuje około 1,5 godziny.",
    },
    "apollon-hylates-kourion": {
      name: "Szlak Apollon Hylates, Kourion",
      kicker: "Krótki spacer między sanktuarium Apollina a starożytnym Kourion",
      desc: "2-kilometrowa ścieżka, która zaczyna się naprzeciwko sanktuarium Apollina Hylatesa, na zachód od Kourion, przecina zarośla lentyszków, jałowców i pojedynczych sosen i mija starożytny stadion Kourion. Kończy się na wzgórzu obok bazyliki za murami miasta.",
      see: ["Starożytny stadion Kourion", "Widoki na starożytne miasto na przeciwległym zboczu", "Plaża Episkopi w dole", "Lentyszki, jałowce i pojedyncze sosny"],
      tip: "Ścieżka jest bezpłatna; sanktuarium i Kourion mają własne bilety i godziny otwarcia. Około 40 minut w jedną stronę.",
    },

    // ───── Nicosia ─────
    "kionia-profitis-ilias": {
      name: "Szlak Kionia – Profitis Ilias",
      kicker: "Długie zejście z Kionii przez las Machairas",
      desc: "7-kilometrowa ścieżka od miejsca piknikowego Kionia, na wysokości około 1250 m w lesie Machairas, w dół do klasztoru Profitis Ilias, położonego prawie 600 m niżej. Biegnie przez las z szerokimi widokami na równinę Mesaoria i jest częścią E4.",
      see: ["Widoki na równinę Mesaoria", "Las Machairas", "Klasztor Profitis Ilias na końcu"],
      tip: "Woda pitna na miejscu piknikowym Kionia. Do startu dojedziesz drogą do klasztoru Machairas albo z Vavatsinii. Pod koniec zejście robi się strome, a do klasztoru prowadzą tylko drogi gruntowe, około 8 km od Lythrodontas, więc zorganizuj transport.",
    },
    "machairas-lazanias": {
      name: "Szlak Machairas – Lazanias",
      kicker: "Odcinek E4 od klasztoru Machairas w dół do Lazanias",
      desc: "3-kilometrowa ścieżka gminna, która zaczyna się 500 m od klasztoru Machairas i schodzi do wioski Lazanias, przekraczając rzekę Pedieos. Jest częścią E4 i przechodzi w 2-kilometrowy szlak Lazanias – Fikardou.",
      see: ["Rzeka Pedieos i jej roślinność", "Klasztor Machairas koło startu", "Wioska Fikardou, 2 km dalej szlakiem E4"],
      tip: "Departament Leśnictwa ocenia go jako trudny. W jedną stronę, około 1 godziny; na dłuższą wędrówkę dołącz szlak Lazanias – Fikardou.",
    },

    // ───── Larnaca ─────
    "agia-varvara-stavrovouni": {
      name: "Szlak Agia Varvara – Stavrovouni",
      kicker: "Ścieżka na wzgórze klasztoru Stavrovouni",
      desc: "3-kilometrowa ścieżka, która zaczyna się przy kościele Agia Varvara u stóp Stavrovouni i prowadzi pod górę w stronę klasztoru na szczycie. Jest częścią sieci połączonych szlaków o długości około 20 km wokół wzgórza.",
      see: ["Widoki na równinę Mesaoria, Larnakę i Nikozję", "Bogactwo dzikich roślin i ptaków", "Połączenie ze szlakiem Stavrovouni – Anglisides, z widokiem na lotnisko w Larnace i słone jezioro"],
      tip: "Do klasztoru Stavrovouni wpuszczani są tylko mężczyźni. W jedną stronę, około 1 godziny; wróć tą samą drogą albo innym szlakiem z sieci.",
    },
    oroklini: {
      name: "Szlak Oroklini",
      kicker: "Łatwa leśna pętla nad Oroklini z widokiem na zatokę Larnaki",
      desc: "8,2-kilometrowa pętla od miejsca piknikowego Oroklini przez las państwowy nad wioską. Mija kościół Profitis Ilias i częściowo biegnie obok E4.",
      see: ["Kościół Profitis Ilias", "Ślady stóp świętego w pobliskiej skale, według miejscowej tradycji", "Widoki na zatokę Larnaki i miasto"],
      tip: "Oceniany jako łatwy, około 2–2,5 godziny. Start na miejscu piknikowym Oroklini.",
    },
    choirokoitia: {
      name: "Szlak Choirokoitia",
      kicker: "Krótka ścieżka przy neolitycznej osadzie Choirokoitia",
      desc: "2-kilometrowa ścieżka gminna między stanowiskiem archeologicznym Choirokoitia, jedną z najważniejszych osad neolitycznych i obiektem światowego dziedzictwa UNESCO, a wioską o tej samej nazwie.",
      see: ["Neolityczna osada Choirokoitia", "Wioska Choirokoitia", "Kościoły Agios Fanourios i Agios Nektarios koło startu"],
      tip: "Start przy drodze do Choirokoitii, zaraz za parkingiem stanowiska archeologicznego; można też iść w przeciwną stronę od wioski. Na samo stanowisko obowiązuje bilet.",
    },
    "lefkara-metamorfosis": {
      name: "Szlak Lefkara – Metamorfosis tou Sotiros",
      kicker: "Krótka pętla z widokiem na Pano i Kato Lefkara",
      desc: "2,3-kilometrowa pętla z Pano Lefkara do kościoła Metamorfosis tou Sotiros. Rozciąga się z niej widok na obie wioski Lefkara i Kato Drys, w stronę zapory Dipotamos i Stavrovouni.",
      see: ["Widoki na Pano i Kato Lefkara oraz Kato Drys", "Zapora Dipotamos i klasztor Agios Minas", "Stavrovouni na horyzoncie", "Kościół Metamorfosis tou Sotiros"],
      tip: "Start w jednym z dwóch punktów, oddalonych o 600 m, przy drodze z Pano Lefkara do Vavatsinii; ostatnie 600 m pętli biegnie tą drogą. Łączy się ze szlakiem Lefkara – Kato Drys.",
    },

    // ───── Ayia Napa & Cape Greco ─────
    "sea-caves-agioi-anargyroi": {
      name: "Szlak Sea Caves – Agioi Anargyroi",
      kicker: "Nadmorska ścieżka obok morskich jaskiń i łuków przylądka Greco",
      desc: "4-kilometrowa ścieżka wzdłuż skalistego wybrzeża narodowego parku leśnego na przylądku Greco, między kościołem Agioi Anargyroi a morskimi jaskiniami Ayia Napy. Mija naturalny łuk Kamara tou Koraka i biegnie poniżej wzgórza Kavos.",
      see: ["Kamara tou Koraka, Łuk Kruka", "Morskie jaskinie ze skamieniałościami morskich stworzeń", "Kościół Agioi Anargyroi, zbudowany nad morską jaskinią", "Dzikie storczyki zimą i wiosną"],
      tip: "Start z dowolnego końca; szlak prowadzi w jedną stronę. Łatwy i przeważnie płaski, miejscami kamienisty, z niewielką ilością cienia i bez wody pitnej. Dostępny przez cały rok.",
    },
    "konnoi-agioi-anargyroi": {
      name: "Szlak Konnoi – Agioi Anargyroi",
      kicker: "Nadmorska pętla między zatoką Konnos a przylądkiem Greco",
      desc: "4,8-kilometrowa pętla od zatoki Konnos wzdłuż wybrzeża do kościoła Agioi Anargyroi i centrum dla odwiedzających na przylądku Greco, i z powrotem. Łączy się z innymi szlakami narodowego parku leśnego.",
      see: ["Widoki na zatokę Konnos", "Kościół Agioi Anargyroi i jego morska jaskinia", "Łuk Kamara tou Koraka", "Dzikie storczyki zimą i wiosną"],
      tip: "Start w zatoce Konnos, przy kościele Agioi Anargyroi lub na parkingu centrum dla odwiedzających. Łatwy, około 2 godzin; brak wody pitnej i mało cienia.",
    },
    "konnoi-cyclops-cave": {
      name: "Szlak Konnoi – Cyclops Cave",
      kicker: "Krótka nadmorska pętla do Jaskini Cyklopa od zatoki Konnos",
      desc: "1,7-kilometrowa pętla od parkingu w zatoce Konnos wzdłuż skalistego wybrzeża do Jaskini Cyklopa, z powrotem równoległą ścieżką.",
      see: ["Jaskinia Cyklopa", "Widoki na zatokę Konnos i kościół Agioi Anargyroi", "Odcinek wzdłuż plaży"],
      tip: "Łatwy, około 45 minut. Brak wody pitnej.",
    },
    "aphrodite-cape-greco": {
      name: "Szlak Aphrodite (przylądek Greco)",
      kicker: "Krótki spacer od centrum dla odwiedzających na przylądku Greco",
      desc: "2-kilometrowy spacer od centrum dla odwiedzających narodowego parku leśnego na przylądku Greco, wokół niskiego wzgórza w stronę cypla. Departament Leśnictwa podaje go jako szlak w jedną stronę, Cyprus Tourism opisuje go jako pętlę.",
      see: ["Naturalne jaskinie ze starymi murkami z kamienia, dawniej zagrody dla zwierząt", "Widoki na koniec przylądka Greco", "Dzikie storczyki zimą i wiosną", "Łuk Kamara tou Koraka"],
      tip: "Start na parkingu centrum dla odwiedzających. Łatwy, około 1 godziny; brak wody pitnej.",
    },
    "kavos-cape-greco": {
      name: "Szlak Kavos (przylądek Greco)",
      kicker: "Pętla przez wzgórze nad morskimi klifami przylądka Greco",
      desc: "Krótka pętla, która zaczyna się przy starym kamieniołomie koło końca przylądka Greco i prowadzi przez wzgórze Kavos, którego morskie klify służą do wspinaczki.",
      see: ["Widoki ze szczytu Kavos", "Pionowe klify po stronie południowej", "Skamieniałości morskich stworzeń w skale", "Połączenia ze szlakami do morskich jaskiń"],
      tip: "Trzymaj się z dala od krawędzi klifu po stronie południowej. Źródła podają 1,2 km lub 2,5 km; licz około 45 minut. Brak wody pitnej.",
    },
    "profitis-ilias-konnoi": {
      name: "Szlak Profitis Ilias – Konnoi",
      kicker: "Od kościoła na wzgórzu w Protaras w dół do zatoki Konnos",
      desc: "8,5-kilometrowa ścieżka gminna od kościoła Profitis Ilias na wzgórzu w Protaras, obok kaplic Agioi Saranta i Agios Ioannis, do zatoki Konnos. Biegnie obok E4.",
      see: ["Panoramiczne widoki z Profitis Ilias", "Małe kościoły Agioi Saranta i Agios Ioannis", "Zatoka Konnos na końcu"],
      tip: "W jedną stronę, łatwy, około 3 godzin. Do Profitis Ilias dojeżdża się od drogi przylądek Greco – Paralimni. W Konnos łączy się ze szlakami przylądka Greco.",
    },
  } as Record<S, HikeText>,
} satisfies HikesDict;
