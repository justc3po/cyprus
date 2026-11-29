// SEO helpers: absolute URLs, JSON-LD builders and the per-page FAQ sets.
// Rules behind these (canonical, hreflang, FAQ = visible text, etc.) are in SEO.md.
import {
  T, PLACES, SEA_POINTS, MONTH_SLUGS, val, fmt, nm, seaPoint, bestMonths, islandMonth, latOf, lonOf,
  urlHome, urlMonth, urlPlace, placeByName, BASE, type Lang, type Place,
} from "./climate";

export const SITE_NAME = { en: "Cyprus weather", ru: "Погода на Кипре" } as const;

/** Absolute URL on the site origin (Astro `site`), keeping the base path that `url*` helpers already include. */
export const abs = (site: URL | undefined, path: string) => new URL(path, site ?? "http://localhost:4321").href;

export const ogImagePath = (kind: "home" | "month" | "place" | "page", lang: Lang, key = "") =>
  `${BASE}/og/${lang}/${kind}${key ? "-" + key : ""}.png`;

export interface Crumb { name: string; path: string }
export interface QA { q: string; a: string }

export const breadcrumbLd = (site: URL | undefined, crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(site, c.path) })),
});

export const faqLd = (items: QA[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
});

export const websiteLd = (site: URL | undefined, lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME[lang],
  url: abs(site, urlHome(lang)),
  inLanguage: lang,
});

export const placeLd = (site: URL | undefined, p: Place, lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "Place",
  name: nm(p, lang),
  alternateName: [...new Set([p.en, p.ru, p.el, p.tr].filter((n) => n && n !== nm(p, lang)))],
  url: abs(site, urlPlace(lang, p)),
  geo: { "@type": "GeoCoordinates", latitude: +latOf(p).toFixed(4), longitude: +lonOf(p).toFixed(4), elevation: p.alt },
  containedInPlace: { "@type": "Country", name: lang === "ru" ? "Кипр" : "Cyprus" },
});

/* ---------- FAQ sets: one per page, built from the same numbers the page shows ---------- */
const M = [...Array(12).keys()];
const runsOf = (ms: number[]) => {
  const s = [...ms].sort((a, b) => a - b);
  const runs: number[][] = [];
  for (const m of s) {
    const last = runs[runs.length - 1];
    if (last && m === last[last.length - 1] + 1) last.push(m); else runs.push([m]);
  }
  // a run that wraps the year end (Nov–Feb) is one season
  if (runs.length > 1 && runs[0][0] === 0 && runs[runs.length - 1].at(-1) === 11) runs[0] = [...runs.pop()!, ...runs[0]];
  return runs;
};
const RU_GEN = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
/** Months as a phrase with its preposition: "from June to September", "in July"; «с июня по сентябрь», «в июле». */
export function when(lang: Lang, ms: number[]) {
  const t = T[lang];
  return runsOf(ms).map((r) => r.length === 1
    ? (lang === "ru" ? `в ${t.monthIn[r[0]]}` : `in ${t.monthName[r[0]]}`)
    : (lang === "ru" ? `с ${RU_GEN[r[0]]} по ${t.monthName[r.at(-1)!].toLowerCase()}` : `from ${t.monthName[r[0]]} to ${t.monthName[r.at(-1)!]}`))
    .reduce((acc, x, i, arr) => acc + (i === 0 ? "" : i === arr.length - 1 ? (lang === "ru" ? " и " : " and ") : ", ") + x, "");
}
/** Months as plain nouns: "June, September and October"; «июнь, сентябрь и октябрь». */
export const monthList = (lang: Lang, ms: number[]) =>
  ms.map((m) => (lang === "ru" ? T.ru.monthName[m].toLowerCase() : T.en.monthName[m]))
    .reduce((acc, x, i, arr) => acc + (i === 0 ? "" : i === arr.length - 1 ? (lang === "ru" ? " и " : " and ") : ", ") + x, "");
/** Russian place names are not declined; an apposition keeps them in the nominative: «в городе Ларнака», «в деревню Платрес». */
const ru = (p: Place) => {
  const v = p.kind === 1;
  return { acc: `${v ? "в деревню" : "в город"} ${p.ru}`, prep: `${v ? "в деревне" : "в городе"} ${p.ru}`, dat: `${v ? "к деревне" : "к городу"} ${p.ru}`, inst: `${v ? "с деревней" : "с городом"} ${p.ru}` };
};

