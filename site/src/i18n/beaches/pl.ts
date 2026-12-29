// Beaches, Polish. Same keys and signatures as en.ts.
// "Blue Flag" is «Błękitna Flaga»; beach names, Instagram handles and organisation names (FEE, CYMEPA) stay as in
// English. Nouns after a count agree with it through pl() (as in ../spa/pl.ts). Place names follow the rest of the
// site (Pafos, Limassol, Latchi, Polis).
import type { BeachesDict, S } from "./en";

/** Polish plural for a formatted number: 1 / 2–4, 22–24… (not 12–14) / everything else («5 plaż», «22 plaże»). */
const pl = (s: S, one: S, few: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), a = n % 10, b = n % 100;
  return n === 1 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};
const beaches = (n: S) => pl(n, "plaża", "plaże", "plaż");

export const beachesPl = {
  nav: "Plaże",
  /** /beaches/: areas, every beach in one table, how the pages are made, general questions */
  index: {
    h1: "Plaże na Cyprze",
    seoTitle: "Plaże na Cyprze: piasek, Błękitna Flaga i ratownicy",
    desc: "Plaże Cypru rejon po rejonie: piasek czy kamyki, ostatni rok z Błękitną Flagą, ratownicy, leżaki i prysznice oraz dokładny punkt w Mapach Google.",
    lead: "Osobna strona dla każdej plaży, według odcinków wybrzeża: zorganizowane plaże miejskie z leżakami i ratownikami oraz dzikie zatoczki, do których dochodzi się pieszo. Piasek czy kamyki, jak szybko robi się głęboko, ostatni rok z Błękitną Flagą, co jest na plaży i jak tam dotrzeć.",
    areasH: "Rejony",
    listH: "Plaże",
    count: (n: S) => `Plaże: ${n}`,
    tableH: "Porównanie wszystkich plaż",
    /** n: number of beaches in the table */
    tableNote: (n: S) => `${n} ${beaches(n)}. Błękitna Flaga: ostatni rok, w którym plaża jest na liście. Ratownicy: co źródła podają o sezonie letnim. Kliknij plażę, aby otworzyć jej stronę.`,
    cols: { beach: "Plaża", area: "Rejon", surface: "Piasek czy kamyki", blueFlag: "Błękitna Flaga", lifeguard: "Ratownicy", goodFor: "Atuty" },
    howH: "Jak powstają te strony",
    how: [
      "Nie testowaliśmy tych plaż w imieniu portalu i nie wystawiamy im ocen. Każda strona zestawia listę Błękitnej Flagi, oficjalne strony turystyczne, mapy i to, co pisała prasa, a wszystkie źródła są wymienione na dole strony.",
      "Błękitne Flagi i ratownicy zmieniają się z sezonu na sezon. Każda strona podaje rok listy Błękitnej Flagi i datę swoich źródeł; na miejscu liczą się flagi na samej plaży.",
      "Przycisk Map Google otwiera środek plaży, wzięty z OpenStreetMap lub z oficjalnego źródła, a nie najbliższy hotel czy parking.",
      "Zdjęcia zostają na Instagramie. Posty pojawiają się na stronie dopiero po naciśnięciu „Zobacz posty na Instagramie”; do tego momentu strona niczego z Instagrama nie wczytuje.",
    ],
    faqH: "Plaże na Cyprze: pytania",
    faq: [
      { q: "Co to jest plaża z Błękitną Flagą?", a: "Błękitna Flaga to wyróżnienie, które Foundation for Environmental Education (FEE) przyznaje co roku plażom spełniającym jej wymogi dotyczące jakości wody, bezpieczeństwa, usług i dbałości o środowisko. Na Cyprze program prowadzi CYMEPA (Cyprus Marine Environment Protection Association), cypryjskie stowarzyszenie ochrony środowiska morskiego. Flaga jest przyznawana na jeden sezon, więc plaża może wypaść z listy; każda strona podaje ostatni rok, w którym znaleźliśmy na niej daną plażę." },
      { q: "Kiedy pracują ratownicy?", a: "Na zorganizowanych plażach ratownicy pracują zwykle w ciągu dnia w sezonie kąpielowym, mniej więcej od maja do października. Daty i godziny różnią się w zależności od plaży i roku, więc po przyjściu sprawdź wieżę ratowniczą i flagę na plaży. Na dzikich zatoczkach ratowników zwykle nie ma wcale." },
      { q: "Czy za plażę na Cyprze się płaci?", a: "Wejście na plażę i kąpiel nic nie kosztują. Na zorganizowanych plażach płaci się za leżaki i parasole, zwykle za sztukę na cały dzień; jeśli źródło podaje cenę, strona plaży pokazuje ją razem z datą." },
      { q: "Które plaże nadają się dla małych dzieci?", a: "Szukaj w tabeli piaszczystych plaż oznaczonych jako „Dla rodzin”: źródła opisują tam płytką wodę, która powoli się pogłębia, a na większości z nich w sezonie są ratownicy. Skaliste zatoczki i morskie jaskinie lepiej nadają się dla dobrych pływaków." },
      { q: "Kiedy morze jest wystarczająco ciepłe do kąpieli?", a: "Większość ludzi kąpie się na Cyprze od czerwca do listopada, kiedy morze jest najcieplejsze; strona o temperaturze morza na tym portalu podaje średnią dla każdego miesiąca przy plażach wokół wyspy." },
    ],
  },
  /** home page tile and block */
  portal: {
    /** n: number of beaches */
    d: (n: S) => `${n} ${beaches(n)} według rejonów: piasek czy kamyki, Błękitna Flaga, ratownicy i punkt na mapie.`,
    k: "Plaże",
    h: "Piasek, kamyki i zatoczki",
    s: (n: S) => `${beaches(n)} z własną stroną`,
    p: (v: { n: S; areas: S }) => `${v.n} ${beaches(v.n)} w ${v.areas} ${pl(v.areas, "rejonie", "rejonach", "rejonach")}, od zorganizowanych plaż miejskich z ratownikami po dzikie zatoczki: piasek czy kamyki, ostatni rok z Błękitną Flagą, co jest na plaży i dokładny punkt w Mapach Google.`,
    cta: "Wszystkie plaże",
    alt: "Turkusowa woda, rzędy leżaków i skalista wysepka w Fig Tree Bay w Protaras, widziane z góry",
  },
  ui: {
    factsH: "W skrócie",
    place: "Gdzie",
    surface: "Piasek czy kamyki",
    blueFlag: "Błękitna Flaga",
    /** y: the year of the latest Blue Flag list the beach is on */
    blueFlagYear: (y: S) => `Na liście z ${y} roku`,
    noBlueFlag: "Brak na ostatnich listach",
    lifeguard: "Ratownicy",
    facilities: "Na plaży",
    goodFor: "Atuty",
    coords: "Współrzędne",
    map: "Otwórz w Mapach Google",
    checked: (d: S) => `Sprawdzono: ${d}. Flagi, ratownicy i ceny leżaków zmieniają się co sezon – na miejscu spójrz na flagi na plaży.`,
    photosH: (n: S) => `${n} na Instagramie`,
    own: "Post samej plaży",
    guest: "Post gościa",
    load: "Zobacz posty na Instagramie",
    frame: (by: S) => `Post @${by} na Instagramie`,
    faqH: (n: S) => `${n}: pytania`,
    sourcesH: "Źródła",
    sourcesNote: "Ta strona powstała na podstawie poniższych źródeł, opisanych własnymi słowami.",
    kindSrc: {
      official: "oficjalne źródło", map: "mapa", own: "strony samej plaży", site: "strona internetowa", instagram: "post na Instagramie",
      review: "opinia", guide: "przewodnik turystyczny", listing: "wpis w katalogu", news: "artykuł prasowy",
    } as Record<S, S>,
    surfaces: { sand: "Piasek", pebble: "Kamyki", mixed: "Piasek i kamyki", rocky: "Skały" } as Record<S, S>,
    lifeguards: { summer: "W sezonie", none: "Brak", unknown: "Żadne źródło nie podaje" } as Record<S, S>,
    /** chip on a card when lifeguards work in season */
    lifeguardChip: "Ratownicy w sezonie",
    /** chip on a card: the latest Blue Flag year */
    blueFlagChip: (y: S) => `Błękitna Flaga ${y}`,
    facility: {
      sunbeds: "Leżaki", umbrellas: "Parasole", showers: "Prysznice", toilets: "Toalety", changing: "Przebieralnie",
      parking: "Parking", bar: "Bar na plaży", restaurant: "Restauracja", watersports: "Sporty wodne",
      accessible: "Dostęp dla wózków", seatrac: "Krzesło kąpielowe Seatrac",
    } as Record<S, S>,
    good: {
      families: "Dla rodzin", swimming: "Do pływania", snorkelling: "Snorkeling", quiet: "Spokojna", lively: "Bary i muzyka",
      sunset: "Zachód słońca", wild: "Dzika, bez udogodnień",
    } as Record<S, S>,
    turtles: { label: "Żółwie morskie", how: "Oznaczenie „Żółwie morskie” dostają plaże, na których według Departamentu Rybołówstwa i prasy żółwie co roku składają jaja albo często widać je w wodzie. Zachowaj dystans: dotykanie i karmienie ich jest zabronione przez prawo." },
    weatherLink: (n: S) => `Pogoda ${n} miesiąc po miesiącu`,
    seaLink: "Temperatura morza miesiąc po miesiącu",
    rentLink: (n: S) => `Wynajem samochodów ${n}`,
    foodLink: (n: S) => `Restauracje ${n}`,
  },
} satisfies BeachesDict;
