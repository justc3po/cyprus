// Wineries, Hebrew. Same keys and signatures as en.ts.
// As in ../spa/he.ts and ../food/he.ts, Hebrew does not decline names: prepositions are prefixes attached to the name as
// given («באומודוס»); before Latin script, a number or € they take a maqaf («ב־Omodos», «ב־2019»). Winery names, grape
// names (Xynisteri, Maratheftiko…), "Commandaria", Instagram handles and street names stay in Latin script; village and
// area names are written as the rest of the Hebrew site writes them (i18n/names/he.json, ../hikes/he.ts). A winery
// («יקב») is masculine, so the facts and chips say «פועל», «פתוח», «סגור». The designated driver is «נהג תורן».
// Text direction (RTL) is set by the page.
import type { WineriesDict, S } from "./en";

const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;
/** One-letter prefix (ב, מ, ל, ו…) on a word: attached to Hebrew, with a maqaf before anything else. */
const pre = (p: string, s: string) => (/^[א-ת]/.test(s) ? p + s : `${p}־${s}`);
/** "in X" for a place name. */
const at = (n: string) => pre("ב", n);
/** "n wineries", with the singular for one. */
const wineries = (n: S) => (one(n) ? "יקב אחד" : `${n} יקבים`);

export const wineriesHe = {
  nav: "יקבים",
  /** /wineries/: wine areas, every winery in one table, how the pages are made, general questions */
  index: {
    h1: "יקבים בקפריסין",
    seoTitle: "יקבים בקפריסין: טעימות, סיורים וכפרי היין",
    desc: "יקבים בקפריסין שמקבלים מבקרים, אזור אחר אזור: טעימות וסיורים, האם להזמין מראש, שעות ומחירים עם תאריכים, זני ענבים מקומיים והדרך לשם.",
    lead: "עמוד לכל יקב שפותח את דלתותיו למבקרים, לפי אזורי יין: כפרי היין שמעל לימסול, גבעות פיציליה בטרודוס, הרמות של פאפוס והגבעות של לרנקה. מה כולל הביקור, האם צריך להזמין מראש, השעות ומחירי הטעימות כפי שפורסמו, וזני הענבים המקומיים שכל יקב עובד איתם.",
    areasH: "אזורי יין",
    listH: "יקבים",
    count: (n: S) => `יקבים: ${n}`,
    tableH: "כל היקבים בטבלה אחת",
    /** n: number of wineries in the table */
    tableNote: (n: S) => `${wineries(n)}. מחיר: הרמה של טעימה רגילה, כשהיקב מפרסם אותה (€ – פחות מ־€10, €€ – €10–25, €€€ – יותר מ־€25). לחיצה על יקב פותחת את העמוד שלו.`,
    cols: { winery: "יקב", village: "כפר", visits: "ביקורים", booking: "הזמנה", price: "טעימה", season: "עונה" },
    howH: "איך העמודים האלה נבנים",
    how: [
      "לא ביקרנו ביקבים האלה מטעם האתר, ואנחנו לא נותנים ציונים ליינות שלהם. כל עמוד מרכז את מה שהיקב מפרסם על עצמו, את דרכי היין הרשמיות, אינדקסים ועיתונות היין, וכל המקורות מופיעים בתחתית העמוד.",
      "השעות והמחירים משתנים, ויקבים קטנים רבים פתוחים רק בתיאום מראש. לכל שעה ולכל מחיר בעמודים האלה מצוין התאריך של המקור שלהם; כדאי להתקשר ליקב או לשלוח לו הודעה לפני שנוסעים אליו.",
      "הכפתור של Google Maps פותח את המיקום של היקב עצמו, כשמפה או היקב מציינים אותו, ובמקרים אחרים חיפוש לפי שם וכפר.",
      "התמונות נשארות באינסטגרם. הפוסטים מופיעים בעמוד רק כשלוחצים על „לפוסטים באינסטגרם”; עד אז העמוד לא טוען שום דבר מאינסטגרם.",
    ],
    faqH: "יקבים בקפריסין: שאלות",
    faq: [
      { q: "צריך להזמין מראש ביקור ביקב?", a: "רבים מהיקבים בקפריסין הם עסקים משפחתיים קטנים: חלקם פתוחים לטעימות בשעות קבועות, ואחרים רק בתיאום מראש. הטבלה מציגה מה כל יקב מציין; כדאי לשלוח הודעה או להתקשר מראש, במיוחד עם קבוצה, בסופי שבוע ובחגים." },
      { q: "אילו זני ענבים מקומיים לקפריסין?", a: "Xynisteri הוא הזן הלבן העיקרי של האי, ו־Mavro הוא הזן האדום המסורתי שלו. Maratheftiko, Giannoudi, Promara ו־Spourtiko הם זנים מקומיים נוספים שיקבים קטנים החזירו לחיים; בעמוד של כל יקב מופיעים הזנים שהמקורות שלו מזכירים." },
      { q: "מה זה Commandaria?", a: "Commandaria הוא יין מתוק שמכינים מענבי Xynisteri ו־Mavro שיובשו בשמש, בקבוצה מוגנת של כפרים במדרונות הדרומיים של הטרודוס, צפונית ללימסול. לעיתים קרובות אומרים שהוא אחד היינות הוותיקים ביותר שעדיין מייצרים תחת אותו שם." },
      { q: "מהן דרכי היין של קפריסין?", a: "משרד התיירות של קפריסין סימן כמה דרכי יין שעוברות בכפרי היין, עם שלטי דרך ורשימה של היקבים לאורך כל אחת מהן. האזורים בעמוד הזה עוקבים אחרי אותו חבל יין." },
      { q: "אפשר לנהוג אחרי טעימה?", a: "כדאי לתכנן את היום כך שמי שנוהג לא שותה: לקבוע נהג תורן, או להזמין מונית או סיור מאורגן ליום של טעימות. הכבישים ההרריים לכפרי היין צרים ומפותלים." },
    ],
  },
  /** home page tile and block */
  portal: {
    /** n: number of wineries */
    d: (n: S) => `${wineries(n)} שמקבלים מבקרים: טעימות, סיורים, הזמנה מראש וזני ענבים מקומיים.`,
    k: "יקבים",
    h: "טעימות בכפרי היין",
    s: (n: S) => (one(n) ? "יקב עם עמוד משלו" : "יקבים עם עמוד משלהם"),
    p: (v: { n: S; areas: S }) => `${wineries(v.n)} ${one(v.areas) ? "באזור יין אחד" : `${at(v.areas)} אזורי יין`} שפותחים את דלתותיהם למבקרים: מה כוללים טעימה או סיור, האם צריך להזמין מראש, שעות ומחירים עם התאריכים שלהם, וזני הענבים המקומיים שהם מגדלים.`,
    cta: "כל היקבים",
    alt: "שורות של גפנים צעירות מתחת לגבעה ירוקה ביקב Zenon בקפריסין",
  },
  ui: {
    factsH: "במבט חטוף",
    since: "פועל מאז",
    village: "כפר",
    address: "כתובת",
    visits: "ביקורים",
    booking: "הזמנה מראש",
    hours: "שעות",
    price: "טעימה",
    season: "מתי פתוח",
    grapes: "זני ענבים",
    map: "פתיחה ב־Google Maps",
    website: "אתר",
    phone: "טלפון",
    checked: (d: S) => `בדיקה אחרונה: ${d}. השעות והמחירים משתנים: כדאי להציץ באתר או באינסטגרם של היקב, או להתקשר, לפני שיוצאים.`,
    checkedNoIg: (d: S) => `בדיקה אחרונה: ${d}. השעות והמחירים משתנים: כדאי להתקשר ליקב לפני שיוצאים.`,
    photosH: (n: S) => `${n} באינסטגרם`,
    own: "פוסט של היקב",
    guest: "פוסט של מבקר",
    load: "לפוסטים באינסטגרם",
    frame: (by: S) => `פוסט באינסטגרם של @${by}`,
    faqH: (n: S) => `${n}: שאלות`,
    sourcesH: "מקורות",
    sourcesNote: "לא ביקרנו כאן בעצמנו. העמוד הזה מבוסס על המקורות שלמטה, במילים שלנו.",
    kindSrc: {
      own: "האתר או העמודים של היקב", official: "מקור רשמי", map: "מפה", site: "אתר", instagram: "פוסט באינסטגרם",
      review: "ביקורת", guide: "מדריך טיולים", listing: "דף באינדקס", news: "כתבה חדשותית",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    visit: { tastings: "טעימות", tours: "סיורים", shop: "חנות", food: "אוכל", events: "אירועים", stay: "חדרים" } as Record<S, S>,
    bookings: { required: "חובה", advised: "מומלץ", "walk-in": "בלי הזמנה", unknown: "כדאי לשאול" } as Record<S, S>,
    /** chip on a card for the booking rule ("unknown" shows no chip) */
    bookingChip: { required: "חובה להזמין מראש", advised: "מומלץ להזמין מראש", "walk-in": "אפשר להגיע בלי הזמנה" } as Record<S, S>,
    allYear: "פתוח כל השנה",
    seasonal: "סגור בחורף",
    weatherLink: (n: S) => `מזג האוויר ${at(n)} לפי חודשים`,
    rentLink: (n: S) => `השכרת רכב ${at(n)}`,
    foodLink: (n: S) => `מסעדות ${at(n)}`,
  },
} satisfies WineriesDict;