export function placeFaq(p: Place, lang: Lang): QA[] {
  const R = lang === "ru", t = T[lang], n = nm(p, lang), f = (v: number | null, d = 0) => fmt(v, lang, d);
  const tx = M.map((m) => val(p, m, "tx")!), tn = M.map((m) => val(p, m, "tn")!), rd = M.map((m) => val(p, m, "rd")!);
  const warm = M.reduce((a, m) => (tx[m] > tx[a] ? m : a), 0), cold = M.reduce((a, m) => (tn[m] < tn[a] ? m : a), 0);
  const wet = M.reduce((a, m) => (rd[m] > rd[a] ? m : a), 0);
  const dry = M.filter((m) => rd[m] < 1);
  const b = bestMonths(p);
  const hot = val(p, warm, "hot")!, frost = M.reduce((s, m) => s + (val(p, m, "frost") ?? 0), 0);
  const out: QA[] = [];

  // 1. Best time to visit
  const parts: string[] = [];
  if (b.beach.length) parts.push(R ? `для пляжа — ${when(lang, b.beach)}` : `for the beach ${when(lang, b.beach)}`);
  if (b.hike.length) parts.push(R ? `для прогулок и походов — ${when(lang, b.hike)}` : `for walking and hiking ${when(lang, b.hike)}`);
  if (b.sights.length) parts.push(R ? `для экскурсий — ${when(lang, b.sights)}` : `for sightseeing ${when(lang, b.sights)}`);
  out.push({
    q: R ? `Когда лучше ехать ${ru(p).acc}?` : `When is the best time to visit ${n}?`,
    a: parts.length
      ? (R ? `По обычной погоде лучшее время ${parts.join("; ")}.` : `Going by the usual weather, the best time is ${parts.join("; ")}.`)
        + (R ? ` Самый тёплый месяц — ${t.monthName[warm].toLowerCase()} (${f(tx[warm])} °C днём).` : ` The warmest month is ${t.monthName[warm]} at ${f(tx[warm])} °C by day.`)
      : (R ? `Самый тёплый месяц — ${t.monthName[warm].toLowerCase()} (${f(tx[warm])} °C днём), самый холодный — ${t.monthName[cold].toLowerCase()} (ночью ${f(tn[cold])} °C).` : `The warmest month is ${t.monthName[warm]} (${f(tx[warm])} °C by day) and the coldest is ${t.monthName[cold]} (${f(tn[cold])} °C at night).`),
  });

  // 2. Hottest month
  out.push({
    q: R ? `Насколько жарко летом ${ru(p).prep}?` : `How hot does ${n} get in summer?`,
    a: (R ? `Жарче всего в ${t.monthIn[warm]}: днём в среднем ${f(tx[warm])} °C, ночью ${f(tn[warm])} °C.` : `${t.monthName[warm]} is the hottest month, averaging ${f(tx[warm])} °C by day and ${f(tn[warm])} °C at night.`)
      + (hot >= 1 ? (R ? ` Примерно ${f(hot)} дн. в этом месяце жарче 35 °C.` : ` On about ${f(hot)} days that month it goes above 35 °C.`) : (R ? ` Выше 35 °C поднимается редко.` : ` It rarely goes above 35 °C.`)),
  });

  // 3. Sea or distance to the sea
  const s = seaPoint(p);
  if (s) {
    const sea = M.map((m) => s.m[m]);
    const swim = M.filter((m) => (sea[m] ?? 0) >= 22);
    const warmSea = M.reduce((a, m) => ((sea[m] ?? 0) > (sea[a] ?? 0) ? m : a), 0);
    const where = p.coast <= 3 ? (R ? `рядом ${ru(p).inst}` : `at ${n}`) : `nearest to ${n} (${s.en}, ${f(p.coast)} km away)`;
    out.push({
      q: R ? `Когда можно купаться в море ${p.coast <= 3 ? ru(p).prep : `рядом ${ru(p).inst}`}?` : `When is the sea warm enough to swim near ${n}?`,
      a: (R
        ? `${p.coast <= 3 ? `Море ${where}` : `Ближайшее ${ru(p).dat} море (${s.ru}, ${f(p.coast)} км)`} ${swim.length ? `теплее 22 °C ${when(lang, swim)}` : "не прогревается выше 22 °C"}. Теплее всего оно в ${t.monthIn[warmSea]}, около ${f(sea[warmSea])} °C, зимой остывает до ${f(Math.min(...sea.filter((v): v is number => v != null)))} °C.`
        : `The sea ${where} ${swim.length ? `is above 22 °C ${when(lang, swim)}` : "never gets above 22 °C"}. It is warmest in ${t.monthName[warmSea]} at about ${f(sea[warmSea])} °C and cools to ${f(Math.min(...sea.filter((v): v is number => v != null)))} °C in winter.`),
    });
  }

  // 4. Rain
  out.push({
    q: R ? `Когда идут дожди ${ru(p).prep}?` : `When does it rain in ${n}?`,
    a: (R ? `Больше всего дождей в ${t.monthIn[wet]}: около ${f(rd[wet])} дождливых дней и ${f(val(p, wet, "pr"))} мм за месяц.` : `${t.monthName[wet]} is the wettest month, with rain on about ${f(rd[wet])} days and ${f(val(p, wet, "pr"))} mm in total.`)
      + (dry.length ? (R ? ` Почти без дождей ${when(lang, dry)}.` : ` It hardly rains ${when(lang, dry)}.`) : ""),
  });

  // 5. Winter
  out.push({
    q: R ? `Насколько холодно зимой ${ru(p).prep}?` : `How cold is ${n} in winter?`,
    a: (R ? `Самый холодный месяц — ${t.monthName[cold].toLowerCase()}: днём около ${f(tx[cold])} °C, ночью ${f(tn[cold])} °C.` : `The coldest month is ${t.monthName[cold]}, at about ${f(tx[cold])} °C by day and ${f(tn[cold])} °C at night.`)
      + (frost >= 1 ? (R ? ` За зиму бывает около ${f(frost)} ночей с заморозками${p.alt >= 900 ? ", в горах выпадает снег" : ""}.` : ` Expect about ${f(frost)} frosty nights a winter${p.alt >= 900 ? ", and snow falls in the mountains" : ""}.`) : (R ? ` Заморозков практически не бывает.` : ` Frost is practically unknown.`)),
  });
  return out.map((x) => ({ q: x.q, a: x.a.replace(/\s+/g, " ").trim() }));
}

