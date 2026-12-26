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
      "A fotók az Instagramon maradnak. A bejegyzések csak akkor jelennek meg az oldalon, ha megnyomja a „Fotók megjelenítése” gombot; addig az oldal semmit sem tölt be az Instagramról.",
      "Sok tengerparti vendéglátóhely télre bezár. Ezt minden oldalon jelezzük, az utolsó ellenőrzés dátumával együtt.",
    ],
  },
  top: {
    label: "Top 10",
    note: (d: S) => `Városonként legfeljebb tíz étterem: a legmagasabb értékelések a Google Térképen (${d}) azok közül, amelyekhez itt Instagram-fotók is vannak.`,
    fact: (d: S) => `a Google Térkép értékelései alapján, ${d}`,
    how: (d: S, n: S) => `A „Top 10” jelölést városonként legfeljebb tíz étterem kapja. Azokat a helyeket nézzük, amelyeknek az oldalán vannak Instagram-fotók, és legalább ${n} véleményük van a Google Térképen, majd kiválasztjuk azokat, amelyeknek ott a legmagasabb volt az értékelésük (${d}). Az értékeléseket a Google Térkép felhasználói adják, nem mi, és idővel változnak.`,
  },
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
    load: "Fotók megjelenítése",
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
<p>Az Instagramról semmi sem töltődik be, amíg meg nem nyomja a „Fotók megjelenítése” gombot. Ekkor a bejegyzések keretekben töltődnek be az Instagram szervereiről: az Instagram (Meta Platforms) látja az Ön IP-címét, és saját adatvédelmi szabályzata szerint sütiket tárolhat a böngészőjében. Az Instagramra mutató linkek az Instagram oldalán nyitják meg a bejegyzést.</p>`,
} satisfies FoodDict;
