// Restaurants section, French. Same keys and signatures as en.ts.
import type { FoodDict, RestaurantText, S } from "./en";

export const foodFr = {
  nav: "Restaurants",
  crumb: "Restaurants à Ayia Napa",
  hub: {
    h1: "Restaurants à Ayia Napa",
    seoTitle: "Restaurants à Ayia Napa : tavernes et poisson sur le port",
    desc: "Les restaurants d'Ayia Napa un par un : histoire, plats commandés, horaires, et photos de leur Instagram et de leurs clients.",
    lead: "Une page par restaurant : depuis quand il existe, ce qu'on y commande, s'il est ouvert en hiver, et des photos tirées de l'Instagram du restaurant et de ses clients.",
    listH: "Restaurants",
    howH: "Comment ces pages sont faites",
    how: [
      "Nous n'avons pas mangé dans ces établissements au nom du portail, et nous ne leur donnons pas de note. Chaque page rassemble ce que le restaurant dit de lui-même, ce qu'ont publié ses clients et des blogueurs culinaires, ainsi que des critiques parues, et toutes les sources sont listées en bas de page.",
      "Les photos restent sur Instagram. Les publications n'apparaissent sur la page que lorsque vous appuyez sur « Afficher les photos » ; d'ici là, la page ne charge rien depuis Instagram.",
      "Beaucoup d'établissements d'Ayia Napa ferment pour l'hiver. Nous l'indiquons sur chaque page, avec la date de notre dernière vérification.",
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
    checked: (d: S) => `Vérifié le ${d}. Les horaires changent : consultez l'Instagram du restaurant avant d'y aller.`,
    photosH: (n: S) => `${n} sur Instagram`,
    own: "Publication du restaurant",
    guest: "Publication d'un client",
    load: "Afficher les photos",
    frame: (by: S) => `Publication Instagram de @${by}`,
    faqH: (n: S) => `${n} : questions`,
    sourcesH: "Sources",
    sourcesNote: "Nous n'avons pas mangé ici nous-mêmes. Cette page est rédigée à partir des sources ci-dessous, avec nos propres mots.",
    kind: { own: "Instagram du restaurant", site: "site du restaurant", instagram: "publication Instagram d'un client", review: "critique de restaurant", guide: "guide des restaurants", listing: "fiche d'annuaire" } as Record<S, S>,
    moreH: "Autres restaurants à Ayia Napa",
    nearH: "Également à Ayia Napa",
    weatherLink: (n: S) => `Météo à ${n} mois par mois`,
    rentLink: (n: S) => `Location de voiture à ${n}`,
    allYear: "Ouvert toute l'année",
    seasonal: "Fermé en hiver",
  },
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Publications Instagram</h2>
<p>Rien n'est chargé depuis Instagram tant que vous n'appuyez pas sur « Afficher les photos ». Les publications sont alors chargées depuis les serveurs d'Instagram dans des cadres : Instagram (Meta Platforms) voit votre adresse IP et peut enregistrer des cookies dans votre navigateur selon sa propre politique de confidentialité. Les liens vers Instagram ouvrent la publication sur le site d'Instagram.</p>`,
  r: {
    "taverna-napa": {
      kicker: "Taverne chypriote depuis 1976",
      seoTitle: "Taverna Napa, Ayia Napa : taverne chypriote depuis 1976",
      desc: "Taverna Napa à Ayia Napa : une taverne familiale dans une vieille maison en pierre depuis 1976. Meze, stifado, kleftiko ; fermée l'hiver, rouvre en mars.",
      lead: "Une taverne familiale dans une vieille maison en pierre de la rue Demokratias, ouverte en 1976 et, selon la famille elle-même, la première taverne d'Ayia Napa. On y vient le soir pour de longs dîners chypriotes, et elle ferme pour l'hiver.",
      cuisine: "Chypriote : meze, plats mijotés, grillades, poisson",
      season: "Le soir, du printemps à l'automne. Fermée en hiver ; réouverture en mars 2027",
      body: [
        { h: "Cinquante ans rue Demokratias", p: [
          "Christos (Chris) Ashiotis a ouvert la taverne en 1976, quand Ayia Napa n'était encore qu'un village de pêcheurs. La famille la présente comme la première taverne de la ville ; c'est sa propre affirmation, et nous n'avons trouvé aucune autre source pour la vérifier.",
          "La famille la tient toujours. Sur Instagram, les publications sont signées « Assiotis Family », le site écrit le nom Ashiotis, et la cuisine est dirigée par tante Niki, qui prépare de nombreux plats selon des recettes de famille. La taverne aime raconter que des clients venus enfants avec leurs parents reviennent aujourd'hui avec leurs propres enfants.",
        ] },
        { h: "La maison", p: [
          "La taverne occupe une maison chypriote traditionnelle à l'entrée nord du centre. La maison a une centaine d'années : le site de la famille la date de 1918, tandis qu'une fiche d'Exodos et une publication de 2026 sur l'Instagram de la taverne donnent 1932.",
          "Les murs en pierre, les boiseries et la disposition des anciennes pièces ont été conservés, et des jarres en terre cuite, comme on en trouvait autrefois dans toutes les cuisines chypriotes, sont disposées dans les salles et dans la cour.",
        ] },
        { h: "Que commander", p: [
          "La carte va des entrées et spécialités chypriotes au poisson, aux grillades, aux salades, aux pâtes maison et aux desserts. Le plus simple pour commencer, c'est le meze : 18 plats chauds et froids, pour deux personnes ou plus. Un client qui a publié le meze de viande en octobre 2026 l'a pris exactement pour cela, pour goûter un peu de tout.",
          "Pour un plat unique, ce sont les plats mijotés dont on parle. Une blogueuse culinaire venue en septembre 2026 a commandé un stifado et une grillade mixte, et a surtout retenu le stifado, avec une viande qui se défaisait dans une sauce épaisse ; le plat cuit en pot de terre que voulait son compagnon était déjà épuisé ce soir-là. La carte propose aussi un kleftiko de souris d'agneau de 450 g, de la moussaka et des keftedes, et les publications de la taverne montrent des koupepia (feuilles de vigne farcies de riz et de viande hachée) et des raviolis chypriotes recouverts de halloumi râpé.",
          "Côté mer, il y a de la dorade grillée, du poulpe et des calamars, et la salade maison est servie avec des biscottes à la caroube et du fromage anari. Les végétariens ont une assiette végétarienne et végane et une version végane des makaronia maison. La carte en ligne n'indique pas de prix.",
        ] },
        { h: "Réservation et saison", p: [
          "Réservez à l'avance. La même blogueuse est arrivée vers 20 h un jour de semaine sans réservation : il a fallu attendre une table, et les clients arrivés plus tard sans réservation ont été refusés. Pour une table le jour même ou un groupe de plus de 12 personnes, la taverne demande d'appeler : +357 23 721280. Elle accueille aussi des événements privés.",
          "Les horaires varient d'une fiche à l'autre, mais toutes décrivent une taverne du soir : ouverture à 16 h ou 17 h, fermeture entre 23 h et 1 h du matin, et une fiche la dit fermée le lundi. La saison 2026 s'est terminée le 15 novembre ; selon le site, la taverne rouvre en mars 2027.",
        ] },
      ],
      posts: {
        "DfHo-1PAdnD": "La taverne montre sa maison : murs en pierre, boiseries et anciennes pièces.",
        DdoqwergCKe: "Stifado et grillade mixte, avec un mot sur l'attente d'une table sans réservation.",
        DecOapSDPzZ: "Le meze de viande pour deux, publié en roumain par un client en octobre 2026.",
        DfR8GKvDflE: "Koupepia : feuilles de vigne farcies de riz et de viande hachée.",
      },
      photosText: "La taverne montre sa vieille maison en pierre et ses koupepia, une blogueuse culinaire le stifado et une grillade mixte, et un client le meze de viande pour deux.",
      faq: [
        { q: "Taverna Napa est-elle ouverte en hiver ?", a: "Non. La saison 2026 s'est terminée le 15 novembre, et le site de la taverne annonce une réouverture en mars 2027." },
        { q: "Faut-il réserver à Taverna Napa ?", a: "C'est plus prudent. En septembre 2026, une blogueuse culinaire l'a trouvée pleine à 20 h un jour de semaine, et les clients sans réservation ont dû attendre ou ont été refusés. Les tables pour le jour même et les groupes de plus de 12 personnes se réservent par téléphone." },
        { q: "Y a-t-il des plats pour les végétariens ?", a: "Oui : la carte propose une assiette végétarienne et végane et une version végane des makaronia maison." },
        { q: "Où se trouve Taverna Napa ?", a: "Au 15 rue Demokratias, dans une vieille maison en pierre, à l'entrée nord du centre d'Ayia Napa." },
      ],
    },
    "vassos-psarolimano": {
      kicker: "Taverne de poisson sur le port depuis 1962",
      seoTitle: "Vassos Psarolimano, Ayia Napa : poisson depuis 1962",
      desc: "Vassos Psarolimano : taverne de poisson sur le port d'Ayia Napa depuis 1962. Poisson choisi à l'étal, payé au poids ; sushis et homard. Ouverte toute l'année.",
      lead: "La taverne de poisson du port de pêche d'Ayia Napa, installée là depuis 1962. Vous choisissez votre poisson à l'étal, il est pesé et cuisiné comme vous le souhaitez, et les tables donnent sur les bateaux. Elle est ouverte toute l'année.",
      cuisine: "Poisson et fruits de mer, plats chypriotes, sushis",
      season: "Toute l'année, de la fin de matinée à minuit",
      body: [
        { h: "Du café des pêcheurs à une grande taverne sur le port", p: [
          "Psarolimano signifie « port de pêche » en grec, et c'est là que se trouve la taverne depuis 1962, année où un pêcheur du coin nommé Vassos l'a ouverte. Une fiche ajoute qu'elle a commencé comme un café pour pêcheurs, où sa femme Zympoullou cuisinait leurs prises ; seule cette source raconte cette histoire.",
          "Aujourd'hui, c'est un grand établissement, avec environ 400 places selon la même fiche, des tables dehors le long du port, un lounge bar et des soirées avec musique live, auxquels la taverne consacre des rubriques distinctes sur son Instagram.",
        ] },
        { h: "Comment on commande", p: [
          "Le poisson est exposé sur un étal. Vous en choisissez un, il est pesé et facturé au poids, et vous dites comment vous le voulez cuisiné. La version grecque de la fiche d'Exodos précise que le poisson est pêché le jour même par des pêcheurs locaux.",
          "Les publications de la taverne de l'automne 2026 montrent les arrivages : rouget, pagre, thon rouge (qu'Exodos présente comme la spécialité de la maison), bar servi en carpaccio, huîtres, palourdes et petites crevettes. Il y a aussi des sushis, dont la taverne dit elle-même que tout le monde parle, et du homard : un client en a publié un avec un cocktail en novembre 2026.",
          "En novembre 2026, une sélection de tavernes de poisson à Chypre publiée par un compte communautaire a placé Vassos en tête, en relevant le poisson frais, les pâtes au homard, les sushis et des assiettes d'allure plus moderne que dans une taverne ordinaire, avec la vue classique sur le port.",
        ] },
        { h: "Prix", p: [
          "Il n'y a pas de carte des prix en ligne. Comme le poisson est facturé au poids, l'addition dépend de ce que vous choisissez : demandez le prix de votre poisson avant qu'il ne parte sur le gril.",
        ] },
        { h: "Quand y aller", p: [
          "La taverne indique sur Instagram qu'elle est ouverte toute l'année, et les fiches donnent des horaires de 11 h à minuit : elle convient donc aussi pour un long déjeuner au bord de l'eau. Pour une table le soir avec vue sur le port, réservez à l'avance : +357 23 721884.",
        ] },
      ],
      posts: {
        DdqkSnKjmTU: "Carpaccio de bar, tiré du fil de la taverne.",
        DgXQ_LciAJh: "Homard et cocktail au bord du port, publiés par un client en novembre 2026.",
        DgHlBFjjUl4: "Une sélection de cinq tavernes de poisson à Chypre qui commence par Vassos (en ukrainien).",
        DdQbNCxDKce: "Le matin sur le port de pêche, vu depuis la taverne.",
      },
      photosText: "La taverne publie du carpaccio de bar et des matins sur le port de pêche ; des clients ajoutent un homard au bord de l'eau et une sélection de tavernes de poisson à Chypre qui commence par Vassos.",
      faq: [
        { q: "Vassos Psarolimano est-il ouvert en hiver ?", a: "Oui. La taverne indique sur son Instagram qu'elle est ouverte toute l'année, et les fiches donnent des horaires de 11 h à minuit." },
        { q: "Comment le poisson est-il facturé chez Vassos ?", a: "Vous choisissez un poisson à l'étal ; il est pesé, facturé au poids et cuisiné comme vous le souhaitez. Demandez le prix avant la cuisson." },
        { q: "Vassos Psarolimano sert-il des sushis ?", a: "Oui. En plus du poisson et des fruits de mer, la taverne sert des sushis, comme le montrent ses propres publications et celles de ses clients." },
        { q: "Où se trouve Vassos Psarolimano ?", a: "Sur le port de pêche d'Ayia Napa, au 51 rue Archbishop Makarios III, avec des tables face aux bateaux." },
      ],
    },
    "old-village-tavern": {
      kicker: "Taverne à meze avec musique live",
      seoTitle: "Old Village Tavern, Ayia Napa : meze et musique live",
      desc: "Old Village Tavern, sur Nissi Avenue à Ayia Napa : meze à la villageoise, musique grecque live, danses et assiettes brisées. Ouverte depuis 2017.",
      lead: "Malgré son nom, la taverne est récente : elle a ouvert en 2017 sur Nissi Avenue, en bordure du centre. Elle est aménagée comme une taverne de village, avec des arches en pierre et des bougainvilliers, et ses soirées s'accompagnent de musique grecque live, de danses et d'assiettes brisées.",
      cuisine: "Meze chypriotes, plats mijotés et grillades ; meze végétarien",
      season: "Toute l'année (article de 2023), de 16 h à minuit",
      body: [
        { h: "Une taverne neuve à l'ancienne", p: [
          "Old Village Tavern a ouvert en 2017. Selon What's On Cyprus, pendant une trentaine d'années auparavant, le bâtiment abritait un restaurant chinois tenu par le même propriétaire. Le site de la taverne nomme ses propriétaires, Chris et Nicholas, et explique que les recettes viennent des grands-mères des « villages rouges », les villages agricoles du district de Famagouste qui doivent leur nom à leur terre rouge.",
          "L'Instagram de la taverne n'a rien publié depuis 2020 : les photos de cette page viennent donc de clients.",
        ] },
        { h: "Le cadre", p: [
          "Elle se trouve à l'embranchement de Nissi Avenue et de la rue Ayias Mavris, à l'écart de la partie la plus animée du centre. En 2021, un critique du Cyprus Mail décrivait des arches en pierre, de vieilles roues de charrette et des bougainvilliers ; un article de 2023 ajoute des antiquités à l'intérieur et une cabine téléphonique londonienne rose. Un client venu en décembre 2023 parlait de ventilateurs au plafond, de nombreuses plantes et d'un homme qui chantait en s'accompagnant à la guitare.",
        ] },
        { h: "À table", p: [
          "Le meze existe en trois versions : viande, poisson (neuf plats de la mer) et végétarienne. Parmi les plats à la carte, les sources citent le kleftiko, le stifado, l'afelia, la moussaka et une moussaka végétarienne, avec galaktoboureko et baklava en dessert. Pour ceux qui veulent autre chose, il y a des steaks Angus, des burgers et des pizzas maison.",
          "Les prix que nous avons trouvés datent de quelques années. En 2021, le Cyprus Mail a payé 18,90 € par personne pour le meze et 15 € pour une bouteille de vin. En décembre 2023, un client a publié un plateau de six dips avec pita chaude et pickles à 7,90 €, une grande moussaka à 15 € et une limonade maison à 9 €.",
        ] },
        { h: "Musique, danse et assiettes", p: [
          "Les sources ne s'accordent pas sur le programme. Un article de 2023 parle de musique live tous les soirs à partir de 18 h 30, avec bouzouki et accordéon ; CyprusAlive annonce de la musique live les mardis, vendredis et samedis, et des danses traditionnelles les jeudis et dimanches. Renseignez-vous en réservant. Les assiettes brisées font partie du spectacle : en 2021, un lot de 12 assiettes coûtait 15 €.",
          "Le site de la taverne indique des horaires de 16 h à minuit tous les jours et propose un formulaire de réservation ; vous pouvez aussi appeler le +357 23 723950. Réservez pour les soirs de danse.",
        ] },
      ],
      posts: {
        C1KreTssxqh: "L'avis détaillé d'un client, avec les prix : plateau de dips, moussaka et limonade maison (décembre 2023).",
        DYT0CgCDENC: "Photos du dîner d'un client en mai 2026.",
        C2ac1ubt7rn: "Un compte de bonnes adresses à Chypre ajoute la taverne, avec des photos des plats (janvier 2024).",
      },
      photosText: "Uniquement des photos de clients, car le compte de la taverne ne publie plus rien depuis 2020 : un avis détaillé avec plateau de dips, moussaka et limonade maison, un dîner en mai 2026 et les plats sur un compte de bonnes adresses à Chypre.",
      faq: [
        { q: "Y a-t-il de la musique live tous les soirs à Old Village Tavern ?", a: "Les sources divergent : un article de 2023 parle de tous les soirs à partir de 18 h 30, CyprusAlive annonce de la musique les mardis, vendredis et samedis, et des danses les jeudis et dimanches. Renseignez-vous en réservant." },
        { q: "Combien coûte le meze à Old Village Tavern ?", a: "Le dernier prix publié date de 2021 : 18,90 € par personne, et 15 € la bouteille de vin. Les prix ont probablement augmenté depuis." },
        { q: "Old Village Tavern convient-elle aux végétariens ?", a: "Il y a un meze végétarien et une moussaka végétarienne." },
        { q: "Old Village Tavern est-elle ouverte en hiver ?", a: "Un article de 2023 la dit ouverte toute l'année, et son site indique des horaires de 16 h à minuit tous les jours. Nous n'avons pas pu confirmer les horaires de l'hiver 2026 : appelez avant de venir." },
      ],
    },
  } as Record<S, RestaurantText>,
} satisfies FoodDict;