export function monthFaq(m: number, lang: Lang): QA[] {
  const R = lang === "ru", t = T[lang], i = islandMonth(m), f = (v: number | null, d = 0) => fmt(v, lang, d), mi = t.monthIn[m];
  const seas = SEA_POINTS.filter((s) => s.m[m] != null).sort((a, b) => b.m[m]! - a.m[m]!);
  const towns = PLACES.filter((p) => p.kind >= 2);
  const warmest = [...towns].sort((a, b) => val(b, m, "tx")! - val(a, m, "tx")!)[0];
  const swimOk = (i.sea ?? 0) >= 22, cool = (i.sea ?? 0) >= 19;
  const tx = i.tx ?? 0, tn = i.tn ?? 0;
  const wear = R
    ? tx >= 28 ? "лёгкая летняя одежда, головной убор и солнцезащитный крем; вечером тоже жарко" : tx >= 22 ? "летняя одежда днём и лёгкая кофта на вечер" : tx >= 17 ? "футболка днём, свитер или лёгкая куртка вечером" : "тёплая куртка и закрытая обувь, особенно вечером и в горах"
    : tx >= 28 ? "light summer clothes, a hat and sunscreen; evenings stay hot" : tx >= 22 ? "summer clothes by day and a light layer for the evening" : tx >= 17 ? "a T-shirt by day and a sweater or light jacket at night" : "a warm jacket and closed shoes, especially at night and in the mountains";
  return [
    {
      q: R ? `Можно ли купаться на Кипре в ${mi}?` : `Can you swim in Cyprus in ${t.monthName[m]}?`,
      a: (R
        ? `${swimOk ? "Да" : cool ? "Для закалённых — да" : "Большинству будет холодно"}: море в ${mi} около ${f(i.sea)} °C. Теплее всего у ${seas[0].ru} (${f(seas[0].m[m])} °C), прохладнее всего у ${seas.at(-1)!.ru} (${f(seas.at(-1)!.m[m])} °C).`
        : `${swimOk ? "Yes" : cool ? "Yes, if you don't mind refreshing water" : "Most people will find it too cold"}: the sea is about ${f(i.sea)} °C in ${t.monthName[m]}. It is warmest at ${seas[0].en} (${f(seas[0].m[m])} °C) and coolest at ${seas.at(-1)!.en} (${f(seas.at(-1)!.m[m])} °C).`),
    },
    {
      q: R ? `Идут ли на Кипре дожди в ${mi}?` : `Does it rain in Cyprus in ${t.monthName[m]}?`,
      a: (i.rd ?? 0) < 0.5
        ? (R ? `Почти нет: на побережье в среднем меньше одного дождливого дня за месяц.` : `Hardly ever: the coast averages less than one wet day in ${t.monthName[m]}.`)
        : (R ? `На побережье дождь идёт в среднем ${f(i.rd, 1)} дн. за месяц. В горах Троодос дождей больше, чем на побережье.` : `The coast averages ${f(i.rd, 1)} wet days in ${t.monthName[m]}; the Troodos mountains get more rain than the coast.`),
    },
    {
      q: R ? `Где на Кипре теплее всего в ${mi}?` : `Where is the warmest place in Cyprus in ${t.monthName[m]}?`,
      a: R
        ? `Из городов теплее всего днём в ${warmest.ru}: около ${f(val(warmest, m, "tx"))} °C. На побережье днём обычно ${f(i.tx)} °C, в Никосии ${f(i.nicosia)} °C, в горах Троодос ${f(i.mountains)} °C.`
        : `Among the towns, ${warmest.en} is warmest by day at about ${f(val(warmest, m, "tx"))} °C. The coast is typically ${f(i.tx)} °C, Nicosia ${f(i.nicosia)} °C and the Troodos mountains ${f(i.mountains)} °C.`,
    },
    {
      q: R ? `Что взять с собой на Кипр в ${mi}?` : `What should I pack for Cyprus in ${t.monthName[m]}?`,
      a: R
        ? `На побережье днём около ${f(tx)} °C, ночью ${f(tn)} °C, поэтому подойдёт ${wear}.`
        : `The coast is about ${f(tx)} °C by day and ${f(tn)} °C at night, so pack ${wear}.`,
    },
  ];
}

