// robots.txt, served at the root of https://locals.cy/ (crawlers read it only at the host root).
// Search and AI crawlers are named one by one so the welcome is explicit; everything else is allowed too.
import type { APIRoute } from "astro";

const BOTS = ["Googlebot", "Google-Extended", "Bingbot", "GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "Applebot", "Applebot-Extended", "CCBot", "Meta-ExternalAgent", "DuckDuckBot", "YandexBot"];

// The Localrent white-label widget (car rental pages) writes car deep links and search parameters into the address
// bar (/…/cars/<model>/?car_id=…, pickup/dropoff city ids, lr_* state). No page exists under them (they 404), so keep
// crawlers off them: no wasted crawl budget, no 404s and duplicates in Search Console. Same rules in every group,
// since a crawler reads only the group that names it. The site itself links to no URL with a query string.
const BLOCK = ["/*/cars/", "/*car_id=", "/*pickup_city_id=", "/*dropoff_city_id=", "/*?*lr_"].map((p) => `Disallow: ${p}`).join("\n");

// Content Signals (https://contentsignals.org/): what the site lets crawlers do with its pages once they have them.
// Search results, answers of AI assistants that quote and link the page, and training of models: all yes, as the Allow
// lines already say. In every group, for the same reason as BLOCK.
const SIGNAL = "Content-Signal: search=yes, ai-input=yes, ai-train=yes";
const HEAD = `# Content signals: search = building a search index and showing links and short excerpts in results;
# ai-input = using pages as input to AI answers (retrieval, grounding); ai-train = training or fine-tuning AI models.
# yes = allowed. See https://contentsignals.org/.
`;

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const body = [HEAD, ...BOTS.map((b) => `User-agent: ${b}\n${SIGNAL}\nAllow: /\n${BLOCK}\n`), `User-agent: *\n${SIGNAL}\nAllow: /\n${BLOCK}\n`, `Sitemap: ${new URL(`${base}/sitemap-index.xml`, site).href}`, ""].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
