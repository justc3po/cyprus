// Restaurants section, Romanian. Same keys and signatures as en.ts.
import type { FoodDict, RestaurantText, S } from "./en";

export const foodRo = {
  nav: "Restaurante",
  /** /restaurants/: the section's front page (towns); `how` is also shown on every town hub */
  index: {
    h1: "Restaurante în Cipru",
    seoTitle: "Restaurante în Cipru: taverne, meze și pește, pe orașe",
    desc: "Restaurante din Cipru pe orașe: Ayia Napa, Paphos, Limassol, Larnaca, Latchi, Nicosia și satele din Troodos. Ce se comandă, program de iarnă, poze Instagram.",
    lead: "Câte o pagină pentru fiecare restaurant, pe orașe: de când există, ce se comandă acolo, dacă e deschis iarna și fotografii de pe Instagramul lui și de la clienți.",
    listH: "Restaurante",
    townsH: "Orașe",
    count: (n: S) => `Restaurante: ${n}`,
    howH: "Cum sunt făcute aceste pagini",
    how: [
      "Nu am mâncat în aceste localuri în numele portalului și nu le dăm note. Fiecare pagină adună ce spune restaurantul despre sine, ce au publicat clienții și bloggerii culinari, precum și recenziile publicate, iar toate sursele sunt listate în josul paginii.",
      "Fotografiile rămân pe Instagram. Postările apar pe pagină doar când apeși „Arată fotografiile”; până atunci pagina nu încarcă nimic de pe Instagram.",
      "Multe localuri de la mare se închid pe timpul iernii. Notăm asta pe fiecare pagină, împreună cu data ultimei verificări.",
    ],
  },
  top: {
    label: "Top 10",
    note: (d: S) => `Până la zece restaurante în fiecare oraș: cele mai mari note pe Google Maps la ${d}, dintre localurile care au la noi fotografii de pe Instagram.`,
    fact: (d: S) => `după nota de pe Google Maps, ${d}`,
    how: (d: S, n: S) => `Marcajul „Top 10” îl primesc până la zece restaurante în fiecare oraș. Luăm localurile care au pe pagina lor fotografii de pe Instagram și cel puțin ${n} de recenzii pe Google Maps și le alegem pe cele care aveau acolo cea mai mare notă la ${d}. Notele sunt date de utilizatorii Google Maps, nu de noi, și se schimbă în timp.`,
  },
  ui: {
    factsH: "Pe scurt",
    since: "Din anul",
    cuisine: "Bucătărie",
    season: "Deschis",
    address: "Adresă",
    map: "Deschide în Google Maps",
    website: "Site",
    phone: "Telefon",
    checked: (d: S) => `Verificat pe ${d}. Programul se schimbă: uită-te pe Instagramul restaurantului înainte să mergi.`,
    /** the same, for a place without Instagram */
    checkedNoIg: (d: S) => `Verificat pe ${d}. Programul se schimbă: sună la restaurant înainte să mergi.`,
    photosH: (n: S) => `${n} pe Instagram`,
    own: "Postarea restaurantului",
    guest: "Postarea unui client",
    load: "Arată fotografiile",
    frame: (by: S) => `Postare pe Instagram de la @${by}`,
    faqH: (n: S) => `${n}: întrebări`,
    sourcesH: "Surse",
    sourcesNote: "Nu am mâncat noi aici. Pagina e alcătuită din sursele de mai jos, cu cuvintele noastre.",
    kind: { own: "Instagramul restaurantului", site: "site-ul restaurantului", instagram: "postarea unui client pe Instagram", review: "recenzie de restaurant", guide: "ghid de restaurante", listing: "fișă în catalog" } as Record<S, S>,
    weatherLink: (n: S) => `Vremea în ${n} pe luni`,
    rentLink: (n: S) => `Închirieri auto în ${n}`,
    allYear: "Deschis tot anul",
    seasonal: "Închis iarna",
  },
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Postări de pe Instagram</h2>
<p>Nimic nu se încarcă de pe Instagram până nu apeși „Arată fotografiile”. Abia atunci postările se încarcă de pe serverele Instagram, în cadre: Instagram (Meta Platforms) îți vede adresa IP și poate stoca cookie-uri în browserul tău, conform propriei politici de confidențialitate. Linkurile către Instagram deschid postarea pe site-ul Instagram.</p>`,
} satisfies FoodDict;
