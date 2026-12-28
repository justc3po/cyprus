// Water parks, French. Same keys and signatures as en.ts.
// Terms: a water park is « parc aquatique », a park on the sea « parc en mer », a slide « toboggan », a lazy river
// « rivière lente », a wave pool « piscine à vagues », a splash park « aire de jeux d'eau », a hotel day pass « day pass »
// (invariable). Nouns after a count agree with it through sg() (as in ../wineries/fr.ts). Park, slide and hotel names,
// street names and Instagram handles stay in Latin script. Typography: a narrow no-break space (U+202F) before : ; ? !
// and %, inside « », before € and as the thousands separator, as in ../fr.ts.
import type { ParksDict, QA, S } from "./en";

const sg = (s: S) => Number(s.replace(/\D/g, "")) < 2;

export const parksFr = {
  nav: "Parcs aquatiques",
  /** /water-parks/: the parks, the sea parks, hotels with slides, one table, general questions */
  index: {
    h1: "Parcs aquatiques à Chypre",
    seoTitle: "Parcs aquatiques à Chypre : prix, toboggans et saison",
    desc: "Les parcs aquatiques de Chypre comparés : WaterWorld, Fasouri Watermania, Aphrodite, parcs flottants et hôtels à toboggans. Prix, tailles minimales, saison.",
    lead: "Chypre compte trois grands parcs aquatiques, près d'Ayia Napa, de Limassol et de Paphos, ainsi que des parcs flottants en mer et des hôtels qui ouvrent leurs toboggans aux visiteurs à la journée. Les voici côte à côte : prix des billets avec leur date, tailles minimales, mois d'ouverture et ce qui est prévu pour les jeunes enfants.",
    groups: { park: "Grands parcs aquatiques", sea: "Parcs en mer", hotel: "Hôtels avec toboggans" },
    hotelP: "Ces hôtels vendent un day pass aux personnes qui n'y séjournent pas. Le prix est celui du day pass complet, et ce qu'il comprend varie d'un hôtel à l'autre.",
    tableH: "Tous les parcs aquatiques comparés",
    /** n: number of rows in the table */
    tableNote: (n: S) => `${n} ${sg(n) ? "lieu" : "lieux"}. Les prix sont ceux d'un billet à la journée ou d'un day pass d'hôtel, avec l'année dont ils datent ; un tiret signifie que nous n'avons trouvé aucun prix. Appuyez sur un nom pour ouvrir sa page.`,
    cols: { park: "Parc ou hôtel", place: "Où", kind: "Type", adult: "Adulte", child: "Enfant", extras: "Sur place", season: "Saison" },
    /** a price for less than a day; p: the price */
    halfHour: (p: S) => `${p} la demi-heure`,
    howH: "Comment ces pages sont faites",
    how: [
      "Nous ne sommes pas allés dans ces parcs au nom du portail, et nous ne leur donnons pas de note. Chaque page rassemble ce que le parc publie sur lui-même, la presse et des avis de visiteurs datés, et toutes les sources sont listées en bas de page.",
      "Les prix des hôtels viennent de nos propres appels aux hôtels en décembre 2026. Ceux des parcs sont les derniers que les parcs ont publiés ; la plupart en fixeront de nouveaux pour la saison 2027.",
      "Chaque parc compte ses toboggans à sa manière, souvent en y ajoutant les piscines : nous donnons donc ces chiffres comme les affirmations du parc lui-même.",
      "Les photos restent sur Instagram. Les publications n'apparaissent sur la page que lorsque vous appuyez sur « Voir les posts Instagram » ; d'ici là, la page ne charge rien depuis Instagram.",
    ],
    faqH: "Parcs aquatiques à Chypre : questions",
    faq: [
      { q: "Combien coûte un parc aquatique à Chypre ?", a: "À l'été 2026, le billet adulte coûtait 50 € au WaterWorld d'Ayia Napa (47 € en ligne) et 36 € à l'Aphrodite Waterpark de Paphos, où les enfants de 3 à 11 ans payaient 20 €. Fasouri Watermania, à Limassol, ne publiait pas de prix à la journée. Les day pass d'hôtels avec toboggans commencent à 20 € par adulte, au King Evelthon." },
      { q: "Quand les parcs aquatiques sont-ils ouverts ?", a: "Pendant la moitié chaude de l'année. En 2026, Aphrodite a ouvert fin mars, WaterWorld le 2 avril et Fasouri le 8 mai ; Fasouri a fermé le 11 octobre et les deux autres fin octobre. Aucun des trois ne fonctionne en hiver." },
      { q: "Quel parc aquatique choisir avec de jeunes enfants ?", a: "Les trois grands parcs ont tous un espace enfants à part, avec des bassins peu profonds et de petits toboggans, et l'entrée est gratuite pour les moins de 3 ans au WaterWorld et à Aphrodite. La plupart des grands toboggans demandent une taille d'environ 1,20 m : pour les tout-petits, un hôtel avec une aire de jeux d'eau peut donc suffire." },
      { q: "Y a-t-il une taille minimale pour les toboggans ?", a: "Oui, pour la plupart des grands : en général 1,20 m, et 1,40 m pour les plus raides du WaterWorld. Certains ont aussi des limites de poids ou d'âge. La page de chaque parc indique celles que nous avons trouvées." },
      { q: "Peut-on utiliser les toboggans d'un hôtel sans y séjourner ?", a: "Dans certains hôtels, oui, avec un day pass. King Evelthon et Leonardo Laura Beach & Splash, près de Paphos, ont leur propre parc aquatique, et plusieurs hôtels de Limassol ont une piscine avec un ou deux toboggans." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of places in the table */
    d: (n: S) => `${n} ${sg(n) ? "lieu" : "lieux"} avec toboggans : grands parcs, parcs en mer et hôtels, avec les prix et la saison.`,
    k: "Parcs aquatiques",
    h: "Toboggans, vagues et rivières lentes",
    s: (n: S) => (sg(n) ? "lieu avec toboggans ou jeux d'eau" : "lieux avec toboggans ou jeux d'eau"),
    p: (v: { n: S; hotels: S }) => `Trois grands parcs aquatiques, des parcs flottants en mer et ${v.hotels} ${sg(v.hotels) ? "hôtel qui ouvre ses toboggans ou son aire de jeux d'eau" : "hôtels qui ouvrent leurs toboggans ou leur aire de jeux d'eau"} aux visiteurs à la journée : prix des billets avec leur date, tailles minimales et mois d'ouverture.`,
    cta: "Tous les parcs aquatiques",
    alt: "Piscine à vagues et toboggans du WaterWorld à Ayia Napa",
  },
  ui: {
    factsH: "En bref",
    since: "Depuis",
    place: "Où",
    address: "Adresse",
    kind: "Type",
    tickets: "Billets",
    hours: "Horaires",
    season: "Saison",
    extras: "Sur place",
    map: "Ouvrir dans Google Maps",
    website: "Site web",
    phone: "Téléphone",
    checked: (d: S) => `Vérifié le ${d}. Les prix et les horaires changent chaque saison : consultez le site du parc ou appelez avant d'y aller.`,
    photosH: (n: S) => `${n} sur Instagram`,
    own: "Publication du parc",
    guest: "Publication d'un visiteur",
    load: "Voir les posts Instagram",
    frame: (by: S) => `Publication Instagram de @${by}`,
    faqH: (n: S) => `${n} : questions`,
    sourcesH: "Sources",
    sourcesNote: "Nous n'y sommes pas allés nous-mêmes. Cette page est rédigée à partir des sources ci-dessous, avec nos propres mots.",
    kindSrc: {
      own: "site ou pages du parc", official: "source officielle", map: "carte", site: "site web", instagram: "publication Instagram",
      review: "avis", guide: "guide de voyage", listing: "fiche d'annuaire", news: "article de presse",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    kinds: { park: "Parc aquatique", "sea-park": "Parc en mer", hotel: "Hôtel" } as Record<S, S>,
    feature: {
      slides: "Toboggans", "wave-pool": "Piscine à vagues", "lazy-river": "Rivière lente", "kids-area": "Espace enfants", food: "Restauration",
      lockers: "Casiers", sunbeds: "Transats", parking: "Parking", transfer: "Navette depuis les hôtels",
    } as Record<S, S>,
    /** chips with prices; p: the price ("€36") */
    adultChip: (p: S) => `Adulte ${p}`,
    childChip: (p: S) => `Enfant ${p}`,
    allYear: "Ouvert toute l'année",
    seasonal: "Fermé en hiver",
    /** chip on a hotel's card; p: the adult price of its day pass */
    dayPass: (p: S) => `Day pass ${p}`,
    moreH: "Autres parcs aquatiques à Chypre",
    weatherLink: (n: S) => `Météo à ${n} mois par mois`,
    rentLink: (n: S) => `Location de voiture à ${n}`,
    beachLink: (n: S) => `La plage : ${n}`,
  },
} satisfies ParksDict;
