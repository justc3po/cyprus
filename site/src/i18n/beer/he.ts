// Beer bars, Hebrew: keys and signatures as in en.ts.
// Craft beer is «בירת בוטיק», a craft-beer bar «בר בירות בוטיק» (the site already says «מבשלת בוטיק»); draught is «מהחבית»,
// a tap «ברז», a pint «פיינט», a brewery «מבשלה», darts «חצים», pool «ביליארד». Bars and pubs are masculine, so the chips say
// «פתוח», «סגור». As in ../rooftops/he.ts, prefixes are attached to Hebrew words and take a maqaf before Latin script, a number
// or €. Names of bars, beers, breweries and streets stay in Latin script. Plain text: direction marks are added later.
import type { BeerDict, S, QA } from "./en";

/** One-letter prefix (ב, מ, ל, ו…) on a word: attached to Hebrew, with a maqaf before anything else. */
const pre = (p: string, s: string) => (/^[א-ת]/.test(s) ? p + s : `${p}־${s}`);
/** "in X" for a place name. */
const at = (n: string) => pre("ב", n);
/** «ברז אחד», «12 ברזים» */
const tapsN = (n: S) => (Number(n.replace(/\D/g, "")) === 1 ? "ברז אחד" : `${n} ברזים`);

export const beerHe = {
  nav: "ברי בירה",
  /** /beer-bars/: every bar with filters, short tips, a table, general questions */
  index: {
    h1: "ברי בירה ופאבים בקפריסין",
    seoTitle: "ברי בירה, פאבים וברי ספורט בקפריסין",
    desc: (n: S) => `${n} ברי בירה, פאבים ומבשלות בקפריסין, עם סינון לפי ספורט בשידור חי בטלוויזיה: מה יש מהחבית, אוכל, שעות ומי פתוח בחורף.`,
    lead: (n: S) => `בירת בוטיק ממבשלות קפריסאיות, פאב אירי עם המשחק על כל מסך, או פיינט ליד הים. הנה ${n} ברי בירה ופאבים. לכל אחד כתבנו מה יש מהחבית, אם יש מטבח, אם משדרים בו ספורט ומתי הוא פתוח.`,
    pickH: "איזה בר מתאים למה",
    /** `to`: slugs of the bars the line links to */
    picks: [
      { t: "בירה שמבושלת במקום", p: "Golem Brewhouse בניקוסיה העתיקה מבשלת בירה משלה: פילזנר צ'כי, סטאוט ו־IPA. ב־The Brewery בלרנקה מוזגים בירה מהחבית בשם של המקום.", to: ["golem-brewhouse", "the-brewery-larnaca"] },
      { t: "בירות בוטיק בהרבה ברזים", p: "בירות בוטיק מתחלפות: 12 ברזים ב־BrewFellas בניקוסיה, 10 ב־Beeroom בפאפוס, וכ־9 ב־The Brewing Hand בלרנקה.", to: ["brewfellas", "beeroom", "the-brewing-hand"] },
      { t: "המשחק הגדול", p: "ברים שבונים את הערב סביב כדורגל, רוגבי ופורמולה 1: הרבה מסכים, ובערבים הגדולים כדאי להזמין מקום.", to: ["nags-head-limassol", "moondogs", "oneills-paphos", "tamala-kitchen-bar"] },
      { t: "מוזיקה אירית כל ערב", p: "ב־Paddy's באיה נאפה יש מוזיקה אירית חיה כל ערב בעונה, מסוף מרץ ועד תחילת נובמבר.", to: ["paddys-ayia-napa"] },
      { t: "פתוח בחורף ליד הים", p: "בפרוטרס ובפרנרה ברים רבים נסגרים לחורף. Pig n' Whistle בקפאריס ו־Tipsy O'Turtle בפרנרה נשארים פתוחים.", to: ["pig-n-whistle-kapparis", "tipsy-o-turtle"] },
    ] as { t: S; p: S; to: S[] }[],
    filterH: "הצגת ברים",
    count: (n: S) => `ברים: ${n}`,
    all: "הכול",
    areaLabel: "אזור",
    tagLabel: "מה מחפשים",
    none: "אין כאן עדיין ברים מהסוג הזה.",
    tableH: "השוואה בין הברים",
    tableNote: "השעות הן מהאתרים של הברים עצמם, מ־Google Maps או מאינדקסים שבדקנו בדצמבר 2026. משחקים גדולים משנים את השעות, ולכן כדאי להתקשר לפני שיוצאים. לחיצה על שם פותחת את העמוד של הבר.",
    cols: { bar: "בר", town: "עיר", kind: "סוג", sport: "ספורט חי", hours: "שעות", beer: "בירה" },
    faqH: "ברי בירה ופאבים בקפריסין: שאלות",
    faq: [
      { q: "איפה אפשר לראות כדורגל עם בירה בקפריסין?", a: "בכל עיר יש ברים שמשדרים ספורט בשידור חי: סמנו „ספורט חי” בסינון שלמעלה. ב־The Nags Head בלימסול אומרים שיש 50 מסכים, ב־O'Neills בפאפוס 12, וב־Tamala בקיטי שליד לרנקה יש 16. למשחק גדול, הזמינו שולחן." },
      { q: "אילו בירות קפריסאיות אמצא מהחבית?", a: "כמעט בכל תפריט שקראנו יש KEO, Carlsberg ו־Leon. ברי בירות בוטיק מוסיפים מבשלות קפריסאיות קטנות, כמו Pivo, Octo או Sandy, לצד בירות מחו״ל." },
      { q: "כמה עולה פיינט?", a: "בתפריטים שקראנו ב־2026, פיינט או 50 ס״ל של KEO עלו מכ־€3.90 עד €5.20, ו־Guinness מ־€6.50 עד €7.50. בעמוד של כל בר מופיעים המחירים שלו, עם התאריך." },
      { q: "הברים פתוחים בחורף?", a: "בניקוסיה, בלימסול, בלרנקה ובפאפוס רוב הברים פתוחים כל השנה. באיה נאפה ובפרוטרס כמה מהם נסגרים מנובמבר ועד האביב: סמנו „פתוח בחורף” בסינון." },
      { q: "אפשר לבוא עם ילדים?", a: "פאבים רבים כאן מגישים אוכל ומקבלים משפחות בשעות היום, ובחלקם יש תפריט ילדים. מאוחר בערב, בערבי משחקים ובברים עם מוזיקה חיה נהיה רועש ועמוס." },
    ] as QA[],
    howH: "איך העמודים האלה נבנים",
    how: [
      "לא ביקרנו בברים האלה מטעם האתר, ואנחנו לא נותנים להם ציונים. כל עמוד מרכז את האתר או התפריט של הבר, חדשות, מאגרי מידע על בירה ומה שמופיע ב־Google Maps. כל המקורות מופיעים בתחתית כל עמוד.",
      "בר מסומן „ספורט חי” רק אם הבר עצמו או מקור אחר אומרים שהוא משדר משחקים. אילו משחקים משודרים, זה תלוי בערב: לפני משחק גדול, שאלו את הבר.",
      "בדקנו כל בר בדצמבר 2026 והשארנו בחוץ מקומות שנסגרו. הרשימה כוללת את השטחים שבשליטת הרפובליקה של קפריסין.",
      "התמונות נשארות באינסטגרם. הפוסטים מופיעים בעמוד רק כשלוחצים על „לפוסטים באינסטגרם”; עד אז העמוד לא טוען שום דבר מאינסטגרם.",
    ],
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} ברי בירה ופאבים: מה יש מהחבית, ספורט בשידור חי, שעות.`,
    k: "ברי בירה",
    h: "פיינט והמשחק",
    s: (_n: S) => "ברי בירה ופאבים",
    p: (v: { n: S; sport: S }) => `${v.n} מבשלות, ברי בירות בוטיק ופאבים, וב־${v.sport} מהם יש ספורט על המסכים. לכל אחד: מה יש מהחבית, מה אוכלים בו ומתי הוא פתוח.`,
    cta: "כל ברי הבירה",
    alt: "כוסות בירה על שולחן בבר",
  },
  ui: {
    factsH: "במבט חטוף",
    f: { kind: "סוג", beer: "מהחבית", food: "אוכל", sport: "ספורט חי", hours: "שעות", season: "עונה", phone: "טלפון", address: "כתובת" },
    kind: { brewery: "מבשלה עם בר", craft: "בר בירות בוטיק", pub: "פאב", sports: "בר ספורט" } as Record<S, S>,
    taps: (n: S) => tapsN(n),
    daily: "כל יום",
    slot: { bar: "בר", kitchen: "מטבח", happy: "הפי אוור" } as Record<S, S>,
    hoursFrom: { site: "מהאתר של הבר", maps: "מ־Google Maps", listing: "מאינדקסים, דצמבר 2026" } as Record<S, S>,
    askHours: "השעות לא פורסמו, כדאי להתקשר קודם",
    /** chips and the facts box */
    winter: { open: "פתוח כל השנה", closed: "סגור בחורף", ask: "בחורף: כדאי להתקשר קודם" } as Record<S, S>,
    winter1: { open: "פתוח", closed: "סגור", ask: "כדאי להתקשר" } as Record<S, S>,
    yes: "כן",
    season: (m: S) => `עונה: ${m}`,
    checked: (d: S) => `בדיקה אחרונה: ${d}. השעות משתנות בימי משחקים ולפי העונה, ולכן כדאי להתקשר לפני שיוצאים.`,
    photosH: (n: S) => `${n} באינסטגרם`,
    load: "לפוסטים באינסטגרם",
    own: "פוסט של הבר",
    guest: "פוסט של אורח",
    frame: (by: S) => `פוסט באינסטגרם של @${by}`,
    faqH: (n: S) => `${n}: שאלות`,
    sourcesH: "מקורות",
    sourcesNote: "לא ביקרנו כאן בעצמנו. העמוד הזה מבוסס על המקורות שלמטה, במילים שלנו.",
    kindSrc: {
      own: "עמוד של הבר", official: "מקור רשמי", map: "מפה", site: "אתר", instagram: "פוסט באינסטגרם",
      review: "ביקורת", guide: "מדריך", listing: "דף באינדקס", news: "כתבה חדשותית",
    } as Record<S, S>,
    areas: { nicosia: "ניקוסיה", limassol: "לימסול", larnaca: "לרנקה", "ayia-napa": "איה נאפה ופרוטרס", paphos: "פאפוס" } as Record<S, S>,
    /** buttons of the filter and chips */
    tags: { sport: "ספורט חי", own: "בירת הבית", winter: "פתוח בחורף", food: "מטבח", terrace: "מרפסת או גינה", music: "מוזיקה חיה", quiz: "ערבי חידון", games: "ביליארד או חצים" } as Record<S, S>,
    map: "פתיחה ב־Google Maps",
    moreH: "עוד ברי בירה",
    allCta: "כל ברי הבירה",
    weatherLink: (n: S) => `מזג האוויר ${at(n)} לפי חודשים`,
  },
} satisfies BeerDict;
