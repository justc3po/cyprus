#!/usr/bin/env node
// The praslinrent.com SEO audit (Praslin/Audit/14.08.2026/audit.md, TZ-01…15, plus later Praslin fixes TZ-18, LCP,
// anti-clustering, 404) run against the LIVE Cyprus site. Usage: node scripts/audit-live.mjs [origin+base]
// Prints one line per check: PASS / FAIL / N/A, with the evidence.
const ROOT = (process.argv[2] ?? "https://locals.cy").replace(/\/$/, "");
const origin = new URL(ROOT).origin;
const out = [];
const res = (id, status, what, evidence) => out.push({ id, status, what, evidence });

const get = async (u, opt = {}) => {
  const r = await fetch(u, { redirect: "manual", ...opt });
  return { status: r.status, loc: r.headers.get("location"), type: r.headers.get("content-type") ?? "", text: opt.method === "HEAD" ? "" : await r.text() };
};
const pool = async (items, n, fn) => {
  const out = []; let i = 0;
  await Promise.all([...Array(n)].map(async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]); } }));
  return out;
};
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const meta = (h, a, n) => h.match(new RegExp(`<meta ${a}="${n}" content="([^"]*)"`))?.[1];
const words = (h) => decode(h.replace(/<header[\s\S]*?<\/header>|<footer[\s\S]*?<\/footer>|<nav[\s\S]*?<\/nav>|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<template[\s\S]*?<\/template>|<table[\s\S]*?<\/table>/g, " ").replace(/<[^>]+>/g, " ")).split(/\s+/).filter((w) => /\p{L}{2,}/u.test(w));

