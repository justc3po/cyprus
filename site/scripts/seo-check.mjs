#!/usr/bin/env node
// SEO gate for the built site (dist/). Run after `astro build`; exits 1 on any error. Rules: SEO.md.
// Uses the same SITE_URL / BASE_PATH as the build to map URLs to files.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const DIST = process.env.OUT_DIR ? fileURLToPath(new URL(process.env.OUT_DIR.replace(/\/?$/, "/"), new URL("../", import.meta.url))) : fileURLToPath(new URL("../dist/", import.meta.url));
const SITE = (process.env.SITE_URL ?? "http://localhost:4321").replace(/\/$/, "");
const BASE = (process.env.BASE_PATH ?? "/").replace(/\/$/, "");
const errors = [], warns = [];
const err = (f, m) => errors.push(`${f}: ${m}`), warn = (f, m) => warns.push(`${f}: ${m}`);

const walk = (d) => readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]));
const files = walk(DIST);
const html = files.filter((f) => f.endsWith(".html"));
const urlOf = (f) => `${SITE}${BASE}/${relative(DIST, f).replace(/index\.html$/, "").replace(/\\/g, "/")}`;
/** URL (absolute or site-relative) → file in dist, or null if it is not ours. */
function fileOf(u) {
  let p = u.startsWith(SITE) ? u.slice(SITE.length) : u.startsWith("/") ? u : null;
  if (p == null) return null;
  p = p.split("#")[0].split("?")[0];
  if (BASE && !p.startsWith(BASE + "/") && p !== BASE) return "OUTSIDE_BASE";
  p = p.slice(BASE.length);
  const f = join(DIST, decodeURIComponent(p));
  return p.endsWith("/") ? join(f, "index.html") : f;
}
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
const norm = (s) => decode(s).replace(/\s+/g, " ").trim();
const meta = (h, attr, name) => h.match(new RegExp(`<meta ${attr}="${name}" content="([^"]*)"`))?.[1];

const pages = [];
for (const f of html) {
  const h = readFileSync(f, "utf8");
  if (/http-equiv="refresh"/.test(h)) continue; // the root redirect page
  const rel = relative(DIST, f);
  const robots = meta(h, "name", "robots") ?? "index, follow";
  pages.push({
    f, rel, h, url: urlOf(f), robots, index: !/noindex/.test(robots),
    title: norm(h.match(/<title>([^<]*)<\/title>/)?.[1] ?? ""),
    desc: norm(meta(h, "name", "description") ?? ""),
    canonical: h.match(/<link rel="canonical" href="([^"]+)"/)?.[1],
    alts: Object.fromEntries([...h.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]])),
  });
}
const byUrl = new Map(pages.map((p) => [p.url, p]));
// Languages of this build: English at the root plus every /<code>/weather/ home page that exists.
const LANGS = ["en", ...readdirSync(DIST).filter((d) => /^[a-z]{2}$/.test(d) && existsSync(join(DIST, d, "weather", "index.html")))];

