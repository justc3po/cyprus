// Golf, English: the reference for the other languages (same keys and signatures, `satisfies GolfDict`).
// Facts come only from src/data/golf/ and its sources; we have not played there on the portal's behalf, so no "we tried"
// and no ratings. Plain text only, no HTML. Club, hotel, designer and street names and Instagram handles stay in Latin
// script in every language. A language goes live once its file exists and every place has a text in it (lib/golf.ts).

export type S = string;
export interface QA { q: string; a: string }
export interface GolfText {
  /** where it is, in this language; the first part stands in the tables. The data's `place` is the fallback */
  place?: S;
  /** shown above the H1 and in lists */
  kicker: S;
  /** <title>, up to 60 characters */
  seoTitle: S;
  /** meta description, 70–160 characters; also the summary on the cards */
  desc: S;
  lead: S;
  /** values for the facts box: what it is, opening hours or season, prices */
  kind: S; hours: S; price: S;
  /** "What you need to play here": the answer to each question in one to three sentences; "" hides the row */
  need: { handicap: S; book: S; price: S; wear: S; clubs: S; age: S; cancel: S };
  body: { h: S; p: S[] }[];
  /** one line per Instagram post (by post id): what it shows, in our words */
  posts: Record<string, S>;
  /** a sentence above the "See Instagram posts" button: what the Instagram posts on the page show */
  photosText: S;
  faq: QA[];
}

