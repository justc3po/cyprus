// Beaches, Hebrew. Same keys and signatures as en.ts.
// As in ../spa/he.ts and ../food/he.ts, Hebrew does not decline names: prepositions are prefixes attached to the name
// as given («בלאצ'י», «מלימסול»); before Latin script, a number or € they take a maqaf («ב־Coral Bay», «ב־2026»).
// Beach and hotel names, Instagram handles and organisation names (FEE, CYMEPA) stay in Latin script; towns and villages
// are spelled as in ../names/he.json and the restaurant hubs. Blue Flag is «הדגל הכחול», a lifeguard «מציל», a sunbed
// «מיטת שיזוף». A beach («חוף») is masculine. Text direction (RTL) is set by the page.
import type { BeachesDict, QA, S } from "./en";

const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;
/** One-letter prefix (ב, מ, ל, ו…) on a word: attached to Hebrew, with a maqaf before anything else. */
const pre = (p: string, s: string) => (/^[א-ת]/.test(s) ? p + s : `${p}־${s}`);
/** "in X" for a place name. */
const at = (n: string) => pre("ב", n);
/** «חוף אחד», «31 חופים» */
const beaches = (n: S) => (one(n) ? "חוף אחד" : `${n} חופים`);

export const beachesHe = {
  nav: "חופים",
  /** /beaches/: areas, every beach in one table, how the pages are made, general questions */
  index: {
    h1: "חופים בקפריסין",
    seoTitle: "חופים בקפריסין: חול, דגל כחול ומצילים לפי אזור",
    desc: "חופי קפריסין אזור אחר אזור: חול או חלוקים, השנה האחרונה של הדגל הכחול, מצילים, מיטות שיזוף ומקלחות, והנקודה המדויקת ב־Google Maps.",
    lead: "עמוד לכל חוף, לפי קטעי החוף של האי: חופים עירוניים מוסדרים עם מיטות שיזוף ומצילים, ומפרצונים פראיים שמגיעים אליהם ברגל. חול או חלוקים, באיזו מהירות המים מעמיקים, השנה האחרונה שבה החוף קיבל את הדגל הכחול, מה יש בחוף ואיך מגיעים אליו.",
    areasH: "אזורים",
    listH: "חופים",
    count: (n: S) => `חופים: ${n}`,
    tableH: "כל החופים בטבלה אחת",
    /** n: number of beaches in the table */
    tableNote: (n: S) => `${beaches(n)}. דגל כחול: השנה האחרונה שבה החוף מופיע ברשימה. מצילים: מה שהמקורות אומרים על עונת הרחצה בקיץ. לחצו על חוף כדי לפתוח את העמוד שלו.`,
    cols: { beach: "חוף", area: "אזור", surface: "חול או חלוקים", blueFlag: "דגל כחול", lifeguard: "מצילים", goodFor: "מתאים במיוחד" },
    howH: "איך העמודים האלה נבנים",
    how: [
      "לא בדקנו את החופים האלה בעצמנו מטעם האתר, ואנחנו לא נותנים להם ציונים. כל עמוד מרכז את רשימת הדגל הכחול, את עמודי התיירות הרשמיים, מפות ומה שנכתב בעיתונות, וכל המקורות מופיעים בתחתית העמוד.",
      "הדגלים הכחולים והמצילים משתנים מעונה לעונה. בכל עמוד מצוינים השנה של רשימת הדגל הכחול והתאריך של המקורות; ביום עצמו, מה שקובע הוא הדגלים שמונפים בחוף.",
      "הכפתור של Google Maps פותח את אמצע החוף, כפי שהוא מסומן ב־OpenStreetMap או במקור רשמי, ולא את המלון או החניון הקרובים.",
      "התמונות נשארות באינסטגרם. הפוסטים מופיעים בעמוד רק כשלוחצים על „לפוסטים באינסטגרם”; עד אז העמוד לא טוען שום דבר מאינסטגרם.",
    ],
    faqH: "חופים בקפריסין: שאלות",
    faq: [
      { q: "מה זה חוף עם דגל כחול?", a: "הדגל הכחול הוא אות שהקרן לחינוך סביבתי (FEE) מעניקה מדי שנה לחופים שעומדים בכללים שלה לגבי איכות המים, בטיחות, שירותים ושמירה על הסביבה. בקפריסין את התוכנית מפעילה CYMEPA, האגודה הקפריסאית להגנה על הסביבה הימית. הדגל ניתן לעונה אחת בכל פעם, ולכן חוף יכול לרדת מהרשימה; בכל עמוד מצוינת השנה האחרונה שבה מצאנו את החוף ברשימה." },
      { q: "מתי יש מצילים בחוף?", a: "בחופים המוסדרים המצילים עובדים בדרך כלל בשעות היום בעונת הרחצה, בערך ממאי עד אוקטובר. התאריכים והשעות משתנים מחוף לחוף ומשנה לשנה, ולכן כשמגיעים כדאי להסתכל על עמדת המציל ועל הדגל של החוף עצמו. במפרצונים הפראיים בדרך כלל אין מצילים בכלל." },
      { q: "צריך לשלם כדי להיכנס לחוף בקפריסין?", a: "הכניסה לחוף והשחייה בים לא עולות כלום. בחופים המוסדרים משלמים על מיטות שיזוף ושמשיות, בדרך כלל על כל פריט ליום שלם; כשמקור מציין את המחיר, הוא מופיע בעמוד של החוף יחד עם התאריך שלו." },
      { q: "אילו חופים מתאימים לילדים קטנים?", a: "חפשו בטבלה חופים חוליים שמסומנים „משפחות”: המקורות מתארים בהם מים רדודים שמעמיקים לאט, וברובם יש מצילים בעונה. מפרצונים סלעיים ומערות ים מתאימים יותר לשחיינים חזקים." },
      { q: "מתי הים מספיק חם לשחייה?", a: "רוב האנשים שוחים בקפריסין מיוני עד נובמבר, כשהים בחום הגבוה ביותר שלו; בעמוד טמפרטורת הים באתר הזה מופיע הממוצע של כל חודש בחופים ברחבי האי." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of beaches */
    d: (n: S) => `${beaches(n)} לפי אזור: חול או חלוקים, דגל כחול, מצילים והנקודה במפה.`,
    k: "חופים",
    h: "חול, חלוקים ומפרצונים",
    s: (n: S) => (one(n) ? "חוף עם עמוד משלו" : "חופים עם עמוד משלהם"),
    p: (v: { n: S; areas: S }) => `${beaches(v.n)} ${one(v.areas) ? "באזור אחד" : `${at(v.areas)} אזורים`}, מחופים עירוניים מוסדרים עם מצילים ועד מפרצונים פראיים: חול או חלוקים, השנה האחרונה של הדגל הכחול, מה יש בחוף והנקודה המדויקת ב־Google Maps.`,
    cta: "כל החופים",
    alt: "מים בצבע טורקיז, שורות של מיטות שיזוף ואיון סלעי ב־Fig Tree Bay בפרוטרס, במבט מלמעלה",
  },
  ui: {
    factsH: "במבט חטוף",
    place: "איפה",
    surface: "חול או חלוקים",
    blueFlag: "דגל כחול",
    /** y: the year of the latest Blue Flag list the beach is on */
    blueFlagYear: (y: S) => `ברשימה של ${y}`,
    noBlueFlag: "לא ברשימות האחרונות",
    lifeguard: "מצילים",
    facilities: "מה יש בחוף",
    goodFor: "מתאים במיוחד",
    coords: "קואורדינטות",
    map: "פתיחה ב־Google Maps",
    checked: (d: S) => `בדיקה אחרונה: ${d}. הדגלים, המצילים ומחירי מיטות השיזוף משתנים בכל עונה: כשמגיעים, כדאי להסתכל על הדגלים בחוף.`,
    photosH: (n: S) => `${n} באינסטגרם`,
    own: "פוסט של החוף",
    guest: "פוסט של מבקר",
    load: "לפוסטים באינסטגרם",
    frame: (by: S) => `פוסט באינסטגרם של @${by}`,
    faqH: (n: S) => `${n}: שאלות`,
    sourcesH: "מקורות",
    sourcesNote: "העמוד הזה מבוסס על המקורות שלמטה, במילים שלנו.",
    kindSrc: {
      official: "מקור רשמי", map: "מפה", own: "העמודים של החוף", site: "אתר", instagram: "פוסט באינסטגרם",
      review: "ביקורת", guide: "מדריך טיולים", listing: "דף באינדקס", news: "כתבה חדשותית",
    } as Record<S, S>,
    surfaces: { sand: "חול", pebble: "חלוקים", mixed: "חול וחלוקים", rocky: "סלעים" } as Record<S, S>,
    lifeguards: { summer: "בעונה", none: "אין", unknown: "אין מקור שמציין" } as Record<S, S>,
    /** chip on a card when lifeguards work in season */
    lifeguardChip: "מצילים בעונה",
    /** chip on a card: the latest Blue Flag year */
    blueFlagChip: (y: S) => `דגל כחול ${y}`,
    facility: {
      sunbeds: "מיטות שיזוף", umbrellas: "שמשיות", showers: "מקלחות", toilets: "שירותים", changing: "תאי הלבשה",
      parking: "חניה", bar: "בר חוף", restaurant: "מסעדה", watersports: "ספורט ימי",
      accessible: "נגישות לכיסאות גלגלים", seatrac: "כיסא Seatrac לכניסה לים",
    } as Record<S, S>,
    good: {
      families: "משפחות", swimming: "שחייה", snorkelling: "שנורקלינג", quiet: "שקט", lively: "ברי חוף ומוזיקה",
      sunset: "שקיעה", wild: "פראי, בלי מתקנים",
    } as Record<S, S>,
    weatherLink: (n: S) => `מזג האוויר ${at(n)} לפי חודשים`,
    seaLink: "טמפרטורת הים לפי חודשים",
    rentLink: (n: S) => `השכרת רכב ${at(n)}`,
    foodLink: (n: S) => `מסעדות ${at(n)}`,
  },
} satisfies BeachesDict;