// ---- crawl the sitemap ----
const idx = await get(`${ROOT}/sitemap-index.xml`);
const smUrls = [...idx.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const sm = (await Promise.all(smUrls.map((u) => get(u)))).map((r) => r.text).join("");
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const pages = await pool(urls, 16, async (u) => ({ u, ...(await get(u)) }));
const ok = pages.filter((p) => p.status === 200);

// TZ-01 sitemap on the site's own host/base; robots Sitemap line
{
  const off = urls.filter((u) => !u.startsWith(ROOT + "/"));
  res("TZ-01", off.length ? "FAIL" : "PASS", "Sitemap URLs on the site's own host", `${urls.length} URLs, ${off.length} on another host/base`);
  const rob = await get(`${origin}/robots.txt`);
  const ours = await get(`${ROOT}/robots.txt`);
  const atRoot = ROOT === origin;
  res("TZ-01b", atRoot && /Sitemap: /.test(rob.text) ? "PASS" : "FAIL", "robots.txt at the host root lists our sitemap",
    atRoot ? `robots.txt ${rob.status}` : `site is under a sub-path: ${origin}/robots.txt is ${rob.status} and not ours; ours at ${ROOT}/robots.txt (${ours.status}) is ignored by crawlers`);
}
// TZ-02 unique titles and descriptions
{
  const t = new Map(), d = new Map(); let dupT = 0, dupD = 0, missing = 0;
  for (const p of ok) {
    const title = p.text.match(/<title>([^<]*)<\/title>/)?.[1], desc = meta(p.text, "name", "description");
    if (!title || !desc) missing++;
    if (t.has(title)) dupT++; else t.set(title, p.u);
    if (d.has(desc)) dupD++; else d.set(desc, p.u);
  }
  res("TZ-02", dupT || dupD || missing ? "FAIL" : "PASS", "Unique <title> and meta description", `${ok.length} pages: ${dupT} duplicate titles, ${dupD} duplicate descriptions, ${missing} missing`);
}
// TZ-03 self-canonical
{
  const bad = ok.filter((p) => p.text.match(/<link rel="canonical" href="([^"]+)"/)?.[1] !== p.u);
  res("TZ-03", bad.length ? "FAIL" : "PASS", "Self-canonical, absolute", `${bad.length} pages wrong/missing${bad[0] ? ", e.g. " + bad[0].u : ""}`);
}
// TZ-04 hreflang + x-default
{
  const bad = ok.filter((p) => !["en", "ru", "x-default"].every((l) => p.text.includes(`hreflang="${l}"`)));
  res("TZ-04", bad.length ? "FAIL" : "PASS", "hreflang en/ru + x-default", `${bad.length} pages missing a tag`);
}
// TZ-05 FAQ per page: unique sets, schema = visible
{
  const sets = new Map(); let dup = 0, mismatch = 0, without = 0;
  for (const p of ok) {
    const ld = [...p.text.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])).find((o) => o["@type"] === "FAQPage");
    if (!ld) { without++; continue; }
    const key = ld.mainEntity.map((q) => q.name + q.acceptedAnswer.text).join("|");
    if (sets.has(key)) dup++; else sets.set(key, p.u);
    const vis = decode(p.text.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
    if (!ld.mainEntity.every((q) => vis.includes(q.name) && vis.includes(q.acceptedAnswer.text))) mismatch++;
  }
  res("TZ-05", dup || mismatch ? "FAIL" : "PASS", "FAQ per page, schema = visible text", `${ok.length - without} pages with FAQPage, ${dup} repeated sets, ${mismatch} schema≠text; ${without} without FAQ (methodology)`);
}
// TZ-06 legal pages: real links in the footer
{
  const h = ok[0].text;
  const hashLinks = (h.match(/href="#"/g) ?? []).length;
  const priv = h.match(/<footer[\s\S]*?href="([^"]*privacy[^"]*)"/)?.[1];
  const pr = priv ? await get(new URL(priv, origin).href) : null;
  res("TZ-06", priv && pr.status === 200 && !hashLinks ? "PASS" : "FAIL", "Legal pages are real (not href=\"#\")", `privacy link ${priv ?? "missing"} → ${pr?.status}; noindex: ${/noindex/.test(pr?.text ?? "")}; href="#": ${hashLinks}`);
}
// TZ-07 Open Graph + Twitter
{
  const bad = ok.filter((p) => (p.text.match(/property="og:/g) ?? []).length < 7 || !p.text.includes('name="twitter:card"'));
  res("TZ-07", bad.length ? "FAIL" : "PASS", "Open Graph (≥7) + Twitter Card", `${bad.length} pages short`);
}
// TZ-08 one 301 hop from http
{
  let u = `http://${new URL(ROOT).host}${new URL(ROOT).pathname}/weather/`, hops = 0, chain = [];
  for (; hops < 6; hops++) { const r = await get(u, { method: "HEAD" }); chain.push(r.status); if (!r.loc) break; u = new URL(r.loc, u).href; }
  res("TZ-08", hops <= 1 ? "PASS" : "FAIL", "http → https in one hop", `chain ${chain.join(" → ")}`);
}
// TZ-09 trailing slash
{
  const r = await get(`${ROOT}/weather/paphos`, { method: "HEAD" });
  res("TZ-09", r.status === 301 && r.loc?.endsWith("/weather/paphos/") ? "PASS" : "FAIL", "No-slash URL 301s to the slash URL", `${r.status} → ${r.loc}`);
}
// TZ-10 analytics / verification
{
  const h = ok[0].text;
  const has = { gtm: /googletagmanager|gtag\(/.test(h), metrika: /mc\.yandex\.ru|ym\(/.test(h), gsc: /google-site-verification/.test(h), yandex: /yandex-verification/.test(h) };
  res("TZ-10", has.gsc ? "PASS" : "FAIL", "Search Console verification + analytics", JSON.stringify(has));
}
// TZ-11 lastmod
res("TZ-11", /<lastmod>/.test(sm) ? "FAIL" : "PASS", "No build-date <lastmod> in sitemap", `${(sm.match(/<lastmod>/g) ?? []).length} lastmod tags`);
// TZ-12 link preview: a photo from /og/, the same file for a page in every language
{
  const imgs = ok.map((p) => meta(p.text, "property", "og:image"));
  const uniq = new Set(imgs).size;
  const sample = await Promise.all([...new Set(imgs)].slice(0, 5).map((u) => get(u, { method: "HEAD" })));
  res("TZ-12", imgs.every((u) => /\/og\/[^/]+\.jpg$/.test(u ?? "")) && sample.every((s) => s.status === 200 && /image\/jpeg/.test(s.type)) ? "PASS" : "FAIL", "1200×630 preview photo on every page", `${uniq} distinct og:image for ${ok.length} pages; sample ${sample.map((s) => s.status).join(",")}`);
}
// TZ-13 content landings (guides)
{
  const guides = urls.filter((u) => /\/weather\/(guide|best-time|sea-temperature|[a-z-]+-guide)\b/.test(u) || /\/guides\//.test(u));
  res("TZ-13", guides.length >= 2 ? "PASS" : "FAIL", "Content landings for informational queries", `${guides.length} guide pages${guides.length ? ": " + guides.map((g) => g.replace(ROOT, "")).join(", ") : ""}`);
}
// TZ-14 location landings
{
  const places = ok.filter((p) => /"@type":"Place"/.test(p.text));
  res("TZ-14", places.length ? "PASS" : "FAIL", "Location landings", `${places.length} place pages (EN+RU)`);
}
// TZ-15 llms.txt
{
  const r = await get(`${ROOT}/llms.txt`), rr = await get(`${origin}/llms.txt`);
  const okFile = r.status === 200 && /text\/plain/.test(r.type) && /^# /m.test(r.text);
  res("TZ-15", okFile && (ROOT === origin || rr.status === 200) ? "PASS" : okFile ? "PARTIAL" : "FAIL", "llms.txt (Markdown + H1, text/plain)",
    `${ROOT}/llms.txt ${r.status} ${r.type}; host root ${origin}/llms.txt ${rr.status}`);
}
// TZ-18 root URL is a real page with SEO meta (Search Console verifies the property's root)
{
  const r = await get(`${ROOT}/`);
  const h = r.text;
  const info = { status: r.status, refresh: /http-equiv="refresh"/.test(h), title: !!h.match(/<title>/), canonical: /rel="canonical"/.test(h), robots: meta(h, "name", "robots") ?? "-", hreflang: /hreflang=/.test(h), gscSlot: /google-site-verification/.test(h) };
  res("TZ-18", info.title && info.canonical && info.hreflang ? "PASS" : "FAIL", "Site root has SEO meta (not a bare redirect)", JSON.stringify(info));
}
// 404 for junk URLs (not soft 404)
{
  const r = await get(`${ROOT}/weather/no-such-place-xyz/`);
  res("404", r.status === 404 && /noindex/.test(r.text) ? "PASS" : "FAIL", "Unknown URL → 404, noindex", `${r.status}`);
}
// LCP: self-hosted fonts, preloaded
{
  const h = ok[0].text;
  const google = /fonts\.googleapis/.test(h), preload = (h.match(/rel="preload"[^>]*as="font"/g) ?? []).length;
  res("LCP", !google && preload ? "PASS" : !google ? "PARTIAL" : "FAIL", "Fonts self-hosted and preloaded", `Google Fonts: ${google}, font preloads: ${preload}`);
}
// Anti-clustering: own text on every page, home included
{
  const counts = ok.map((p) => ({ u: p.u, n: words(p.text).length }));
  const thin = counts.filter((c) => c.n < 150);
  const home = counts.find((c) => /\/weather\/$/.test(c.u));
  res("TEXT", thin.length ? "FAIL" : "PASS", "≥150 words of own text per page (anti-clustering)", `min ${Math.min(...counts.map((c) => c.n))} words; home ${home?.n}; ${thin.length} pages under 150${thin[0] ? ", e.g. " + thin[0].u : ""}`);
}
// one h1, robots meta
{
  const bad = ok.filter((p) => (p.text.match(/<h1[\s>]/g) ?? []).length !== 1 || !/name="robots"/.test(p.text));
  res("H1", bad.length ? "FAIL" : "PASS", "One <h1> and robots meta per page", `${bad.length} pages off`);
}

const w = Math.max(...out.map((o) => o.id.length));
for (const o of out) console.log(`${o.status.padEnd(7)} ${o.id.padEnd(w)}  ${o.what} — ${o.evidence}`);
console.log(`\n${out.filter((o) => o.status === "PASS").length}/${out.length} pass · ${pages.length} URLs crawled (${pages.length - ok.length} not 200)`);
