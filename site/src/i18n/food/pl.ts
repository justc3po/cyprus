// Restaurants section, Polish. Same keys and signatures as en.ts.
import type { FoodDict, RestaurantText, S } from "./en";

export const foodPl = {
  nav: "Restauracje",
  /** /restaurants/: the section's front page (towns); `how` is also shown on every town hub */
  index: {
    h1: "Restauracje na Cyprze",
    seoTitle: "Restauracje na Cyprze: tawerny, meze i ryby według miast",
    desc: "Restauracje na Cyprze według miast: Ayia Napa, Pafos, Limassol, Larnaka, Latchi, Nikozja i wioski Troodos. Co się zamawia, zimowe godziny, zdjęcia z Instagrama.",
    lead: "Osobna strona dla każdej restauracji, według miast: jak długo działa, co się tam zamawia, czy jest otwarta zimą, oraz zdjęcia z jej Instagrama i od gości.",
    listH: "Restauracje",
    townsH: "Miasta",
    count: (n: S) => `Restauracje: ${n}`,
    howH: "Jak powstają te strony",
    how: [
      "Nie jedliśmy w tych miejscach w imieniu portalu i nie wystawiamy im ocen. Każda strona zbiera to, co restauracja mówi o sobie, co publikowali jej goście i blogerzy kulinarni, oraz opublikowane recenzje, a wszystkie źródła są wymienione na dole strony.",
      "Zdjęcia zostają na Instagramie. Posty pojawiają się na stronie dopiero po naciśnięciu „Pokaż zdjęcia”; do tego momentu strona niczego z Instagrama nie wczytuje.",
      "Wiele lokali nad morzem zamyka się na zimę. Zaznaczamy to na każdej stronie wraz z datą ostatniego sprawdzenia.",
    ],
  },
  top: {
    label: "Top 10",
    note: (d: S) => `Do dziesięciu restauracji w każdym mieście: najwyższe oceny w Mapach Google na dzień ${d} spośród miejsc, które mają u nas zdjęcia z Instagrama.`,
    fact: (d: S) => `według oceny w Mapach Google, ${d}`,
    how: (d: S, n: S) => `Oznaczenie „Top 10” dostaje do dziesięciu restauracji w każdym mieście. Bierzemy miejsca, które mają na swojej stronie zdjęcia z Instagrama i co najmniej ${n} opinii w Mapach Google, i wybieramy te, które ${d} miały tam najwyższą ocenę. Oceny wystawiają użytkownicy Map Google, nie my, i z czasem się zmieniają.`,
  },
  ui: {
    factsH: "W skrócie",
    since: "Działa od",
    cuisine: "Kuchnia",
    season: "Otwarte",
    address: "Adres",
    map: "Otwórz w Mapach Google",
    website: "Strona internetowa",
    phone: "Telefon",
    checked: (d: S) => `Sprawdzono: ${d}. Godziny otwarcia się zmieniają – przed wizytą zajrzyj na Instagram restauracji.`,
    /** the same, for a place without Instagram */
    checkedNoIg: (d: S) => `Sprawdzono: ${d}. Godziny otwarcia się zmieniają – przed wizytą zadzwoń do restauracji.`,
    photosH: (n: S) => `${n} na Instagramie`,
    own: "Post restauracji",
    guest: "Post gościa",
    load: "Pokaż zdjęcia",
    frame: (by: S) => `Post @${by} na Instagramie`,
    faqH: (n: S) => `${n}: pytania`,
    sourcesH: "Źródła",
    sourcesNote: "Sami tu nie jedliśmy. Ta strona powstała na podstawie poniższych źródeł, opisanych własnymi słowami.",
    kind: { own: "Instagram restauracji", site: "strona restauracji", instagram: "post gościa na Instagramie", review: "recenzja restauracji", guide: "przewodnik po restauracjach", listing: "wpis w katalogu" } as Record<S, S>,
    weatherLink: (n: S) => `Pogoda ${n} miesiąc po miesiącu`,
    rentLink: (n: S) => `Wynajem samochodów ${n}`,
    allYear: "Otwarte cały rok",
    seasonal: "Zamknięte zimą",
  },
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Posty z Instagrama</h2>
<p>Nic nie jest wczytywane z Instagrama, dopóki nie naciśniesz „Pokaż zdjęcia”. Wtedy posty są wczytywane w ramkach z serwerów Instagrama: Instagram (Meta Platforms) widzi Twój adres IP i może zapisywać pliki cookie w Twojej przeglądarce zgodnie z własną polityką prywatności. Linki do Instagrama otwierają post w serwisie Instagram.</p>`,
} satisfies FoodDict;
