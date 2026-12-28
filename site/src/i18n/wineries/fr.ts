// Wineries, French. Same keys and signatures as en.ts.
// A winery is « domaine » (« domaine viticole » where it must be explicit), a cellar « cave », a tasting « dégustation ».
// Nouns after a count agree with it through sg() (as in ../spa/fr.ts). Winery, village and grape names, Instagram
// handles and street names stay in Latin script. Typography: a narrow no-break space (U+202F) before : ; ? ! and %,
// inside « », before € and as the thousands separator, as in ../fr.ts.
import type { WineriesDict, QA, S } from "./en";

const sg = (s: S) => Number(s.replace(/\D/g, "")) < 2;

export const wineriesFr = {
  nav: "Domaines viticoles",
  /** /wineries/: wine areas, every winery in one table, how the pages are made, general questions */
  index: {
    h1: "Domaines viticoles à Chypre",
    seoTitle: "Domaines viticoles à Chypre : dégustations et visites",
    desc: "Les domaines viticoles de Chypre ouverts au public, région par région : dégustations, visites, réservation, horaires et prix datés, cépages locaux et accès.",
    lead: "Une page par domaine qui ouvre ses portes aux visiteurs, classées par région viticole : les villages du vin au-dessus de Limassol, les collines de la Pitsilia dans le Troodos, les hauteurs de Paphos et les collines de Larnaca. Ce que comprend une visite, s'il faut réserver, les horaires et les prix des dégustations tels qu'ils sont publiés, et les cépages locaux de chaque domaine.",
    areasH: "Régions viticoles",
    listH: "Domaines",
    count: (n: S) => `Domaines : ${n}`,
    tableH: "Tous les domaines comparés",
    /** n: number of wineries in the table */
    tableNote: (n: S) => `${n} ${sg(n) ? "domaine" : "domaines"}. Prix : le niveau d'une dégustation standard, quand le domaine le publie (€ moins de 10 €, €€ de 10 à 25 €, €€€ plus de 25 €). Touchez un domaine pour ouvrir sa page.`,
    cols: { winery: "Domaine", village: "Village", visits: "Visites", booking: "Réservation", price: "Dégustation", season: "Ouverture" },
    howH: "Comment ces pages sont faites",
    how: [
      "Nous ne sommes pas allés dans ces domaines au nom du portail, et nous ne notons pas leurs vins. Chaque page rassemble ce que le domaine publie sur lui-même, les routes des vins officielles, les annuaires et la presse spécialisée, et toutes les sources sont listées en bas de page.",
      "Les horaires et les prix changent, et beaucoup de petits domaines ne reçoivent que sur rendez-vous. Chaque horaire et chaque prix sur ces pages porte la date de sa source ; appelez le domaine ou écrivez-lui avant de prendre la route.",
      "Le bouton Google Maps ouvre l'emplacement du domaine lui-même quand une carte ou le domaine le donne, et sinon une recherche par nom et par village.",
      "Les photos restent sur Instagram. Les publications n'apparaissent sur la page que lorsque vous appuyez sur « Voir les posts Instagram » ; d'ici là, la page ne charge rien depuis Instagram.",
    ],
    faqH: "Domaines viticoles à Chypre : questions",
    faq: [
      { q: "Faut-il réserver la visite d'un domaine ?", a: "Beaucoup de domaines chypriotes sont de petites entreprises familiales : certains ont des horaires fixes pour les dégustations, d'autres ne reçoivent que sur rendez-vous. Le tableau indique ce que dit chaque domaine ; écrivez ou appelez avant de venir, surtout en groupe, le week-end et les jours fériés." },
      { q: "Quels sont les cépages locaux de Chypre ?", a: "Le Xynisteri est le principal cépage blanc de l'île et le Mavro son rouge traditionnel. Le Maratheftiko, le Giannoudi, le Promara et le Spourtiko sont d'autres cépages indigènes que de petits domaines ont remis à l'honneur ; chaque page de domaine liste les cépages cités par ses sources." },
      { q: "Qu'est-ce que la Commandaria ?", a: "La Commandaria est un vin doux élaboré à partir de raisins Xynisteri et Mavro séchés au soleil, dans un groupe protégé de villages des versants sud du Troodos, au nord de Limassol. On la présente souvent comme l'un des plus anciens vins portant un nom qui soient encore produits." },
      { q: "Que sont les routes des vins de Chypre ?", a: "Le Vice-ministère du Tourisme a balisé plusieurs routes des vins à travers les villages viticoles, avec des panneaux et la liste des domaines situés sur chacune. Les régions de cette page suivent le même vignoble." },
      { q: "Peut-on conduire après une dégustation ?", a: "Organisez la journée pour que le conducteur ne boive pas : désignez un conducteur, ou réservez un taxi ou une excursion pour une journée de dégustations. Les routes de montagne vers les villages viticoles sont étroites et sinueuses." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of wineries */
    d: (n: S) => `${n} ${sg(n) ? "domaine ouvert" : "domaines ouverts"} aux visiteurs : dégustations, visites, réservation et cépages locaux.`,
    k: "Domaines viticoles",
    h: "Dégustations dans les villages du vin",
    s: (n: S) => (sg(n) ? "domaine avec sa propre page" : "domaines avec leur propre page"),
    p: (v: { n: S; areas: S }) => `${v.n} ${sg(v.n) ? "domaine ouvert" : "domaines ouverts"} aux visiteurs dans ${v.areas} ${sg(v.areas) ? "région viticole" : "régions viticoles"} : ce que comprend une dégustation ou une visite, s'il faut réserver, les horaires et les prix avec leur date, et les cépages indigènes cultivés.`,
    cta: "Tous les domaines",
    alt: "Rangées de jeunes vignes au pied d'une colline verdoyante, au domaine Zenon à Chypre",
  },
  ui: {
    factsH: "En bref",
    since: "Depuis",
    village: "Village",
    address: "Adresse",
    visits: "Visites",
    booking: "Réservation",
    hours: "Horaires",
    price: "Dégustation",
    season: "Ouverture",
    grapes: "Cépages",
    map: "Ouvrir dans Google Maps",
    website: "Site web",
    phone: "Téléphone",
    checked: (d: S) => `Vérifié le ${d}. Les horaires et les prix changent : consultez le site ou l'Instagram du domaine, ou appelez-le, avant d'y aller.`,
    checkedNoIg: (d: S) => `Vérifié le ${d}. Les horaires et les prix changent : appelez le domaine avant d'y aller.`,
    photosH: (n: S) => `${n} sur Instagram`,
    own: "Publication du domaine",
    guest: "Publication d'un visiteur",
    load: "Voir les posts Instagram",
    frame: (by: S) => `Publication Instagram de @${by}`,
    faqH: (n: S) => `${n} : questions`,
    sourcesH: "Sources",
    sourcesNote: "Nous n'y sommes pas allés nous-mêmes. Cette page est rédigée à partir des sources ci-dessous, avec nos propres mots.",
    kindSrc: {
      own: "site ou pages du domaine", official: "source officielle", map: "carte", site: "site web", instagram: "publication Instagram",
      review: "avis", guide: "guide de voyage", listing: "fiche d'annuaire", news: "article de presse",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    visit: { tastings: "Dégustations", tours: "Visites guidées", shop: "Boutique", food: "Restauration", events: "Événements", stay: "Chambres" } as Record<S, S>,
    bookings: { required: "Obligatoire", advised: "Conseillée", "walk-in": "Sans rendez-vous", unknown: "Se renseigner" } as Record<S, S>,
    /** chip on a card for the booking rule ("unknown" shows no chip) */
    bookingChip: { required: "Réservation obligatoire", advised: "Réservation conseillée", "walk-in": "Sans rendez-vous" } as Record<S, S>,
    allYear: "Ouvert toute l'année",
    seasonal: "Fermé en hiver",
    weatherLink: (n: S) => `Météo à ${n} mois par mois`,
    rentLink: (n: S) => `Location de voiture à ${n}`,
    foodLink: (n: S) => `Restaurants à ${n}`,
  },
} satisfies WineriesDict;
