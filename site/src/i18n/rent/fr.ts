// Car rental section, French. Same keys and signatures as ./en.ts. Tone and terms follow ../fr.ts: "vous", "à Chypre",
// "Nicosie", "Famagouste", "le massif du Troodos". SEO terms: "location de voiture" for the service, "loueur" for the
// company, "caution" for the deposit, "prise en charge" / "restitution" for pickup and return. Prices as "dès 12,59 €".
// `place` in the ui functions can be a town ("Larnaca"), the country ("Chypre") or an airport ("Aéroport de Larnaca"),
// so `at()` picks the form: "à Larnaca", "à Chypre", "à l'aéroport de Larnaca". Place names are never declined;
// `de()` only elides before a vowel ("près d'Ayia Napa").
// Typography: a narrow no-break space (U+202F) before : ; ? ! % € and inside « », as in ../fr.ts.
import type { RentDict, St, S, QA, Mt, Dp } from "./en";

const MN = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
const LC = MN.map((x) => x.toLowerCase());
const inM = (m: number) => `en ${LC[m]}`;
const at = (p: S) => (p.startsWith("Aéroport ") ? `à l'a${p.slice(1)}` : `à ${p}`);
const de = (p: S) => (/^[aeiouyéèêâ]/i.test(p) ? `d'${p}` : `de ${p}`);

