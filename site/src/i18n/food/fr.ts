// Restaurants section, French. Same keys and signatures as en.ts.
import type { FoodDict, RestaurantText, S } from "./en";

export const foodFr = {
  nav: "Restaurants",
  /** /restaurants/: the section's front page (towns); `how` is also shown on every town hub */
  index: {
    h1: "Restaurants à Chypre",
    seoTitle: "Restaurants à Chypre : tavernes, meze et poisson par ville",
    desc: "Restaurants de Chypre ville par ville : Ayia Napa, Paphos, Limassol, Larnaca, Latchi, Nicosie, villages du Troodos. Plats commandés, hiver, photos Instagram.",
    lead: "Une page par restaurant, classées par ville : depuis quand il existe, ce qu'on y commande, s'il est ouvert en hiver, et des photos de son Instagram et de ses clients.",
    listH: "Restaurants",
    townsH: "Villes",
    count: (n: S) => `Restaurants : ${n}`,
    howH: "Comment ces pages sont faites",
    how: [
      "Nous n'avons pas mangé dans ces établissements au nom du portail, et nous ne leur donnons pas de note. Chaque page rassemble ce que le restaurant dit de lui-même, ce qu'ont publié ses clients et des blogueurs culinaires, ainsi que des critiques parues, et toutes les sources sont listées en bas de page.",
      "Les photos restent sur Instagram. Les publications n'apparaissent sur la page que lorsque vous appuyez sur « Voir les posts Instagram » ; d'ici là, la page ne charge rien depuis Instagram.",
      "Beaucoup d'établissements en bord de mer ferment pour l'hiver. Nous l'indiquons sur chaque page, avec la date de notre dernière vérification.",
    ],
  },
  pick: {
    label: "Choix de la rédaction",
    how: "La mention « Choix de la rédaction » revient à des adresses que nous avons retenues dans les sélections de blogueurs culinaires de Chypre, dans le palmarès de Check In Cyprus et dans des listes du même genre. C'est notre choix, pas une note, et nous n'y avons pas mangé nous-mêmes. Elle revient aussi à chaque lieu dont la page réunit plus de trois vidéos.",
  },
  design: {
    label: "Intérieur design",
    how: "La mention « Intérieur design » revient aux restaurants dont la salle est l'œuvre d'un architecte ou d'un designer dont on connaît le nom, et a été distinguée par des gens du métier. Elle ne dit rien de la cuisine.",
    by: "Architecture d'intérieur",
  },
  dessert: {
    label: "Meilleurs desserts",
    how: "La mention « Meilleurs desserts » revient aux adresses que les blogueurs culinaires de Chypre distinguent dans leurs sélections pour leurs desserts. C'est notre choix, pas une note, et nous ne les avons pas goûtés nous-mêmes.",
  },
  kindsH: "Cuisine",
  kinds: { cypriot: "Chypriote traditionnelle", fish: "Poisson et fruits de mer", breakfast: "Petit-déjeuner et brunch", modern: "Cuisine moderne", meat: "Viandes et grillades", italian: "Italienne", asian: "Asiatique", world: "Cuisines du monde", bar: "Bars" },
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
    load: "Voir les posts Instagram",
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
<p>Rien n'est chargé depuis Instagram tant que vous n'appuyez pas sur « Voir les posts Instagram ». Les publications sont alors chargées depuis les serveurs d'Instagram dans des cadres : Instagram (Meta Platforms) voit votre adresse IP et peut enregistrer des cookies dans votre navigateur selon sa propre politique de confidentialité. Les liens vers Instagram ouvrent la publication sur le site d'Instagram.</p>`,
} satisfies FoodDict;
