// Motorbike, scooter and quad rental, Hebrew. Same keys and signatures as en.ts.
// As in ../he.ts and ../food/he.ts, Hebrew does not decline names: prepositions are prefixes attached to the name as
// given («באיה נאפה»); before Latin script, a number or € they take a maqaf («ב־Pafos Rentals»). Company names,
// Instagram handles and street names stay in Latin script. Text direction (RTL) is set by the page.
import type { BikesDict, S } from "./en";

/** One-letter prefix (ב, מ, ל, ו…) on a word: attached to Hebrew, with a maqaf before anything else. */
const pre = (p: string, s: string) => (/^[א-ת]/.test(s) ? p + s : `${p}־${s}`);
/** "in X" for a place name. */
const at = (n: string) => pre("ב", n);

export const bikesHe = {
  nav: "אופנועים וטרקטורונים",
  /** /bike-and-quad-rental/: towns, a pointer to the rules page and how the pages are made */
  index: {
    h1: "השכרת אופנועים וטרקטורונים בקפריסין",
    seoTitle: "השכרת קטנועים, אופנועים וטרקטורונים בקפריסין, לפי עיר",
    desc: "השכרת קטנוע, אופנוע, טרקטורון או באגי בקפריסין, עיר אחר עיר: מחירים, פיקדונות, הרישיון שכל חברה דורשת, והכללים.",
    lead: "עמוד לכל חברת השכרה, לפי עיר: מה היא משכירה, המחירים והפיקדונות כפי שהיא מפרסמת אותם, איזה רישיון היא דורשת והאם היא פתוחה בחורף. הכללים לרוכבים נמצאים בעמוד נפרד.",
    listH: "חברות השכרה",
    townsH: "ערים",
    count: (n: S) => `חברות: ${n}`,
    rulesCta: "רישיון, קסדות ואיפה מותר לנסוע בטרקטורון: הכללים",
    howH: "איך העמודים האלה נבנים",
    how: [
      "לא שכרנו כלים מהחברות האלה מטעם האתר, ואנחנו לא נותנים להן ציונים. כל עמוד מרכז את מה שהחברה מפרסמת על עצמה, את מה שפרסמו הלקוחות שלה וביקורות שפורסמו, וכל המקורות מופיעים בתחתית העמוד.",
      "המחירים משתנים לפי העונה. לכל מחיר בעמודים האלה מצוינים התאריך והמקור שלו; לפני שמזמינים, כדאי לבדוק באתר של החברה עצמה.",
      "התמונות נשארות באינסטגרם. הפוסטים מופיעים בעמוד רק כשלוחצים על „לפוסטים באינסטגרם”; עד אז העמוד לא טוען שום דבר מאינסטגרם.",
    ],
  },
  rules: {
    crumb: "כללים",
    statsH: "במספרים",
    faqH: "כללים: שאלות",
    checked: (d: S) => `בדיקה אחרונה: ${d}.`,
    note: "זהו סיכום של מה שאומרים החוק, הרשויות וחברות הביטוח, ולא ייעוץ משפטי. הכללים משתנים: כדאי לבדוק את המקורות לפני שיוצאים לרכוב.",
  },
  ui: {
    factsH: "במבט חטוף",
    since: "פועלת מאז",
    vehicles: "מה משכירים",
    prices: "מחירים",
    licence: "רישיון",
    season: "מתי פתוח",
    address: "כתובת",
    map: "פתיחה ב־Google Maps",
    website: "אתר",
    phone: "טלפון",
    checked: (d: S) => `בדיקה אחרונה: ${d}. המחירים והשעות משתנים: כדאי להציץ באתר או באינסטגרם של החברה לפני שיוצאים.`,
    checkedNoIg: (d: S) => `בדיקה אחרונה: ${d}. המחירים והשעות משתנים: כדאי להתקשר לחברה לפני שיוצאים.`,
    photosH: (n: S) => `${n} באינסטגרם`,
    own: "פוסט של החברה",
    guest: "פוסט של לקוח",
    load: "לפוסטים באינסטגרם",
    frame: (by: S) => `פוסט באינסטגרם של @${by}`,
    faqH: (n: S) => `${n}: שאלות`,
    sourcesH: "מקורות",
    notesH: "כדאי לדעת",
    sourcesNote: "לא שכרנו כאן בעצמנו. העמוד הזה מבוסס על המקורות שלמטה, במילים שלנו.",
    kind: {
      own: "האינסטגרם או הפייסבוק של החברה", site: "האתר של החברה", instagram: "פוסט של לקוח באינסטגרם", review: "ביקורת",
      guide: "מדריך טיולים", listing: "דף באינדקס", news: "כתבה חדשותית", law: "חוק", authority: "דף רשמי", insurer: "חברת ביטוח", stats: "סטטיסטיקה",
    } as Record<S, S>,
    veh: { scooter: "קטנועים", motorbike: "אופנועים", quad: "טרקטורונים", buggy: "באגי", "e-bike": "אופניים חשמליים", bicycle: "אופניים" } as Record<S, S>,
    weatherLink: (n: S) => `מזג האוויר ${at(n)} לפי חודשים`,
    rentLink: (n: S) => `השכרת רכב ${at(n)}`,
    foodLink: (n: S) => `מסעדות ${at(n)}`,
    rulesLink: "כללים לרוכבים בקפריסין: רישיון, קסדות, טרקטורונים",
    allYear: "פתוחה כל השנה",
    seasonal: "סגורה בחורף",
  },
} satisfies BikesDict;
