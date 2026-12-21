// Restaurants section, French. Same keys and signatures as en.ts.
import type { FoodDict, RestaurantText, S } from "./en";

export const foodFr = {
  nav: "Restaurants",
  /** /restaurants/: the section's front page (towns); `how` is also shown on every town hub */
  index: {
    h1: "Restaurants à Chypre",
    seoTitle: "Restaurants à Chypre : tavernes, meze et poisson par ville",
    desc: "Les restaurants de Chypre ville par ville : Ayia Napa, Paphos, Limassol, Latchi, Nicosie et les villages du Troodos. Plats commandés, hiver, photos Instagram.",
    lead: "Une page par restaurant, classées par ville : depuis quand il existe, ce qu'on y commande, s'il est ouvert en hiver, et des photos de son Instagram et de ses clients.",
    listH: "Restaurants",
    townsH: "Villes",
    count: (n: S) => `Restaurants : ${n}`,
    howH: "Comment ces pages sont faites",
    how: [
      "Nous n'avons pas mangé dans ces établissements au nom du portail, et nous ne leur donnons pas de note. Chaque page rassemble ce que le restaurant dit de lui-même, ce qu'ont publié ses clients et des blogueurs culinaires, ainsi que des critiques parues, et toutes les sources sont listées en bas de page.",
      "Les photos restent sur Instagram. Les publications n'apparaissent sur la page que lorsque vous appuyez sur « Afficher les photos » ; d'ici là, la page ne charge rien depuis Instagram.",
      "Beaucoup d'établissements en bord de mer ferment pour l'hiver. Nous l'indiquons sur chaque page, avec la date de notre dernière vérification.",
    ],
  },
  ui: {
    factsH: "En bref",
    since: "Depuis",
    cuisine: "Cuisine",
    season: "Ouverture",
    address: "Adresse",
    map: "Ouvrir dans Google Maps",
    website: "Site web",
    phone: "Téléphone",
    checked: (d: S) => `Vérifié le ${d}. Les horaires changent : consultez l'Instagram du restaurant avant d'y aller.`,
    /** the same, for a place without Instagram */
    checkedNoIg: (d: S) => `Vérifié le ${d}. Les horaires changent : appelez le restaurant avant d'y aller.`,
    photosH: (n: S) => `${n} sur Instagram`,
    own: "Publication du restaurant",
    guest: "Publication d'un client",
    load: "Afficher les photos",
    frame: (by: S) => `Publication Instagram de @${by}`,
    faqH: (n: S) => `${n} : questions`,
    sourcesH: "Sources",
    sourcesNote: "Nous n'avons pas mangé ici nous-mêmes. Cette page est rédigée à partir des sources ci-dessous, avec nos propres mots.",
    kind: { own: "Instagram du restaurant", site: "site du restaurant", instagram: "publication Instagram d'un client", review: "critique de restaurant", guide: "guide des restaurants", listing: "fiche d'annuaire" } as Record<S, S>,
    weatherLink: (n: S) => `Météo à ${n} mois par mois`,
    rentLink: (n: S) => `Location de voiture à ${n}`,
    allYear: "Ouvert toute l'année",
    seasonal: "Fermé en hiver",
  },
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Publications Instagram</h2>
<p>Rien n'est chargé depuis Instagram tant que vous n'appuyez pas sur « Afficher les photos ». Les publications sont alors chargées depuis les serveurs d'Instagram dans des cadres : Instagram (Meta Platforms) voit votre adresse IP et peut enregistrer des cookies dans votre navigateur selon sa propre politique de confidentialité. Les liens vers Instagram ouvrent la publication sur le site d'Instagram.</p>`,
} satisfies FoodDict;
