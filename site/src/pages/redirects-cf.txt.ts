// Cloudflare Pages redirects (https://developers.cloudflare.com/pages/configuration/redirects/): the build renames this
// file to /_redirects (astro.config.mjs; Astro skips page files whose name starts with "_"). A hotel's page in the places
// to visit that moved to the hotels sends visitors and search engines there with a 301, in every language.
import type { APIRoute } from "astro";
import { LANGS } from "../i18n";
import { HOTEL_PAGES, urlStay } from "../lib/staypages";
import { urlPlaces } from "../lib/places";
import { ALL_SPOT_PAGES } from "../data/spots";

export const GET: APIRoute = () => {
  const moved = HOTEL_PAGES.filter((h) => h.place && ALL_SPOT_PAGES.some((p) => p.id === h.place));
  const lines = moved.flatMap((h) => LANGS.map((l) => `${urlPlaces(l.code, h.place!)} ${urlStay(l.code, h)} 301`));
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
