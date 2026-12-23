// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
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
    // sitemap-index.xml with every language's alternate per URL; no <lastmod> (a build date on every URL is noise, see SEO.md).
    sitemap({
      i18n: { defaultLocale: "en", locales: Object.fromEntries(langs.map((l) => [l.code, l.code])) },
      // keep out: the 404 page and noindex pages (privacy); keep the portal homes (/ and /<lang>/) and the sections
      filter: (page) => {
        const path = new URL(page).pathname.slice(base.length);
        if (/\/404\/?$/.test(path) || /\/privacy\/$/.test(path)) return false;
        return /^\/([a-z]{2}\/)?$/.test(path) || /\/(weather|car-rental|restaurants|bike-and-quad-rental|hotel-day-pass)\//.test(path) || /^\/([a-z]{2}\/)?updates\/$/.test(path);
      },
    }),
  ],
});