for (const p of pages) {
  const { rel, h } = p;
  if (/(^|\/)404\.html$/.test(rel)) { if (p.index) err(rel, "404 page must be noindex"); continue; }
  // title / description
  if (!p.title) err(rel, "no <title>");

  if (!p.desc) err(rel, "no meta description");
  else if (p.desc.length < 70) warn(rel, `description ${p.desc.length} chars (<70)`);
  // one h1
  const h1 = (h.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) err(rel, `${h1} <h1> elements`);
  // self-canonical
  if (!p.canonical) err(rel, "no canonical");
  else if (p.canonical !== p.url) err(rel, `canonical ${p.canonical} ≠ ${p.url}`);
  // hreflang: en, ru, x-default, targets exist and link back
  if (p.index) {
    const own = rel.match(/^([a-z]{2})\//)?.[1] ?? "en";
    // a page written for one language only (a guide with `only`) names just itself
    const single = Object.keys(p.alts).length === 1 && p.alts[own] === p.url;
    if (!single) for (const l of [...LANGS, "x-default"]) if (!p.alts[l]) err(rel, `no hreflang ${l}`);
    if (!new RegExp(`<html lang="${own}"`).test(h)) err(rel, `<html lang> is not ${own}`);
    for (const [l, u] of Object.entries(p.alts)) {
      const q = byUrl.get(u);
      if (!q) { err(rel, `hreflang ${l} → missing page ${u}`); continue; }
      if (l !== "x-default" && !Object.values(q.alts).includes(p.url)) err(rel, `hreflang ${l} → ${u} does not link back`);
    }
  }
  // Open Graph image exists
  const og = meta(h, "property", "og:image");
  if (!og) err(rel, "no og:image");
  else { const f = fileOf(og); if (f && f !== "OUTSIDE_BASE" && !existsSync(f)) err(rel, `og:image missing: ${og}`); }
  if (!meta(h, "name", "twitter:card")) err(rel, "no twitter:card");
  // JSON-LD parses; FAQ schema equals the visible text
  const visible = norm(h.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " "));
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let o;
    try { o = JSON.parse(m[1]); } catch { err(rel, "JSON-LD does not parse"); continue; }
    if (o["@type"] === "FAQPage") {
      for (const q of o.mainEntity) {
        if (!visible.includes(norm(q.name))) err(rel, `FAQ question not on the page: ${q.name}`);
        if (!visible.includes(norm(q.acceptedAnswer.text))) err(rel, `FAQ answer not on the page: ${q.name}`);
      }
    }
    if (o["@type"] === "BreadcrumbList") for (const it of o.itemListElement) if (!byUrl.has(it.item)) err(rel, `breadcrumb → missing page ${it.item}`);
  }
  // ---- on-page structure ----
  const body = h.slice(h.indexOf("<body")).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<template[\s\S]*?<\/template>/g, "");
  if ((body.match(/<main[\s>]/g) ?? []).length !== 1) err(rel, "needs exactly one <main>");
  // heading levels never skip (h1 → h2 → h3), the first heading is the h1, no empty headings
  let prev = 0;
  for (const m of body.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/g)) {
    const lvl = +m[1], txt = norm(m[2].replace(/<[^>]+>/g, ""));
    if (!txt) err(rel, `empty <h${lvl}>`);
    if (prev === 0 && lvl !== 1) err(rel, `first heading is <h${lvl}>, not <h1>`);
    if (prev && lvl > prev + 1) err(rel, `heading jumps <h${prev}> → <h${lvl}>: ${txt}`);
    prev = lvl;
  }
  // repeated identical headings (several sections called the same)
  const hs = [...body.matchAll(/<h[2-3][^>]*>([\s\S]*?)<\/h[2-3]>/g)].map((m) => norm(m[1].replace(/<[^>]+>/g, "")));
  const dupH = hs.filter((x, i) => hs.indexOf(x) !== i);
  if (dupH.length) err(rel, `repeated headings: ${[...new Set(dupH)].join(" | ")}`);
  // tables: caption, column headers, row headers
  for (const tb of body.matchAll(/<table[\s\S]*?<\/table>/g)) {
    const t = tb[0];
    if (!/<caption/.test(t)) err(rel, "table without <caption>");
    if (!/<thead[\s\S]*<th scope="col"/.test(t)) err(rel, "table without <thead> column headers");
    const rows = [...t.matchAll(/<tbody[\s\S]*?<\/tbody>/g)].flatMap((b) => [...b[0].matchAll(/<tr[\s\S]*?<\/tr>/g)]);
    const noRowHead = rows.filter((r) => !/^<tr[^>]*>\s*<th scope="row"/.test(r[0]));
    if (noRowHead.length) err(rel, `${noRowHead.length} table rows without a row header (<th scope="row">)`);
  }
  // sections are labelled (a heading inside or aria-labelledby/aria-label)
  for (const m of body.matchAll(/<section([^>]*)>([\s\S]*?)<\/section>/g)) {
    if (!/aria-label/.test(m[1]) && !/<h[2-6][\s>]/.test(m[2])) err(rel, `<section${m[1].slice(0, 40)}…> without a heading`);
  }
  // images and inline SVG: either described or hidden from assistive tech (a bare "alt" is an empty one: a decorative picture)
  for (const m of body.matchAll(/<img\b[^>]*>/g)) if (!/\salt(="|[\s>])/.test(m[0])) err(rel, "<img> without alt");
  for (const m of body.matchAll(/<svg\b[^>]*>/g)) if (!/aria-hidden="true"|aria-label|aria-labelledby|role="img"/.test(m[0])) err(rel, `<svg> neither labelled nor aria-hidden: ${m[0].slice(0, 60)}`);
  // links: visible text or a label; new-tab links carry rel
  for (const m of body.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
    if (!norm(m[2].replace(/<[^>]+>/g, "")) && !/aria-label/.test(m[1])) err(rel, `link without text: ${m[1].slice(0, 60)}`);
    if (/target="_blank"/.test(m[1]) && !/rel="[^"]*noopener/.test(m[1])) err(rel, "target=_blank without rel=noopener");
  }
  if (p.title.length > 60) warn(rel, `title ${p.title.length} chars (>60 gets cut): ${p.title}`);
  if (p.desc.length > 160) warn(rel, `description ${p.desc.length} chars (>160 gets cut)`);
  // internal links resolve
  for (const m of h.matchAll(/<a [^>]*href="([^"#][^"]*)"/g)) {
    const f = fileOf(decode(m[1]));
    if (f === "OUTSIDE_BASE") err(rel, `link outside the site base: ${m[1]}`);
    else if (f && !existsSync(f)) err(rel, `broken link: ${m[1]}`);
  }
}

// duplicates among indexable pages
for (const key of ["title", "desc"]) {
  const seen = new Map();
  for (const p of pages.filter((p) => p.index)) {
    const prev = seen.get(p[key]);
    if (prev) err(p.rel, `duplicate ${key} with ${prev}: ${p[key]}`); else seen.set(p[key], p.rel);
  }
}

// sitemap: every URL exists and is indexable; every indexable page is listed
const smFiles = files.filter((f) => /sitemap-\d+\.xml$/.test(f));
if (!smFiles.length) err("sitemap", "no sitemap-*.xml");
const sm = new Set(smFiles.flatMap((f) => [...readFileSync(f, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])));
for (const u of sm) { const p = byUrl.get(u); if (!p) err("sitemap", `lists missing page ${u}`); else if (!p.index) err("sitemap", `lists noindex page ${u}`); }
for (const p of pages) if (p.index && !/(^|\/)404\.html$/.test(p.rel) && !sm.has(p.url)) err("sitemap", `missing ${p.url}`);
if (smFiles.some((f) => /<lastmod>/.test(readFileSync(f, "utf8")))) warn("sitemap", "has <lastmod> (build dates are noise)");

for (const f of ["robots.txt", "llms.txt", "favicon.svg", "apple-touch-icon.png", "sitemap-index.xml"]) if (!existsSync(join(DIST, f))) err(f, "missing");

const idx = pages.filter((p) => p.index).length;
console.log(`SEO check: ${LANGS.length} languages (${LANGS.join(", ")}), ${pages.length} pages (${idx} indexable), ${sm.size} sitemap URLs, ${errors.length} errors, ${warns.length} warnings`);
for (const w of warns.slice(0, 30)) console.log("  warn  " + w);
if (warns.length > 30) console.log(`  … ${warns.length - 30} more warnings`);
for (const e of errors.slice(0, 60)) console.log("  ERROR " + e);
if (errors.length > 60) console.log(`  … ${errors.length - 60} more errors`);
process.exit(errors.length ? 1 : 0);
