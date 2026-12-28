// Water parks, Hebrew. Same keys and signatures as en.ts.
// As in ../wineries/he.ts and ../beaches/he.ts, Hebrew does not decline names: prepositions are prefixes attached to the
// name as given («בלימסול»); before Latin script, a number or € they take a maqaf («ב־WaterWorld», «ב־€50»). Park, slide
// and hotel names, street names and Instagram handles stay in Latin script; towns are spelled as in ../names/he.json and
// the beaches section. A water park is «פארק מים» (masculine), a lazy river «נהר עצל», a wave pool «בריכת גלים», a hotel
// day pass «כרטיס יומי», as in ../daypass/he.ts. Text direction (RTL) is set by the page.
import type { ParksDict, QA, S } from "./en";

const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;
/** One-letter prefix (ב, מ, ל, ו…) on a word: attached to Hebrew, with a maqaf before anything else. */
const pre = (p: string, s: string) => (/^[א-ת]/.test(s) ? p + s : `${p}־${s}`);
/** "in X" for a place name. */
const at = (n: string) => pre("ב", n);
/** «מקום אחד», «13 מקומות» */
const places = (n: S) => (one(n) ? "מקום אחד" : `${n} מקומות`);

export const parksHe = {
  nav: "פארקי מים",
  /** /water-parks/: the parks, the sea parks, hotels with slides, one table, general questions */
  index: {
    h1: "פארקי מים בקפריסין",
    seoTitle: "פארקי מים בקפריסין: מחירי כרטיסים, מגלשות ועונה",
    desc: "השוואה של פארקי המים בקפריסין: WaterWorld, Fasouri Watermania, Aphrodite, פארקים צפים ומלונות עם מגלשות. מחירים, מגבלות גובה ועונה.",
    lead: "בקפריסין יש שלושה פארקי מים גדולים, אחד ליד איה נאפה, אחד ליד לימסול ואחד ליד פאפוס, ולצידם פארקים צפים בים ומלונות שנותנים למבקרי יום להשתמש במגלשות שלהם. כאן הם מופיעים זה לצד זה: מחירי הכרטיסים עם התאריכים שלהם, מגבלות גובה, חודשי הפתיחה ומה יש לילדים קטנים.",
    groups: { park: "פארקי מים גדולים", sea: "פארקים בים", hotel: "מלונות עם מגלשות" },
    hotelP: "המלונות האלה מוכרים כרטיס יומי למי שלא מתארח בהם. המחיר הוא לכרטיס היומי כולו, ומה שכלול בו משתנה ממלון למלון.",
    tableH: "כל פארקי המים בטבלה אחת",
    /** n: number of rows in the table */
    tableNote: (n: S) => `${places(n)}. המחירים הם לכרטיס ליום מלא או לכרטיס יומי במלון, עם השנה שממנה הם; מקף פירושו שלא מצאנו מחיר. לחיצה על שם פותחת את העמוד של המקום.`,
    cols: { park: "פארק או מלון", place: "איפה", kind: "סוג", adult: "מבוגרים", child: "ילדים", extras: "מה יש במקום", season: "עונה" },
    /** a price for less than a day; p: the price */
    halfHour: (p: S) => `${p} לחצי שעה`,
    howH: "איך העמודים האלה נבנים",
    how: [
      "לא ביקרנו בפארקים האלה מטעם האתר, ואנחנו לא נותנים להם ציונים. כל עמוד מרכז את מה שהפארק מפרסם על עצמו, את העיתונות וביקורות מתוארכות של מבקרים, וכל המקורות מופיעים בתחתית העמוד.",
      "את מחירי המלונות קיבלנו בשיחות טלפון שלנו למלונות בדצמבר 2026. מחירי הפארקים הם האחרונים שהפארקים פרסמו; רובם יקבעו מחירים חדשים לעונת 2027.",
      "כל פארק סופר את המגלשות שלו בדרך משלו, לעיתים קרובות יחד עם הבריכות, ולכן אנחנו מביאים את המספרים האלה כדברי הפארק על עצמו.",
      "התמונות נשארות באינסטגרם. הפוסטים מופיעים בעמוד רק כשלוחצים על „לפוסטים באינסטגרם”; עד אז העמוד לא טוען שום דבר מאינסטגרם.",
    ],
    faqH: "פארקי מים בקפריסין: שאלות",
    faq: [
      { q: "כמה עולה פארק מים בקפריסין?", a: "בקיץ 2026 כרטיס למבוגר עלה €50 ב־WaterWorld באיה נאפה (€47 באינטרנט) ו־€36 ב־Aphrodite Waterpark בפאפוס, שבו ילדים בני 3 עד 11 שילמו €20. Fasouri Watermania בלימסול לא פרסם מחיר ליום. כרטיסים יומיים במלונות עם מגלשות מתחילים ב־€20 למבוגר ב־King Evelthon." },
      { q: "מתי פארקי המים פתוחים?", a: "בחצי השנה החם. ב־2026 Aphrodite נפתח בסוף מרץ, WaterWorld ב־2 באפריל ו־Fasouri ב־8 במאי; Fasouri נסגר ב־11 באוקטובר והשניים האחרים בסוף אוקטובר. אף אחד מהשלושה לא פועל בחורף." },
      { q: "איזה פארק מים הכי מתאים לילדים קטנים?", a: "בשלושת הפארקים הגדולים יש אזור ילדים נפרד עם בריכות רדודות ומגלשות קטנות, וילדים מתחת לגיל 3 נכנסים בחינם ל־WaterWorld ול־Aphrodite. ברוב המגלשות הגדולות נדרש גובה של כ־1.20 מטר, כך שלפעוטות יכול להספיק מלון עם פארק מים קטן לילדים." },
      { q: "יש מגבלת גובה במגלשות?", a: "כן, ברוב המגלשות הגדולות: בדרך כלל 1.20 מטר, ו־1.40 מטר בתלולות ביותר ב־WaterWorld. בחלקן יש גם מגבלות משקל או גיל. בעמוד של כל פארק מופיעות המגבלות שמצאנו." },
      { q: "אפשר להשתמש במגלשות של מלון בלי להתארח בו?", a: "בחלק מהמלונות כן, עם כרטיס יומי. ל־King Evelthon ול־Leonardo Laura Beach & Splash שליד פאפוס יש פארקי מים משלהם, ובכמה מלונות בלימסול יש בריכה עם מגלשה אחת או שתיים." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of places in the table */
    d: (n: S) => `${places(n)} עם מגלשות: פארקים גדולים, פארקים בים ומלונות, עם מחירים ועונה.`,
    k: "פארקי מים",
    h: "מגלשות, גלים ונהרות עצלים",
    s: (n: S) => (one(n) ? "מקום עם מגלשות מים או משחקי מים" : "מקומות עם מגלשות מים או משחקי מים"),
    p: (v: { n: S; hotels: S }) => `שלושה פארקי מים גדולים, פארקים צפים בים ${one(v.hotels) ? "ומלון אחד שנותן" : `ו־${v.hotels} מלונות שנותנים`} למבקרי יום להשתמש במגלשות או בפארק המים הקטן לילדים: מחירי כרטיסים עם תאריכים, מגבלות גובה וחודשי פתיחה.`,
    cta: "כל פארקי המים",
    alt: "בריכת הגלים והמגלשות ב־WaterWorld באיה נאפה",
  },
  ui: {
    factsH: "במבט חטוף",
    since: "פועל מאז",
    place: "איפה",
    address: "כתובת",
    kind: "סוג",
    tickets: "כרטיסים",
    hours: "שעות",
    season: "עונה",
    extras: "מה יש במקום",
    map: "פתיחה ב־Google Maps",
    website: "אתר",
    phone: "טלפון",
    checked: (d: S) => `בדיקה אחרונה: ${d}. המחירים והשעות משתנים בכל עונה: כדאי להציץ באתר של הפארק או להתקשר לפני שיוצאים.`,
    photosH: (n: S) => `${n} באינסטגרם`,
    own: "פוסט של הפארק",
    guest: "פוסט של מבקר",
    load: "לפוסטים באינסטגרם",
    frame: (by: S) => `פוסט באינסטגרם של @${by}`,
    faqH: (n: S) => `${n}: שאלות`,
    sourcesH: "מקורות",
    sourcesNote: "לא ביקרנו כאן בעצמנו. העמוד הזה מבוסס על המקורות שלמטה, במילים שלנו.",
    kindSrc: {
      own: "האתר או העמודים של הפארק", official: "מקור רשמי", map: "מפה", site: "אתר", instagram: "פוסט באינסטגרם",
      review: "ביקורת", guide: "מדריך טיולים", listing: "דף באינדקס", news: "כתבה חדשותית",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    kinds: { park: "פארק מים", "sea-park": "פארק בים", hotel: "מלון" } as Record<S, S>,
    feature: {
      slides: "מגלשות", "wave-pool": "בריכת גלים", "lazy-river": "נהר עצל", "kids-area": "אזור ילדים", food: "אוכל",
      lockers: "לוקרים", sunbeds: "מיטות שיזוף", parking: "חניה", transfer: "הסעה מהמלונות",
    } as Record<S, S>,
    /** chips with prices; p: the price ("€36") */
    adultChip: (p: S) => `מבוגרים ${p}`,
    childChip: (p: S) => `ילדים ${p}`,
    allYear: "פתוח כל השנה",
    seasonal: "סגור בחורף",
    /** chip on a hotel's card; p: the adult price of its day pass */
    dayPass: (p: S) => `כרטיס יומי ${p}`,
    moreH: "עוד פארקי מים בקפריסין",
    weatherLink: (n: S) => `מזג האוויר ${at(n)} לפי חודשים`,
    rentLink: (n: S) => `השכרת רכב ${at(n)}`,
    beachLink: (n: S) => `החוף: ${n}`,
  },
} satisfies ParksDict;
