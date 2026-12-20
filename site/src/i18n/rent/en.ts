// Car rental section, English: the reference. Same conventions as ../en.ts (numbers arrive formatted as strings,
// months as indexes, HTML only in `body` fields). Facts come from the Localrent rental terms for Cyprus and the
// Localrent search snapshot in src/data/rental.json; do not add claims that are not here.
//
// `St` is the snapshot for one page: offers in the search and how many of them have each property.
// Percentages arrive ready ("34%"). `from` is the cheapest price per day ("9.33").

export type S = string;
export interface QA { q: string; a: string }
/** Facts for the methodology page: dates arrive formatted, numbers formatted, `towns` as a ready list ("Larnaca, Paphos and Nicosia"). */
export interface Mt { date: S; pickup: S; days: number; n: number; towns: S; offers: S; count: S; csv: S }
/** Typical prices for one page. Money and percentages arrive formatted ("€27", "34%"); null = not known, leave the clause out.
 *  `other`: on an airport page the town's typical price (`otherName` = town), on a town page the airport's (`otherName` = airport). */
export interface Dp {
  place: S; from: S; median: S; p25: S | null; p75: S | null; thirty: S; under30: S | null; noDeposit: S | null; depositHalf: S | null;
  yearHalf: number | null; newCars: S | null; full: S | null; automatic: S | null; manual: S | null; august: S | null; ratio: S | null;
  other: S | null; otherName: S | null; airport: boolean;
}
export interface St {
  count: number; from: S;
  noDeposit: S; noCard: S; automatic: S; freeCancel: S;
  /** cheapest and dearest month for a 7-day rental from the 15th (month index + price) */
  low?: { m: number; from: S }; high?: { m: number; from: S };
}

