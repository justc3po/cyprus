// Beaches, French. Same keys and signatures as en.ts.
// Terms: "Blue Flag" is « Pavillon bleu », lifeguards are « sauveteurs » (the label is « Surveillance »), sunbeds are
// « transats », an organised beach is « aménagée », an area of coast is « secteur ». Nouns after a count agree with it
// through sg() (as in ../spa/fr.ts). Beach names, place names, Instagram handles and organisation names (FEE, CYMEPA)
// stay in Latin script. Typography: a narrow no-break space (U+202F) before : ; ? ! and inside « », as in ../fr.ts.
import type { BeachesDict, QA, S } from "./en";

const sg = (s: S) => Number(s.replace(/\D/g, "")) < 2;

export const beachesFr = {
  nav: "Plages",
  /** /beaches/: areas, every beach in one table, how the pages are made, general questions */
  index: {
    h1: "Plages de Chypre",
    seoTitle: "Plages de Chypre : sable, Pavillon bleu, sauveteurs",
    desc: "Les plages de Chypre secteur par secteur : sable ou galets, dernière année du Pavillon bleu, sauveteurs, transats et douches, et le point exact sur Google Maps.",
    lead: "Une page par plage, classées par portion de côte : plages urbaines aménagées avec transats et sauveteurs, et criques sauvages que l'on rejoint à pied. Sable ou galets, la façon dont l'eau devient profonde, la dernière année du Pavillon bleu, ce que l'on trouve sur la plage et comment y aller.",
    areasH: "Secteurs",
    listH: "Plages",
    count: (n: S) => `Plages : ${n}`,
    tableH: "Toutes les plages comparées",
    /** n: number of beaches in the table */
    tableNote: (n: S) => `${n} ${sg(n) ? "plage" : "plages"}. Pavillon bleu : la dernière année où la plage figure sur la liste. Surveillance : ce que disent les sources pour la saison d'été. Appuyez sur une plage pour ouvrir sa page.`,
    cols: { beach: "Plage", area: "Secteur", surface: "Sable ou galets", blueFlag: "Pavillon bleu", lifeguard: "Surveillance", goodFor: "Idéal pour" },
    howH: "Comment ces pages sont faites",
    how: [
      "Nous n'avons pas testé ces plages au nom du portail, et nous ne leur donnons pas de note. Chaque page rassemble la liste du Pavillon bleu, les pages officielles du tourisme, les cartes et ce qu'a écrit la presse, et toutes les sources sont listées en bas de page.",
      "Le Pavillon bleu et la surveillance changent d'une saison à l'autre. Chaque page indique l'année de la liste du Pavillon bleu et la date de ses sources ; le jour venu, ce sont les drapeaux sur la plage elle-même qui comptent.",
      "Le bouton Google Maps ouvre le milieu de la plage, tiré d'OpenStreetMap ou d'une source officielle, et non l'hôtel ou le parking le plus proche.",
      "Les photos restent sur Instagram. Les publications n'apparaissent sur la page que lorsque vous appuyez sur « Voir les posts Instagram » ; d'ici là, la page ne charge rien depuis Instagram.",
    ],
    faqH: "Plages de Chypre : questions",
    faq: [
      { q: "Qu'est-ce qu'une plage Pavillon bleu ?", a: "Le Pavillon bleu est un label décerné chaque année par la Foundation for Environmental Education (FEE) aux plages qui respectent ses critères de qualité de l'eau, de sécurité, de services et de gestion de l'environnement. À Chypre, le programme est géré par la CYMEPA, la Cyprus Marine Environment Protection Association. Le pavillon est attribué pour une saison à la fois, si bien qu'une plage peut sortir de la liste ; chaque page indique la dernière année où nous l'y avons trouvée." },
      { q: "Quand les sauveteurs sont-ils présents ?", a: "Sur les plages aménagées, les sauveteurs travaillent généralement en journée pendant la saison balnéaire, à peu près de mai à octobre. Les dates et les horaires varient d'une plage à l'autre et d'une année à l'autre : en arrivant, regardez le poste de secours et le drapeau de la plage. Les criques sauvages n'ont généralement aucun sauveteur." },
      { q: "Faut-il payer pour aller à la plage à Chypre ?", a: "Accéder à une plage et s'y baigner ne coûte rien. Sur les plages aménagées, on paie les transats et les parasols, en général à l'unité et pour la journée ; quand une source donne le prix, la page de la plage l'indique avec sa date." },
      { q: "Quelles plages conviennent aux jeunes enfants ?", a: "Cherchez dans le tableau les plages de sable marquées « Familles » : les sources y décrivent une eau peu profonde qui descend en pente douce, et la plupart sont surveillées en saison. Les criques rocheuses et les grottes marines conviennent mieux aux bons nageurs." },
      { q: "Quand la mer est-elle assez chaude pour se baigner ?", a: "La plupart des gens se baignent à Chypre de juin à novembre, quand la mer est la plus chaude ; la page du site consacrée à la température de la mer donne la moyenne de chaque mois sur des plages de toute l'île." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of beaches */
    d: (n: S) => `${n} ${sg(n) ? "plage" : "plages"} par secteur : sable ou galets, Pavillon bleu, sauveteurs et le point sur la carte.`,
    k: "Plages",
    h: "Sable, galets et criques",
    s: (n: S) => (sg(n) ? "plage avec sa propre page" : "plages avec leur propre page"),
    p: (v: { n: S; areas: S }) => `${v.n} ${sg(v.n) ? "plage" : "plages"} dans ${v.areas} ${sg(v.areas) ? "secteur" : "secteurs"}, des plages urbaines aménagées et surveillées aux criques sauvages : sable ou galets, dernière année du Pavillon bleu, ce que l'on trouve sur la plage et le point exact sur Google Maps.`,
    cta: "Toutes les plages",
    alt: "Eau turquoise, rangées de transats et îlot rocheux à Fig Tree Bay, à Protaras, vus d'en haut",
  },
  ui: {
    factsH: "En bref",
    place: "Où",
    surface: "Sable ou galets",
    blueFlag: "Pavillon bleu",
    /** y: the year of the latest Blue Flag list the beach is on */
    blueFlagYear: (y: S) => `Sur la liste ${y}`,
    noBlueFlag: "Absente des listes récentes",
    lifeguard: "Surveillance",
    facilities: "Sur la plage",
    goodFor: "Idéal pour",
    coords: "Coordonnées",
    map: "Ouvrir dans Google Maps",
    checked: (d: S) => `Vérifié le ${d}. Les drapeaux, la surveillance et le prix des transats changent chaque saison : regardez les drapeaux sur la plage en arrivant.`,
    photosH: (n: S) => `${n} sur Instagram`,
    own: "Publication de la plage",
    guest: "Publication d'un visiteur",
    load: "Voir les posts Instagram",
    frame: (by: S) => `Publication Instagram de @${by}`,
    faqH: (n: S) => `${n} : questions`,
    sourcesH: "Sources",
    sourcesNote: "Cette page est rédigée à partir des sources ci-dessous, avec nos propres mots.",
    kindSrc: {
      official: "source officielle", map: "carte", own: "pages de la plage", site: "site web", instagram: "publication Instagram",
      review: "avis", guide: "guide de voyage", listing: "fiche d'annuaire", news: "article de presse",
    } as Record<S, S>,
    surfaces: { sand: "Sable", pebble: "Galets", mixed: "Sable et galets", rocky: "Rochers" } as Record<S, S>,
    lifeguards: { summer: "En saison", none: "Aucune", unknown: "Aucune source ne le dit" } as Record<S, S>,
    /** chip on a card when lifeguards work in season */
    lifeguardChip: "Surveillée en saison",
    /** chip on a card: the latest Blue Flag year */
    blueFlagChip: (y: S) => `Pavillon bleu ${y}`,
    facility: {
      sunbeds: "Transats", umbrellas: "Parasols", showers: "Douches", toilets: "Toilettes", changing: "Cabines",
      parking: "Parking", bar: "Bar de plage", restaurant: "Restaurant", watersports: "Sports nautiques",
      accessible: "Accès en fauteuil roulant", seatrac: "Fauteuil de mise à l'eau Seatrac",
    } as Record<S, S>,
    good: {
      families: "Familles", swimming: "Baignade", snorkelling: "Snorkeling", quiet: "Calme", lively: "Bars de plage et musique",
      sunset: "Coucher de soleil", wild: "Sauvage, sans équipements",
    } as Record<S, S>,
    turtles: { label: "Tortues marines", how: "La mention « Tortues marines » revient aux plages où, selon le Département des pêches et la presse, les tortues pondent chaque année ou sont souvent vues dans l'eau. Gardez vos distances : les toucher ou les nourrir est interdit par la loi." },
    weatherLink: (n: S) => `Météo à ${n} mois par mois`,
    seaLink: "Température de la mer mois par mois",
    rentLink: (n: S) => `Location de voiture à ${n}`,
    foodLink: (n: S) => `Restaurants à ${n}`,
  },
} satisfies BeachesDict;
