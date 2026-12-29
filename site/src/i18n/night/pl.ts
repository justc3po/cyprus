// Clubs and parties, Polish: keys and signatures as in en.ts; nouns after a count agree through pl(), as in ../beer/pl.ts.
// Terms: «klub nocny», «bar z muzyką elektroniczną», «miejsce imprez pod gołym niebem», «rave» (l.mn. «rave'y»), «DJ» («DJ-e»,
// «DJ-ów»), «line-up», «boat party», «dress code», «rezydencja». The reader is «ty», without gendered past forms.
import type { NightDict, S, QA } from "./en";

/** Polish plural for a formatted number: 1 / 2–4, 22–24… (not 12–14) / everything else. */
const pl = (s: S, one: S, few: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), a = n % 10, b = n % 100;
  return n === 1 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};
const venues = (n: S) =>
  pl(n, "klub nocny, bar z muzyką elektroniczną lub plenerowe miejsce imprez", "kluby nocne, bary z muzyką elektroniczną i plenerowe miejsca imprez", "klubów nocnych, barów z muzyką elektroniczną i plenerowych miejsc imprez");
const clubs = (n: S) => pl(n, "klub lub miejsce imprez", "kluby i miejsca imprez", "klubów i miejsc imprez");

export const nightPl = {
  nav: "Kluby i imprezy",
  /** /nightclubs/: every place with filters, short tips, a table, general questions */
  index: {
    h1: "Kluby nocne i miejsca imprez na Cyprze",
    seoTitle: "Kluby nocne na Cyprze: Ayia Napa, Limassol i inne",
    desc: (n: S) => `${n} ${venues(n)} na Cyprze: muzyka, dni otwarcia, wstęp i które działają zimą.`,
    lead: (n: S) => `Klubowy plac Ayia Napy latem, techno w barze w Limassolu, impreza na plaży o zachodzie słońca. Oto ${n} ${clubs(n)}. Przy każdym piszemy, jaka gra muzyka, w które wieczory jest otwarty, jak wejść i czy działa zimą.`,
    pickH: "Jakie miejsce na jaką okazję",
    /** `to`: slugs of the places the line links to, or "<kind>:<path>" for another page of ours */
    picks: [
      { t: "Plac w Ayia Napie latem", p: "Od kwietnia do października kluby i bary taneczne stoją wokół placu jeden przy drugim: Castle Club z kilkoma salami, Black n White z hip hopem i RnB, Encore pod gołym niebem i Pirates Inn. Większość rozkręca się dopiero po północy.", to: ["castle-club", "black-n-white-ayia-napa", "encore-ayia-napa", "pirates-inn-ayia-napa"] },
      { t: "House i techno w mieście, cały rok", p: "Małe bary z DJ-ami na starym mieście w Limassolu i klub techno w Nikozji. Działają także zimą, a w wiele weekendów grają w nich DJ-e z zagranicy.", to: ["mason-limassol", "dusty-munky", "sousami-limassol", "maze-limassol", "sllip-nicosia"] },
      { t: "Wielkie nazwiska i festiwale", p: "Dawna winiarnia ETKO w Limassolu organizuje zimą noce z DJ-ami w swoim Hangarze, a wiosną i jesienią festiwale pod gołym niebem.", to: ["etko-limassol"] },
      { t: "Taniec za dnia na plaży", p: "Niedzielne imprezy w Guaba w Limassolu, popołudniowe imprezy z pianą w Nissi Bay, house o zachodzie słońca w Tulum koło Protaras i plenerowe dni z techno na Sandy Beach w Lempie.", to: ["guaba-limassol", "nissi-bay-beach-bar", "tulum-beach-bar", "sandy-beach-lempa"] },
      { t: "Rave'y pod gołym niebem", p: "Sacred Garden koło Pyrgos organizuje przez cały rok rave'y z psytrance'em i techno, niektóre z kempingiem. Nasz przewodnik po imprezowym roku wymienia cykle, które przenoszą się z miejsca na miejsce.", to: ["sacred-garden"] },
    ] as { t: S; p: S; to: S[] }[],
    filterH: "Pokaż miejsca",
    count: (n: S) => `Miejsca: ${n}`,
    all: "Wszystkie",
    areaLabel: "Rejon",
    tagLabel: "Muzyka i sezon",
    none: "Nie ma tu jeszcze takich miejsc.",
    tableH: "Porównanie miejsc",
    tableNote: "Dni i godziny pochodzą ze stron samych miejsc, z Map Google albo z katalogów sprawdzonych w grudniu 2026 roku. Kluby zmieniają dni wraz z sezonem i wydarzeniem, więc zanim pójdziesz, zajrzyj na ich Instagram. Kliknij nazwę, aby otworzyć stronę miejsca.",
    cols: { name: "Miejsce", town: "Miasto", kind: "Rodzaj", season: "Sezon", hours: "Dni i godziny", music: "Muzyka" },
    faqH: "Kluby nocne na Cyprze: pytania",
    faq: [
      { q: "Kiedy na Cyprze trwa sezon imprezowy?", a: "Ayia Napa i kluby plażowe działają od kwietnia lub maja do października. Zimą imprezy przenoszą się do klubów w Limassolu i Nikozji, a sezon wielkich nocy z DJ-ami w ETKO trwa od listopada do lutego." },
      { q: "Gdzie wyjść zimą?", a: "Do Limassolu i Nikozji: Mason, Dusty Munky, Sousami, Maze, TZAR, S//IP i Hangar w ETKO. W Ayia Napie w weekendy otwierają się Black n White i Encore. Zaznacz „Otwarte zimą” w filtrze." },
      { q: "Ile kosztuje wstęp?", a: "Do barów z DJ-ami często wchodzi się za darmo. Na wieczory z gościnnymi DJ-ami strony, które czytaliśmy, sprzedawały w 2026 roku bilety za około 10–30 €, na festiwale drożej. Na stronie każdego miejsca są ceny, które znaleźliśmy, z rokiem." },
      { q: "Ile trzeba mieć lat?", a: "Większość wydarzeń jest dla osób 18+, a The Castle Club wpuszcza od 20 lat. Weź dokument tożsamości ze zdjęciem." },
      { q: "Czy są tu kluby z północnego Cypru?", a: "Nie. Lista obejmuje tereny kontrolowane przez Republikę Cypryjską." },
    ] as QA[],
    howH: "Jak powstają te strony",
    how: [
      "Nie odwiedzaliśmy tych miejsc w imieniu portalu i nie wystawiamy im ocen. Każda strona zbiera to, co podaje strona internetowa miejsca, serwisy z biletami, wiadomości i to, co pokazują Mapy Google. Wszystkie źródła są wymienione na dole każdej strony.",
      "Uwzględniamy kluby nocne, bary z muzyką elektroniczną i DJ-ami, miejsca imprez pod gołym niebem i kluby plażowe znane z imprez. Bary bez tańców są w naszych innych działach o barach. Klubów ze striptizem i kabaretów nie ma na liście.",
      "Każde miejsce sprawdziliśmy w grudniu 2026 roku i pominęliśmy te, które się zamknęły. Lista obejmuje tereny kontrolowane przez Republikę Cypryjską.",
      "Zdjęcia zostają na Instagramie. Posty pojawiają się na stronie dopiero po naciśnięciu „Zobacz posty na Instagramie”; do tego momentu strona niczego z Instagrama nie wczytuje.",
    ],
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} ${pl(n, "klub nocny lub miejsce imprez", "kluby nocne i miejsca imprez", "klubów nocnych i miejsc imprez")}: muzyka, wieczory, wstęp i letni sezon.`,
    k: "Kluby i imprezy",
    h: "Gdzie potańczyć",
    s: (n: S) => clubs(n),
    p: (v: { n: S; year: S }) => `${v.n} ${venues(v.n)}, w tym ${v.year} ${pl(v.year, "czynny", "czynne", "czynnych")} przez cały rok. Przy każdym: muzyka, wieczory, w które jest otwarty, i jak wejść.`,
    cta: "Wszystkie kluby i imprezy",
    alt: "Bar oświetlony nocą w Ayia Napie",
  },
  ui: {
    factsH: "W skrócie",
    f: { kind: "Rodzaj", music: "Muzyka", entry: "Wstęp", door: "Wiek i dress code", hours: "Dni i godziny", season: "Sezon", phone: "Telefon", address: "Adres" },
    kind: { club: "Klub nocny", electronic: "Bar z muzyką elektroniczną", openair: "Miejsce imprez pod gołym niebem", beach: "Klub plażowy z imprezami", live: "Klub z muzyką na żywo" } as Record<S, S>,
    daily: "codziennie",
    hoursFrom: { site: "ze strony miejsca", maps: "z Map Google", listing: "z katalogów, grudzień 2026" } as Record<S, S>,
    askHours: "Godzin nie podano, sprawdź ich Instagram",
    /** chips and the facts box */
    season: { year: "Otwarte cały rok", summer: "Tylko w sezonie letnim", ask: "Sezon: najpierw sprawdź" } as Record<S, S>,
    season1: { year: "Cały rok", summer: "Lato", ask: "Sprawdź" } as Record<S, S>,
    yes: "Tak",
    checked: (d: S) => `Sprawdzono: ${d}. Dni i line-upy zmieniają się wraz z sezonem, więc zanim pójdziesz, zajrzyj na ich Instagram.`,
    photosH: (n: S) => `${n} na Instagramie`,
    load: "Zobacz posty na Instagramie",
    own: "Post miejsca",
    guest: "Post gościa",
    frame: (by: S) => `Post @${by} na Instagramie`,
    faqH: (n: S) => `${n}: pytania`,
    sourcesH: "Źródła",
    sourcesNote: "Sami tu nie byliśmy. Ta strona powstała na podstawie poniższych źródeł, opisanych własnymi słowami.",
    kindSrc: {
      own: "strona miejsca", official: "źródło oficjalne", map: "mapa", site: "strona internetowa", instagram: "post na Instagramie",
      review: "recenzja", guide: "przewodnik", listing: "wpis w katalogu", news: "artykuł prasowy",
    } as Record<S, S>,
    areas: { "ayia-napa": "Ayia Napa i Protaras", limassol: "Limassol", nicosia: "Nikozja", larnaca: "Larnaka", paphos: "Pafos" } as Record<S, S>,
    /** buttons of the filter and chips */
    tags: { year: "Otwarte zimą" } as Record<S, S>,
    music: { house: "House", techno: "Techno", rnb: "Hip hop i RnB", commercial: "Pop i przeboje taneczne", greek: "Muzyka grecka", live: "Zespoły na żywo" } as Record<S, S>,
    map: "Otwórz w Mapach Google",
    moreH: "Więcej klubów i miejsc imprez",
    allCta: "Wszystkie kluby i imprezy",
    weatherLink: (n: S) => `Pogoda miesiąc po miesiącu: ${n}`,
  },
} satisfies NightDict;