const MN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export const rentEn = {
  nav: "Car rental",
  /** Words for the rental layout (Praslin style): section labels, short menu names, availability chart, footer. */
  look: {
    navHub: "Rent a car",
    short: { "no-deposit": "No deposit", "no-credit-card": "No credit card", automatic: "Automatic" } as Record<string, S>,
    k: { towns: "Towns", steps: "How it works", numbers: "In numbers", prices: "Prices", month: "By month", supply: "Availability", terms: "Terms", docs: "Documents", weather: "Weather", faq: "Questions", rules: "Rules" },
    carsMonthH: (place: S) => `How many cars are available in ${place} by month`,
    carsMonthNote: "Cars in the search for a 7-day rental starting on the 15th of each month. Fewer cars far ahead means companies have not opened those dates yet.",
    about: "A guide to Cyprus: weather by town and month, and car rental with live prices from local companies through Localrent.",
  },
  crumb: "Car rental",
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Car rental search</h2>
<p>The car rental pages embed the search of <a href="https://www.localrent.com/" rel="noopener">Localrent</a>, loaded from Localrent's servers. While you use it, Localrent sees your IP address and may store data in your browser, and bookings are made with Localrent under its own terms and privacy policy. The other pages of this site do not load it. Car photos on these pages are also loaded from Localrent.</p>`,

  /* ---------- shared blocks ---------- */
  ui: {
    /** H1 of a town page */
    cityH1: (n: S) => `Car rental in ${n}`,
    widgetH: "Search and book",
    widgetNote: "Live prices and availability from Localrent, which lists local Cypriot rental companies. You pay 15–20% online to book and the rest at pickup.",
    fleetH: (place: S) => `Cheapest cars in ${place}`,
    fleetNote: (date: S, days: number) => `Examples from a ${days}-day search starting ${date}. The search above always shows today's prices.`,
    perDay: "per day", from: "from",
    seats: (n: number) => `${n} seats`, auto: "Automatic", manual: "Manual",
    deposit: (v: S) => `Deposit €${v}`, noDeposit: "No deposit", noCard: "No credit card needed", freeCancel: "Free cancellation", delivery: "Free delivery",
    toSearch: "Check dates",
    statsH: (place: S) => `Car hire in ${place} in numbers`,
    stats: { cars: "cars in the search", from: "cheapest per day", noDeposit: "with no deposit", noCard: "without a credit card", automatic: "automatic", freeCancel: "free cancellation" },
    classesH: "Prices by car class",
    classes: { compact: "Economy", family: "Standard", suv: "SUV", premium: "Premium", minivan: "Minivan", cabriolet: "Convertible" },
    classCols: ["Class", "Cars", "From, € per day"],
    classCap: (place: S) => `${place}: number of rental cars and the cheapest price per day by class`,
    monthsH: (place: S) => `Car hire prices in ${place} by month`,
    monthsNote: "Cheapest price per day and the number of cars for a 7-day rental starting on the 15th of each month. A dash means too few companies have published prices that far ahead.",
    monthCols: ["Month", "Cars", "From, € per day"],
    monthCap: (place: S) => `${place}: cheapest car rental price per day and number of cars by month`,
    weatherH: (place: S) => `Weather in ${place}`,
    weatherLink: (place: S) => `${place} weather by month`,
    bestLink: "Best time to visit Cyprus",
    citiesH: "Car rental by town",
    airportsH: "Airports",
    moreH: "Popular searches",
    guidesH: "Before you drive",
    termsH: "Rental terms in Cyprus",
    docsH: "What you need at pickup",
    stepsH: "How booking works",
    rulesH: "Driving in Cyprus: the essentials",
    faqTitle: (place: S) => `Car rental in ${place}: common questions`,
    source: (date: S) => `Car data: Localrent search on ${date}. Prices change daily; the search on this page shows the current ones.`,
    rentNear: (place: S) => `Car rental near ${place}`,
    rentFrom: (town: S, from: S) => `${town}: cars from €${from} a day`,
    /** The sample under every numbers block. `count` only for the whole island (largest single town search). */
    sample: (o: { date: S; pickup: S; days: number; offers: S; where: S; count?: S }) => `Localrent search on ${o.date} for a ${o.days}-day rental from ${o.pickup}: ${o.offers} offers in ${o.where}. The percentages are shares of these offers.${o.count ? ` The number of cars is the largest single town search (${o.count}), because the same cars are offered in several towns.` : ""}`,
    methodLink: "How these numbers are made",
    dataLink: "Download the numbers (CSV)",
    compareH: "Cyprus towns compared",
    compareNote: "Each town is a separate search. Companies deliver across the island, so the same car can appear in several towns.",
    compareSort: { cars: "Sorted by the number of cars.", noDeposit: "Sorted by the share of cars with no deposit.", noCard: "Sorted by the share of cars without a credit card.", automatic: "Sorted by the share of automatic cars." } as Record<string, S>,
    compareCols: ["Town", "Cars", "From, € per day", "Typical, € per day", "Deposit, half of cars", "No deposit", "No credit card", "Automatic", "Free cancellation"],
    compareCap: (date: S) => `Car rental in Cyprus by town: cars in the search, cheapest and typical (median) price per day, the deposit half of the cars stay within, and the share of cars with each condition. Localrent search on ${date}.`,
    deepH: (place: S, airport = false) => `What a car ${airport ? "at" : "in"} ${place} really costs`,
    /** One paragraph an answer engine can quote. Leave out every clause whose value is null. */
    deep: (o: Dp) => [
      `The cheapest car ${o.airport ? "at" : "in"} ${o.place} costs ${o.from} a day, but the typical (median) offer costs ${o.median} a day${o.p25 && o.p75 ? `, and half of all offers cost between ${o.p25} and ${o.p75}` : ""}.`,
      o.under30 && `${o.under30} of offers cost ${o.thirty} a day or less.`,
      o.depositHalf && `Half of the cars ask a deposit of ${o.depositHalf} or less${o.noDeposit ? `; ${o.noDeposit} ask none` : ""}.`,
      o.yearHalf && `Half of the cars are ${o.yearHalf} models or newer.`,
      o.automatic && o.manual && `A typical automatic costs ${o.automatic} a day, a typical manual ${o.manual}.`,
      o.august && `For a week in mid-August the typical price is ${o.august} a day${o.ratio ? ` (×${o.ratio})` : ""}.`,
      o.full && `${o.full} of offers include full-coverage insurance in the price.`,
      o.other && o.otherName && (o.airport ? `In ${o.otherName} itself the typical price is ${o.other}.` : `At ${o.otherName} it is ${o.other}.`),
    ].filter(Boolean).join(" "),
    deepCards: { median: "typical price per day", middle: "middle half of offers", deposit: "deposit, half of cars", year: "half of cars are from", august: "typical in August", manual: "typical manual, per day" },
    deepNote: "Typical = median: half of the offers cost less, half more. Same search as above.",
    atMost: (v: S) => `${v} or less`,
    orNewer: (y: S) => `${y} or newer`,
  },
  /** Country-wide rental terms (Localrent terms for Cyprus). */
  terms: [
    "Cyprus drives on the left; rental cars have the steering wheel on the right.",
    "The minimum rental is 24 hours; a started day counts as a full day.",
    "Fuel policy: return the car with the same fuel level as at pickup.",
    "Standard insurance does not cover wheels, the underside of the car, the windscreen or the interior.",
    "After an accident, call the rental company straight away and get a police report, or the insurance is void.",
    "Rental cars may only be driven on paved roads. Dirt roads are banned, including the Akamas peninsula, Avakas Gorge, Lara Bay, the Blue Lagoon, the Adonis Baths and the tracks of the Cape Greko national park.",
    "Taking a rental car into Northern Cyprus is not allowed.",
    "Fines, parking and fuel are paid by the driver.",
  ],
  docs: [
    "A valid national driving licence with the details in Latin letters, valid until the end of the rental. Copies and digital licences are not accepted.",
    "An International Driving Permit if your licence is only valid in the country that issued it.",
    "A physical credit card in the main driver's name, if the car you book requires one; some companies accept debit cards or a cash deposit, as shown in the offer.",
    "Minimum age and years of driving experience are set per car and shown in each offer.",
  ],
  steps: [
    "Choose dates and a pickup point: the airport, a rental office or delivery to your hotel.",
    "Compare cars by total price, deposit, insurance and whether a credit card is needed.",
    "Book online and pay 15–20% of the price; the rest is paid to the rental company at pickup.",
    "Free cancellation up to 7 days before pickup (30 days for luxury cars and convertibles), or up to 24 hours before with the free cancellation option.",
  ],
  rules: [
    "Keep left. Roundabouts go clockwise, and cars already on the roundabout have priority.",
    "Speed limits: 100 km/h on motorways (minimum 65), 80 km/h on other roads, 50 km/h in towns, unless signs say otherwise. Speed cameras are common.",
    "Seat belts are compulsory in front and back; small children need a child seat. Using a phone while driving is only allowed hands-free.",
    "Drink-driving limits are strict and roadside checks are frequent.",
    "Road signs are in Greek and English. Rental cars carry red number plates.",
    "Many petrol stations switch to card and cash machines at night and on Sundays.",
  ],

  /* ---------- pages ---------- */
  hub: {
    seoTitle: "Car rental in Cyprus: prices by town and month",
    h1: "Car rental in Cyprus",
    desc: (o: St) => `Car rental in Cyprus from €${o.from} a day: ${o.count} cars from local companies, airport pickup in Larnaca and Paphos, no-deposit and automatic cars, prices by month.`,
    lead: (o: St) => `${o.count} cars from local rental companies across Cyprus, from €${o.from} a day. Pick up at Larnaca or Paphos airport, at a rental office or with delivery to your hotel.`,
    body: `
<h2>Why rent a car in Cyprus</h2>
<p>Buses link the main towns, but the beaches, mountain villages and archaeological sites are much easier with your own car. The motorways connect Paphos, Limassol, Larnaca, Nicosia and Ayia Napa, so the whole south of the island is within two hours' drive, and the Troodos mountains are less than an hour from Limassol.</p>
<h2>Where to pick up</h2>
<p>Most visitors pick up at the airport: Larnaca (LCA) serves the east and Nicosia, Paphos (PFO) the west. Larnaca has the larger choice of cars. Limassol, which has no airport, sits between the two, so either works. In resorts such as Ayia Napa, Protaras and Coral Bay many companies deliver the car to your hotel.</p>
<h2>What to check before booking</h2>
<p>Compare the total price rather than the daily rate, and look at the deposit, the insurance level and whether the company needs a credit card. Cars here are right-hand drive, so if you are not used to driving on the left, an automatic makes the first days much easier.</p>`,
    faq: (o: St) => [
      { q: "How much does it cost to rent a car in Cyprus?", a: `The cheapest cars start at about €${o.from} a day for a week's rental.${o.low && o.high ? ` Prices are lowest ${"in " + MN[o.low.m]} (from €${o.low.from}) and highest in ${MN[o.high.m]} (from €${o.high.from}).` : ""} Book early for July and August.` },
      { q: "Can I rent a car in Cyprus without a credit card?", a: `Yes: ${o.noCard} of the cars in the search do not need a credit card, and ${o.noDeposit} need no deposit at all. The offer shows how the deposit can be paid.` },
      { q: "Which side of the road do they drive on in Cyprus?", a: "On the left, as in the UK, and rental cars are right-hand drive. If you are not used to it, choose an automatic so you do not have to change gear with your left hand." },
      { q: "Can I drive a rental car to Northern Cyprus?", a: "Not with a car booked through Localrent: the rental terms do not allow crossing into the north. You can cross on foot in Nicosia or rent a separate car in the north." },
      { q: "What do I need to rent a car in Cyprus?", a: "A valid driving licence in Latin letters, an International Driving Permit if your licence is only valid at home, and the payment card required by the offer. Age and experience limits are shown for each car." },
    ],
  },

  /** Town pages. Each body is unique: what the town is like to drive in and where to go from it. */
  city: {
    larnaca: {
      seoTitle: "Car rental in Larnaca: airport and town, prices",
      desc: (o: St) => `Car rental in Larnaca from €${o.from} a day: ${o.count} cars, pickup at Larnaca airport or in town, no-deposit and automatic cars, prices by month.`,
      lead: (o: St) => `Larnaca has the largest choice of rental cars in Cyprus: ${o.count} cars from €${o.from} a day. Most are picked up at the airport, 5 km from the town centre.`,
      body: `
<h2>Driving in and around Larnaca</h2>
<p>Larnaca is compact and easy to drive: the airport is 5 km south-west of the seafront, and the A3 motorway passes north of the town. In the centre, streets near the Finikoudes promenade and St Lazarus Church are narrow and parking fills up in the evening, so use the municipal car parks along the seafront.</p>
<h2>Where to drive from Larnaca</h2>
<p>Ayia Napa and Protaras are about 45 minutes east on the A3, Nicosia about 40 minutes north on the A2, Limassol about 50 minutes west. Closer by are the Salt Lake and Hala Sultan Tekke on the airport road, where flamingos winter from November to March, the lace village of Lefkara in the hills, and the beaches of Mazotos and Kiti to the south-west.</p>`,
      faq: (o: St) => [
        { q: "How much is car hire in Larnaca?", a: `From about €${o.from} a day for a week's rental; ${o.count} cars were on offer in our search.${o.high ? ` Prices peak in ${MN[o.high.m]} (from €${o.high.from} a day).` : ""}` },
        { q: "Is it better to pick up the car at Larnaca airport or in town?", a: "The airport has more cars and you avoid a taxi into town; many companies also deliver to hotels in Larnaca for free. Compare the total price for both pickup points in the search." },
        { q: "How long is the drive from Larnaca to Ayia Napa, Limassol or Paphos?", a: "About 45 minutes to Ayia Napa, 40 minutes to Nicosia, 50 minutes to Limassol and about 1 hour 40 minutes to Paphos, all on motorways." },
      ],
    },
    paphos: {
      seoTitle: "Car rental in Paphos: airport, Coral Bay, prices",
      desc: (o: St) => `Car rental in Paphos from €${o.from} a day: ${o.count} cars, pickup at Paphos airport, in town or delivery to Coral Bay, no-deposit and automatic cars.`,
      lead: (o: St) => `${o.count} rental cars in Paphos from €${o.from} a day, with pickup at Paphos airport, 15 km from town, or delivery to your hotel in Kato Paphos, Coral Bay or Peyia.`,
      body: `
<h2>Driving in and around Paphos</h2>
<p>Paphos is spread out along the coast: the harbour and Kato Paphos with the mosaics and the Tombs of the Kings are by the sea, the old town is up the hill, and the hotels stretch north towards Coral Bay. A car saves a lot of taxi rides. The A6 motorway starts east of the town and reaches Limassol in about 45 minutes.</p>
<h2>Where to drive from Paphos</h2>
<p>Aphrodite's Rock is 25 km east on the old coast road, Coral Bay 12 km north, Polis and Latchi about 45 minutes north over the hills. The Akamas peninsula, the Avakas Gorge and Lara Bay are reached only by dirt tracks, which rental cars may not use: park at the end of the asphalt or take a jeep tour. The vineyards of the Paphos hills and the Troodos mountains are within an hour.</p>`,
      faq: (o: St) => [
        { q: "How much is car hire in Paphos?", a: `From about €${o.from} a day for a week's rental, with ${o.count} cars in our search.${o.low ? ` The cheapest month is ${MN[o.low.m]} (from €${o.low.from} a day).` : ""}` },
        { q: "Can I drive a rental car to the Akamas peninsula or the Blue Lagoon?", a: "Only to the end of the paved road. The rental terms ban dirt roads, including Akamas, the Avakas Gorge, Lara Bay and the Blue Lagoon; damage there is not insured." },
        { q: "How far is Paphos airport from Paphos and Coral Bay?", a: "About 15 km from Paphos town and 25 km from Coral Bay: 20 to 30 minutes by car." },
      ],
    },
    limassol: {
      seoTitle: "Car rental in Limassol: prices, delivery, tips",
      desc: (o: St) => `Car rental in Limassol from €${o.from} a day: ${o.count} cars with delivery to your hotel or pickup at an office, between Larnaca and Paphos airports.`,
      lead: (o: St) => `${o.count} rental cars in Limassol from €${o.from} a day. The town has no airport, so most companies deliver the car to your hotel or to the marina.`,
      body: `
<h2>Driving in and around Limassol</h2>
<p>Limassol is the island's busiest city, and the seafront road and the centre are slow at rush hour. Hotels line the coast for 15 km, so a car is handy for getting to the old town, the castle and the marina. Larnaca airport is about 50 minutes away on the A1 and A5, Paphos airport about 45 minutes on the A6.</p>
<h2>Where to drive from Limassol</h2>
<p>Ancient Kourion and the beach below it are 20 minutes west, and the Troodos mountains less than an hour north: Platres, Kakopetria and the painted churches make a good day out and are noticeably cooler in summer. The wine villages of Omodos and the Commandaria region are on the way. Nicosia is about 50 minutes up the A1.</p>`,
      faq: (o: St) => [
        { q: "How much is car hire in Limassol?", a: `From about €${o.from} a day for a week's rental; our search found ${o.count} cars.` },
        { q: "Which airport is closer to Limassol, Larnaca or Paphos?", a: "Both are similar: about 45 minutes to Paphos and 50 minutes to Larnaca. Larnaca has more flights and more rental cars; you can also have a car delivered to your Limassol hotel." },
        { q: "Can I drive from Limassol to the Troodos mountains in a small car?", a: "Yes. The roads to Platres, Troodos square and Kakopetria are paved and winding; any car will do, but a stronger engine helps on the climbs." },
      ],
    },
    "ayia-napa": {
      seoTitle: "Car rental in Ayia Napa: prices, hotel delivery",
      desc: (o: St) => `Car rental in Ayia Napa from €${o.from} a day: ${o.count} cars delivered to your hotel or picked up at Larnaca airport, 45 minutes away.`,
      lead: (o: St) => `${o.count} rental cars in Ayia Napa from €${o.from} a day, usually delivered to your hotel. Larnaca airport is about 45 minutes away on the A3.`,
      body: `
<h2>Driving in and around Ayia Napa</h2>
<p>Ayia Napa is small, and in the evening the centre around the monastery square is crowded with pedestrians, so leave the car at the hotel. A car pays off for the beaches: Nissi, Makronissos, Konnos and the coves towards Protaras are spread along the coast.</p>
<h2>Where to drive from Ayia Napa</h2>
<p>Cape Greko is 15 minutes east, with sea caves and viewpoints reached by paved roads; its dirt tracks are off limits for rental cars. Protaras and Fig Tree Bay are 20 minutes away, Larnaca 45 minutes, Nicosia about an hour. If you plan an evening out, remember that police checks for drink-driving are frequent.</p>`,
      faq: (o: St) => [
        { q: "How much is car hire in Ayia Napa?", a: `From about €${o.from} a day for a week's rental, with ${o.count} cars in our search. Many companies deliver to Ayia Napa hotels for free.` },
        { q: "Can I drive around Cape Greko in a rental car?", a: "On the paved roads to the viewpoints and sea caves, yes. The dirt tracks of the Cape Greko national park are banned by the rental terms." },
        { q: "Should I pick up at Larnaca airport or have the car delivered to Ayia Napa?", a: "If you need the car from the first day, pick it up at the airport, 45 minutes away. If you only need it for a few days of your stay, take a transfer from the airport and have the car delivered to your hotel for just those days." },
      ],
    },
    protaras: {
      seoTitle: "Car rental in Protaras: prices, delivery to hotels",
      desc: (o: St) => `Car rental in Protaras from €${o.from} a day: ${o.count} cars delivered to Protaras and Paralimni hotels or picked up at Larnaca airport.`,
      lead: (o: St) => `${o.count} rental cars in Protaras from €${o.from} a day, delivered to hotels in Protaras, Pernera and Kapparis or picked up at Larnaca airport, about 50 minutes away.`,
      body: `
<h2>Driving in and around Protaras</h2>
<p>Protaras is a quiet family resort spread along the coast north of Cape Greko, with Paralimni just inland. Hotels and beaches line one long road, so getting around is easy, and parking near Fig Tree Bay is the only tight spot in summer.</p>
<h2>Where to drive from Protaras</h2>
<p>Konnos Bay and the Cape Greko viewpoints are 10 minutes south, Ayia Napa 20 minutes. North of Protaras you can see the fenced-off quarter of Varosha in Famagusta across the line; a rental car from the south may not cross into the north, so visits there are on foot or by tour. Larnaca is about 50 minutes away and Nicosia about an hour.</p>`,
      faq: (o: St) => [
        { q: "How much is car hire in Protaras?", a: `From about €${o.from} a day for a week's rental; our search found ${o.count} cars.` },
        { q: "Can I drive from Protaras to Famagusta?", a: "Not in a car rented in the south through Localrent: the rental terms do not allow crossing into Northern Cyprus." },
        { q: "Is a car worth it in Protaras?", a: "For the beach next to your hotel, no. For Cape Greko, Ayia Napa, Larnaca or the mountains, yes, and a few days' rental with hotel delivery is often enough." },
      ],
    },
    nicosia: {
      seoTitle: "Car rental in Nicosia: prices, parking, tips",
      desc: (o: St) => `Car rental in Nicosia from €${o.from} a day: ${o.count} cars at offices or delivered, 40 minutes from Larnaca airport. Parking, the old town and day trips.`,
      lead: (o: St) => `${o.count} rental cars in Nicosia from €${o.from} a day. The capital is inland, 40 minutes from Larnaca airport on the A2.`,
      body: `
<h2>Driving in Nicosia</h2>
<p>The old town inside the Venetian walls is best on foot: park in one of the car parks along the walls and walk in. Ledra Street leads to the pedestrian crossing to the northern part of the city. Outside the walls Nicosia is a sprawling modern city with ring roads and heavy rush-hour traffic. In summer it is the hottest place on the island, so check that the air conditioning works when you pick up the car.</p>
<h2>Where to drive from Nicosia</h2>
<p>All motorways start here: Larnaca is 40 minutes away, Limassol 50 minutes, Ayia Napa about an hour. The Troodos mountains, with Kakopetria and the painted churches of the Solea valley, are about an hour west, and the Machairas monastery about 45 minutes south-west.</p>`,
      faq: (o: St) => [
        { q: "How much is car hire in Nicosia?", a: `From about €${o.from} a day for a week's rental, with ${o.count} cars in our search.` },
        { q: "Where can I park in Nicosia old town?", a: "In the car parks along the Venetian walls; the streets inside the walls are narrow and many are pedestrian." },
        { q: "Can I drive a rental car to North Nicosia?", a: "No: Localrent's rental terms do not allow taking the car into Northern Cyprus. Walk across at Ledra Street instead." },
      ],
    },
  } as Record<string, { seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  airport: {
    "larnaca-airport": {
      name: "Larnaca Airport",
      seoTitle: "Car rental at Larnaca Airport (LCA): prices",
      desc: (o: St) => `Car rental at Larnaca Airport (LCA) from €${o.from} a day: ${o.count} cars from local companies, meet and greet at arrivals, no-deposit and automatic cars.`,
      lead: (o: St) => `${o.count} cars at Larnaca International Airport (LCA) from €${o.from} a day. Most local companies meet you at arrivals or at their office next to the terminal car parks.`,
      body: `
<h2>Picking up at Larnaca airport</h2>
<p>Larnaca is the island's main airport, 5 km from Larnaca town. Local companies either meet you in the arrivals hall with a name sign or have an office near the terminal car parks; the booking voucher says which. Have your licence, passport and the payment card from the offer ready, and check the car for scratches with the agent before you drive off.</p>
<h2>From the airport</h2>
<p>The exit road joins the A3 motorway: Ayia Napa and Protaras are about 45 to 50 minutes east, Limassol 50 minutes west, Nicosia 40 minutes north on the A2, Paphos about 1 hour 40 minutes. Larnaca town is 10 minutes away.</p>`,
      faq: (o: St) => [
        { q: "How much is car hire at Larnaca airport?", a: `From about €${o.from} a day for a week's rental; ${o.count} cars were available at the airport in our search.` },
        { q: "Where do I meet the rental company at Larnaca airport?", a: "Either in the arrivals hall, where the agent waits with a name sign, or at the company's office near the terminal car parks. The voucher you get after booking says which and gives the phone number." },
        { q: "Can I return the car at Paphos airport instead?", a: "Some companies allow one-way rentals between the airports for a fee; set a different return point in the search to see which cars allow it." },
      ],
    },
    "paphos-airport": {
      name: "Paphos Airport",
      seoTitle: "Car rental at Paphos Airport (PFO): prices",
      desc: (o: St) => `Car rental at Paphos Airport (PFO) from €${o.from} a day: ${o.count} cars from local companies, pickup at arrivals, no-deposit and automatic cars.`,
      lead: (o: St) => `${o.count} cars at Paphos International Airport (PFO) from €${o.from} a day, picked up at arrivals 15 km from Paphos town.`,
      body: `
<h2>Picking up at Paphos airport</h2>
<p>Paphos airport is small, and the rental agents meet you in the arrivals hall or at their desks by the exit; the voucher tells you which. Late arrivals are common with charter flights, so give the flight number when you book so the agent waits if the flight is delayed.</p>
<h2>From the airport</h2>
<p>Paphos town is about 20 minutes away, Coral Bay and Peyia 30 minutes, Polis and Latchi about an hour. Limassol is 45 minutes east on the A6, Larnaca about 1 hour 40 minutes, and the Troodos mountains around 1 hour 15 minutes.</p>`,
      faq: (o: St) => [
        { q: "How much is car hire at Paphos airport?", a: `From about €${o.from} a day for a week's rental; ${o.count} cars were available at the airport in our search.` },
        { q: "What if my flight to Paphos is delayed?", a: "Put your flight number in the booking. Agents track arrivals, and the voucher has the company's phone number if you land very late." },
        { q: "How far is Paphos airport from Coral Bay and Polis?", a: "About 30 minutes to Coral Bay and an hour to Polis and Latchi." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  landing: {
    "no-deposit": {
      name: "No-deposit car rental",
      seoTitle: "No-deposit car rental in Cyprus: prices",
      desc: (o: St) => `Car rental in Cyprus with no deposit: ${o.noDeposit} of ${o.count} cars need no deposit at all. Prices, what to check and how insurance works.`,
      lead: (o: St) => `${o.noDeposit} of the cars in Cyprus need no deposit at all. The search below shows only those cars.`,
      body: `
<h2>How no-deposit rentals work</h2>
<p>Normally the rental company blocks a deposit on your card at pickup and releases it after the car comes back undamaged. With a no-deposit offer nothing is blocked, which helps if you travel with a debit card or a low card limit. The company covers its risk through the insurance included in the price, so these cars are usually a little more expensive per day.</p>
<h2>What to check</h2>
<p>Read what the insurance covers: in Cyprus standard insurance excludes wheels, the underside of the car, the windscreen and the interior, and dirt roads are banned altogether. Return the car with the same fuel level, and take photos at pickup and drop-off.</p>`,
      faq: (o: St) => [
        { q: "Can I rent a car in Cyprus with no deposit?", a: `Yes: ${o.noDeposit} of the ${o.count} cars in our search need no deposit at all.` },
        { q: "Why do some offers have a deposit of zero and others not?", a: "Companies that waive the deposit build the risk into the insurance and the price. Others ask for a deposit blocked on a credit card and released after the rental." },
      ],
    },
    "no-credit-card": {
      name: "Car rental without a credit card",
      seoTitle: "Car rental in Cyprus without a credit card",
      desc: (o: St) => `Rent a car in Cyprus without a credit card: ${o.noCard} of ${o.count} cars accept a debit card or cash deposit. Prices and what to bring.`,
      lead: (o: St) => `${o.noCard} of the rental cars in Cyprus can be picked up without a credit card. The search below shows only those cars.`,
      body: `
<h2>Renting without a credit card</h2>
<p>Many international rental chains insist on an embossed credit card in the main driver's name. Local Cypriot companies are often more flexible: the offer says whether they accept a debit card or take the deposit in cash. Whatever the method, the card or cash must belong to the main driver, and the card must be a physical one.</p>
<h2>What to bring</h2>
<p>Your driving licence in Latin letters, your passport or ID, and the card or cash for the deposit shown in the offer. If the offer says "no deposit", you only pay the remaining rental price at pickup.</p>`,
      faq: (o: St) => [
        { q: "Can I rent a car in Cyprus with a debit card?", a: `Often, yes: ${o.noCard} of the ${o.count} cars in our search do not need a credit card. The offer shows whether a debit card or a cash deposit is accepted.` },
        { q: "Does the card have to be in my name?", a: "Yes, in the main driver's name, and physical: digital cards in a phone are not accepted." },
      ],
    },
    automatic: {
      name: "Automatic car rental",
      seoTitle: "Automatic car rental in Cyprus: prices",
      desc: (o: St) => `Automatic car rental in Cyprus: ${o.automatic} of ${o.count} cars are automatics, from small city cars to SUVs. Why it helps when driving on the left.`,
      lead: (o: St) => `${o.automatic} of the rental cars in Cyprus are automatics. The search below shows only automatic cars.`,
      body: `
<h2>Why an automatic in Cyprus</h2>
<p>Cyprus drives on the left, and rental cars are right-hand drive. If you are used to driving on the right, an automatic takes away the hardest part, changing gear with your left hand, and lets you concentrate on keeping left and on the clockwise roundabouts. Mountain roads in Troodos and the hills of Paphos also have many hill starts.</p>
<h2>Booking tips</h2>
<p>Automatics are the majority in Cyprus, but the cheapest small ones go first in summer. Check the gearbox in the offer: the search below already shows only automatics.</p>`,
      faq: (o: St) => [
        { q: "Are automatic rental cars common in Cyprus?", a: `Yes: ${o.automatic} of the ${o.count} cars in our search are automatics.` },
        { q: "Is driving on the left hard?", a: "The first hour takes concentration, especially at roundabouts, which go clockwise. An automatic and a short first drive outside town make it easier." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  guide: {
    "driving-in-cyprus": {
      name: "Driving in Cyprus",
      seoTitle: "Driving in Cyprus: rules, roads and tips",
      desc: "Driving in Cyprus: left-hand traffic, speed limits, roundabouts, parking, fuel, the roads you may not take a rental car on, and what to do after an accident.",
      lead: "Cyprus is easy to drive once you are used to keeping left. Here are the rules, the roads and the rental conditions that matter.",
      body: `
<h2>Keeping left</h2>
<p>Traffic in Cyprus drives on the left and cars are right-hand drive. Roundabouts go clockwise; traffic already on the roundabout has priority. On motorways the left lane is the driving lane and the right lane is for overtaking.</p>
<h2>Speed limits and checks</h2>
<p>The limits are 100 km/h on motorways, with a minimum of 65 km/h, 80 km/h on other roads and 50 km/h in towns, unless signs show otherwise. Fixed and mobile speed cameras are common, as are police checks for alcohol, seat belts and phone use.</p>
<h2>Roads</h2>
<p>Motorways connect Paphos, Limassol, Nicosia, Larnaca and Ayia Napa. Mountain roads in Troodos are paved but narrow and winding. Rental cars may only use paved roads: the Akamas peninsula, the Avakas Gorge, Lara Bay, the Blue Lagoon, the Adonis Baths and the tracks of the Cape Greko park are off limits, and insurance does not cover damage there.</p>
<h2>Parking and fuel</h2>
<p>Use municipal car parks in town centres; yellow lines at the kerb mean no parking. Many petrol stations work with card and cash machines at night and on Sundays.</p>
<h2>After an accident</h2>
<p>Call the rental company at once and get a police report: without it the insurance does not apply. Do not move the car before the police arrive unless it blocks traffic dangerously.</p>`,
      faq: [
        { q: "Is it hard to drive in Cyprus?", a: "Not once you are used to keeping left. Motorways are good, signs are in Greek and English, and an automatic makes the first days easier." },
        { q: "What are the speed limits in Cyprus?", a: "100 km/h on motorways (minimum 65 km/h), 80 km/h on other roads and 50 km/h in towns, unless signs say otherwise." },
        { q: "Can I drive a rental car on dirt roads in Cyprus?", a: "No. Rental terms allow paved roads only, and name the Akamas peninsula, the Avakas Gorge, Lara Bay, the Blue Lagoon, the Adonis Baths and the Cape Greko tracks." },
      ],
    },
    "north-cyprus": {
      name: "Rental car and Northern Cyprus",
      seoTitle: "Can you take a rental car to Northern Cyprus?",
      desc: "Can you drive a rental car from the Republic of Cyprus to Northern Cyprus? What the rental terms say, where to cross on foot and how to visit the north.",
      lead: "Cars rented in the Republic of Cyprus through Localrent may not be driven into Northern Cyprus. Here is how to visit the north anyway.",
      body: `
<h2>What the rental terms say</h2>
<p>Localrent's rental terms for Cyprus do not allow crossing into Northern Cyprus with the car, and the insurance does not cover it. Driving across anyway puts the whole value of the car on you if anything happens.</p>
<h2>How to visit the north</h2>
<p>In Nicosia, park outside the walls and walk across at the Ledra Street crossing into the northern part of the old town; take your passport or ID card. For Kyrenia, Bellapais or Famagusta, join a day tour or take a taxi from the northern side of the crossing. If you plan to spend several days in the north, rent a separate car there.</p>
<h2>Back in the south</h2>
<p>Pick up your rental car where you parked it. Goods bought in the north are subject to limits when you bring them back across the line.</p>`,
      faq: [
        { q: "Can I drive a rental car from Larnaca or Paphos to Northern Cyprus?", a: "Not with a car booked through Localrent: the rental terms forbid it, and the insurance would not cover the car there." },
        { q: "How can I visit Kyrenia or Famagusta without a car?", a: "Walk across in Nicosia at Ledra Street and take a taxi or bus from the northern side, or join a day tour that crosses by coach." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: S; lead: S; body: S; faq: QA[] }>,

  /** Methodology: how the car numbers are made. Facts only from scripts/rental/README.md and src/lib/rental.ts. */
  method: {
    name: "How the car numbers are made",
    seoTitle: "Cyprus car rental data: how we count cars and prices",
    desc: (m: Mt) => `How the Cyprus car rental numbers are made: a Localrent search on ${m.date} in ${m.n} towns and 2 airports, what each share means, what we leave out.`,
    lead: (m: Mt) => `Every car number on these pages comes from one Localrent search on ${m.date}: ${m.n} towns and 2 airports, a ${m.days}-day rental from ${m.pickup}. Here is how we count.`,
    /** HTML fragment. Keep the tags and links; translate the text. */
    body: (m: Mt) => `
<h2>Where the numbers come from</h2>
<p>Localrent lists cars of local Cypriot rental companies. We collect its search results through Localrent's official data connector, on ${m.date} for the current numbers.</p>
<ul>
<li><strong>Towns.</strong> For each of ${m.n} towns (${m.towns}) we run a ${m.days}-day search with pickup on ${m.pickup}, about six weeks after the snapshot. Larnaca (LCA) and Paphos (PFO) airports are searched separately, with pickup at the airport.</li>
<li><strong>Counts.</strong> We count every offer the search returns and, with the search's own filters, how many of them need no deposit, need no credit card, have an automatic gearbox, offer free cancellation or delivery in town, and how many fall into each car class.</li>
<li><strong>Cheapest cars.</strong> The car cards show the cheapest offers in each town, one card per model.</li>
<li><strong>Typical prices, deposits and car age.</strong> The search can count offers under a price, under a deposit or from a model year. We count at fixed steps (€15, €20, €25 … €150 a day; deposits from €0 to €2,000; years from 2015) and narrow the price down to the euro, so the median and the middle half of offers are exact for each town and airport. For the whole island they are read from all town counts together, between the two nearest steps. The same is done for a week from 15 August, and for automatics and manuals separately.</li>
<li><strong>Prices by month.</strong> Twelve more searches per town, each a ${m.days}-day rental starting on the 15th of the month. A month shows a dash when fewer than a quarter of the town's usual number of offers came back: far-ahead dates are opened by few companies, and their cheapest price is not typical.</li>
</ul>
<h2>Island-wide numbers</h2>
<p>The shares for the whole of Cyprus count all town offers together (${m.offers} offers). The number of cars for the island is the largest single town search (${m.count}), not the sum: many companies deliver across the island, so the same car appears in several towns.</p>
<h2>What each share means</h2>
<ul>
<li><strong>No deposit:</strong> the company blocks no security deposit at pickup. You still pay 15–20% of the price online when you book.</li>
<li><strong>No credit card:</strong> the company does not require a credit card; the offer shows how the deposit, if any, can be paid.</li>
<li><strong>Free cancellation:</strong> the offer is marked with free cancellation in the search; the deadline is in the offer.</li>
<li><strong>Automatic:</strong> an automatic gearbox.</li>
</ul>
<h2>What we leave out</h2>
<p>We do not rate or review companies and publish no reviews. We do not average deposits: a few very large ones would distort the mean, so we say which amount half of the cars stay within. Age limits and the excess differ from car to car; each offer shows its own. Prices change every day; the search box on each page shows today's.</p>
<h2>Who pays for this site</h2>
<p>Localrent pays this site a commission on bookings made through the search on these pages. The commission does not change the numbers, which come straight from the search.</p>
<h2>Data</h2>
<p>The town numbers are also available as a table: <a href="${m.csv}">cyprus-car-rental.csv</a> (UTF-8, one row per town and airport, with the typical prices, deposits and car age).</p>`,
    faq: (m: Mt) => [
      { q: "How fresh are the car rental numbers?", a: `They come from a Localrent search on ${m.date}. Prices change daily; the search box on each page shows today's prices and cars.` },
      { q: "Why does Cyprus show fewer cars than all the towns added up?", a: `Each town is a separate search, and many companies deliver across the island, so the same car appears in several towns. For Cyprus we show the largest town search (${m.count} cars); the shares count all ${m.offers} town offers together.` },
      { q: "Do you rate or review rental companies?", a: "No. We publish only counts from the search and the rental terms. Each offer shows the company's own deposit, insurance and cancellation rules." },
    ],
  },
};

export type RentDict = typeof rentEn;
