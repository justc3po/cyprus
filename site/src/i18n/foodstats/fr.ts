// Restaurant statistics, French. Same keys and signatures as en.ts. Area names passed into functions stand alone or
// before "sur la carte" («Ayia Napa sur la carte»), so they never need an article or a preposition.
// Typography: a narrow no-break space (U+202F) before : ; ? ! and %, and inside « ».
import type { FoodStatsDict, V, TownV, QA, S } from "./en";

export const statsFr = {
  crumb: "En chiffres",
  h1: "Les restaurants de Chypre en chiffres",
  seoTitle: "Restaurants de Chypre en chiffres : données OpenStreetMap",
  desc: (v: V) => `${v.s.places} lieux où manger et boire sur la carte du sud de Chypre, par ville, cuisine et chaîne. Données OpenStreetMap du ${v.date}, avec un CSV.`,
  eyebrow: (v: V) => `OpenStreetMap, ${v.date}`,
  lead: (v: V) => `Combien de lieux où manger et boire chaque ville chypriote compte sur la carte, lesquels servent une cuisine locale, où sont les chaînes et en quoi les stations balnéaires diffèrent des villes. Décompte effectué sur OpenStreetMap le ${v.date}.`,
  tiles: { places: "lieux sur la carte", restaurant: "restaurants", cafe: "cafés", bar: "bars et pubs", fastFood: "restauration rapide" },
  tilesNote: (v: V) => `Le sud de l'île, couvert par notre guide des restaurants. Le nord compte ${v.n.places} autres lieux sur la carte (voir plus bas).`,

  findingsH: "Ce que montrent les chiffres",
  findings: (v: V) => [
    `Les stations balnéaires vont au restaurant, les villes boivent du café. Ayia Napa compte ${v.a.napa.perCafe} restaurants pour un café sur la carte, et l'Akamas (Peyia et Coral Bay) ${v.a.akamas.perCafe}. Nicosie en compte ${v.a.nicosia.perCafe}, et Limassol ${v.a.limassol.perCafe} : c'est la seule zone où les cafés sont plus nombreux que les restaurants (la carte ignore aussi beaucoup de nouveaux restaurants de Limassol, voir plus bas).`,
    `Les bars sont l'affaire des stations balnéaires : environ un lieu sur quatre est un bar ou un pub à Ayia Napa (${v.a.napa.barPct}) et à Protaras (${v.a.protaras.barPct}), contre ${v.a.nicosia.barPct} à Nicosie, ${v.a.limassol.barPct} à Limassol et ${v.a.troodos.barPct} dans les villages du Troodos.`,
    `Les chaînes sont l'affaire des villes. À Strovolos, la banlieue au sud du centre de Nicosie, ${v.a.strovolos.chainPct} des lieux portent l'enseigne d'une chaîne, et ${v.a.strovolos.cafeChainPct} de ses cafés. La part est de ${v.a.nicosia.chainPct} à Nicosie, ${v.a.limassol.chainPct} à Limassol et ${v.a.larnaca.chainPct} à Larnaca ; de ${v.resortChains} dans les stations balnéaires ; de ${v.a.troodos.chainPct} dans les villages du Troodos.`,
    `La cuisine locale est une cuisine de montagne. Parmi les restaurants des villages du Troodos dont la cuisine figure sur la carte, ${v.a.troodos.localPct} servent une cuisine grecque ou chypriote (${v.a.troodos.local} sur ${v.a.troodos.withCuisine}), et ${v.a.latchi.localPct} autour de Polis et Latchi. À Limassol, c'est ${v.a.limassol.localPct}, à Larnaca ${v.a.larnaca.localPct}.`,
    `Le poisson est une affaire de côte, mais pas de toutes les côtes : le poisson et les fruits de mer sont indiqués pour ${v.a.latchi.seafoodPct} des restaurants à la cuisine connue autour de Polis et Latchi et ${v.a.eastLimassol.seafoodPct} dans l'est de Limassol, contre ${v.a.limassol.seafoodPct} à Limassol même et ${v.a.nicosia.seafoodPct} à Nicosie.`,
    `La chaîne qui compte le plus de lieux sur la carte vend du café, pas des burgers : ${v.brands[0].name} (${v.brands[0].n}), puis ${v.brands[1].name} (${v.brands[1].n}), ${v.brands[2].name} (${v.brands[2].n}) et ${v.brands[3].name} (${v.brands[3].n}).`,
  ],

  tableH: "Les villes comparées",
  tableNote: "Lieux sur OpenStreetMap par zone. Restaurants par café : nombre de restaurants pour chaque café. Cuisine locale : part des restaurants à la cuisine connue qui servent une cuisine grecque ou chypriote.",
  cols: { area: "Zone", places: "Lieux", restaurant: "Restaurants", cafe: "Cafés", bar: "Bars", fastFood: "Restauration rapide", perCafe: "Restaurants par café", chain: "Chaînes", local: "Cuisine locale" },
  south: "Sud de l'île",
  north: "Nord de l'île",
  areas: {
    napa: "Ayia Napa", protaras: "Protaras (Paralimni–Deryneia)", larnaca: "Larnaca", nicosia: "Nicosie", strovolos: "Strovolos",
    limassol: "Limassol", eastLimassol: "Est de Limassol (Germasogeia)", paphos: "Paphos", akamas: "Peyia et Coral Bay (Akamas)",
    latchi: "Polis et Latchi", troodos: "Villages du Troodos",
  },

  perCafeH: "Restaurants par café",
  perCafeNote: "Les stations balnéaires de l'est et de l'ouest comptent deux à quatre restaurants par café ; les villes, environ un.",
  cuisineH: "Ce que cuisinent les restaurants",
  cuisineNote: (v: V) => `Part des ${v.s.withCuisine} restaurants du sud dont la cuisine figure sur la carte. Un restaurant aux cuisines multiples compte dans chacune, si bien que le total des parts dépasse 100 %.`,
  family: {
    local: "Grecque et chypriote", italian: "Italienne et pizza", seafood: "Poisson et fruits de mer", asian: "Asiatique", grill: "Grillades et steaks",
    mediterranean: "Méditerranéenne", middleEast: "Moyen-Orient et kebab", burger: "Burgers et américaine", indian: "Indienne", international: "Internationale",
  },
  chainsH: "Chaînes",
  chainsNote: "Part des lieux qui portent l'enseigne d'une chaîne sur la carte, par zone.",
  brandsH: "Les chaînes qui comptent le plus de lieux",
  brandCols: { brand: "Chaîne", places: "Lieux", kind: "Surtout" },
  kind: { cafe: "café", restaurant: "restaurant", fastFood: "restauration rapide", bar: "bar", other: "autre" },

  mapH: "La carte est-elle complète ?",
  map: (v: V) => [
    `OpenStreetMap est dessinée par des bénévoles, elle oublie donc des lieux, surtout les nouveaux. Pour mesurer l'écart, nous avons cherché les ${v.guide.listed} restaurants de notre propre guide : ${v.guide.found} figurent sur la carte. À Limassol, où beaucoup d'entre eux ont ouvert ces dernières années, seulement ${v.guide.limassolFound} sur ${v.guide.limassolListed}.`,
    `Le nombre réel de lieux est donc supérieur aux totaux de cette page. Les parts et la comparaison entre zones sont plus fiables que les totaux.`,
    `Les détails sont plus rares encore : les horaires d'ouverture figurent sur la carte pour ${v.s.hoursPct} des lieux, un site web pour ${v.s.websitePct}, la cuisine pour ${v.s.cuisinePct}.`,
  ],
  northH: "Le nord de l'île",
  northText: (v: V) => `Le nord de l'île compte ${v.n.places} lieux sur OpenStreetMap : ${v.n.restaurant} restaurants, ${v.n.cafe} cafés, ${v.n.bar} bars et pubs et ${v.n.fastFood} établissements de restauration rapide. Les chaînes y sont plus rares (${v.n.chainPct} des lieux). Notre guide des restaurants couvre le sud, les tableaux ci-dessus portent donc sur le sud.`,

  methodH: "Comment nous avons compté",
  method: (v: V) => [
    `Les chiffres proviennent d'OpenStreetMap, la carte que chacun peut modifier, dans son état du ${v.date}. Via l'Overpass API, nous avons téléchargé tous les lieux de Chypre étiquetés comme restaurant, café, restauration rapide, bar, pub, biergarten, glacier ou aire de restauration : ${v.island} lieux sur toute l'île.`,
    `Chaque lieu est compté dans la zone dont le contour sur OpenStreetMap le contient. Les zones sont les municipalités issues de la réforme des collectivités locales de 2024 ; les villages du Troodos sont cinq groupements de communautés : Troodos, les villages viticoles de Limassol, Solea, Marathasa Nord et Oreini. Un lieu dessiné deux fois, comme point et comme bâtiment, n'est compté qu'une fois.`,
    `Le type de lieu est le tag amenity d'OpenStreetMap ; les pubs et les biergartens comptent comme bars. Une chaîne est un lieu doté d'un tag brand. La cuisine est le tag cuisine des restaurants ; la cuisine grecque et chypriote regroupe les valeurs greek, cypriot, regional, local et meze. Les parts ne sont indiquées que lorsqu'elles reposent sur au moins 20 lieux.`,
  ],
  scriptLink: "Le script qui produit ces chiffres",
  dataH: "Données",
  dataText: "Le tableau par zone, avec tous les décomptes utilisés sur cette page, au format CSV. Comme les données OpenStreetMap dont il est issu, il est disponible sous licence Open Database License.",
  dataLink: "Télécharger le tableau (CSV)",
  licence: "Données cartographiques © contributeurs d'OpenStreetMap",

  faqH: "Questions",
  faq: (v: V): QA[] => [
    { q: "Combien y a-t-il de restaurants à Chypre ?", a: `OpenStreetMap recense ${v.s.restaurant} restaurants dans le sud de l'île et ${v.n.restaurant} dans le nord, soit ${v.islandRestaurants} au total ; avec les cafés, les bars et la restauration rapide, ${v.island} lieux. Le nombre réel est plus élevé : la carte oublie des lieux, surtout les nouveaux.` },
    { q: "Quelle ville de Chypre compte le plus de restaurants ?", a: `Sur la carte : ${v.topRestaurants}. Les décomptes se font par municipalité, donc les banlieues qui forment leur propre municipalité, comme Strovolos à côté de Nicosie ou Germasogeia à côté de Limassol, sont comptées à part.` },
    { q: "Où trouver le plus facilement de la cuisine chypriote à Chypre ?", a: `Dans les villages du Troodos : ${v.a.troodos.localPct} des restaurants à la cuisine connue y servent une cuisine grecque ou chypriote, contre ${v.s.localPct} dans l'ensemble du sud. Polis et Latchi suivent avec ${v.a.latchi.localPct}.` },
    { q: "Où les bars sont-ils les plus nombreux ?", a: `Dans les stations balnéaires de l'est : les bars et les pubs représentent ${v.a.napa.barPct} des lieux sur la carte à Ayia Napa et ${v.a.protaras.barPct} à Protaras, contre ${v.s.barPct} dans l'ensemble du sud.` },
    { q: "Puis-je utiliser ces chiffres ?", a: "Oui. Citez les contributeurs d'OpenStreetMap et cette page. Le fichier CSV est sous licence Open Database License, comme les données cartographiques dont il est issu." },
  ],
  moreH: "Voir aussi",

  townH: (area: S) => `${area} sur la carte`,
  townText: (x: TownV) => `${x.places} lieux où manger et boire sur OpenStreetMap : ${x.restaurant} restaurants, ${x.cafe} cafés et ${x.bar} bars et pubs. Cela fait ${x.perCafe} restaurants par café, contre ${x.southPerCafe} dans l'ensemble du sud de l'île.${x.localPct ? ` Parmi les restaurants à la cuisine connue, ${x.localPct} servent une cuisine grecque ou chypriote.` : ""}`,
  townNote: (x: TownV) => `OpenStreetMap, ${x.date}. La carte oublie certains lieux, surtout les nouveaux.`,
  townLink: "Toutes les villes comparées",
  indexText: "Combien de restaurants, de cafés et de bars chaque ville compte sur la carte, lesquels servent une cuisine locale et où sont les chaînes.",
} satisfies FoodStatsDict;