export function homeFaq(lang: Lang): QA[] {
  const R = lang === "ru", t = T[lang], f = (v: number | null, d = 0) => fmt(v, lang, d);
  const im = M.map(islandMonth);
  const hot = M.reduce((a, m) => ((im[m].tx ?? 0) > (im[a].tx ?? 0) ? m : a), 0);
  const seaMax = M.reduce((a, m) => ((im[m].sea ?? 0) > (im[a].sea ?? 0) ? m : a), 0);
  const swim = M.filter((m) => (im[m].sea ?? 0) >= 22);
  const iv = islandVerdicts();
  const beach = iv.filter((x) => x.comfy).map((x) => x.m);
  const mild = iv.filter((x) => x.sights).map((x) => x.m);
  const troodos = placeByName("Troodos");
  const tr = troodos ? { tx: val(troodos, 0, "tx"), tn: val(troodos, 0, "tn"), frost: M.reduce((s, m) => s + (val(troodos, m, "frost") ?? 0), 0) } : null;
  return [
    {
      q: R ? "Когда лучше ехать на Кипр?" : "When is the best time to visit Cyprus?",
      a: R
        ? `Для пляжного отдыха — ${when(lang, beach)}: море теплее 22 °C, а жара не изнуряющая. Для прогулок и экскурсий — ${when(lang, mild)}, когда на побережье днём 17–29 °C и дождей мало.`
        : `For a beach holiday, go ${when(lang, beach)}: the sea is above 22 °C and the heat is bearable. For walking and sightseeing, go ${when(lang, mild)}, when the coast is 17–29 °C by day with little rain.`,
    },
    {
      q: R ? "Когда на Кипре самое тёплое море?" : "When is the sea warmest in Cyprus?",
      a: R
        ? `Теплее всего море в ${t.monthIn[seaMax]}, около ${f(im[seaMax].sea)} °C. Теплее 22 °C оно ${when(lang, swim)}.`
        : `The sea is warmest in ${t.monthName[seaMax]} at about ${f(im[seaMax].sea)} °C, and stays above 22 °C ${when(lang, swim)}.`,
    },
    {
      q: R ? "Какой самый жаркий месяц на Кипре?" : "What is the hottest month in Cyprus?",
      a: R
        ? `${t.monthName[hot]}: на побережье днём около ${f(im[hot].tx)} °C, ночью ${f(im[hot].tn)} °C, а в Никосии днём ${f(im[hot].nicosia)} °C.`
        : `${t.monthName[hot]}: about ${f(im[hot].tx)} °C by day and ${f(im[hot].tn)} °C at night on the coast, and ${f(im[hot].nicosia)} °C by day in Nicosia.`,
    },
    {
      q: R ? "Бывает ли на Кипре снег?" : "Does it snow in Cyprus?",
      a: tr
        ? (R ? `На побережье — практически никогда. Снег выпадает зимой в горах Троодос: в январе там днём около ${f(tr.tx)} °C, ночью ${f(tr.tn)} °C, за зиму около ${f(tr.frost)} ночей с морозом.` : `Practically never on the coast. Snow falls in winter in the Troodos mountains, where January is about ${f(tr.tx)} °C by day and ${f(tr.tn)} °C at night, with around ${f(tr.frost)} frosty nights a winter.`)
        : (R ? "На побережье — практически никогда; снег выпадает зимой в горах Троодос." : "Practically never on the coast; snow falls in winter in the Troodos mountains."),
    },
  ];
}

