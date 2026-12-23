// Restaurant statistics, Hebrew. Same keys and signatures as en.ts. As in ../food/he.ts, names are not declined:
// prepositions are prefixes on the name as given, with a maqaf before Latin script or a number («ב־OpenStreetMap»,
// «ו־McDonald's»). Where a share may be missing ("—"), it goes in parentheses after the place instead of taking a
// prefix. Text direction (RTL) is set by the page.
import type { FoodStatsDict, V, TownV, QA, S } from "./en";

export const statsHe = {
  crumb: "במספרים",
  h1: "מסעדות בקפריסין במספרים",
  seoTitle: "מסעדות בקפריסין במספרים: נתוני OpenStreetMap",
  desc: (v: V) => `${v.s.places} מקומות אוכל ושתייה במפת דרום קפריסין, לפי עיר, מטבח ורשת. נתוני OpenStreetMap נכון ל־${v.date}, עם קובץ CSV.`,
  eyebrow: (v: V) => `OpenStreetMap, ${v.date}`,
  lead: (v: V) => `כמה מקומות אוכל ושתייה יש על המפה בכל עיר בקפריסין, באילו מגישים אוכל מקומי, איפה נמצאות הרשתות ובמה אתרי הנופש שונים מהערים. ספירה לפי OpenStreetMap נכון ל־${v.date}.`,
  tiles: { places: "מקומות על המפה", restaurant: "מסעדות", cafe: "בתי קפה", bar: "ברים ופאבים", fastFood: "מזון מהיר" },
  tilesNote: (v: V) => `דרום האי, שם נמצא מדריך המסעדות שלנו. בצפון יש עוד ${v.n.places} מקומות על המפה (ראו בהמשך).`,

  findingsH: "מה המספרים מראים",
  findings: (v: V) => [
    `באתרי הנופש אוכלים בחוץ, בערים שותים קפה. באיה נאפה יש על המפה ${v.a.napa.perCafe} מסעדות על כל בית קפה, ובאקמאס (פגיה וקורל ביי) ${v.a.akamas.perCafe}. בניקוסיה ${v.a.nicosia.perCafe}, ובלימסול ${v.a.limassol.perCafe}: האזור היחיד שבו יש יותר בתי קפה ממסעדות (המפה גם מחמיצה רבות מהמסעדות החדשות של לימסול, ראו בהמשך).`,
    `הברים שייכים לאתרי הנופש: בערך אחד מכל ארבעה מקומות הוא בר או פאב באיה נאפה (${v.a.napa.barPct}) ובפרוטרס (${v.a.protaras.barPct}), לעומת ניקוסיה (${v.a.nicosia.barPct}), לימסול (${v.a.limassol.barPct}) וכפרי הטרודוס (${v.a.troodos.barPct}).`,
    `הרשתות שייכות לערים. בסטרובולוס, הפרבר שמדרום למרכז ניקוסיה, ${v.a.strovolos.chainPct} מהמקומות נושאים מותג של רשת, וכך גם ${v.a.strovolos.cafeChainPct} מבתי הקפה שלו. בניקוסיה ${v.a.nicosia.chainPct}, בלימסול ${v.a.limassol.chainPct}, בלרנקה ${v.a.larnaca.chainPct}; באתרי הנופש ${v.resortChains}; בכפרי הטרודוס ${v.a.troodos.chainPct}.`,
    `האוכל המקומי הוא אוכל של ההרים. מבין מסעדות כפרי הטרודוס שהמטבח שלהן מופיע על המפה, ${v.a.troodos.localPct} מגישות אוכל יווני או קפריסאי (${v.a.troodos.local} מתוך ${v.a.troodos.withCuisine}), ובסביבת פוליס ולאצ'י ${v.a.latchi.localPct}. בלימסול ${v.a.limassol.localPct}, בלרנקה ${v.a.larnaca.localPct}.`,
    `דגים הם עניין של החוף, אבל לא של כל חוף: דגים ופירות ים מצוינים אצל ${v.a.latchi.seafoodPct} מהמסעדות עם מטבח ידוע בסביבת פוליס ולאצ'י ואצל ${v.a.eastLimassol.seafoodPct} במזרח לימסול, לעומת לימסול עצמה (${v.a.limassol.seafoodPct}) וניקוסיה (${v.a.nicosia.seafoodPct}).`,
    `הרשת עם הכי הרבה מקומות על המפה מוכרת קפה, לא המבורגרים: ${v.brands[0].name} (${v.brands[0].n}), אחריה ${v.brands[1].name} (${v.brands[1].n}), ${v.brands[2].name} (${v.brands[2].n}) ו־${v.brands[3].name} (${v.brands[3].n}).`,
  ],

  tableH: "השוואה בין ערים",
  tableNote: "מקומות ב־OpenStreetMap לפי אזור. מסעדות לבית קפה: כמה מסעדות יש על כל בית קפה. אוכל מקומי: שיעור המסעדות עם מטבח ידוע שמגישות אוכל יווני או קפריסאי.",
  cols: { area: "אזור", places: "מקומות", restaurant: "מסעדות", cafe: "בתי קפה", bar: "ברים", fastFood: "מזון מהיר", perCafe: "מסעדות לבית קפה", chain: "רשתות", local: "אוכל מקומי" },
  south: "דרום האי",
  north: "צפון האי",
  areas: {
    napa: "איה נאפה", protaras: "פרוטרס (פאראלימני–דריניה)", larnaca: "לרנקה", nicosia: "ניקוסיה", strovolos: "סטרובולוס",
    limassol: "לימסול", eastLimassol: "מזרח לימסול (גרמסוגיה)", paphos: "פאפוס", akamas: "פגיה וקורל ביי (אקמאס)",
    latchi: "פוליס ולאצ'י", troodos: "כפרי הטרודוס",
  },

  perCafeH: "מסעדות על כל בית קפה",
  perCafeNote: "באתרי הנופש במזרח ובמערב יש בין שתיים לארבע מסעדות על כל בית קפה; בערים בערך אחת.",
  cuisineH: "מה המסעדות מבשלות",
  cuisineNote: (v: V) => `השיעור מתוך ${v.s.withCuisine} מסעדות הדרום שהמטבח שלהן מופיע על המפה. מסעדה עם כמה מטבחים נספרת בכל אחד מהם, ולכן סך השיעורים עולה על 100%.`,
  family: {
    local: "יווני וקפריסאי", italian: "איטלקי ופיצה", seafood: "דגים ופירות ים", asian: "אסייתי", grill: "גריל וסטייקים",
    mediterranean: "ים תיכוני", middleEast: "מזרח תיכוני וקבב", burger: "המבורגרים ואמריקאי", indian: "הודי", international: "בינלאומי",
  },
  chainsH: "רשתות",
  chainsNote: "שיעור המקומות שנושאים על המפה מותג של רשת, לפי אזור.",
  brandsH: "הרשתות עם הכי הרבה מקומות",
  brandCols: { brand: "רשת", places: "מקומות", kind: "בעיקר" },
  kind: { cafe: "בית קפה", restaurant: "מסעדה", fastFood: "מזון מהיר", bar: "בר", other: "אחר" },

  mapH: "עד כמה המפה מלאה",
  map: (v: V) => [
    `את OpenStreetMap משרטטים מתנדבים, ולכן חסרים בה מקומות, ובעיקר חדשים. כדי לבדוק כמה, חיפשנו את ${v.guide.listed} המסעדות של המדריך שלנו: ${v.guide.found} מהן נמצאות על המפה. בלימסול, שבה רבות מהן נפתחו בשנים האחרונות, רק ${v.guide.limassolFound} מתוך ${v.guide.limassolListed}.`,
    `לכן המספר האמיתי של המקומות גבוה מהסכומים שבעמוד הזה. השיעורים וההשוואה בין האזורים אמינים יותר מהסכומים.`,
    `הפרטים דלים עוד יותר: שעות פתיחה מופיעות על המפה אצל ${v.s.hoursPct} מהמקומות, אתר אינטרנט אצל ${v.s.websitePct}, והמטבח אצל ${v.s.cuisinePct}.`,
  ],
  northH: "צפון האי",
  northText: (v: V) => `בצפון האי יש ${v.n.places} מקומות ב־OpenStreetMap: ${v.n.restaurant} מסעדות, ${v.n.cafe} בתי קפה, ${v.n.bar} ברים ופאבים ו־${v.n.fastFood} מקומות מזון מהיר. רשתות נדירות שם יותר (${v.n.chainPct} מהמקומות). מדריך המסעדות שלנו מכסה את הדרום, ולכן הטבלאות למעלה הן של הדרום.`,

  methodH: "איך ספרנו",
  method: (v: V) => [
    `המספרים לקוחים מ־OpenStreetMap, המפה שכל אחד יכול לערוך, כפי שהייתה ב־${v.date}. דרך Overpass API הורדנו כל מקום בקפריסין שמתויג כמסעדה, בית קפה, מזון מהיר, בר, פאב, גן בירה, גלידרייה או מתחם מזון: ${v.island} מקומות בכל האי.`,
    `כל מקום נספר באזור שהקו המתאר שלו ב־OpenStreetMap מכיל אותו. האזורים הם העיריות שנוצרו ברפורמת השלטון המקומי של 2024; כפרי הטרודוס הם חמישה אשכולות קהילות: טרודוס, כפרי היין של לימסול, סולאה, צפון מרתאסה ואוריני. מקום שמשורטט פעמיים, כנקודה וכבניין, נספר פעם אחת.`,
    `סוג המקום הוא התג amenity של OpenStreetMap; פאבים וגני בירה נספרים כברים. רשת היא מקום עם התג brand. המטבח הוא התג cuisine של המסעדות; אוכל יווני וקפריסאי כולל את הערכים greek, cypriot, regional, local ו־meze. שיעורים מוצגים רק כשהם מבוססים על 20 מקומות לפחות.`,
  ],
  scriptLink: "הסקריפט שמפיק את המספרים האלה",
  dataH: "נתונים",
  dataText: "הטבלה לפי אזור, עם כל המספרים שבעמוד הזה, כקובץ CSV. כמו נתוני OpenStreetMap שמהם היא נבנתה, היא זמינה לפי רישיון Open Database License.",
  dataLink: "הורדת הטבלה (CSV)",
  licence: "נתוני מפה © תורמי OpenStreetMap",

  faqH: "שאלות",
  faq: (v: V): QA[] => [
    { q: "כמה מסעדות יש בקפריסין?", a: `ב־OpenStreetMap מופיעות ${v.s.restaurant} מסעדות בדרום האי ו־${v.n.restaurant} בצפון, ${v.islandRestaurants} בסך הכול; יחד עם בתי קפה, ברים ומזון מהיר, ${v.island} מקומות. המספר האמיתי גבוה יותר: המפה מחמיצה מקומות, ובעיקר חדשים.` },
    { q: "באיזו עיר בקפריסין יש הכי הרבה מסעדות?", a: `על המפה: ${v.topRestaurants}. הספירה היא לפי עירייה, ולכן פרברים שהם עיריות נפרדות, כמו סטרובולוס ליד ניקוסיה או גרמסוגיה ליד לימסול, נספרים בנפרד.` },
    { q: "איפה בקפריסין הכי קל למצוא אוכל קפריסאי?", a: `בכפרי הטרודוס: ${v.a.troodos.localPct} מהמסעדות עם מטבח ידוע שם מגישות אוכל יווני או קפריסאי, לעומת ${v.s.localPct} בכל הדרום. אחריהם פוליס ולאצ'י, עם ${v.a.latchi.localPct}.` },
    { q: "איפה יש הכי הרבה ברים?", a: `באתרי הנופש במזרח: באיה נאפה ברים ופאבים הם ${v.a.napa.barPct} מהמקומות על המפה, ובפרוטרס ${v.a.protaras.barPct}, לעומת ${v.s.barPct} בכל הדרום.` },
    { q: "אפשר להשתמש במספרים האלה?", a: "כן. ציינו את תורמי OpenStreetMap ואת העמוד הזה. קובץ ה־CSV זמין לפי רישיון Open Database License, כמו נתוני המפה שמהם הוא נבנה." },
  ],
  moreH: "עוד",

  townH: (area: S) => `${area} על המפה`,
  townText: (x: TownV) => `${x.places} מקומות אוכל ושתייה ב־OpenStreetMap: ${x.restaurant} מסעדות, ${x.cafe} בתי קפה ו־${x.bar} ברים ופאבים. כלומר ${x.perCafe} מסעדות על כל בית קפה, לעומת ${x.southPerCafe} בכל דרום האי.${x.localPct ? ` ${x.localPct} מהמסעדות עם מטבח ידוע מגישות אוכל יווני או קפריסאי.` : ""}`,
  townNote: (x: TownV) => `OpenStreetMap, ${x.date}. המפה מחמיצה חלק מהמקומות, ובעיקר חדשים.`,
  townLink: "השוואה בין כל הערים",
  indexText: "כמה מסעדות, בתי קפה וברים יש על המפה בכל עיר, באילו מגישים אוכל מקומי ואיפה נמצאות הרשתות.",
} satisfies FoodStatsDict;