export const golfEn = {
  nav: "Golf",
  /** /golf/: the courses, places to play without a handicap, two tables, general questions */
  index: {
    h1: "Golf in Cyprus",
    seoTitle: "Golf in Cyprus: courses, green fees and handicap rules",
    desc: "Golf in Cyprus: six 18-hole courses and four places to play without a handicap. Green fees for 2027, handicap limits, dress code, club hire and booking.",
    lead: "Six 18-hole courses, most of them near Paphos, and four places where you can hit a ball without a handicap or your own clubs. For each one: what it costs, who is let on the course, what to wear and how to book.",
    groups: { course: "18-hole courses", practice: "Without a handicap" },
    practiceP: "A driving range, a short par-3 course and two indoor simulators. Nobody asks for a certificate here, and it is a good place to find out whether you like golf before you pay for a full round.",
    /** the card that leads to /golf/how-to-play/ */
    needH: "What you need to play",
    needP: "The short version for an 18-hole course. The full guide has a list of what to pack and a plan for people who have never held a club.",
    need: [
      "A handicap of up to 28 for men and 36 for women at the strictest courses, with a certificate to show.",
      "A tee time booked in advance: online, by e-mail or by phone.",
      "A shirt with a collar, tailored shorts or trousers, golf shoes with soft spikes. No denim, no football kit.",
      "Clubs: every course hires them out, from €10 to €60 a round.",
      "€80 to €250 for 18 holes at the big courses, €50 at Vikla.",
    ],
    needCta: "The full guide",
    tableH: "Golf courses compared",
    /** y: the year of the prices */
    tableNote: (y: S) => `Prices are the clubs' own rates for one visitor and 18 holes in ${y}, from the cheapest season to the dearest. A dash means the club does not publish it. Press a name for its page.`,
    cols: { club: "Course", fee: "18 holes", hcp: "Handicap limit", cert: "Certificate", buggy: "Buggy", clubs: "Club hire", place: "Where", par: "Par and length" },
    table2H: "Where to play without a handicap",
    table2Note: "None of these places asks for a handicap certificate. The price is the lowest one we found, with what it buys.",
    cols2: { club: "Place", what: "What it is", from: "Price from", clubs: "Clubs", place: "Where" },
    howH: "How these pages are made",
    how: [
      "We have not played these courses on the portal's behalf, and we do not rate them. Each page brings together the club's own rules and price lists, the tourism ministry's golf brochure and dated price lists of golf travel agencies. Every source is listed at the bottom of the page.",
      "Where the sources disagree, for example about the handicap limit at Secret Valley, the page gives both answers and says to ask the club.",
      "The list covers the areas controlled by the Republic of Cyprus. Golf travel agencies sell the same rounds cheaper than the clubs' own rates, so it is worth comparing before you book.",
      "Photos stay on Instagram. Posts appear on a page only when you press “See Instagram posts”; until then the page loads nothing from Instagram.",
    ],
    faqH: "Golf in Cyprus: questions",
    faq: [
      { q: "How many golf courses are there in Cyprus?", a: "Six 18-hole courses in the areas controlled by the Republic: Aphrodite Hills, Eléa, Minthis and Secret Valley near Paphos, Limassol Greens in Limassol and the smaller Vikla in the hills above Limassol. There is also a 9-hole par-3 course, Marios Golf Park, in Chloraka." },
      { q: "How much does a round of golf cost?", a: "In 2027 a visitor pays €80 to €120 at Secret Valley, €105 to €160 at Minthis, €130 to €160 at Eléa, €115 to €185 at Limassol Greens and €148 to €250 at Aphrodite Hills. The last two include a seat in a buggy. Vikla charged €50 in 2026." },
      { q: "Can I play golf in Cyprus without a handicap?", a: "At Vikla, yes, at any time. Minthis lets players without a certificate book from 11:30. The other courses set a handicap limit, usually between 28 and 45. Driving ranges, the academy course at Aphrodite Hills, Marios Golf Park and the simulators are open to everyone." },
      { q: "When is the best time for golf in Cyprus?", a: "Courses are open all year. March to May and October to November are the most comfortable and the dearest. December to mid-February is mild and cheaper: €80 instead of €120 at Secret Valley, for example. In July and August book the earliest tee time or the evening rate." },
      { q: "Is there golf near Ayia Napa or Protaras?", a: "No, there is no course open to visitors in the east of the island. The nearest place is an indoor simulator in Aradippou, next to Larnaca. The nearest 18-hole courses open to visitors are Vikla and Limassol Greens in the Limassol district." },
      { q: "Can visitors play on the British bases?", a: "Joint Services Golf Club Dhekelia is inside the base and is not open to the general public. There is also a course in the Happy Valley at Episkopi. We found no current rules for visitors, so ask the club before you drive there." },
    ] as QA[],
  },
  /** /golf/how-to-play/ */
  guide: {
    crumb: "What you need",
    h1: "What you need to play golf in Cyprus",
    seoTitle: "Playing golf in Cyprus: handicap, dress code, booking",
    desc: "What you need to play golf in Cyprus: handicap certificate, tee time, dress code, clubs and buggy, prices and cancellation. With a plan for complete beginners.",
    lead: "To play 18 holes you need a handicap, a booked tee time, the right clothes and clubs, your own or hired. If you have never played, you need none of that: start on a driving range or with a lesson. Here is each step, with the rules of the Cyprus clubs.",
    steps: [
      { h: "1. Check your handicap", p: [
        "A handicap is a number that shows how well you play: the lower, the better. Clubs use it to keep the round moving. The usual limit in Cyprus is 28 for men and 36 for women at Aphrodite Hills and Eléa, 36 for everyone at Minthis, and 36 for men and 45 for women at Limassol Greens. Vikla has no limit. For Secret Valley the sources differ, so ask the club.",
        "Bring proof: a certificate from your home club or federation, on paper or in its app. Minthis requires a current certificate from everyone who plays before 11:30. At Aphrodite Hills and Eléa it is advised rather than compulsory, but the staff on the course may move a slow group to the forward tees or ask it to leave without a refund.",
      ] },
      { h: "2. Book a tee time", p: [
        "You cannot just walk onto a course: you book a start time, called a tee time. Groups start every 9 minutes, up to four players together, and a pair may be joined by another pair. Book on the club's site, by e-mail or by phone. In spring, October and November do it well ahead, at other times a few days are enough.",
        "Have ready the names of all players, their handicaps, and what you want to hire: clubs, a buggy or a trolley. Reserve hire clubs and a buggy together with the tee time, because there are only so many of them.",
      ] },
      { h: "3. Dress for the course", p: [
        "All the big courses have a dress code and may refuse to let you play. Wear a shirt with a collar and sleeves; women may wear a sleeveless one if it has a collar. Shorts, trousers and skirts should be tailored, and shorts about knee length. Denim, tracksuits, football shirts, beachwear and sandals are not allowed.",
        "Wear golf shoes with soft spikes or without spikes. Metal spikes are banned. Minthis also accepts clean trainers; Eléa does not. On a driving range or at a lesson, ordinary comfortable clothes and trainers are usually fine.",
      ] },
      { h: "4. Clubs, balls and a buggy", p: [
        "Each player needs their own bag and clubs: sharing a set is not allowed at Aphrodite Hills, Minthis and Limassol Greens. A hired set costs €40 to €60 a round at the big courses and €10 at Vikla. Buy balls and tees in the pro shop and take more than you think you need.",
        "A seat in a buggy is included in the price at Aphrodite Hills, where it is compulsory, and at Limassol Greens. Elsewhere a buggy for two costs about €45 to €50, €30 at Vikla, and you may walk with a trolley for €5 to €20. The driver must be 18 or older; Minthis also asks for a driving licence.",
      ] },
      { h: "5. Know what you will pay", p: [
        "The fee for a round is called a green fee. It depends on the season: March to May and mid-September to November are dear, winter and summer are cheaper. In 2027 the big courses charge from €80 to €250 for 18 holes.",
        "To pay less, take nine holes or a late start, the so-called twilight rate, often from 2 pm. Juniors pay from about 30% to two thirds of the adult fee. Some clubs take the full payment in advance: at Minthis it is due 14 days before the round.",
      ] },
      { h: "6. Check the cancellation terms", p: [
        "They differ a lot. Eléa refunds you up to 4 days before the round. Minthis wants 14 days, or 48 hours if you booked less than two weeks ahead. Aphrodite Hills and Limassol Greens want 30 days, 7 days for a booking made within a month and 24 hours for one made within a week. If you do not turn up, expect to pay in full.",
        "If the course is closed because of the weather, clubs usually give a voucher for another round instead of money.",
      ] },
      { h: "7. On the day", p: [
        "Come 45 to 60 minutes early: check in at the pro shop, pick up the clubs, hit a few balls on the range. A round takes about four and a half hours. Take water, a hat and sun cream even in spring.",
        "Keep up with the group in front, rake the sand after a bunker shot and repair the marks your ball leaves on the green. Children play with an adult: under 12 at Aphrodite Hills and Limassol Greens, under 15 at Eléa and under 16 at Minthis.",
      ] },
    ],
    packH: "What to take with you",
    pack: [
      "Handicap certificate, on paper or in your federation's app",
      "Booking confirmation",
      "Shirt with a collar, tailored shorts or trousers",
      "Golf shoes with soft spikes or no spikes",
      "Clubs in your own bag, or a hire set you have reserved",
      "Balls, tees, a glove and a pitch mark repairer",
      "Water, a hat, sunglasses and sun cream",
      "Driving licence, if you want a buggy at Minthis",
    ],
    firstH: "Never played? Start here",
    firstP: "You do not need a handicap, clubs or special clothes for the first try. A simple order that works:",
    /** the numbered plan for beginners; `to`: slug of the page the step links to */
    first: [
      { t: "Hit a bucket of balls", p: "At Limassol Greens the range lends clubs for free and you pay only for the balls. At The Range in Peyia you hire a bay by the hour and up to six people share it.", to: "limassol-greens" },
      { t: "Take a lesson", p: "Clubs run them for complete beginners, in English, at Vikla also in Russian. Vikla charges €30 an hour for one adult, Eléa from €80, Minthis €85 for 45 minutes.", to: "vikla-golf" },
      { t: "Play a short course", p: "The six-hole academy course at Aphrodite Hills and the nine short holes of Marios Golf Park are made for this. No handicap is needed.", to: "marios-golf-park" },
      { t: "Go to a full course", p: "Vikla takes players of any level. Minthis lets you book without a certificate from 11:30, but you must keep pace. Ask your coach whether you are ready.", to: "minthis-golf-club" },
    ],
    termsH: "Golf words on the price list",
    terms: [
      { t: "Green fee", d: "the price of a round for a visitor" },
      { t: "Tee time", d: "the time your group starts" },
      { t: "Twilight", d: "a cheaper late start; you play until it gets dark" },
      { t: "Buggy", d: "an electric cart for two players and two bags" },
      { t: "Trolley", d: "a small cart you pull or that drives itself, for one bag" },
      { t: "Par", d: "how many strokes a good player needs for a hole or the whole course" },
      { t: "Driving range", d: "a field where you practise long shots and pay for balls" },
      { t: "Pro shop", d: "the club's shop and front desk, where you check in" },
    ],
    faqH: "Before the first round: questions",
    faq: [
      { q: "Do I need a handicap certificate in Cyprus?", a: "Take one if you have it. Minthis requires it before 11:30, Aphrodite Hills and Eléa advise it, Limassol Greens sets a limit of 36 for men and 45 for women, and Vikla does not ask." },
      { q: "Can a complete beginner play an 18-hole course?", a: "Only at Vikla without conditions. The other clubs ask beginners to start with a lesson, a driving range or a short course, so that nobody waits behind them." },
      { q: "What happens if I come in jeans or a T-shirt?", a: "You may not be let onto the course. Pro shops sell shirts and shorts, but it is cheaper to pack a polo shirt and plain shorts." },
      { q: "Do I have to bring my own clubs?", a: "No. All the courses hire out sets. Say when booking whether you need men's, women's or junior clubs, right-handed or left-handed." },
      { q: "Can I walk instead of taking a buggy?", a: "At Eléa, Minthis, Secret Valley and Vikla, yes. At Aphrodite Hills a buggy is compulsory, and a seat in it is already in the price." },
    ] as QA[],
    checked: (d: S) => `Rules and prices checked on ${d}. Clubs change them every season, so read the terms in your booking.`,
    note: "Each club's own rules are on its page.",
    cta: "All golf courses",
  },
  /** home page tile and block */
  portal: {
    /** n: number of places in the section */
    d: (n: S) => `${n} places to play, from championship courses to a simulator: prices, handicap limits and what to bring.`,
    k: "Golf",
    h: "Fairways above the sea",
    s: (_n: S) => "places to play golf",
    p: (v: { n: S; courses: S }) => `${v.courses} courses with 18 holes, a driving range, a par-3 course and two simulators: green fees for 2027, handicap limits, dress code and how to book.`,
    cta: "All golf courses",
    alt: "Sunlight over a bunker and olive trees at Aphrodite Hills golf course",
  },
  ui: {
    factsH: "At a glance",
    /** heading of the checklist on a club's page */
    needH: "What you need to play here",
    /** row labels of that checklist */
    need: { handicap: "Handicap", book: "Booking", price: "Price", wear: "What to wear", clubs: "Clubs and buggy", age: "Children", cancel: "Cancellation" } as Record<S, S>,
    guideLink: "What you need to play golf in Cyprus: the full guide",
    since: "Since",
    place: "Where",
    address: "Address",
    kind: "Type",
    price: "Price",
    hours: "Hours",
    par: "Par and length",
    designer: "Designer",
    extras: "What is there",
    map: "Open in Google Maps",
    website: "Website",
    booking: "Book a tee time",
    phone: "Phone",
    checked: (d: S) => `Checked on ${d}. Prices and rules change every season: look at the club's site or phone before you go.`,
    photosH: (n: S) => `${n} on Instagram`,
    own: "The club's post",
    guest: "Visitor's post",
    load: "See Instagram posts",
    frame: (by: S) => `Instagram post by @${by}`,
    faqH: (n: S) => `${n}: questions`,
    sourcesH: "Sources",
    sourcesNote: "We have not played here ourselves. This page is put together from the sources below, in our own words.",
    kindSrc: {
      own: "the club's own site or pages", official: "official source", map: "map", site: "website", instagram: "Instagram post",
      review: "review", guide: "travel guide", listing: "price list or listing", news: "news article",
    } as Record<S, S>,
    feature: {
      range: "Driving range", lessons: "Lessons", "academy-course": "Short practice course", simulator: "Simulator", floodlit: "Floodlit holes", food: "Food", "mini-golf": "Mini golf",
    } as Record<S, S>,
    /** m: par, l: length in metres */
    parLen: (m: S, l: S) => `Par ${m}, ${l} m`,
    /** men / women */
    hcp: (m: S, w: S) => `${m} men, ${w} women`,
    hcpOpen: "No limit",
    hcpAsk: "Ask the club",
    cert: { required: "Required", bring: "Advised", no: "Not needed" } as Record<S, S>,
    included: "Included",
    /** chips on the cards; p: price or price range */
    feeChip: (p: S) => `18 holes ${p}`,
    hcpChip: (m: S, w: S) => `Handicap up to ${m} / ${w}`,
    noHcpChip: "No handicap needed",
    buggyChip: "Buggy included",
    clubsChip: "Clubs included",
    /** what the lowest price of a practice place buys; p: the price */
    unit: { bay: (p: S) => `${p} per bay an hour`, room: (p: S) => `${p} per room an hour`, nine: (p: S) => `${p} for 9 holes` } as Record<S, (p: S) => S>,
    moreH: "More golf in Cyprus",
    weatherLink: (n: S) => `Weather in ${n} by month`,
    rentLink: (n: S) => `Car rental in ${n}`,
  },
};
export type GolfDict = typeof golfEn;
