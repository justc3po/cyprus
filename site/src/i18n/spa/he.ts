// Spas, hammams, banyas and saunas, Hebrew. Same keys and signatures as en.ts.
// As in ../he.ts, ../food/he.ts and ../bikes/he.ts, Hebrew does not decline names: prepositions are prefixes attached
// to the name as given («בניקוסיה»); before Latin script, a number or € they take a maqaf («ב־Hamam Omerye»). Place and
// hotel names, Instagram handles and street names stay in Latin script; only the photo caption writes חמאם עומרייה.
// A hammam is «חמאם», a banya «באניה» (the Russian steam bath), a day spa «דיי ספא». A place («מקום») is masculine, so
// the facts and badges say «פועל», «פתוח», «סגור». Text direction (RTL) is set by the page.
import type { SpaDict, S } from "./en";

const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;
/** One-letter prefix (ב, מ, ל, ו…) on a word: attached to Hebrew, with a maqaf before anything else. */
const pre = (p: string, s: string) => (/^[א-ת]/.test(s) ? p + s : `${p}־${s}`);
/** "in X" for a place name. */
const at = (n: string) => pre("ב", n);

export const spaHe = {
  nav: "ספא וסאונה",
  /** /spa/: towns and how the pages are made */
  index: {
    h1: "ספא, חמאמים וסאונות בקפריסין",
    seoTitle: "ספא, חמאמים, באניות וסאונות בקפריסין, לפי עיר",
    desc: "חמאמים, באניות רוסיות, סאונות ודיי ספא בקפריסין, עיר אחר עיר: מה יש בפנים, מחירים עם תאריכים, הזמנה מראש וחודשי הפעילות.",
    lead: "עמוד לכל מקום, לפי עיר: חמאמים טורקיים ועות'מאניים, באניות רוסיות, מתחמי סאונה, דיי ספא וספא של מלונות שמקבלים גם אורחים מבחוץ. מה יש בפנים, איך מתנהל ביקור, המחירים כפי שהם מפורסמים והאם המקום פתוח בחורף.",
    townsH: "ערים",
    listH: "מקומות",
    count: (n: S) => `מקומות: ${n}`,
    howH: "איך העמודים האלה נבנים",
    how: [
      "לא ביקרנו במקומות האלה מטעם האתר, ואנחנו לא נותנים להם ציונים. כל עמוד מרכז את מה שהמקום מפרסם על עצמו, את מה שפרסמו המבקרים בו ואת מה שנכתב עליו בעיתונות, וכל המקורות מופיעים בתחתית העמוד.",
      "המחירים והשעות משתנים. לכל מחיר בעמודים האלה מצוינים התאריך והמקור שלו; לפני שיוצאים כדאי לבדוק מול המקום עצמו, ולהזמין מראש אם הוא מבקש.",
      "התמונות נשארות באינסטגרם. הפוסטים מופיעים בעמוד רק כשלוחצים על „לפוסטים באינסטגרם”; עד אז העמוד לא טוען שום דבר מאינסטגרם.",
    ],
    tableH: "כל הספא והסאונות בטבלה אחת",
    tableNote: "המחירים כפי שפרסם כל מקום, עם התאריך. כדאי לבדוק מול המקום לפני שיוצאים.",
    cols: { place: "מקום", town: "עיר", type: "סוג", price: "מחירים", season: "פתוח" },
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${one(n) ? "מקום אחד" : `${n} מקומות`}: חמאמים, באניות, סאונות וספא, עיר אחר עיר`,
    k: "ספא וסאונה",
    h: "חמאמים, באניות וספא",
    s: (n: S) => (one(n) ? "מקום עם עמוד משלו" : "מקומות עם עמוד משלהם"),
    p: (v: { n: S; towns: S }) => `${one(v.n) ? "מקום אחד" : `${v.n} מקומות`} ${one(v.towns) ? "בעיר אחת" : `${at(v.towns)} ערים`}: חמאמים עות'מאניים, באניות רוסיות, מתחמי סאונה, דיי ספא וספא של מלונות שפתוחים גם לאורחים מבחוץ. מה יש בפנים, מחירים עם התאריך שלהם, והאם צריך להזמין מראש.`,
    cta: "כל מתחמי הספא והסאונה",
    alt: "הכיפות וקירות האבן של חמאם עומרייה העות'מאני בעיר העתיקה של ניקוסיה",
    count: (n: S) => `מתחמי ספא: ${n}`,
  },
  ui: {
    factsH: "במבט חטוף",
    since: "פועל מאז",
    kind: "מה זה",
    hotel: "מלון",
    price: "מחירים",
    season: "מתי פתוח",
    address: "כתובת",
    map: "פתיחה ב־Google Maps",
    website: "אתר",
    phone: "טלפון",
    checked: (d: S) => `בדיקה אחרונה: ${d}. המחירים והשעות משתנים: כדאי להציץ באתר או באינסטגרם של המקום לפני שיוצאים.`,
    checkedNoIg: (d: S) => `בדיקה אחרונה: ${d}. המחירים והשעות משתנים: כדאי להתקשר למקום לפני שיוצאים.`,
    photosH: (n: S) => `${n} באינסטגרם`,
    own: "פוסט של המקום",
    guest: "פוסט של אורח",
    load: "לפוסטים באינסטגרם",
    frame: (by: S) => `פוסט באינסטגרם של @${by}`,
    faqH: (n: S) => `${n}: שאלות`,
    sourcesH: "מקורות",
    sourcesNote: "לא ביקרנו כאן בעצמנו. העמוד הזה מבוסס על המקורות שלמטה, במילים שלנו.",
    kindSrc: {
      own: "האינסטגרם או הפייסבוק של המקום", site: "האתר של המקום", instagram: "פוסט של אורח באינסטגרם", review: "ביקורת",
      guide: "מדריך טיולים", listing: "דף באינדקס", news: "כתבה חדשותית",
    } as Record<S, S>,
    kinds: { hammam: "חמאם", banya: "באניה", sauna: "סאונה", spa: "ספא" } as Record<S, S>,
    weatherLink: (n: S) => `מזג האוויר ${at(n)} לפי חודשים`,
    rentLink: (n: S) => `השכרת רכב ${at(n)}`,
    foodLink: (n: S) => `מסעדות ${at(n)}`,
    allYear: "פתוח כל השנה",
    seasonal: "סגור בחורף",
  },
} satisfies SpaDict;