export { MONTH_SLUGS, urlHome, urlMonth, urlPlace };

/* ---------- guides (TZ-13): island-level verdicts and FAQ, from the same numbers the guide tables show ---------- */
export const coastSea = (m: number) => islandMonth(m).sea;
/** Month verdicts used by the best-time guide table and its FAQ. */
export function islandVerdicts() {
  return M.map((m) => {
    const i = islandMonth(m), tx = i.tx ?? 0, rd = i.rd ?? 9, sea = i.sea ?? 0, mt = i.mountains ?? 0;
    return {
      m, i,
      beach: sea >= 22 && rd < 3,
      /** beach weather without the peak heat */
      comfy: sea >= 22 && rd < 3 && tx <= 32,
      /** the classic "best months": warm, warm sea, little rain */
      best: tx >= 22 && tx <= 32 && sea >= 21 && rd < 3,
      sights: tx >= 17 && tx <= 29 && rd < 5,
      hike: mt >= 14 && mt <= 25 && rd < 6,
    };
  });
}
export function seaFaq(lang: Lang): QA[] {
  const R = lang === "ru", t = T[lang], f = (v: number | null, d = 0) => fmt(v, lang, d);
  const sea = M.map(coastSea);
  const max = M.reduce((a, m) => ((sea[m] ?? 0) > (sea[a] ?? 0) ? m : a), 0), min = M.reduce((a, m) => ((sea[m] ?? 99) < (sea[a] ?? 99) ? m : a), 0);
  const swim = M.filter((m) => (sea[m] ?? 0) >= 22), start = swim[0];
  const mean = (s: (typeof SEA_POINTS)[number]) => s.m.reduce((a: number, v) => a + (v ?? 0), 0) / 12;
  const pts = [...SEA_POINTS].sort((a, b) => mean(b) - mean(a));
  const w = [11, 0, 1].map((m) => sea[m] ?? 0);
  return [
    { q: R ? "Когда на Кипре самое тёплое море?" : "When is the sea warmest in Cyprus?",
      a: R ? `В ${t.monthIn[max]}: в среднем около ${f(sea[max])} °C. Самое холодное море — в ${t.monthIn[min]}, около ${f(sea[min])} °C.`
           : `In ${t.monthName[max]}, at about ${f(sea[max])} °C on average. The sea is coolest in ${t.monthName[min]}, at about ${f(sea[min])} °C.` },
    { q: R ? "С какого месяца на Кипре можно купаться?" : "When does the swimming season start in Cyprus?",
      a: R ? `Для большинства — с ${["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"][start]}, когда море прогревается до ${f(sea[start])} °C. Теплее 22 °C оно держится ${when(lang, swim)}.`
           : `For most people in ${t.monthName[start]}, when the sea reaches ${f(sea[start])} °C. It stays above 22 °C ${when(lang, swim)}.` },
    { q: R ? "Где на Кипре самое тёплое море?" : "Where is the warmest sea in Cyprus?",
      a: R ? `В среднем за год теплее всего у ${pts[0].ru} и ${pts[1].ru}, прохладнее всего у ${pts.at(-1)!.ru}. Разница между побережьями — 1–2 °C, заметнее всего в начале лета.`
           : `Averaged over the year, the water is warmest at ${pts[0].en} and ${pts[1].en}, and coolest at ${pts.at(-1)!.en}. The coasts differ by 1–2 °C, most in early summer.` },
    { q: R ? "Можно ли купаться на Кипре зимой?" : "Can you swim in Cyprus in winter?",
      a: R ? `Зимой море около ${f(Math.min(...w))}–${f(Math.max(...w))} °C — это для закалённых. Многие местные купаются круглый год, но большинству туристов будет холодно.`
           : `In winter the sea is about ${f(Math.min(...w))}–${f(Math.max(...w))} °C, which is for hardy swimmers. Some locals swim all year, but most visitors find it too cold.` },
  ];
}
export function bestFaq(lang: Lang): QA[] {
  const R = lang === "ru", t = T[lang], f = (v: number | null, d = 0) => fmt(v, lang, d);
  const v = islandVerdicts();
  const best = v.filter((x) => x.best).map((x) => x.m);
  const hot = v.reduce((a, x) => ((x.i.tx ?? 0) > (a.i.tx ?? 0) ? x : a));
  const jan = v[0].i;
  const hike = v.filter((x) => x.hike).map((x) => x.m);
  return [
    { q: R ? "Какой месяц лучший для поездки на Кипр?" : "What is the best month to visit Cyprus?",
      a: R ? `Лучшие месяцы — ${monthList(lang, best)}: тепло, но не жарко, море прогрето, дождей мало. Пляжный сезон длится ${when(lang, v.filter((x) => x.beach).map((x) => x.m))}, но ${monthList(lang, v.filter((x) => x.beach && !x.comfy).map((x) => x.m))} — очень жаркие месяцы.`
           : `The best months are ${monthList(lang, best)}: warm but not hot, a warm sea and little rain. The beach season runs ${when(lang, v.filter((x) => x.beach).map((x) => x.m))}, but ${monthList(lang, v.filter((x) => x.beach && !x.comfy).map((x) => x.m))} are very hot.` },
    { q: R ? `Не слишком ли жарко на Кипре в ${t.monthIn[hot.m]}?` : `Is Cyprus too hot in ${t.monthName[hot.m]}?`,
      a: R ? `На побережье днём около ${f(hot.i.tx)} °C, ночью ${f(hot.i.tn)} °C — жарко, но море (${f(hot.i.sea)} °C) спасает. Внутри острова тяжелее: в Никосии днём ${f(hot.i.nicosia)} °C. Прохладнее всего в горах Троодос — ${f(hot.i.mountains)} °C.`
           : `The coast is about ${f(hot.i.tx)} °C by day and ${f(hot.i.tn)} °C at night: hot, but the ${f(hot.i.sea)} °C sea helps. Inland is harder, with ${f(hot.i.nicosia)} °C in Nicosia. The Troodos mountains are coolest at ${f(hot.i.mountains)} °C.` },
    { q: R ? "Стоит ли ехать на Кипр зимой?" : "Is Cyprus worth visiting in winter?",
      a: R ? `Да, если не нужен пляж: в январе на побережье днём около ${f(jan.tx)} °C, ночью ${f(jan.tn)} °C, дожди идут в среднем ${f(jan.rd)} дн. за месяц. В горах Троодос в это время лежит снег.`
           : `Yes, if you don't need the beach: in January the coast is about ${f(jan.tx)} °C by day and ${f(jan.tn)} °C at night, with rain on about ${f(jan.rd)} days a month. The Troodos mountains have snow at that time.` },
    { q: R ? "Когда лучше ходить в походы на Кипре?" : "When is the best time for hiking in Cyprus?",
      a: R ? `В горах Троодос — ${when(lang, hike)}, когда там днём 14–25 °C и мало дождей. Летом в горах прохладнее, чем на побережье, но в полдень всё равно жарко.`
           : `In the Troodos mountains, go ${when(lang, hike)}, when it is 14–25 °C by day with little rain. In summer the mountains are cooler than the coast, but midday is still hot.` },
  ];
}
