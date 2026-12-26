// Restaurants section, German. Same keys and signatures as en.ts.
import type { FoodDict, RestaurantText, S } from "./en";

export const foodDe = {
  nav: "Restaurants",
  /** /restaurants/: the section's front page (towns); `how` is also shown on every town hub */
  index: {
    h1: "Restaurants auf Zypern",
    seoTitle: "Restaurants auf Zypern: Tavernen, Meze und Fisch nach Orten",
    desc: "Restaurants auf Zypern nach Orten: Ayia Napa, Paphos, Limassol, Larnaka, Latchi, Nikosia, Troodos-Dörfer. Was bestellt wird, Winteröffnung, Instagram-Fotos.",
    lead: "Eine Seite pro Restaurant, nach Orten geordnet: wie lange es das Lokal gibt, was man dort bestellt, ob es im Winter offen hat, und Fotos von seinem Instagram und von Gästen.",
    listH: "Restaurants",
    townsH: "Orte",
    count: (n: S) => `Restaurants: ${n}`,
    howH: "Wie diese Seiten entstehen",
    how: [
      "Wir haben in diesen Lokalen nicht im Auftrag des Portals gegessen und bewerten sie nicht. Jede Seite trägt zusammen, was das Restaurant über sich selbst sagt, was Gäste und Food-Blogger gepostet haben und was in veröffentlichten Kritiken steht; alle Quellen sind unten auf der Seite aufgeführt.",
      "Die Fotos bleiben auf Instagram. Die Beiträge erscheinen auf der Seite erst nach einem Klick auf „Fotos anzeigen“; bis dahin lädt die Seite nichts von Instagram.",
      "Viele Lokale am Meer schließen über den Winter. Das steht auf jeder Seite, zusammen mit dem Datum der letzten Prüfung.",
    ],
  },
  top: {
    label: "Top 10",
    note: (d: S) => `Bis zu zehn Restaurants pro Ort: die höchsten Bewertungen bei Google Maps am ${d} unter den Lokalen, zu denen es hier Instagram-Fotos gibt.`,
    fact: (d: S) => `nach Bewertung bei Google Maps, ${d}`,
    how: (d: S, n: S) => `Das Zeichen „Top 10“ bekommen bis zu zehn Restaurants pro Ort. Wir nehmen die Lokale, die auf ihrer Seite Instagram-Fotos und bei Google Maps mindestens ${n} Rezensionen haben, und wählen die mit der höchsten Bewertung am ${d}. Die Bewertungen stammen von den Nutzern von Google Maps, nicht von uns, und ändern sich mit der Zeit.`,
  },
  ui: {
    factsH: "Auf einen Blick",
    since: "Seit",
    cuisine: "Küche",
    season: "Geöffnet",
    address: "Adresse",
    map: "In Google Maps öffnen",
    website: "Website",
    phone: "Telefon",
    checked: (d: S) => `Stand: ${d}. Öffnungszeiten ändern sich: vor dem Besuch am besten auf dem Instagram-Konto des Restaurants nachsehen.`,
    /** the same, for a place without Instagram */
    checkedNoIg: (d: S) => `Stand: ${d}. Öffnungszeiten ändern sich: vor dem Besuch am besten im Restaurant anrufen.`,
    photosH: (n: S) => `${n} auf Instagram`,
    own: "Beitrag des Restaurants",
    guest: "Beitrag eines Gastes",
    load: "Fotos anzeigen",
    frame: (by: S) => `Instagram-Beitrag von @${by}`,
    faqH: (n: S) => `${n}: Fragen`,
    sourcesH: "Quellen",
    sourcesNote: "Wir haben hier nicht selbst gegessen. Diese Seite ist aus den unten genannten Quellen zusammengestellt, in eigenen Worten.",
    kind: { own: "Instagram des Restaurants", site: "Website des Restaurants", instagram: "Instagram-Beitrag eines Gastes", review: "Restaurantkritik", guide: "Restaurantführer", listing: "Verzeichniseintrag" } as Record<S, S>,
    weatherLink: (n: S) => `Wetter in ${n} nach Monaten`,
    rentLink: (n: S) => `Mietwagen in ${n}`,
    allYear: "Ganzjährig geöffnet",
    seasonal: "Im Winter geschlossen",
  },
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Instagram-Beiträge</h2>
<p>Von Instagram wird nichts geladen, bis auf „Fotos anzeigen“ geklickt wird. Dann werden die Beiträge in Rahmen von den Servern von Instagram geladen: Instagram (Meta Platforms) sieht die IP-Adresse und kann nach seinen eigenen Datenschutzbestimmungen Cookies im Browser speichern. Links zu Instagram öffnen den Beitrag auf der Website von Instagram.</p>`,
} satisfies FoodDict;
