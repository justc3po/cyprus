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
      "Fotografiile rămân pe Instagram. Postările apar pe pagină doar când apeși „Vezi postări de pe Instagram”; până atunci pagina nu încarcă nimic de pe Instagram.",
      "Multe localuri de la mare se închid pe timpul iernii. Notăm asta pe fiecare pagină, împreună cu data ultimei verificări.",
    ],
  },
  pick: {
    label: "Alegerea redacției",
    how: "Marcajul „Alegerea redacției” îl primesc localuri pe care le-am ales din listele bloggerilor culinari din Cipru, din premiile Check In Cyprus și din liste asemănătoare. Este selecția noastră, nu o notă, și nu am mâncat noi înșine acolo. O primește și fiecare loc a cărui pagină are mai mult de trei videoclipuri.",
  },
  design: {
    label: "Interior de designer",
    how: "Marcajul „Interior de designer” îl primesc restaurantele a căror sală a fost făcută de un arhitect sau designer al cărui nume îl știm și a fost remarcată de oameni din domeniu. Nu spune nimic despre mâncare.",
    by: "Design interior",
  },
  dessert: {
    label: "Cele mai bune deserturi",
    how: "Marcajul „Cele mai bune deserturi” îl primesc localurile pe care bloggerii culinari din Cipru le remarcă în listele lor pentru deserturi. E selecția noastră, nu o notă, și nu le-am gustat noi înșine.",
  },
  kindsH: "Bucătărie",
  kinds: { cypriot: "Cipriotă tradițională", fish: "Pește și fructe de mare", breakfast: "Mic dejun și brunch", modern: "Bucătărie modernă", meat: "Carne și grătar", italian: "Italiană", asian: "Asiatică", world: "Bucătăriile lumii", bar: "Baruri" },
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
    load: "Vezi postări de pe Instagram",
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
<p>Nimic nu se încarcă de pe Instagram până nu apeși „Vezi postări de pe Instagram”. Abia atunci postările se încarcă de pe serverele Instagram, în cadre: Instagram (Meta Platforms) îți vede adresa IP și poate stoca cookie-uri în browserul tău, conform propriei politici de confidențialitate. Linkurile către Instagram deschid postarea pe site-ul Instagram.</p>`,
} satisfies FoodDict;
