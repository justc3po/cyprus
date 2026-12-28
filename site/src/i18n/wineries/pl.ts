// Wineries, Polish. Same keys and signatures as en.ts.
// A winery is «winiarnia»; the wine villages are «wioski winiarskie»; Commandaria is declined («Commandarii»,
// «Commandarią»). Nouns after a count agree with it through pl() (as in ../spa/pl.ts). Winery, village and grape names,
// Instagram handles and street names stay in Latin script.
import type { WineriesDict, QA, S } from "./en";

/** Polish plural for a formatted number: 1 / 2–4, 22–24… (not 12–14) / everything else («5 winiarni», «21 winiarni»). */
const pl = (s: S, one: S, few: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), a = n % 10, b = n % 100;
  return n === 1 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};
const wineries = (n: S) => pl(n, "winiarnia", "winiarnie", "winiarni");

export const wineriesPl = {
  nav: "Winiarnie",
  /** /wineries/: wine areas, every winery in one table, how the pages are made, general questions */
  index: {
    h1: "Winiarnie na Cyprze",
    seoTitle: "Winiarnie na Cyprze: degustacje i wioski winiarskie",
    desc: "Winiarnie na Cyprze otwarte dla gości, region po regionie: degustacje i zwiedzanie, rezerwacje, godziny i ceny z datami, lokalne szczepy i dojazd.",
    lead: "Osobna strona dla każdej winiarni, która przyjmuje gości, według regionów winiarskich: wioski winiarskie nad Limassolem, wzgórza Pitsilii w Troodos, wyżyny Pafos i wzgórza Larnaki. Co obejmuje wizyta, czy trzeba rezerwować, godziny i ceny degustacji w takiej postaci, w jakiej je opublikowano, oraz lokalne szczepy, z którymi pracuje każda z nich.",
    areasH: "Regiony winiarskie",
    listH: "Winiarnie",
    count: (n: S) => `Winiarnie: ${n}`,
    tableH: "Wszystkie winiarnie w jednej tabeli",
    /** n: number of wineries in the table */
    tableNote: (n: S) => `${n} ${wineries(n)}. Cena: poziom standardowej degustacji, jeśli winiarnia ją publikuje (€ poniżej 10 €, €€ 10–25 €, €€€ powyżej 25 €). Kliknij winiarnię, aby otworzyć jej stronę.`,
    cols: { winery: "Winiarnia", village: "Wioska", visits: "Wizyty", booking: "Rezerwacja", price: "Degustacja", season: "Sezon" },
    howH: "Jak powstają te strony",
    how: [
      "Nie odwiedzaliśmy tych winiarni w imieniu portalu i nie oceniamy ich win. Każda strona zbiera to, co winiarnia publikuje o sobie, oraz informacje z oficjalnych szlaków wina, katalogów i prasy winiarskiej, a wszystkie źródła są wymienione na dole strony.",
      "Godziny i ceny się zmieniają, a wiele małych winiarni przyjmuje gości tylko po wcześniejszym umówieniu. Każda godzina i cena na tych stronach ma datę swojego źródła; zanim pojedziesz, zadzwoń do winiarni albo do niej napisz.",
      "Przycisk Map Google otwiera lokalizację samej winiarni, jeśli podaje ją mapa lub sama winiarnia, a w innym przypadku wyszukiwanie po nazwie i wiosce.",
      "Zdjęcia zostają na Instagramie. Posty pojawiają się na stronie dopiero po naciśnięciu „Zobacz posty na Instagramie”; do tego momentu strona niczego z Instagrama nie wczytuje.",
    ],
    faqH: "Winiarnie na Cyprze: pytania",
    faq: [
      { q: "Czy wizytę w winiarni trzeba rezerwować?", a: "Wiele cypryjskich winiarni to małe rodzinne firmy: część ma stałe godziny degustacji, inne przyjmują gości tylko po wcześniejszym umówieniu. Tabela pokazuje, co podaje każda winiarnia; napisz albo zadzwoń wcześniej, zwłaszcza jeśli przyjeżdżasz z grupą, w weekend lub w święto." },
      { q: "Jakie szczepy są typowe dla Cypru?", a: "Xynisteri to główny biały szczep wyspy, a Mavro – jej tradycyjny czerwony. Maratheftiko, Giannoudi, Promara i Spourtiko to inne rodzime odmiany, które przywróciły małe winiarnie; na stronie każdej winiarni są szczepy wymienione w jej źródłach." },
      { q: "Czym jest Commandaria?", a: "Commandaria to słodkie wino z suszonych na słońcu winogron Xynisteri i Mavro, wytwarzane w chronionej grupie wiosek na południowych zboczach Troodos, na północ od Limassolu. Często nazywa się je jednym z najstarszych win o własnej nazwie, które wciąż się produkuje." },
      { q: "Czym są cypryjskie szlaki wina?", a: "Cyprus Tourism wyznaczyło przez wioski winiarskie kilka szlaków wina, z drogowskazami i listą winiarni przy każdym z nich. Regiony na tej stronie obejmują te same tereny winiarskie." },
      { q: "Czy po degustacji mogę prowadzić?", a: "Zaplanuj dzień tak, żeby kierowca nie pił: wyznaczcie kierowcę, który zostaje trzeźwy, albo na dzień degustacji zamów taksówkę lub wycieczkę. Górskie drogi do wiosek winiarskich są wąskie i kręte." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of wineries */
    d: (n: S) => `${n} ${wineries(n)} dla zwiedzających: degustacje, zwiedzanie, rezerwacje i lokalne szczepy.`,
    k: "Winiarnie",
    h: "Degustacje w wioskach winiarskich",
    s: (n: S) => `${pl(n, "winiarnia", "winiarnie", "winiarni")} z własną stroną`,
    p: (v: { n: S; areas: S }) => `${v.n} ${wineries(v.n)} w ${v.areas} ${pl(v.areas, "regionie winiarskim", "regionach winiarskich", "regionach winiarskich")}, do ${pl(v.n, "której", "których", "których")} można przyjechać: co obejmuje degustacja lub zwiedzanie, czy trzeba rezerwować, godziny i ceny z datami oraz rodzime szczepy, które się tam uprawia.`,
    cta: "Wszystkie winiarnie",
    alt: "Rzędy młodych winorośli pod zielonym zboczem w winiarni Zenon na Cyprze",
  },
  ui: {
    factsH: "W skrócie",
    since: "Działa od",
    village: "Wioska",
    address: "Adres",
    visits: "Wizyty",
    booking: "Rezerwacja",
    hours: "Godziny",
    price: "Degustacja",
    season: "Sezon",
    grapes: "Szczepy",
    map: "Otwórz w Mapach Google",
    website: "Strona internetowa",
    phone: "Telefon",
    checked: (d: S) => `Sprawdzono: ${d}. Godziny i ceny się zmieniają – przed wyjazdem zajrzyj na stronę lub Instagram winiarni albo zadzwoń.`,
    checkedNoIg: (d: S) => `Sprawdzono: ${d}. Godziny i ceny się zmieniają – przed wyjazdem zadzwoń do winiarni.`,
    photosH: (n: S) => `${n} na Instagramie`,
    own: "Post winiarni",
    guest: "Post gościa",
    load: "Zobacz posty na Instagramie",
    frame: (by: S) => `Post @${by} na Instagramie`,
    faqH: (n: S) => `${n}: pytania`,
    sourcesH: "Źródła",
    sourcesNote: "Sami tu nie byliśmy. Ta strona powstała na podstawie poniższych źródeł, opisanych własnymi słowami.",
    kindSrc: {
      own: "strona lub profile winiarni", official: "źródło oficjalne", map: "mapa", site: "strona internetowa", instagram: "post na Instagramie",
      review: "recenzja", guide: "przewodnik turystyczny", listing: "wpis w katalogu", news: "artykuł prasowy",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    visit: { tastings: "Degustacje", tours: "Zwiedzanie", shop: "Sklep", food: "Jedzenie", events: "Wydarzenia", stay: "Pokoje" } as Record<S, S>,
    bookings: { required: "Wymagana", advised: "Zalecana", "walk-in": "Bez rezerwacji", unknown: "Zapytaj wcześniej" } as Record<S, S>,
    /** chip on a card for the booking rule ("unknown" shows no chip) */
    bookingChip: { required: "Wymagana rezerwacja", advised: "Zalecana rezerwacja", "walk-in": "Można przyjść bez rezerwacji" } as Record<S, S>,
    allYear: "Otwarte cały rok",
    seasonal: "Zamknięte zimą",
    weatherLink: (n: S) => `Pogoda ${n} miesiąc po miesiącu`,
    rentLink: (n: S) => `Wynajem samochodów ${n}`,
    foodLink: (n: S) => `Restauracje ${n}`,
  },
} satisfies WineriesDict;
