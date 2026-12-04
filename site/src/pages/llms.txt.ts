// llms.txt (llmstxt.org): a Markdown map of the site for AI crawlers — H1, one-line summary, key links.
import type { APIRoute } from "astro";
import { T, KEY_PLACES, PLACES, nm, urlHome, urlMonth, urlPlace } from "../lib/climate";
import { LANGS } from "../i18n";
import { urlMethod, urlSea, urlBest } from "../lib/pages";

export const GET: APIRoute = ({ site }) => {
  const a = (p: string) => new URL(p, site).href;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const t = T.en;
  const lines = [
    "# Cyprus weather",
    "",
    `> Typical weather month by month and live forecasts for ${PLACES.length} towns and villages in Cyprus: day and night temperature, sea temperature, rain, UV index, best months for the beach and hiking. In ${LANGS.length} languages: ${LANGS.map((l) => l.name).join(", ")}.`,
    "",
    "## Main pages",
    `- [Cyprus weather by month](${a(urlHome("en"))}): island map, month-by-month table, FAQ`,
    ...LANGS.filter((l) => l.code !== "en").map((l) => `- [${T[l.code].homeTitle}](${a(urlHome(l.code))}): the same in ${l.name}`),
    `- [Best time to visit Cyprus](${a(urlBest("en"))}): beach, sightseeing and hiking month by month`,
    `- [Sea temperature in Cyprus](${a(urlSea("en"))}): by month at 13 beaches and bays`,
    `- [How the data is made](${a(urlMethod("en"))}): sources, calibration and accuracy`,
    "",
    "## Months",
    ...t.monthName.map((_, m) => `- [${t.monthTitle(m)}](${a(urlMonth("en", m))})`),
    "",
    "## Main towns and resorts",
    ...KEY_PLACES.map((p) => `- [${nm(p, "en")} weather](${a(urlPlace("en", p))})`),
    "",
    "## Optional",
    `- [Sitemap](${a(`${base}/sitemap-index.xml`)}): every town and village page in every language`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
