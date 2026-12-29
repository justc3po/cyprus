// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { existsSync, readdirSync, readFileSync, renameSync, rmdirSync, unlinkSync } from "node:fs";
import { fileURLToPath } from "node:url";
import langs from "./src/i18n/langs.json" with { type: "json" };

// HTML for every weather page is rendered on the server at build time.
// To render on each request instead, add an adapter (e.g. @astrojs/node) and set output: "server".
const base = (process.env.BASE_PATH ?? "/").replace(/\/$/, "");

export default defineConfig({
  site: process.env.SITE_URL ?? "http://localhost:4321",
  base: process.env.BASE_PATH ?? "/",
  trailingSlash: "always",
  // OUT_DIR lets two builds run side by side (e.g. a quick partial build next to the full one).
  outDir: process.env.OUT_DIR ?? "./dist",
  build: { format: "directory", inlineStylesheets: "auto" },
  integrations: [
    // Cloudflare Pages serves the nearest 404.html: move <lang>/404/index.html to <lang>/404.html after the build.
    {
      name: "lang-404",
      hooks: {
        "astro:build:done": ({ dir }) => {
          const out = fileURLToPath(dir);
          for (const l of langs) {
            const from = `${out}${l.code}/404/index.html`;
            if (l.code !== "en" && existsSync(from)) { renameSync(from, `${out}${l.code}/404.html`); rmdirSync(`${out}${l.code}/404`); }
          }
          // Cloudflare Pages redirects: written by src/pages/redirects-cf.txt.ts, served as /_redirects.
          if (existsSync(`${out}redirects-cf.txt`)) renameSync(`${out}redirects-cf.txt`, `${out}_redirects`);
        },
      },
    },
    // Cloudflare Pages counts every file of the site (20,000 at most on the free plan). Pictures that no page, stylesheet or
    // script points to are dropped after the build: preview pictures (og/) of places that have no page, and the original
    // photos Astro copies because src/lib/og.ts reads their address. Only pictures go, never scripts, styles or fonts.
    {
      name: "drop-unused-pictures",
      hooks: {
        "astro:build:done": ({ dir, logger }) => {
          const out = fileURLToPath(dir), used = new Set(), /** @type {string[]} */ pics = [], pic = /\.(avif|webp|jpe?g|png|gif)$/i;
          /** @param {string} d */
          const walk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const f = `${d}${e.name}`; if (e.isDirectory()) walk(`${f}/`); else if (/\.(html|css|js|mjs|xml|json|txt|webmanifest|svg)$|^_(redirects|headers)$/.test(e.name)) { for (const m of readFileSync(f, "utf8").matchAll(/[\w.~-]+\.(?:avif|webp|jpe?g|png|gif)\b/gi)) used.add(m[0]); } } };
          walk(out);
          for (const sub of ["_astro/", "og/"]) if (existsSync(`${out}${sub}`)) for (const n of readdirSync(`${out}${sub}`)) if (pic.test(n) && !used.has(n)) pics.push(`${out}${sub}${n}`);
          for (const f of pics) unlinkSync(f);
          logger.info(`dropped ${pics.length} pictures no page uses`);
        },
      },
    },
    // sitemap-index.xml with every language's alternate per URL; no <lastmod> (a build date on every URL is noise, see SEO.md).
    sitemap({
      i18n: { defaultLocale: "en", locales: Object.fromEntries(langs.map((l) => [l.code, l.code])) },
      // keep out: the 404 page and noindex pages (privacy); keep the portal homes (/ and /<lang>/) and the sections
      // x-default = the English page, as in the HTML <head> (the integration writes only the language alternates)
      serialize: (item) => {
        const en = item.links?.find((l) => l.lang === "en");
        if (en && item.links) item.links = [...item.links, { lang: "x-default", url: en.url }];
        return item;
      },
      filter: (page) => {
        const path = new URL(page).pathname.slice(base.length);
        if (/\/404\/?$/.test(path) || /\/privacy\/$/.test(path)) return false;
        return /^\/([a-z]{2}\/)?$/.test(path) || /\/(weather|car-rental|restaurants|cafes|bike-and-quad-rental|hotel-day-pass|places-to-visit|hiking-trails|spa|beaches|wineries|beach-clubs|nightclubs|beer-bars|rooftop-bars|water-parks|golf|diving|hotels|guides)\//.test(path) || /^\/([a-z]{2}\/)?(updates|about)\/$/.test(path);
      },
    }),
  ],
});
