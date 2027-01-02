// Restaurants section, Hungarian. Same keys and signatures as en.ts.
import type { FoodDict, RestaurantText, S } from "./en";

export const foodHu = {
  nav: "Éttermek",
  /** /restaurants/: the section's front page (towns); `how` is also shown on every town hub */
  index: {
    h1: "Éttermek Cipruson",
    seoTitle: "Éttermek Cipruson: tavernák, meze és hal városonként",
    desc: "Ciprusi éttermek városonként: Ayia Napa, Páfosz, Limassol, Larnaca, Latchi, Nicosia és a Tróodosz falvai. Mit rendelnek, téli nyitvatartás, Instagram-fotók.",
    lead: "Minden étteremnek saját oldala van, városonként: mióta működik, mit rendelnek ott, nyitva van-e télen, és fotók az Instagramjáról és a vendégeitől.",
    listH: "Éttermek",
    townsH: "Városok",
    count: (n: S) => `Éttermek: ${n}`,
    howH: "Hogyan készülnek ezek az oldalak",
    how: [
      "Ezeken a helyeken nem ettünk a portál nevében, és nem is értékeljük őket. Minden oldal összegyűjti, amit az étterem saját magáról mond, amit a vendégei és gasztrobloggerek közzétettek, valamint a megjelent kritikákat; minden forrás fel van sorolva az oldal alján.",
      "A fotók az Instagramon maradnak. A bejegyzések csak akkor jelennek meg az oldalon, ha megnyomja a „Instagram-posztok megtekintése” gombot; addig az oldal semmit sem tölt be az Instagramról.",
      "Sok tengerparti vendéglátóhely télre bezár. Ezt minden oldalon jelezzük, az utolsó ellenőrzés dátumával együtt.",
    ],
  },
  pick: {
    label: "A szerkesztőség választása",
    how: "„A szerkesztőség választása” jelölést olyan helyek kapják, amelyeket ciprusi gasztrobloggerek összeállításaiból, a Check In Cyprus díjazottjai közül és hasonló listákból választottunk ki. Ez a mi válogatásunk, nem értékelés, és mi magunk nem ettünk ezeken a helyeken. Megkapja minden olyan hely is, amelynek az oldalán háromnál több videó van.",
  },
  design: {
    label: "Tervezői enteriőr",
    how: "„Tervezői enteriőr” jelölést olyan éttermek kapnak, amelyek termét név szerint megnevezett építész vagy tervező alkotta, és amelyeket szakmabeliek emeltek ki. Az ételekről nem mond semmit.",
    by: "Belsőépítészet",
  },
  dessert: {
    label: "Legjobb desszertek",
    how: "A „Legjobb desszertek” jelölést olyan helyek kapják, amelyeket a ciprusi gasztrobloggerek a listáikban a desszertjeik miatt emelnek ki. Ez a mi válogatásunk, nem pontszám, és mi magunk nem kóstoltuk őket.",
  },
  kindsH: "Konyha",
  kinds: { cypriot: "Hagyományos ciprusi", fish: "Hal és tenger gyümölcsei", breakfast: "Reggeli és brunch", modern: "Modern konyha", meat: "Hús és grill", italian: "Olasz", asian: "Ázsiai", world: "A világ konyhái", bar: "Bárok" },
  ui: {
    factsH: "Röviden",
    since: "Alapítva",
    cuisine: "Konyha",
    season: "Nyitva",
    address: "Cím",
    map: "Megnyitás a Google Térképen",
    website: "Weboldal",
    phone: "Telefon",
    checked: (d: S) => `Ellenőrizve: ${d} A nyitvatartás változhat: indulás előtt érdemes megnézni az étterem Instagramját.`,
    /** the same, for a place without Instagram */
    checkedNoIg: (d: S) => `Ellenőrizve: ${d} A nyitvatartás változhat: indulás előtt érdemes felhívni az éttermet.`,
    photosH: (n: S) => `${n} az Instagramon`,
    own: "Az étterem bejegyzése",
    guest: "Vendég bejegyzése",
    load: "Instagram-posztok megtekintése",
    frame: (by: S) => `@${by} Instagram-bejegyzése`,
    faqH: (n: S) => `${n}: kérdések`,
    sourcesH: "Források",
    sourcesNote: "Mi magunk nem ettünk itt. Ez az oldal az alábbi forrásokból készült, saját szavainkkal.",
    kind: { own: "az étterem Instagramja", site: "az étterem weboldala", instagram: "vendég Instagram-bejegyzése", review: "étteremkritika", guide: "étteremkalauz", listing: "adatlap" } as Record<S, S>,
    weatherLink: (n: S) => `${n} időjárása havonta`,
    rentLink: (n: S) => `Autóbérlés ${n} városában`,
    allYear: "Egész évben nyitva",
    seasonal: "Télen zárva",
  },
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Instagram-bejegyzések</h2>
<p>Az Instagramról semmi sem töltődik be, amíg meg nem nyomja a „Instagram-posztok megtekintése” gombot. Ekkor a bejegyzések keretekben töltődnek be az Instagram szervereiről: az Instagram (Meta Platforms) látja az Ön IP-címét, és saját adatvédelmi szabályzata szerint sütiket tárolhat a böngészőjében. Az Instagramra mutató linkek az Instagram oldalán nyitják meg a bejegyzést.</p>`,
} satisfies FoodDict;
