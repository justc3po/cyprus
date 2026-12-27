// SEO helpers: absolute URLs, JSON-LD builders and the per-page FAQ sets.
// Rules behind these (canonical, hreflang, FAQ = visible text, etc.) are in SEO.md. Words come from src/i18n.
import {
  T, PLACES, SEA_POINTS, MONTH_SLUGS, val, fmt, nm, seaName, allNames, uvLevel, seaPoint, bestMonths, islandMonth, latOf, lonOf,
  urlHome, urlPortal, urlMonth, urlPlace, placeByName, BASE, type Lang, type Place,
} from "./climate";
import type { QA, P } from "../i18n/en";

export type { QA };
export const SITE_NAME = new Proxy({} as Record<Lang, string>, { get: (_, l: string) => T[l as Lang]?.site });

/** Absolute URL on the site origin (Astro `site`), keeping the base path that `url*` helpers already include. */
export const abs = (site: URL | undefined, path: string) => new URL(path, site ?? "http://localhost:4321").href;

export const ogImagePath = (kind: "home" | "month" | "place" | "page", lang: Lang, key = "") =>
  `${BASE}/og/${lang}/${kind}${key ? "-" + key : ""}.png`;

/** A weather page's preview card: towns have their own, the 460 villages share the weather section's card (the site has a limit on the number of files). */
export const hasOwnCard = (p: Place) => p.kind > 1;
export const placeOg = (p: Place, lang: Lang) => (hasOwnCard(p) ? ogImagePath("place", lang, p.slug) : ogImagePath("home", lang));

export interface Crumb { name: string; path: string }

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

/** Brand shown by Google as the site name. One per domain, so every language home points at the root. */
export const BRAND = "locals.cy";
/** The site as an organisation: one @id on the root that WebSite.publisher, Dataset.creator and the About page point at. */
export const orgId = (site: URL | undefined) => abs(site, "/#organization");
export const orgRef = (site: URL | undefined) => ({ "@type": "Organization", "@id": orgId(site), name: BRAND, url: abs(site, "/") });
export const orgLd = (site: URL | undefined) => ({
  "@context": "https://schema.org",
  ...orgRef(site),
  alternateName: ["Locals CY", "Locals Cyprus"],
  logo: { "@type": "ImageObject", url: abs(site, `${BASE}/apple-touch-icon.png`), width: 180, height: 180 },
  sameAs: ["https://github.com/justc3po/cyprus"],
});
export const websiteLd = (site: URL | undefined, lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: BRAND,
  alternateName: ["Locals CY", "Locals Cyprus"],
  url: abs(site, "/"),
  inLanguage: lang,
  publisher: { "@id": orgId(site) },
});

