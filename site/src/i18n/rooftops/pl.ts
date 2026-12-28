// Rooftop bars, Polish: keys and signatures as in en.ts.
// The term is «bar na dachu» («bary na dachu», «barów na dachu»); nouns after a count agree with it through pl(), as in
// ../diving/pl.ts. Names passed into functions are not declined, so they stand first or after a colon. The reader is
// «ty», without gendered past forms. Pafos and Protaras are not declined.
import type { RoofDict, S } from "./en";

/** Polish plural for a formatted number: 1 / 2–4, 22–24… (not 12–14) / everything else. */
const pl = (s: S, one: S, few: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), a = n % 10, b = n % 100;
  return n === 1 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};
const bars = (n: S) => pl(n, "bar na dachu", "bary na dachu", "barów na dachu");

export const rooftopsPl = {
  nav: "Bary z widokiem",
  /** /rooftop-bars/: every bar with filters, short tips, a table, general questions */
  index: {
    h1: "Bary na dachu i bary z widokiem na Cyprze",
    seoTitle: "Bary na dachu i bary z widokiem na Cyprze",
    desc: (n: S) => `Bary z widokiem na Cyprze (${n}), prawie wszystkie na dachu, od Nikozji i Limassolu po Ayia Napę i Pafos: godziny, jedzenie, dress code i które działają zimą.`,
    lead: (n: S) => `Drink, zachód słońca, a w dole miasto, morze albo wzgórza. Oto bary z widokiem na Cyprze (${n}), prawie wszystkie na dachu. Przy każdym piszemy, jak wysoko jest, kiedy jest otwarty, co można tam zjeść, jak się ubrać i czy działa zimą.`,
    pickH: "Jaki bar na jaką okazję",
    /** `to`: slugs of the bars the line links to */
    picks: [
      { t: "Najwyżej", p: "Sky Bar w Larnace jest na 16. piętrze, Ethers w Limassolu na 13.", to: ["sky-bar-radisson-larnaca", "ethers-nyx-limassol"] },
      { t: "Zimą", p: "Zimą też działa sześć barów: dwa w Larnace, po jednym w Limassolu, Ayia Napie i Peyii oraz jeden na wzgórzach nad Pafos.", to: ["memories", "sky-bar-radisson-larnaca", "ethers-nyx-limassol", "glasshouse", "neos-roof-garden", "bar-m-minthis"] },
      { t: "Z basenem", p: "W Ayia Napie można spędzić dzień przy basenie na dachu i zostać na wieczór.", to: ["napa-view-sky-lounge", "ethers-nyx-limassol"] },
      { t: "Sushi z widokiem", p: "Kuchnia japońska i azjatycka na dachach Nikozji i Protaras.", to: ["seline", "7-skies", "hippocampus"] },
      { t: "Coś niezwykłego", p: "W REVO w Protaras podłoga powoli się obraca, więc widok się zmienia, choć siedzisz w miejscu.", to: ["revo"] },
      { t: "Widok bez dachu", p: "Z BAR-M w resorcie Minthis widać wzgórza nad Pafos. Cliff Bar stoi na klifie nad zatoką Konnos i jest otwarty od kwietnia do listopada.", to: ["bar-m-minthis", "food:ayia-napa/cliff-bar"] },
    ],
    filterH: "Pokaż bary",
    count: (n: S) => `Bary: ${n}`,
    all: "Wszystkie",
    areaLabel: "Rejon",
    tagLabel: "Czego szukasz",
    none: "Nie ma tu jeszcze takich barów.",
    tableH: "Porównanie barów",
    tableNote: "Godziny pochodzą ze stron barów, z Map Google albo z doniesień z lata 2026. Zmieniają się wraz z sezonem, więc zanim pójdziesz, zadzwoń. Kliknij nazwę, aby otworzyć stronę baru.",
    cols: { bar: "Bar", town: "Miasto", floor: "Piętro", hours: "Godziny", winter: "Zimą", food: "Jedzenie i napoje" },
    faqH: "Bary na dachu i z widokiem na Cyprze: pytania",
    faq: [
      { q: "Kiedy trwa sezon na bary na dachu na Cyprze?", a: "Większość jest otwarta od maja do października. AMARA w Limassolu działa od maja do listopada, a bar hotelu Asterias w Ayia Napie od 15 maja do 15 października. Zimą wiele z nich zamyka się całkowicie." },
      { q: "Które bary na dachu są otwarte zimą?", a: "Memories i Sky Bar w Larnace, Ethers w Limassolu, GlassHouse w Ayia Napie, Neo's w Peyii i BAR-M w Tsadzie. Memories ma przeszkloną salę, w Sky Bar stoliki stoją przy dużych oknach, w Neo's czekają grzejniki i koce, a BAR-M ma salę w środku i palenisko." },
      { q: "Czy mogę pójść do hotelowego baru na dachu, jeśli nie mieszkam w tym hotelu?", a: "Tak, wszystkie bary na tej stronie przyjmują gości z zewnątrz. Latem lepiej zarezerwować stolik, a na kolację w Ouranos w Pafos rezerwacja jest obowiązkowa." },
      { q: "Jak się ubrać?", a: "Najsurowsze są hotele. Do baru AMARA nie wejdziesz w klapkach, stroju kąpielowym, koszulce bez rękawów ani podartych dżinsach. Ouranos prosi, żeby nie przychodzić w stroju plażowym, ale schludne szorty i sandały są w porządku. GlassHouse i Balza oczekują stroju smart casual." },
      { q: "Czy można przyjść z dziećmi?", a: "Nie wszędzie. AMARA przyjmuje gości od 16 lat, Napa View jest tylko dla dorosłych, a Balza w 2025 roku wpuszczała od 21 lat. Neo's w Peyii pisze, że to miejsce także dla rodzin." },
      { q: "O której przyjść na zachód słońca?", a: "W czerwcu słońce zachodzi chwilę po ósmej wieczorem, na początku października około wpół do siódmej, a w grudniu przed piątą. Niektóre bary otwierają się dopiero o siódmej, więc jesienią można się spóźnić na zachód. Godziny znajdziesz w tabeli." },
    ],
    howH: "Jak powstają te strony",
    how: [
      "Nie odwiedzaliśmy tych barów w imieniu portalu i nie wystawiamy im ocen. Każda strona zbiera to, co bar pisze o sobie na swojej stronie, wiadomości z ostatniego sezonu i to, co pokazują Mapy Google. Wszystkie źródła są wymienione na dole strony.",
      "Każdy bar sprawdziliśmy w grudniu 2026 roku. Pominęliśmy bary, które już się zamknęły, oraz miejsca, w których nie udało nam się potwierdzić widoku albo tego, że bar przyjmuje gości spoza hotelu. Jeśli bar nie jest na dachu, piszemy o tym na jego stronie.",
      "Lista obejmuje tereny kontrolowane przez Republikę Cypryjską.",
      "Zdjęcia zostają na Instagramie. Posty pojawiają się na stronie dopiero po naciśnięciu „Zobacz posty na Instagramie”; do tego momentu strona niczego z Instagrama nie wczytuje.",
    ],
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `Bary z widokiem (${n}): piętro, godziny, jedzenie i które są otwarte zimą.`,
    k: "Bary z widokiem",
    h: "Zachód słońca z dachu",
    s: (_n: S) => "w spisie barów z widokiem",
    p: (v: { n: S; winter: S }) => `Bary nad miastem, morzem i wzgórzami (${v.n}), w tym otwarte cały rok: ${v.winter}. Przy każdym: które to piętro, kiedy jest otwarty, co można zjeść i jak się ubrać.`,
    cta: "Wszystkie bary z widokiem",
    alt: "Morze przy porcie w Limassolu po zachodzie słońca",
  },
  ui: {
    factsH: "W skrócie",
    f: { floor: "Piętro", hours: "Godziny", season: "Sezon", food: "Jedzenie i napoje", dress: "Dress code i wiek", phone: "Telefon", address: "Adres", hotel: "Hotel" },
    /** a: number of the floor, as the bar writes it */
    floor: (n: S) => `${n}. piętro`,
    daily: "codziennie",
    slot: { drinks: "Napoje", dinner: "Kolacja", brunch: "Brunch", pool: "Basen", bar: "Bar" } as Record<S, S>,
    hoursFrom: { site: "ze strony baru", maps: "z Map Google", summer26: "latem 2026 roku" } as Record<S, S>,
    askHours: "Bar nie podaje godzin, najpierw zadzwoń",
    ground: "Nie na dachu",
    /** chips and the facts box */
    winter: { open: "Otwarte cały rok", closed: "Zamknięte zimą", ask: "Zimą najpierw zadzwoń" } as Record<S, S>,
    /** the short form in the table */
    winter1: { open: "Otwarte", closed: "Zamknięte", ask: "Zadzwoń" } as Record<S, S>,
    season: (m: S) => `Sezon: ${m}`,
    checked: (d: S) => `Sprawdzono: ${d}. Godziny zmieniają się wraz z sezonem, więc zanim pójdziesz, zadzwoń.`,
    photosH: (n: S) => `${n} na Instagramie`,
    load: "Zobacz posty na Instagramie",
    own: "Post baru",
    guest: "Post gościa",
    frame: (by: S) => `Post @${by} na Instagramie`,
    faqH: (n: S) => `${n}: pytania`,
    sourcesH: "Źródła",
    sourcesNote: "Sami tu nie byliśmy. Ta strona powstała na podstawie poniższych źródeł, opisanych własnymi słowami.",
    kindSrc: {
      own: "strona baru lub hotelu", official: "źródło oficjalne", map: "mapa", site: "strona internetowa", instagram: "post na Instagramie",
      review: "opinia", guide: "przewodnik turystyczny", listing: "wpis w katalogu", news: "artykuł prasowy",
    } as Record<S, S>,
    areas: { nicosia: "Nikozja", limassol: "Limassol", larnaca: "Larnaka", "ayia-napa": "Ayia Napa i Protaras", paphos: "Pafos" } as Record<S, S>,
    /** buttons of the filter and chips */
    tags: { winter: "Otwarte zimą", dinner: "Kolacja", sea: "Widok na morze", pool: "Z basenem", music: "DJ-e lub muzyka na żywo", shisha: "Shisha" } as Record<S, S>,
    map: "Otwórz w Mapach Google",
    moreH: "Więcej barów z widokiem",
    allCta: "Wszystkie bary z widokiem",
    weatherLink: (n: S) => `Pogoda miesiąc po miesiącu: ${n}`,
  },
} satisfies RoofDict;