export const rentFr = {
  nav: "Location de voiture",
  look: {
    navHub: "Louer une voiture",
    short: { "no-deposit": "Sans caution", "no-credit-card": "Sans carte de crédit", automatic: "Automatique" } as Record<string, S>,
    k: { towns: "Villes", steps: "Comment ça marche", numbers: "En chiffres", prices: "Prix", month: "Par mois", supply: "Disponibilité", terms: "Conditions", docs: "Documents", weather: "Météo", faq: "Questions", rules: "Règles" },
    carsMonthH: (place: S) => `Combien de voitures sont disponibles ${at(place)} chaque mois`,
    carsMonthNote: "Voitures dans la recherche pour une location de 7 jours commençant le 15 de chaque mois. Moins de voitures loin à l'avance signifie que les loueurs n'ont pas encore ouvert ces dates.",
    about: "Un guide de Chypre : la météo par ville et par mois, et la location de voiture aux prix actuels des loueurs locaux via Localrent.",
  },
  crumb: "Location de voiture",
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Recherche de location de voiture</h2>
<p>Les pages de location de voiture intègrent le moteur de recherche de <a href="https://www.localrent.com/" rel="noopener">Localrent</a>, chargé depuis les serveurs de Localrent. Lorsque vous l'utilisez, Localrent voit votre adresse IP et peut enregistrer des données dans votre navigateur ; les réservations sont conclues avec Localrent selon ses propres conditions et sa propre politique de confidentialité. Les autres pages de ce site ne le chargent pas. Les photos des voitures sur ces pages sont elles aussi chargées depuis Localrent.</p>`,

  /* ---------- shared blocks ---------- */
  ui: {
    /** H1 of a town page */
    cityH1: (n: S) => `Location de voiture à ${n}`,
    widgetH: "Rechercher et réserver",
    widgetNote: "Prix et disponibilités en temps réel sur Localrent, qui réunit des loueurs locaux chypriotes. Vous payez 15–20 % en ligne pour réserver, et le reste à la prise en charge.",
    fleetH: (place: S) => `Les voitures les moins chères ${at(place)}`,
    fleetNote: (date: S, days: number) => `Exemples tirés d'une recherche sur ${days} jours à partir du ${date}. La recherche ci-dessus affiche toujours les prix du jour.`,
    perDay: "par jour", from: "dès",
    seats: (n: number) => `${n} places`, auto: "Automatique", manual: "Manuelle",
    deposit: (v: S) => `Caution ${v} €`, noDeposit: "Sans caution", noCard: "Sans carte de crédit", freeCancel: "Annulation gratuite", delivery: "Livraison gratuite",
    toSearch: "Choisir les dates",
    statsH: (place: S) => `La location de voiture ${at(place)} en chiffres`,
    stats: { cars: "voitures dans la recherche", from: "prix minimum par jour", noDeposit: "sans caution", noCard: "sans carte de crédit", automatic: "automatiques", freeCancel: "annulation gratuite" },
    classesH: "Prix par catégorie de voiture",
    classes: { compact: "Économique", family: "Standard", suv: "SUV", premium: "Premium", minivan: "Monospace", cabriolet: "Cabriolet" },
    classCols: ["Catégorie", "Voitures", "Dès, € par jour"],
    classCap: (place: S) => `${place} : nombre de voitures de location et prix minimum par jour selon la catégorie`,
    monthsH: (place: S) => `Prix de la location de voiture ${at(place)} par mois`,
    monthsNote: "Prix minimum par jour et nombre de voitures pour une location de 7 jours commençant le 15 de chaque mois. Un tiret signifie que trop peu de loueurs ont publié leurs prix aussi longtemps à l'avance.",
    monthCols: ["Mois", "Voitures", "Dès, € par jour"],
    monthCap: (place: S) => `${place} : prix minimum de la location de voiture par jour et nombre de voitures, mois par mois`,
    weatherH: (place: S) => `Météo à ${place}`,
    weatherLink: (place: S) => `Météo à ${place} mois par mois`,
    bestLink: "Quand partir à Chypre",
    citiesH: "Location de voiture par ville",
    airportsH: "Aéroports",
    moreH: "Recherches populaires",
    guidesH: "Avant de prendre le volant",
    termsH: "Conditions de location à Chypre",
    docsH: "Ce qu'il vous faut à la prise en charge",
    stepsH: "Comment se passe la réservation",
    rulesH: "Conduire à Chypre : l'essentiel",
    faqTitle: (place: S) => `Location de voiture ${at(place)} : questions fréquentes`,
    source: (date: S) => `Données sur les voitures : recherche Localrent du ${date}. Les prix changent chaque jour ; la recherche de cette page affiche les prix actuels.`,
    rentNear: (place: S) => `Location de voiture près ${de(place)}`,
    rentFrom: (town: S, from: S) => `${town} : voitures dès ${from} € par jour`,
    /** The sample under every numbers block. `count` only for the whole island (largest single town search). */
    sample: (o: { date: S; pickup: S; days: number; offers: S; where: S; count?: S }) => `Recherche Localrent du ${o.date} pour une location de ${o.days} jours à partir du ${o.pickup} : ${o.offers} offres ${at(o.where)}. Les pourcentages se rapportent à ces offres.${o.count ? ` Le nombre de voitures est celui de la plus grande recherche par ville (${o.count}), car les mêmes voitures sont proposées dans plusieurs villes.` : ""}`,
    methodLink: "Comment ces chiffres sont calculés",
    dataLink: "Télécharger les chiffres (CSV)",
    compareH: "Les villes de Chypre comparées",
    compareNote: "Chaque ville fait l'objet d'une recherche distincte. Les loueurs livrent dans toute l'île, si bien qu'une même voiture peut apparaître dans plusieurs villes.",
    compareSort: { cars: "Trié par nombre de voitures.", noDeposit: "Trié par part de voitures sans caution.", noCard: "Trié par part de voitures sans carte de crédit.", automatic: "Trié par part de voitures automatiques." } as Record<string, S>,
    compareCols: ["Ville", "Voitures", "Dès, € par jour", "Typique, € par jour", "Caution, la moitié des voitures", "Sans caution", "Sans carte de crédit", "Automatique", "Annulation gratuite"],
    compareCap: (date: S) => `Location de voiture à Chypre par ville : voitures dans la recherche, prix minimum et prix typique (médian) par jour, montant de caution que la moitié des voitures ne dépassent pas, et part des voitures pour chaque condition. Recherche Localrent du ${date}.`,
    deepH: (place: S) => `Combien coûte vraiment une voiture de location ${at(place)}`,
    /** One paragraph an answer engine can quote. Leave out every clause whose value is null. */
    deep: (o: Dp) => [
      `La voiture la moins chère ${at(o.place)} coûte ${o.from} par jour, mais l'offre typique (médiane) coûte ${o.median} par jour${o.p25 && o.p75 ? `, et la moitié des offres coûtent entre ${o.p25} et ${o.p75}` : ""}.`,
      o.under30 && `${o.under30} des offres coûtent ${o.thirty} par jour ou moins.`,
      o.depositHalf && `La moitié des voitures demandent une caution de ${o.depositHalf} ou moins${o.noDeposit ? ` ; ${o.noDeposit} n'en demandent aucune` : ""}.`,
      o.yearHalf && `La moitié des voitures sont des modèles ${o.yearHalf} ou plus récents.`,
      o.automatic && o.manual && `Le prix typique d'une automatique est de ${o.automatic} par jour, celui d'une manuelle de ${o.manual}.`,
      o.august && `Pour une semaine à la mi-août, le prix typique est de ${o.august} par jour${o.ratio ? ` (×${o.ratio})` : ""}.`,
      o.full && `${o.full} des offres incluent une assurance tous risques dans le prix.`,
      o.other && o.otherName && (o.airport ? `En ville, ${at(o.otherName)}, le prix typique est de ${o.other}.` : `${at(o.otherName).replace(/^à/, "À")}, le prix typique est de ${o.other}.`),
    ].filter(Boolean).join(" "),
    deepCards: { median: "prix typique par jour", middle: "moitié centrale des offres", deposit: "caution, la moitié des voitures", year: "année, la moitié des voitures", august: "prix typique en août", manual: "manuelle, prix typique" },
    deepNote: "Typique = médian : la moitié des offres coûtent moins, l'autre moitié plus. Même recherche que ci-dessus.",
    atMost: (v: S) => `${v} ou moins`,
    orNewer: (y: S) => `${y} ou plus récente`,
  },
  /** Country-wide rental terms (Localrent terms for Cyprus). */
  terms: [
    "À Chypre, on roule à gauche ; les voitures de location ont le volant à droite.",
    "La durée minimale de location est de 24 heures ; toute journée entamée est facturée comme une journée complète.",
    "Carburant : la voiture se rend avec le même niveau de carburant qu'à la prise en charge.",
    "L'assurance standard ne couvre pas les roues, le dessous de caisse, le pare-brise ni l'intérieur du véhicule.",
    "En cas d'accident, appelez immédiatement le loueur et faites établir un rapport de police, faute de quoi l'assurance ne s'applique pas.",
    "Les voitures de location ne peuvent circuler que sur routes goudronnées. Les pistes en terre sont interdites, notamment sur la péninsule d'Akamas, dans les gorges d'Avakas, dans la baie de Lara, au Lagon Bleu, aux bains d'Adonis et sur les pistes du parc national du cap Greco.",
    "Il est interdit de passer en Chypre du Nord avec une voiture de location.",
    "Les amendes, le stationnement et le carburant sont à la charge du conducteur.",
  ],
  docs: [
    "Un permis de conduire national en cours de validité, rédigé en caractères latins et valable jusqu'à la fin de la location. Les copies et les permis numériques ne sont pas acceptés.",
    "Un permis de conduire international si votre permis n'est valable que dans le pays qui l'a délivré.",
    "Une carte de crédit physique au nom du conducteur principal, si la voiture réservée l'exige ; certains loueurs acceptent une carte de débit ou une caution en espèces, comme l'indique l'offre.",
    "L'âge minimum et l'ancienneté de permis requise sont fixés pour chaque voiture et figurent dans chaque offre.",
  ],
  steps: [
    "Choisissez vos dates et un lieu de prise en charge : l'aéroport, une agence de location ou la livraison à votre hôtel.",
    "Comparez les voitures selon le prix total, la caution, l'assurance et l'obligation ou non d'avoir une carte de crédit.",
    "Réservez en ligne en payant 15–20 % du prix ; le reste se règle au loueur à la prise en charge.",
    "Annulation gratuite jusqu'à 7 jours avant la prise en charge (30 jours pour les voitures de luxe et les cabriolets), ou jusqu'à 24 heures avant avec l'option d'annulation gratuite.",
  ],
  rules: [
    "Roulez à gauche. Les ronds-points se prennent dans le sens des aiguilles d'une montre, et les véhicules déjà engagés sont prioritaires.",
    "Limitations de vitesse : 100 km/h sur autoroute (minimum 65), 80 km/h sur les autres routes, 50 km/h en agglomération, sauf indication contraire. Les radars sont fréquents.",
    "La ceinture est obligatoire à l'avant comme à l'arrière ; les jeunes enfants doivent voyager dans un siège auto. Le téléphone au volant n'est autorisé qu'en mains libres.",
    "Les limites d'alcoolémie sont strictes et les contrôles routiers fréquents.",
    "Les panneaux sont en grec et en anglais. Les voitures de location portent des plaques d'immatriculation rouges.",
    "La nuit et le dimanche, de nombreuses stations-service fonctionnent avec des automates acceptant cartes et espèces.",
  ],

  /* ---------- pages ---------- */
  hub: {
    seoTitle: "Location de voiture à Chypre : prix par ville et par mois",
    h1: "Location de voiture à Chypre",
    desc: (o: St) => `Location de voiture à Chypre dès ${o.from} € par jour : ${o.count} voitures de loueurs locaux, aéroports de Larnaca et Paphos, sans caution, automatiques, prix par mois.`,
    lead: (o: St) => `${o.count} voitures de loueurs locaux partout à Chypre, dès ${o.from} € par jour. Prise en charge aux aéroports de Larnaca ou de Paphos, en agence ou avec livraison à votre hôtel.`,
    body: `
<h2>Pourquoi louer une voiture à Chypre</h2>
<p>Les bus relient les principales villes, mais les plages, les villages de montagne et les sites archéologiques sont bien plus faciles d'accès avec votre propre voiture. Les autoroutes relient Paphos, Limassol, Larnaca, Nicosie et Ayia Napa : tout le sud de l'île est ainsi à moins de deux heures de route, et le massif du Troodos à moins d'une heure de Limassol.</p>
<h2>Où prendre la voiture</h2>
<p>La plupart des voyageurs récupèrent leur voiture à l'aéroport : Larnaca (LCA) dessert l'est et Nicosie, Paphos (PFO) l'ouest. C'est à Larnaca que le choix de voitures est le plus large. Limassol, qui n'a pas d'aéroport, se trouve entre les deux : l'un comme l'autre fait l'affaire. Dans les stations balnéaires comme Ayia Napa, Protaras et Coral Bay, de nombreux loueurs livrent la voiture à votre hôtel.</p>
<h2>Ce qu'il faut vérifier avant de réserver</h2>
<p>Comparez le prix total plutôt que le tarif journalier, et regardez la caution, le niveau d'assurance et si le loueur exige une carte de crédit. Ici, les voitures ont le volant à droite : si vous n'avez pas l'habitude de rouler à gauche, une boîte automatique facilite beaucoup les premiers jours.</p>`,
    faq: (o: St) => [
      { q: "Combien coûte la location d'une voiture à Chypre ?", a: `Les voitures les moins chères commencent à environ ${o.from} € par jour pour une location d'une semaine.${o.low && o.high ? ` Les prix sont les plus bas ${inM(o.low.m)} (dès ${o.low.from} €) et les plus élevés ${inM(o.high.m)} (dès ${o.high.from} €).` : ""} Pour juillet et août, réservez tôt.` },
      { q: "Peut-on louer une voiture à Chypre sans carte de crédit ?", a: `Oui : ${o.noCard} des voitures de la recherche ne demandent pas de carte de crédit, et ${o.noDeposit} ne demandent aucune caution. L'offre indique comment la caution peut être réglée.` },
      { q: "De quel côté roule-t-on à Chypre ?", a: "À gauche, comme au Royaume-Uni, et les voitures de location ont le volant à droite. Si vous n'en avez pas l'habitude, choisissez une boîte automatique pour ne pas avoir à passer les vitesses de la main gauche." },
      { q: "Peut-on aller en Chypre du Nord avec une voiture de location ?", a: "Pas avec une voiture réservée via Localrent : les conditions de location n'autorisent pas le passage dans le nord. Vous pouvez traverser à pied à Nicosie ou louer une autre voiture dans le nord." },
      { q: "Que faut-il pour louer une voiture à Chypre ?", a: "Un permis de conduire valide en caractères latins, un permis international si votre permis n'est valable que dans votre pays, et la carte de paiement exigée par l'offre. Les conditions d'âge et d'ancienneté de permis sont indiquées pour chaque voiture." },
    ],
  },

  /** Town pages. Each body is unique: what the town is like to drive in and where to go from it. */
  city: {
    larnaca: {
      seoTitle: "Location de voiture à Larnaca : aéroport, ville, prix",
      desc: (o: St) => `Location de voiture à Larnaca dès ${o.from} € par jour : ${o.count} voitures, à l'aéroport ou en ville, sans caution, automatiques, prix par mois.`,
      lead: (o: St) => `Larnaca offre le plus grand choix de voitures de location de Chypre : ${o.count} voitures dès ${o.from} € par jour. La plupart se récupèrent à l'aéroport, à 5 km du centre-ville.`,
      body: `
<h2>Conduire à Larnaca et dans les environs</h2>
<p>Larnaca est une ville compacte où l'on circule facilement : l'aéroport se trouve à 5 km au sud-ouest du front de mer, et l'autoroute A3 passe au nord de la ville. Dans le centre, les rues proches de la promenade de Finikoudes et de l'église Saint-Lazare sont étroites et les places de stationnement se remplissent le soir : utilisez plutôt les parkings municipaux du front de mer.</p>
<h2>Où aller en voiture depuis Larnaca</h2>
<p>Ayia Napa et Protaras sont à environ 45 minutes à l'est par l'A3, Nicosie à environ 40 minutes au nord par l'A2, Limassol à environ 50 minutes à l'ouest. Plus près, sur la route de l'aéroport, le lac salé et Hala Sultan Tekke, où les flamants roses passent l'hiver de novembre à mars ; dans les collines, Lefkara, le village de la dentelle ; et au sud-ouest, les plages de Mazotos et de Kiti.</p>`,
      faq: (o: St) => [
        { q: "Combien coûte une location de voiture à Larnaca ?", a: `À partir d'environ ${o.from} € par jour pour une location d'une semaine ; notre recherche comptait ${o.count} voitures.${o.high ? ` Les prix culminent ${inM(o.high.m)} (dès ${o.high.from} € par jour).` : ""}` },
        { q: "Vaut-il mieux récupérer la voiture à l'aéroport de Larnaca ou en ville ?", a: "L'aéroport propose plus de voitures et vous évite un taxi jusqu'en ville ; de nombreux loueurs livrent aussi gratuitement aux hôtels de Larnaca. Comparez dans la recherche le prix total pour les deux lieux de prise en charge." },
        { q: "Combien de temps faut-il pour aller de Larnaca à Ayia Napa, Limassol ou Paphos ?", a: "Environ 45 minutes jusqu'à Ayia Napa, 40 minutes jusqu'à Nicosie, 50 minutes jusqu'à Limassol et environ 1 h 40 jusqu'à Paphos, le tout par autoroute." },
      ],
    },
    paphos: {
      seoTitle: "Location de voiture à Paphos : aéroport, Coral Bay, prix",
      desc: (o: St) => `Location de voiture à Paphos dès ${o.from} € par jour : ${o.count} voitures, à l'aéroport, en ville ou livrées à Coral Bay, sans caution, automatiques.`,
      lead: (o: St) => `${o.count} voitures de location à Paphos dès ${o.from} € par jour, à récupérer à l'aéroport de Paphos, à 15 km de la ville, ou livrées à votre hôtel à Kato Paphos, Coral Bay ou Peyia.`,
      body: `
<h2>Conduire à Paphos et dans les environs</h2>
<p>Paphos s'étire le long de la côte : le port et Kato Paphos, avec les mosaïques et les tombeaux des Rois, sont au bord de la mer, la vieille ville en haut de la colline, et les hôtels s'étendent vers le nord en direction de Coral Bay. Une voiture vous épargne bien des trajets en taxi. L'autoroute A6 commence à l'est de la ville et rejoint Limassol en 45 minutes environ.</p>
<h2>Où aller en voiture depuis Paphos</h2>
<p>Le rocher d'Aphrodite est à 25 km à l'est par l'ancienne route côtière, Coral Bay à 12 km au nord, Polis et Latchi à environ 45 minutes au nord par les collines. La péninsule d'Akamas, les gorges d'Avakas et la baie de Lara ne sont accessibles que par des pistes en terre, interdites aux voitures de location : garez-vous au bout de la route goudronnée ou partez en excursion en jeep. Les vignobles des collines de Paphos et le massif du Troodos sont à moins d'une heure.</p>`,
      faq: (o: St) => [
        { q: "Combien coûte une location de voiture à Paphos ?", a: `À partir d'environ ${o.from} € par jour pour une location d'une semaine, avec ${o.count} voitures dans notre recherche.${o.low ? ` Le mois le moins cher est ${LC[o.low.m]} (dès ${o.low.from} € par jour).` : ""}` },
        { q: "Peut-on aller sur la péninsule d'Akamas ou au Lagon Bleu en voiture de location ?", a: "Seulement jusqu'au bout de la route goudronnée. Les conditions de location interdisent les pistes en terre, notamment à Akamas, dans les gorges d'Avakas, dans la baie de Lara et au Lagon Bleu ; les dommages qui y surviennent ne sont pas assurés." },
        { q: "À quelle distance l'aéroport de Paphos se trouve-t-il de Paphos et de Coral Bay ?", a: "À environ 15 km de la ville de Paphos et à 25 km de Coral Bay : 20 à 30 minutes en voiture." },
      ],
    },
    limassol: {
      seoTitle: "Location de voiture à Limassol : prix, livraison, conseils",
      desc: (o: St) => `Location de voiture à Limassol dès ${o.from} € par jour : ${o.count} voitures livrées à votre hôtel ou en agence, entre les aéroports de Larnaca et Paphos.`,
      lead: (o: St) => `${o.count} voitures de location à Limassol dès ${o.from} € par jour. La ville n'a pas d'aéroport : la plupart des loueurs livrent donc la voiture à votre hôtel ou à la marina.`,
      body: `
<h2>Conduire à Limassol et dans les environs</h2>
<p>Limassol est la ville la plus animée de l'île, et la route du front de mer comme le centre sont encombrés aux heures de pointe. Les hôtels bordent la côte sur 15 km : une voiture est donc pratique pour rejoindre la vieille ville, le château et la marina. L'aéroport de Larnaca est à environ 50 minutes par l'A1 et l'A5, celui de Paphos à environ 45 minutes par l'A6.</p>
<h2>Où aller en voiture depuis Limassol</h2>
<p>Le site antique de Kourion et la plage en contrebas sont à 20 minutes à l'ouest, et le massif du Troodos à moins d'une heure au nord : Platres, Kakopetria et les églises peintes font une belle excursion à la journée, nettement plus fraîche en été. Les villages viticoles d'Omodos et la région de la Commandaria sont sur le chemin. Nicosie est à environ 50 minutes par l'A1.</p>`,
      faq: (o: St) => [
        { q: "Combien coûte une location de voiture à Limassol ?", a: `À partir d'environ ${o.from} € par jour pour une location d'une semaine ; notre recherche a trouvé ${o.count} voitures.` },
        { q: "Quel aéroport est le plus proche de Limassol, Larnaca ou Paphos ?", a: "Les deux se valent : environ 45 minutes jusqu'à Paphos et 50 minutes jusqu'à Larnaca. Larnaca a plus de vols et plus de voitures de location ; vous pouvez aussi vous faire livrer une voiture à votre hôtel de Limassol." },
        { q: "Peut-on monter dans le massif du Troodos depuis Limassol avec une petite voiture ?", a: "Oui. Les routes vers Platres, la place de Troodos et Kakopetria sont goudronnées et sinueuses ; n'importe quelle voiture convient, mais un moteur plus puissant aide dans les montées." },
      ],
    },
    "ayia-napa": {
      seoTitle: "Location de voiture à Ayia Napa : prix, livraison hôtel",
      desc: (o: St) => `Location de voiture à Ayia Napa dès ${o.from} € par jour : ${o.count} voitures livrées à votre hôtel ou à l'aéroport de Larnaca, à 45 minutes.`,
      lead: (o: St) => `${o.count} voitures de location à Ayia Napa dès ${o.from} € par jour, généralement livrées à votre hôtel. L'aéroport de Larnaca est à environ 45 minutes par l'A3.`,
      body: `
<h2>Conduire à Ayia Napa et dans les environs</h2>
<p>Ayia Napa est une petite ville, et le soir le centre, autour de la place du monastère, est envahi par les piétons : laissez la voiture à l'hôtel. Elle devient vraiment utile pour les plages : Nissi, Makronissos, Konnos et les criques en direction de Protaras s'égrènent le long de la côte.</p>
<h2>Où aller en voiture depuis Ayia Napa</h2>
<p>Le cap Greco est à 15 minutes à l'est, avec ses grottes marines et ses points de vue accessibles par des routes goudronnées ; ses pistes en terre sont interdites aux voitures de location. Protaras et Fig Tree Bay sont à 20 minutes, Larnaca à 45 minutes, Nicosie à environ une heure. Si vous prévoyez une soirée de sortie, n'oubliez pas que les contrôles d'alcoolémie sont fréquents.</p>`,
      faq: (o: St) => [
        { q: "Combien coûte une location de voiture à Ayia Napa ?", a: `À partir d'environ ${o.from} € par jour pour une location d'une semaine, avec ${o.count} voitures dans notre recherche. De nombreux loueurs livrent gratuitement aux hôtels d'Ayia Napa.` },
        { q: "Peut-on faire le tour du cap Greco en voiture de location ?", a: "Oui, sur les routes goudronnées qui mènent aux points de vue et aux grottes marines. Les pistes en terre du parc national du cap Greco sont interdites par les conditions de location." },
        { q: "Faut-il récupérer la voiture à l'aéroport de Larnaca ou se la faire livrer à Ayia Napa ?", a: "Si vous avez besoin de la voiture dès le premier jour, récupérez-la à l'aéroport, à 45 minutes. Si vous ne la voulez que pour quelques jours, la livraison à l'hôtel vous fait économiser le prix du transfert pour ces jours-là." },
      ],
    },
    protaras: {
      seoTitle: "Location de voiture à Protaras : prix, livraison hôtel",
      desc: (o: St) => `Location de voiture à Protaras dès ${o.from} € par jour : ${o.count} voitures livrées aux hôtels de Protaras et Paralimni ou à l'aéroport de Larnaca.`,
      lead: (o: St) => `${o.count} voitures de location à Protaras dès ${o.from} € par jour, livrées aux hôtels de Protaras, Pernera et Kapparis ou à récupérer à l'aéroport de Larnaca, à environ 50 minutes.`,
      body: `
<h2>Conduire à Protaras et dans les environs</h2>
<p>Protaras est une station balnéaire familiale et tranquille qui s'étire le long de la côte au nord du cap Greco, avec Paralimni juste à l'intérieur des terres. Hôtels et plages bordent une seule longue route : on circule donc facilement, et seul le stationnement près de Fig Tree Bay est difficile en été.</p>
<h2>Où aller en voiture depuis Protaras</h2>
<p>La baie de Konnos et les points de vue du cap Greco sont à 10 minutes au sud, Ayia Napa à 20 minutes. Au nord de Protaras, on aperçoit de l'autre côté de la ligne de démarcation le quartier clôturé de Varosha, à Famagouste ; une voiture louée dans le sud ne peut pas passer dans le nord, la visite se fait donc à pied ou en excursion. Larnaca est à environ 50 minutes et Nicosie à environ une heure.</p>`,
      faq: (o: St) => [
        { q: "Combien coûte une location de voiture à Protaras ?", a: `À partir d'environ ${o.from} € par jour pour une location d'une semaine ; notre recherche a trouvé ${o.count} voitures.` },
        { q: "Peut-on aller de Protaras à Famagouste en voiture ?", a: "Pas avec une voiture louée dans le sud via Localrent : les conditions de location n'autorisent pas le passage en Chypre du Nord." },
        { q: "Une voiture est-elle utile à Protaras ?", a: "Pour la plage devant votre hôtel, non. Pour le cap Greco, Ayia Napa, Larnaca ou la montagne, oui, et quelques jours de location avec livraison à l'hôtel suffisent souvent." },
      ],
    },
    nicosia: {
      seoTitle: "Location de voiture à Nicosie : prix, parking, conseils",
      desc: (o: St) => `Location de voiture à Nicosie dès ${o.from} € par jour : ${o.count} voitures en agence ou livrées, à 40 min de l'aéroport de Larnaca. Parking, vieille ville, excursions.`,
      lead: (o: St) => `${o.count} voitures de location à Nicosie dès ${o.from} € par jour. La capitale est à l'intérieur des terres, à 40 minutes de l'aéroport de Larnaca par l'A2.`,
      body: `
<h2>Conduire à Nicosie</h2>
<p>La vieille ville, à l'intérieur des remparts vénitiens, se découvre à pied : garez-vous dans l'un des parkings situés le long des remparts et continuez à pied. La rue Ledra mène au point de passage piéton vers la partie nord de la ville. Hors des remparts, Nicosie est une ville moderne et étendue, avec des rocades et une circulation dense aux heures de pointe. En été, c'est l'endroit le plus chaud de l'île : vérifiez que la climatisation fonctionne lorsque vous prenez la voiture.</p>
<h2>Où aller en voiture depuis Nicosie</h2>
<p>Toutes les autoroutes partent d'ici : Larnaca est à 40 minutes, Limassol à 50 minutes, Ayia Napa à environ une heure. Le massif du Troodos, avec Kakopetria et les églises peintes de la vallée de Solea, est à environ une heure à l'ouest, et le monastère de Machairas à environ 45 minutes au sud-ouest.</p>`,
      faq: (o: St) => [
        { q: "Combien coûte une location de voiture à Nicosie ?", a: `À partir d'environ ${o.from} € par jour pour une location d'une semaine, avec ${o.count} voitures dans notre recherche.` },
        { q: "Où se garer dans la vieille ville de Nicosie ?", a: "Dans les parkings situés le long des remparts vénitiens ; à l'intérieur, les rues sont étroites et beaucoup sont piétonnes." },
        { q: "Peut-on aller à Nicosie-Nord avec une voiture de location ?", a: "Non : les conditions de location de Localrent n'autorisent pas à emmener la voiture en Chypre du Nord. Traversez plutôt à pied par la rue Ledra." },
      ],
    },
  } as Record<string, { seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  airport: {
    "larnaca-airport": {
      name: "Aéroport de Larnaca",
      seoTitle: "Location de voiture à l'aéroport de Larnaca (LCA) : prix",
      desc: (o: St) => `Location de voiture à l'aéroport de Larnaca (LCA) dès ${o.from} € par jour : ${o.count} voitures de loueurs locaux, accueil aux arrivées, sans caution, automatiques.`,
      lead: (o: St) => `${o.count} voitures à l'aéroport international de Larnaca (LCA) dès ${o.from} € par jour. La plupart des loueurs locaux vous accueillent aux arrivées ou à leur agence, à côté des parkings du terminal.`,
      body: `
<h2>Récupérer la voiture à l'aéroport de Larnaca</h2>
<p>Larnaca est le principal aéroport de l'île, à 5 km de la ville. Les loueurs locaux vous attendent soit dans le hall des arrivées avec une pancarte à votre nom, soit à leur agence près des parkings du terminal ; le bon de réservation précise lequel des deux. Préparez votre permis, votre passeport et la carte de paiement indiquée dans l'offre, et relevez les rayures avec l'agent avant de partir.</p>
<h2>Au départ de l'aéroport</h2>
<p>La route de sortie rejoint l'autoroute A3 : Ayia Napa et Protaras sont à environ 45 à 50 minutes à l'est, Limassol à 50 minutes à l'ouest, Nicosie à 40 minutes au nord par l'A2, Paphos à environ 1 h 40. La ville de Larnaca est à 10 minutes.</p>`,
      faq: (o: St) => [
        { q: "Combien coûte une location de voiture à l'aéroport de Larnaca ?", a: `À partir d'environ ${o.from} € par jour pour une location d'une semaine ; ${o.count} voitures étaient disponibles à l'aéroport dans notre recherche.` },
        { q: "Où retrouver le loueur à l'aéroport de Larnaca ?", a: "Soit dans le hall des arrivées, où l'agent vous attend avec une pancarte à votre nom, soit à l'agence du loueur près des parkings du terminal. Le bon que vous recevez après la réservation précise lequel des deux et donne le numéro de téléphone." },
        { q: "Peut-on rendre la voiture à l'aéroport de Paphos ?", a: "Certains loueurs acceptent les locations en aller simple entre les deux aéroports, moyennant des frais ; indiquez un autre lieu de restitution dans la recherche pour voir quelles voitures le permettent." },
      ],
    },
    "paphos-airport": {
      name: "Aéroport de Paphos",
      seoTitle: "Location de voiture à l'aéroport de Paphos (PFO) : prix",
      desc: (o: St) => `Location de voiture à l'aéroport de Paphos (PFO) dès ${o.from} € par jour : ${o.count} voitures de loueurs locaux, remise aux arrivées, sans caution, automatiques.`,
      lead: (o: St) => `${o.count} voitures à l'aéroport international de Paphos (PFO) dès ${o.from} € par jour, à récupérer aux arrivées, à 15 km de la ville de Paphos.`,
      body: `
<h2>Récupérer la voiture à l'aéroport de Paphos</h2>
<p>L'aéroport de Paphos est petit : les agents des loueurs vous attendent dans le hall des arrivées ou à leurs comptoirs près de la sortie, comme l'indique le bon de réservation. Les arrivées tardives sont fréquentes avec les vols charters : indiquez votre numéro de vol lors de la réservation pour que l'agent vous attende en cas de retard.</p>
<h2>Au départ de l'aéroport</h2>
<p>Le centre de Paphos est à environ 20 minutes, Coral Bay et Peyia à 30 minutes, Polis et Latchi à environ une heure. Limassol est à 45 minutes à l'est par l'A6, Larnaca à environ 1 h 40, et le massif du Troodos à environ 1 h 15.</p>`,
      faq: (o: St) => [
        { q: "Combien coûte une location de voiture à l'aéroport de Paphos ?", a: `À partir d'environ ${o.from} € par jour pour une location d'une semaine ; ${o.count} voitures étaient disponibles à l'aéroport dans notre recherche.` },
        { q: "Que se passe-t-il si mon vol pour Paphos est retardé ?", a: "Indiquez votre numéro de vol dans la réservation. Les agents suivent les arrivées, et le bon comporte le numéro de téléphone du loueur si vous atterrissez très tard." },
        { q: "À quelle distance l'aéroport de Paphos se trouve-t-il de Coral Bay et de Polis ?", a: "Environ 30 minutes jusqu'à Coral Bay et une heure jusqu'à Polis et Latchi." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  landing: {
    "no-deposit": {
      name: "Location de voiture sans caution",
      seoTitle: "Location de voiture sans caution à Chypre : prix",
      desc: (o: St) => `Location de voiture sans caution à Chypre : ${o.noDeposit} des ${o.count} voitures n'en demandent aucune. Prix, points à vérifier et rôle de l'assurance.`,
      lead: (o: St) => `${o.noDeposit} des voitures de location à Chypre ne demandent aucune caution. La recherche ci-dessous n'affiche que ces voitures.`,
      body: `
<h2>Comment fonctionne la location sans caution</h2>
<p>D'ordinaire, le loueur bloque une caution sur votre carte à la prise en charge et la libère lorsque la voiture revient sans dommage. Avec une offre sans caution, rien n'est bloqué, ce qui est pratique si vous voyagez avec une carte de débit ou un plafond de carte bas. Le loueur couvre son risque par l'assurance incluse dans le prix : ces voitures sont donc en général un peu plus chères à la journée.</p>
<h2>Ce qu'il faut vérifier</h2>
<p>Lisez ce que couvre l'assurance : à Chypre, l'assurance standard exclut les roues, le dessous de caisse, le pare-brise et l'intérieur, et les pistes en terre sont totalement interdites. Rendez la voiture avec le même niveau de carburant, et prenez des photos à la prise en charge et à la restitution.</p>`,
      faq: (o: St) => [
        { q: "Peut-on louer une voiture sans caution à Chypre ?", a: `Oui : ${o.noDeposit} des ${o.count} voitures de notre recherche ne demandent aucune caution.` },
        { q: "Pourquoi certaines offres affichent-elles une caution nulle et d'autres non ?", a: "Les loueurs qui renoncent à la caution intègrent le risque dans l'assurance et dans le prix. Les autres demandent une caution bloquée sur une carte de crédit et libérée après la location." },
      ],
    },
    "no-credit-card": {
      name: "Location de voiture sans carte de crédit",
      seoTitle: "Location de voiture à Chypre sans carte de crédit",
      desc: (o: St) => `Louer une voiture à Chypre sans carte de crédit : ${o.noCard} des ${o.count} voitures acceptent une carte de débit ou une caution en espèces. Prix et documents.`,
      lead: (o: St) => `${o.noCard} des voitures de location à Chypre peuvent être récupérées sans carte de crédit. La recherche ci-dessous n'affiche que ces voitures.`,
      body: `
<h2>Louer sans carte de crédit</h2>
<p>Beaucoup de grandes chaînes internationales de location exigent une carte de crédit embossée au nom du conducteur principal. Les loueurs locaux chypriotes sont souvent plus souples : l'offre précise s'ils acceptent une carte de débit ou prennent la caution en espèces. Quel que soit le moyen, la carte ou l'argent liquide doit appartenir au conducteur principal, et la carte doit être physique.</p>
<h2>Ce qu'il faut apporter</h2>
<p>Votre permis de conduire en caractères latins, votre passeport ou votre carte d'identité, et la carte ou les espèces pour la caution indiquée dans l'offre. Si l'offre indique « sans caution », vous ne payez à la prise en charge que le reste du prix de la location.</p>`,
      faq: (o: St) => [
        { q: "Peut-on louer une voiture à Chypre avec une carte de débit ?", a: `Souvent, oui : ${o.noCard} des ${o.count} voitures de notre recherche ne demandent pas de carte de crédit. L'offre précise si une carte de débit ou une caution en espèces est acceptée.` },
        { q: "La carte doit-elle être à mon nom ?", a: "Oui, au nom du conducteur principal, et il doit s'agir d'une carte physique : les cartes dématérialisées sur téléphone ne sont pas acceptées." },
      ],
    },
    automatic: {
      name: "Location de voiture automatique",
      seoTitle: "Location de voiture automatique à Chypre : prix",
      desc: (o: St) => `Location de voiture automatique à Chypre : ${o.automatic} des ${o.count} voitures sont automatiques, de la citadine au SUV. Un vrai atout pour rouler à gauche.`,
      lead: (o: St) => `${o.automatic} des voitures de location à Chypre ont une boîte automatique. La recherche ci-dessous n'affiche que des voitures automatiques.`,
      body: `
<h2>Pourquoi une boîte automatique à Chypre</h2>
<p>À Chypre, on roule à gauche et les voitures de location ont le volant à droite. Si vous avez l'habitude de rouler à droite, une boîte automatique vous épargne le plus difficile, passer les vitesses de la main gauche, et vous laisse vous concentrer sur la conduite à gauche et sur les ronds-points, qui se prennent dans le sens des aiguilles d'une montre. Les routes de montagne du Troodos et les collines de Paphos imposent aussi de nombreux démarrages en côte.</p>
<h2>Conseils de réservation</h2>
<p>Les automatiques sont majoritaires à Chypre, mais les petits modèles les moins chers partent les premiers en été. Vérifiez la boîte de vitesses dans l'offre : la recherche ci-dessous n'affiche déjà que des automatiques.</p>`,
      faq: (o: St) => [
        { q: "Les voitures de location automatiques sont-elles courantes à Chypre ?", a: `Oui : ${o.automatic} des ${o.count} voitures de notre recherche sont automatiques.` },
        { q: "Est-ce difficile de rouler à gauche ?", a: "La première heure demande de la concentration, surtout aux ronds-points, qui se prennent dans le sens des aiguilles d'une montre. Une boîte automatique et un premier trajet court hors de la ville facilitent les choses." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  guide: {
    "driving-in-cyprus": {
      name: "Conduire à Chypre",
      seoTitle: "Conduire à Chypre : règles, routes et conseils",
      desc: "Conduire à Chypre : circulation à gauche, vitesses, ronds-points, parking, carburant, routes interdites aux voitures de location, que faire après un accident.",
      lead: "Une fois habitué à rouler à gauche, on conduit facilement à Chypre. Voici les règles, les routes et les conditions de location qui comptent.",
      body: `
<h2>Rouler à gauche</h2>
<p>À Chypre, on circule à gauche et les voitures ont le volant à droite. Les ronds-points se prennent dans le sens des aiguilles d'une montre ; les véhicules déjà engagés sont prioritaires. Sur autoroute, la voie de gauche est la voie de circulation et celle de droite sert à dépasser.</p>
<h2>Limitations de vitesse et contrôles</h2>
<p>Les limites sont de 100 km/h sur autoroute, avec un minimum de 65 km/h, de 80 km/h sur les autres routes et de 50 km/h en agglomération, sauf indication contraire. Les radars fixes et mobiles sont fréquents, tout comme les contrôles de police pour l'alcool, la ceinture et le téléphone.</p>
<h2>Les routes</h2>
<p>Des autoroutes relient Paphos, Limassol, Nicosie, Larnaca et Ayia Napa. Les routes de montagne du Troodos sont goudronnées, mais étroites et sinueuses. Les voitures de location ne peuvent circuler que sur routes goudronnées : la péninsule d'Akamas, les gorges d'Avakas, la baie de Lara, le Lagon Bleu, les bains d'Adonis et les pistes du parc du cap Greco leur sont interdits, et l'assurance n'y couvre pas les dommages.</p>
<h2>Stationnement et carburant</h2>
<p>Utilisez les parkings municipaux dans les centres-villes ; une ligne jaune le long du trottoir signifie que le stationnement est interdit. La nuit et le dimanche, de nombreuses stations-service fonctionnent avec des automates acceptant cartes et espèces.</p>
<h2>Après un accident</h2>
<p>Appelez immédiatement le loueur et faites établir un rapport de police : sans lui, l'assurance ne s'applique pas. Ne déplacez pas la voiture avant l'arrivée de la police, sauf si elle gêne dangereusement la circulation.</p>`,
      faq: [
        { q: "Est-ce difficile de conduire à Chypre ?", a: "Pas une fois habitué à rouler à gauche. Les autoroutes sont bonnes, les panneaux sont en grec et en anglais, et une boîte automatique facilite les premiers jours." },
        { q: "Quelles sont les limitations de vitesse à Chypre ?", a: "100 km/h sur autoroute (minimum 65 km/h), 80 km/h sur les autres routes et 50 km/h en agglomération, sauf indication contraire." },
        { q: "Peut-on rouler sur des pistes en terre avec une voiture de location à Chypre ?", a: "Non. Les conditions de location n'autorisent que les routes goudronnées et citent la péninsule d'Akamas, les gorges d'Avakas, la baie de Lara, le Lagon Bleu, les bains d'Adonis et les pistes du cap Greco." },
      ],
    },
    "north-cyprus": {
      name: "Voiture de location et Chypre du Nord",
      seoTitle: "Aller en Chypre du Nord avec une voiture de location ?",
      desc: "Peut-on passer de la République de Chypre en Chypre du Nord avec une voiture de location ? Les conditions, où traverser à pied et comment visiter le nord.",
      lead: "Les voitures louées en République de Chypre via Localrent ne peuvent pas être conduites en Chypre du Nord. Voici comment visiter le nord malgré tout.",
      body: `
<h2>Ce que disent les conditions de location</h2>
<p>Les conditions de location de Localrent pour Chypre n'autorisent pas le passage en Chypre du Nord avec la voiture, et l'assurance ne le couvre pas. Si vous traversez malgré tout, la valeur totale de la voiture est à votre charge en cas de problème.</p>
<h2>Comment visiter le nord</h2>
<p>À Nicosie, garez-vous hors des remparts et traversez à pied au point de passage de la rue Ledra pour rejoindre la partie nord de la vieille ville ; munissez-vous de votre passeport ou de votre carte d'identité. Pour Kyrenia, Bellapais ou Famagouste, participez à une excursion à la journée ou prenez un taxi du côté nord du point de passage. Si vous comptez passer plusieurs jours dans le nord, louez-y une autre voiture.</p>
<h2>De retour dans le sud</h2>
<p>Récupérez votre voiture de location là où vous l'avez garée. Les achats effectués dans le nord sont soumis à des limites lorsque vous les rapportez de l'autre côté de la ligne.</p>`,
      faq: [
        { q: "Peut-on aller de Larnaca ou Paphos en Chypre du Nord avec une voiture de location ?", a: "Pas avec une voiture réservée via Localrent : les conditions de location l'interdisent, et l'assurance ne couvrirait pas la voiture là-bas." },
        { q: "Comment visiter Kyrenia ou Famagouste sans voiture ?", a: "Traversez à pied à Nicosie par la rue Ledra et prenez un taxi ou un bus du côté nord, ou participez à une excursion à la journée qui traverse en autocar." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: S; lead: S; body: S; faq: QA[] }>,

  /** Methodology: how the car numbers are made. Facts only from scripts/rental/README.md and src/lib/rental.ts. */
  method: {
    name: "Comment nous calculons les chiffres de location",
    seoTitle: "Location de voiture à Chypre : nos données, notre méthode",
    desc: (m: Mt) => `Nos chiffres de location de voiture à Chypre : recherche Localrent du ${m.date} dans ${m.n} villes et 2 aéroports, sens de chaque part, ce que nous excluons.`,
    lead: (m: Mt) => `Chaque chiffre sur les voitures de ces pages provient d'une seule recherche Localrent du ${m.date} : ${m.n} villes et 2 aéroports, une location de ${m.days} jours à partir du ${m.pickup}. Voici comment nous comptons.`,
    /** HTML fragment. Keep the tags and links; translate the text. */
    body: (m: Mt) => `
<h2>D'où viennent les chiffres</h2>
<p>Localrent réunit les voitures de loueurs locaux chypriotes. Nous recueillons les résultats de sa recherche via le connecteur de données officiel de Localrent, le ${m.date} pour les chiffres actuels.</p>
<ul>
<li><strong>Villes.</strong> Pour chacune des ${m.n} villes (${m.towns}), nous lançons une recherche sur ${m.days} jours avec prise en charge le ${m.pickup}, environ six semaines après le relevé. Les aéroports de Larnaca (LCA) et de Paphos (PFO) font l'objet de recherches distinctes, avec prise en charge à l'aéroport.</li>
<li><strong>Décomptes.</strong> Nous comptons toutes les offres renvoyées par la recherche et, avec les filtres de la recherche elle-même, combien n'exigent pas de caution, n'exigent pas de carte de crédit, ont une boîte automatique, offrent l'annulation gratuite ou la livraison en ville, et combien relèvent de chaque catégorie de voiture.</li>
<li><strong>Voitures les moins chères.</strong> Les fiches de voitures montrent les offres les moins chères de chaque ville, une fiche par modèle.</li>
<li><strong>Prix typiques, cautions et âge des voitures.</strong> La recherche sait compter les offres sous un prix, sous un montant de caution ou à partir d'une année de modèle. Nous comptons par paliers fixes (15 €, 20 €, 25 € … 150 € par jour ; cautions de 0 à 2 000 € ; années à partir de 2015) et affinons le prix à l'euro près : la médiane et la moitié centrale des offres sont donc exactes pour chaque ville et chaque aéroport. Pour l'ensemble de l'île, elles sont lues sur tous les décomptes des villes réunis, entre les deux paliers les plus proches. Nous procédons de même pour une semaine à partir du 15 août, ainsi que pour les automatiques et les manuelles séparément.</li>
<li><strong>Prix par mois.</strong> Douze recherches de plus par ville, chacune pour une location de ${m.days} jours commençant le 15 du mois. Un mois affiche un tiret lorsque la recherche a renvoyé moins d'un quart du nombre habituel d'offres de la ville : peu de loueurs ouvrent des dates aussi lointaines, et leur prix le plus bas n'est pas représentatif.</li>
</ul>
<h2>Chiffres pour toute l'île</h2>
<p>Les parts pour l'ensemble de Chypre regroupent toutes les offres des villes (${m.offers} offres). Le nombre de voitures pour l'île est celui de la plus grande recherche par ville (${m.count}), et non la somme : de nombreux loueurs livrent dans toute l'île, si bien qu'une même voiture apparaît dans plusieurs villes.</p>
<h2>Ce que signifie chaque part</h2>
<ul>
<li><strong>Sans caution :</strong> le loueur ne bloque aucune caution à la prise en charge. Vous payez tout de même 15–20 % du prix en ligne lors de la réservation.</li>
<li><strong>Sans carte de crédit :</strong> le loueur n'exige pas de carte de crédit ; l'offre indique comment régler la caution éventuelle.</li>
<li><strong>Annulation gratuite :</strong> l'offre porte la mention annulation gratuite dans la recherche ; le délai figure dans l'offre.</li>
<li><strong>Automatique :</strong> une boîte de vitesses automatique.</li>
</ul>
<h2>Ce que nous laissons de côté</h2>
<p>Nous ne notons pas les loueurs et ne publions aucun avis. Nous ne faisons pas la moyenne des cautions : quelques cautions très élevées fausseraient la moyenne, nous indiquons donc le montant que la moitié des voitures ne dépassent pas. Les limites d'âge et la franchise varient d'une voiture à l'autre ; chaque offre indique les siennes. Les prix changent chaque jour ; la recherche de chaque page affiche ceux du jour.</p>
<h2>Qui finance ce site</h2>
<p>Localrent verse à ce site une commission sur les réservations effectuées via la recherche de ces pages. Cette commission ne modifie pas les chiffres, qui proviennent directement de la recherche.</p>
<h2>Données</h2>
<p>Les chiffres par ville sont aussi disponibles sous forme de tableau : <a href="${m.csv}">cyprus-car-rental.csv</a> (UTF-8, une ligne par ville et par aéroport, avec les prix typiques, les cautions et l'âge des voitures).</p>`,
    faq: (m: Mt) => [
      { q: "Les chiffres de location de voiture sont-ils à jour ?", a: `Ils proviennent d'une recherche Localrent du ${m.date}. Les prix changent chaque jour ; la recherche de chaque page affiche les prix et les voitures du jour.` },
      { q: "Pourquoi le chiffre pour Chypre est-il inférieur à la somme des villes ?", a: `Chaque ville fait l'objet d'une recherche distincte, et de nombreux loueurs livrent dans toute l'île : une même voiture apparaît donc dans plusieurs villes. Pour Chypre, nous indiquons la plus grande recherche par ville (${m.count} voitures) ; les parts regroupent les ${m.offers} offres des villes.` },
      { q: "Notez-vous les loueurs ou publiez-vous des avis ?", a: "Non. Nous ne publions que les décomptes issus de la recherche et les conditions de location. Chaque offre indique les règles du loueur en matière de caution, d'assurance et d'annulation." },
    ],
  },
} satisfies RentDict;
