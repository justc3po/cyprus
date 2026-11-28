// @ts-check
import { defineConfig } from "astro/config";

// HTML for every weather page is rendered on the server at build time.
// To render on each request instead, add an adapter (e.g. @astrojs/node) and set output: "server".
export default defineConfig({
  site: process.env.SITE_URL ?? "http://localhost:4321",
  base: process.env.BASE_PATH ?? "/",
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "auto" },
});
