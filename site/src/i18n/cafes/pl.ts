// Cafés and bakeries, Polish. Same keys and signatures as en.ts; numbers stand after a colon, so the wording fits any number.
import type { CafesDict } from "./en";

export const cafesPl = {
  nav: "Kawiarnie i piekarnie",
  /** /cafes/: every place with filters, short tips, general questions */
  index: {
    h1: "Kawiarnie i piekarnie na Cyprze",
    seoTitle: "Kawiarnie, palarnie kawy i piekarnie na Cyprze",
    desc: (n: string) => `Kawiarnie, palarnie, piekarnie i cukiernie (${n}) w Nikozji, Limassolu, Larnace, Pafos i górach Troodos: co zamówić, ceny, godziny i mapy.`,
    lead: (n: string) => `Dokąd pójść na dobrą kawę, świeży chleb albo coś słodkiego. Miejsc na tej liście: ${n}, od palarni kawy i piekarni na zakwasie po food truck z naleśnikami i kawiarnię z ogrodem przy wiejskim lesie. O każdym piszemy, co zamówić, ile to kosztuje i kiedy jest otwarte.`,
    pickH: "Która kawiarnia na co",
    /** `to`: pages the line links to, "cafe:<town>/<slug>" or "food:<town>/<slug>" */
    picks: [
      { t: "Kawa palona na miejscu", p: "Paul's w Larnace pali kawę w samym lokalu. Amber & Joe ma własną palarnię w Nikozji.", to: ["cafe:larnaca/pauls-coffee-roasters", "cafe:nicosia/amber-and-joe"] },
      { t: "Chleb na zakwasie", p: "Nomad w Limassolu, Honest Bread w Nikozji i Fika nad morzem w Larnace.", to: ["cafe:limassol/nomad-bread-and-coffee", "cafe:nicosia/honest-bread", "food:larnaca/fika-bakery"] },
      { t: "Miejsca w dawnym stylu", p: "Hurricane piecze paszteciki z serem na starym mieście w Nikozji od 1942 roku. Takis Georgiou robi opiekane kanapki w Larnace od 1950 roku.", to: ["food:nicosia/hurricane-bakery", "food:larnaca/takis-georgiou-kafeneio"] },
      { t: "Bez glutenu", p: "Puta Gluta w Pafos piecze cypryjskie bułki i paszteciki bez glutenu.", to: ["cafe:paphos/mou-floon-puta-gluta"] },
      { t: "Na gorąco i na słodko", p: "Loukoumades w Lokmakos, bougatsa w Giagia Victoria i naleśniki z food trucka Kreppa.", to: ["cafe:larnaca/lokmakos", "cafe:nicosia/giagia-victoria", "cafe:limassol/kreppa"] },
      { t: "Z dziećmi", p: "Twins Coffee w Pyrdze ma duży ogród obok parku.", to: ["cafe:larnaca/twins-coffee"] },
    ],
    filterH: "Wybierz kawiarnie i piekarnie",
    count: (n: string) => `Miejsca: ${n}`,
    all: "Wszystkie",
    areaLabel: "Okolica",
    kindLabel: "Na co masz ochotę",
    none: "Takich miejsc jeszcze tu nie ma.",
    faqH: "Kawiarnie na Cyprze: pytania",
    faq: [
      { q: "Ile kosztuje kawa na Cyprze?", a: "W menu z dostawą kawiarni z tej strony cappuccino kosztowało w grudniu 2026 roku od 3,20 do 3,50 €. Kawa cypryjska jest zwykle tańsza. Przy ladzie ceny mogą być inne." },
      { q: "Jak zamówić kawę cypryjską?", a: "Gotuje się ją w małym tygielku z drobno zmielonej kawy i podaje w małej filiżance. Powiedz „sketos”, jeśli chcesz bez cukru, „metrios”, jeśli z odrobiną, a „glykos”, jeśli słodką. Nie mieszaj jej, a fusy zostaw w filiżance." },
      { q: "Czego spróbować w cypryjskiej piekarni?", a: "Placka z tahini, pasztecików z oliwkami i z halloumi oraz koulouri, obwarzanka z sezamem. Flaounes, pierogi z serem i miętą, piecze się na Wielkanoc." },
      { q: "Które kawiarnie są otwarte w niedziele?", a: "Nomad w Limassolu oraz Constantinides, Amber & Joe i Giraffe w Nikozji działają codziennie. Green Colibri w Nikozji i Mou Floon w Pafos są w niedziele zamknięte, a według większości katalogów także Paul's w Larnace." },
      { q: "Gdzie można popracować na laptopie?", a: "Przewodniki wymieniają kawiarnię Central od Amber & Joe i Green Colibri w Nikozji. Paul's w Larnace ma w środku duży stół z gniazdkami." },
      { q: "Czy są wypieki bez glutenu?", a: "Tak. Puta Gluta w Pafos piecze tylko bez glutenu, ale dzieli lokal z cukiernią, która używa zwykłej mąki. Jeśli masz celiakię, zapytaj, jak rozdzielone są obie kuchnie." },
    ],
    howH: "Jak powstają te strony",
    how: [
      "Nie odwiedzaliśmy tych miejsc w imieniu portalu i nie wystawiamy im ocen. Każda strona zbiera to, co kawiarnia mówi o sobie, opublikowane recenzje i przewodniki oraz menu, które udało się nam znaleźć. Wszystkie źródła są wymienione na dole każdej strony.",
      "Ceny i godziny sprawdziliśmy w grudniu 2026 roku. Wiele cen pochodzi z menu z dostawą, a przy ladzie mogą być niższe.",
      "Na liście są też restauracje, w których najważniejsze są śniadania albo kawa. Ich strony znajdziesz w dziale z restauracjami.",
      "Zdjęcia zostają na Instagramie. Posty pojawiają się na stronie dopiero po naciśnięciu „Zobacz posty na Instagramie”; do tego momentu strona niczego z Instagrama nie wczytuje.",
    ],
    pickHow: "Oznaczenie „Wybór redakcji” dostają miejsca, które wybraliśmy z zestawień cypryjskich blogerów kulinarnych i podobnych list. To nasz wybór, a nie ocena, i sami tam nie byliśmy. Otrzymuje ją też każde miejsce, na którego stronie są więcej niż trzy filmy.",
  },
  /** home page tile and block */
  portal: {
    d: (n: string) => `Kawiarnie, palarnie i piekarnie (${n}): co zamówić, ceny i godziny.`,
    k: "Kawiarnie i piekarnie",
    h: "Kawa i coś prosto z pieca",
    s: (_n: string) => "w spisie kawiarni i piekarni",
    p: (v: { n: string; bakery: string }) => `Miejsca na kawę, chleb i coś słodkiego: ${v.n}, w tym z własnym piecem: ${v.bakery}. O każdym piszemy, co zamówić, ile to kosztuje i kiedy jest otwarte.`,
    cta: "Wszystkie kawiarnie i piekarnie",
    alt: "Filiżanka kawy i szklanka wody na kamiennym murku nad morzem",
  },
  ui: {
    /** what a place is for (`cafe` in the data): the buttons of the filter and the chips on the cards */
    kinds: { coffee: "Kawa", bakery: "Piekarnia", sweets: "Słodycze i desery", brunch: "Śniadania i brunch", icecream: "Lody" } as Record<string, string>,
    offer: "Co tu robią",
    checked: (d: string) => `Sprawdzono: ${d}. Godziny otwarcia się zmieniają – przed wizytą zajrzyj na Instagram kawiarni.`,
    /** the same, for a place without Instagram */
    checkedNoIg: (d: string) => `Sprawdzono: ${d}. Godziny otwarcia się zmieniają – przed wizytą zadzwoń.`,
    own: "Post kawiarni",
    sourcesNote: "Sami tu nie byliśmy. Ta strona powstała na podstawie poniższych źródeł, opisanych własnymi słowami.",
    kindSrc: { own: "Instagram kawiarni", site: "strona kawiarni", instagram: "post gościa na Instagramie", review: "recenzja", guide: "przewodnik", listing: "wpis w katalogu" } as Record<string, string>,
    moreH: "Inne kawiarnie i piekarnie",
    moreIn: (n: string) => `Inne kawiarnie w okolicy: ${n}`,
    allCta: "Wszystkie kawiarnie i piekarnie",
  },
} satisfies CafesDict;
