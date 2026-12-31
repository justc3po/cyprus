// Cloudflare Pages redirects (https://developers.cloudflare.com/pages/configuration/redirects/): the build renames this
// file to /_redirects (astro.config.mjs; Astro skips page files whose name starts with "_"). A hotel's page in the places
// to visit that moved to the hotels sends visitors and search engines there with a 301, in every language; so does a guide
// written for one language only, from its addresses in the other languages, and an old link preview picture.
import type { APIRoute } from "astro";
import { LANGS } from "../i18n";
import { HOTEL_PAGES, urlStay } from "../lib/staypages";
import { urlPlaces } from "../lib/places";
import { ALL_SPOT_PAGES } from "../data/spots";
import { ONLY_GUIDES, urlGuide } from "../lib/guides";
import type { Lang } from "../lib/climate";
import { ogOf } from "../lib/og";

export const GET: APIRoute = () => {
  const moved = HOTEL_PAGES.filter((h) => h.place && ALL_SPOT_PAGES.some((p) => p.id === h.place));
  const lines = moved.flatMap((h) => LANGS.map((l) => `${urlPlaces(l.code, h.place!)} ${urlStay(l.code, h)} 301`));
  // a guide written for one language only: its URLs in the other languages (published before) lead to it
  for (const g of ONLY_GUIDES) for (const l of LANGS) if (l.code !== g.only) lines.push(`${urlGuide(l.code, g)} ${urlGuide(g.only as Lang, g)} 301`);
  // Link previews were a drawn card per page and language until 27 Dec 2026 (/og/<lang>/<name>.png); chats and crawlers
  // still ask for them. They get the site's default photo now; today's previews are /og/<name>.jpg, with no folder.
  lines.push(`/og/:lang/* ${ogOf()} 301`);
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
