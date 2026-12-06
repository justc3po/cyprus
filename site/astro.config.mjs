// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import langs from "./src/i18n/langs.json" with { type: "json" };

// HTML for every weather page is rendered on the server at build time.
// To render on each request instead, add an adapter (e.g. @astrojs/node) and set output: "server".
export default defineConfig({
  site: process.env.SITE_URL ?? "http://localhost:4321",
  base: process.env.BASE_PATH ?? "/",
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "auto" },
  integrations: [
    // sitemap-index.xml with every language's alternate per URL; no <lastmod> (a build date on every URL is noise, see SEO.md).
    sitemap({
      i18n: { defaultLocale: "en", locales: Object.fromEntries(langs.map((l) => [l.code, l.code])) },
      // keep out: the root redirect, the 404 page and noindex pages (privacy)
      filter: (page) => !/\/404\/?$/.test(page) && !/\/privacy\/$/.test(page) && /\/(weather|car-rental|restaurants)\//.test(page),
    }),
  ],
});