export const placeLd = (site: URL | undefined, p: Place, lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "Place",
  name: nm(p, lang),
  alternateName: allNames(p).filter((n) => n !== nm(p, lang)),
  url: abs(site, urlPlace(lang, p)),
  geo: { "@type": "GeoCoordinates", latitude: +latOf(p).toFixed(4), longitude: +lonOf(p).toFixed(4), elevation: p.alt },
  containedInPlace: { "@type": "Country", name: T[lang].country },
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
/** Months as a phrase with its preposition: "from June to September and in November" (the language builds the pieces). */
export function when(lang: Lang, ms: number[]) {
  const t = T[lang];
  return t.list(runsOf(ms).map((r) => (r.length === 1 ? t.inM(r[0]) : t.span(r[0], r.at(-1)!))));
}
/** Months as plain nouns: "June, September and October". */
export const monthList = (lang: Lang, ms: number[]) => T[lang].list(ms.map((m) => T[lang].mon[m]));
const pref = (p: Place, lang: Lang): P => ({ n: nm(p, lang), kind: p.kind });
const clean = (x: QA) => ({ q: x.q.replace(/\s+/g, " ").trim(), a: x.a.replace(/\s+/g, " ").trim() });

export function placeFaq(p: Place, lang: Lang): QA[] {
  const d = T[lang].faq.place, f = (v: number | null, k = 0) => fmt(v, lang, k), P = pref(p, lang);
  const tx = M.map((m) => val(p, m, "tx")!), tn = M.map((m) => val(p, m, "tn")!), rd = M.map((m) => val(p, m, "rd")!);
  const warm = M.reduce((a, m) => (tx[m] > tx[a] ? m : a), 0), cold = M.reduce((a, m) => (tn[m] < tn[a] ? m : a), 0);
  const wet = M.reduce((a, m) => (rd[m] > rd[a] ? m : a), 0);
  const dry = M.filter((m) => rd[m] < 1);
  const b = bestMonths(p);
  const hot = val(p, warm, "hot")!, frost = M.reduce((s, m) => s + (val(p, m, "frost") ?? 0), 0);
  const ph = (ms: number[]) => (ms.length ? when(lang, ms) : undefined);
  const out: QA[] = [
    { q: d.bestQ(P), a: d.bestA({ beach: ph(b.beach), hike: ph(b.hike), sights: ph(b.sights), warm, tx: f(tx[warm]), cold, tn: f(tn[cold]) }) },
    { q: d.hotQ(P), a: d.hotA({ m: warm, tx: f(tx[warm]), tn: f(tn[warm]), hot: hot >= 1 ? f(hot) : undefined }) },
  ];
  // The sun: the month with the highest midday UV and the months when it is 6 or more (WHO "high" and above).
  const uv = M.map((m) => val(p, m, "uv")!), uvTop = M.reduce((a, m) => (uv[m] > uv[a] ? m : a), 0);
  out.push({ q: d.uvQ(P), a: d.uvA({ m: uvTop, uv: f(uv[uvTop]), level: uvLevel(uv[uvTop], lang), high: ph(M.filter((m) => uv[m] >= 5.5)) }) });
  const s = seaPoint(p);
  if (s) {
    const sea = M.map((m) => s.m[m]);
    const warmSea = M.reduce((a, m) => ((sea[m] ?? 0) > (sea[a] ?? 0) ? m : a), 0);
    const near = p.coast <= 3;
    out.push({ q: d.seaQ(P, near), a: d.seaA({ p: P, near, point: seaName(s, lang), km: f(p.coast), swim: ph(M.filter((m) => (sea[m] ?? 0) >= 22)), warm: warmSea, max: f(sea[warmSea]), min: f(Math.min(...sea.filter((v): v is number => v != null))) }) });
  }
  out.push({ q: d.rainQ(P), a: d.rainA({ m: wet, rd: f(rd[wet]), pr: f(val(p, wet, "pr")), dry: ph(dry) }) });
  out.push({ q: d.winterQ(P), a: d.winterA({ m: cold, tx: f(tx[cold]), tn: f(tn[cold]), frost: frost >= 1 ? f(frost) : undefined, snow: p.alt >= 900 }) });
  return out.map(clean);
}

export function monthFaq(m: number, lang: Lang): QA[] {
  const d = T[lang].faq.month, i = islandMonth(m), f = (v: number | null, k = 0) => fmt(v, lang, k);
  const seas = SEA_POINTS.filter((s) => s.m[m] != null).sort((a, b) => b.m[m]! - a.m[m]!);
  const towns = PLACES.filter((p) => p.kind >= 2);
  const warmest = [...towns].sort((a, b) => val(b, m, "tx")! - val(a, m, "tx")!)[0];
  const sea = i.sea ?? 0, tx = i.tx ?? 0;
  const nv = (s: (typeof SEA_POINTS)[number]) => ({ name: seaName(s, lang), t: f(s.m[m]) });
  return [
    { q: d.swimQ(m), a: d.swimA({ m, v: sea >= 22 ? 0 : sea >= 19 ? 1 : 2, sea: f(i.sea), warm: nv(seas[0]), cool: nv(seas.at(-1)!) }) },
    { q: d.rainQ(m), a: d.rainA({ m, rd: (i.rd ?? 0) < 0.5 ? undefined : f(i.rd, 1) }) },
    { q: d.warmQ(m), a: d.warmA({ town: { name: nm(warmest, lang), t: f(val(warmest, m, "tx")) }, tx: f(i.tx), nic: f(i.nicosia), mt: f(i.mountains) }) },
    { q: d.uvQ(m), a: d.uvA({ m, uv: f(i.uv), level: uvLevel(i.uv ?? 0, lang), a: (i.uv ?? 0) < 3 ? 0 : (i.uv ?? 0) < 6 ? 1 : 2 }) },
    { q: d.packQ(m), a: d.packA({ tx: f(i.tx), tn: f(i.tn), wear: tx >= 28 ? 0 : tx >= 22 ? 1 : tx >= 17 ? 2 : 3 }) },
  ].map(clean);
}

export function homeFaq(lang: Lang): QA[] {
  const d = T[lang].faq.home, f = (v: number | null, k = 0) => fmt(v, lang, k);
  const im = M.map(islandMonth);
  const hot = M.reduce((a, m) => ((im[m].tx ?? 0) > (im[a].tx ?? 0) ? m : a), 0);
  const seaMax = M.reduce((a, m) => ((im[m].sea ?? 0) > (im[a].sea ?? 0) ? m : a), 0);
  const swim = M.filter((m) => (im[m].sea ?? 0) >= 22);
  const uvMax = M.reduce((a, m) => ((im[m].uv ?? 0) > (im[a].uv ?? 0) ? m : a), 0), uvMin = M.reduce((a, m) => ((im[m].uv ?? 99) < (im[a].uv ?? 99) ? m : a), 0);
  const iv = islandVerdicts();
  const troodos = placeByName("Troodos")!;
  return [
    { q: d.bestQ, a: d.bestA({ beach: when(lang, iv.filter((x) => x.comfy).map((x) => x.m)), mild: when(lang, iv.filter((x) => x.sights).map((x) => x.m)) }) },
    { q: d.seaQ, a: d.seaA({ m: seaMax, sea: f(im[seaMax].sea), swim: when(lang, swim) }) },
    { q: d.hotQ, a: d.hotA({ m: hot, tx: f(im[hot].tx), tn: f(im[hot].tn), nic: f(im[hot].nicosia) }) },
    { q: d.uvQ, a: d.uvA({ max: uvMax, maxUv: f(im[uvMax].uv), min: uvMin, minUv: f(im[uvMin].uv), high: when(lang, M.filter((m) => (im[m].uv ?? 0) >= 5.5)) }) },
    { q: d.snowQ, a: d.snowA({ tx: f(val(troodos, 0, "tx")), tn: f(val(troodos, 0, "tn")), frost: f(M.reduce((s, m) => s + (val(troodos, m, "frost") ?? 0), 0)) }) },
  ].map(clean);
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
  const d = T[lang].faq.sea, f = (v: number | null, k = 0) => fmt(v, lang, k);
  const sea = M.map(coastSea);
  const max = M.reduce((a, m) => ((sea[m] ?? 0) > (sea[a] ?? 0) ? m : a), 0), min = M.reduce((a, m) => ((sea[m] ?? 99) < (sea[a] ?? 99) ? m : a), 0);
  const swim = M.filter((m) => (sea[m] ?? 0) >= 22), start = swim[0];
  const mean = (s: (typeof SEA_POINTS)[number]) => s.m.reduce((a: number, v) => a + (v ?? 0), 0) / 12;
  const pts = [...SEA_POINTS].sort((a, b) => mean(b) - mean(a));
  const w = [11, 0, 1].map((m) => sea[m] ?? 0);
  return [
    { q: d.warmQ, a: d.warmA({ max, maxT: f(sea[max]), min, minT: f(sea[min]) }) },
    { q: d.startQ, a: d.startA({ m: start, t: f(sea[start]), swim: when(lang, swim) }) },
    { q: d.whereQ, a: d.whereA({ a: seaName(pts[0], lang), b: seaName(pts[1], lang), c: seaName(pts.at(-1)!, lang) }) },
    { q: d.winterQ, a: d.winterA({ lo: f(Math.min(...w)), hi: f(Math.max(...w)) }) },
  ].map(clean);
}
export function bestFaq(lang: Lang): QA[] {
  const d = T[lang].faq.best, f = (v: number | null, k = 0) => fmt(v, lang, k);
  const v = islandVerdicts();
  const hot = v.reduce((a, x) => ((x.i.tx ?? 0) > (a.i.tx ?? 0) ? x : a));
  const jan = v[0].i;
  return [
    { q: d.monthQ, a: d.monthA({ best: monthList(lang, v.filter((x) => x.best).map((x) => x.m)), beach: when(lang, v.filter((x) => x.beach).map((x) => x.m)), hot: monthList(lang, v.filter((x) => x.beach && !x.comfy).map((x) => x.m)) }) },
    { q: d.hotQ(hot.m), a: d.hotA({ tx: f(hot.i.tx), tn: f(hot.i.tn), sea: f(hot.i.sea), nic: f(hot.i.nicosia), mt: f(hot.i.mountains) }) },
    { q: d.winterQ, a: d.winterA({ tx: f(jan.tx), tn: f(jan.tn), rd: f(jan.rd) }) },
    { q: d.hikeQ, a: d.hikeA({ hike: when(lang, v.filter((x) => x.hike).map((x) => x.m)) }) },
  ].map(clean);
}
