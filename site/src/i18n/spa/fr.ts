// Spas, hammams, banyas and saunas, French. Same keys and signatures as en.ts.
// A banya is « banya » (the Russian bath); hammam, sauna and spa keep their usual French names; a venue is
// « établissement ». Nouns after a count agree with it through sg() (as in ../portal/fr.ts). Place and hotel names,
// Instagram handles and street names stay in Latin script. Typography: a narrow no-break space (U+202F) before : ; ? !
// and inside « », as in ../fr.ts.
import type { SpaDict, S } from "./en";

const sg = (s: S) => Number(s.replace(/\D/g, "")) < 2;

export const spaFr = {
  nav: "Spa et sauna",
  /** /spa/: towns and how the pages are made */
  index: {
    h1: "Spas, hammams et saunas à Chypre",
    seoTitle: "Spas, hammams, banyas et saunas à Chypre, par ville",
    desc: "Hammams, banyas russes, saunas et day spas à Chypre, ville par ville : ce qu'on y trouve, prix datés, réservation et mois d'ouverture.",
    lead: "Une page par établissement, classées par ville : hammams turcs et ottomans, banyas russes, complexes de saunas, day spas et spas d'hôtel ouverts aux clients extérieurs. Ce qu'on y trouve, le déroulement d'une visite, les prix tels qu'ils sont publiés et l'ouverture ou non en hiver.",
    townsH: "Villes",
    listH: "Établissements",
    count: (n: S) => `Établissements : ${n}`,
    howH: "Comment ces pages sont faites",
    how: [
      "Nous ne sommes pas allés dans ces établissements au nom du portail, et nous ne leur donnons pas de note. Chaque page rassemble ce que l'établissement publie sur lui-même, ce qu'ont publié ses clients et ce qu'a écrit la presse, et toutes les sources sont listées en bas de page.",
      "Les prix et les horaires changent. Chaque prix sur ces pages est accompagné de sa date et de sa source ; vérifiez auprès de l'établissement avant d'y aller, et réservez s'il le demande.",
      "Les photos restent sur Instagram. Les publications n'apparaissent sur la page que lorsque vous appuyez sur « Voir les posts Instagram » ; d'ici là, la page ne charge rien depuis Instagram.",
    ],
    tableH: "Tous les spas et saunas en un coup d’œil",
    tableNote: "Les prix tels que chaque lieu les a publiés, avec leur date. Vérifiez auprès du lieu avant d’y aller.",
    cols: { place: "Lieu", town: "Ville", type: "Type", price: "Prix", season: "Ouverture" },
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} ${sg(n) ? "établissement" : "établissements"} : hammams, banyas, saunas et spas, ville par ville`,
    k: "Spa et sauna",
    h: "Hammams, banyas et spas",
    s: (n: S) => (sg(n) ? "établissement avec sa propre page" : "établissements avec leur propre page"),
    p: (v: { n: S; towns: S }) => `${v.n} ${sg(v.n) ? "établissement" : "établissements"} dans ${v.towns} ${sg(v.towns) ? "ville" : "villes"} : hammams ottomans, banyas russes, complexes de saunas, day spas et spas d'hôtel ouverts aux clients extérieurs. Ce qu'on y trouve, les prix avec leur date et s'il faut réserver.`,
    cta: "Tous les spas et saunas",
    alt: "Coupoles et murs de pierre du hammam ottoman Hamam Omerye, dans la vieille ville de Nicosie",
    count: (n: S) => `spas : ${n}`,
  },
  ui: {
    factsH: "En bref",
    since: "Depuis",
    kind: "Type",
    hotel: "Hôtel",
    price: "Prix",
    season: "Ouverture",
    address: "Adresse",
    map: "Ouvrir dans Google Maps",
    website: "Site web",
    phone: "Téléphone",
    checked: (d: S) => `Vérifié le ${d}. Les prix et les horaires changent : consultez le site ou l'Instagram de l'établissement avant d'y aller.`,
    checkedNoIg: (d: S) => `Vérifié le ${d}. Les prix et les horaires changent : appelez l'établissement avant d'y aller.`,
    photosH: (n: S) => `${n} sur Instagram`,
    own: "Publication de l'établissement",
    guest: "Publication d'un client",
    load: "Voir les posts Instagram",
    frame: (by: S) => `Publication Instagram de @${by}`,
    faqH: (n: S) => `${n} : questions`,
    sourcesH: "Sources",
    sourcesNote: "Nous n'y sommes pas allés nous-mêmes. Cette page est rédigée à partir des sources ci-dessous, avec nos propres mots.",
    kindSrc: {
      own: "Instagram ou Facebook de l'établissement", site: "site de l'établissement", instagram: "publication Instagram d'un client", review: "avis",
      guide: "guide de voyage", listing: "fiche d'annuaire", news: "article de presse",
    } as Record<S, S>,
    kinds: { hammam: "Hammam", banya: "Banya", sauna: "Sauna", spa: "Spa" } as Record<S, S>,
    weatherLink: (n: S) => `Météo à ${n} mois par mois`,
    rentLink: (n: S) => `Location de voiture à ${n}`,
    foodLink: (n: S) => `Restaurants à ${n}`,
    allYear: "Ouvert toute l'année",
    seasonal: "Fermé en hiver",
  },
} satisfies SpaDict;
