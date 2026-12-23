// robots.txt, served at the root of https://locals.cy/ (crawlers read it only at the host root).
// Search and AI crawlers are named one by one so the welcome is explicit; everything else is allowed too.
import type { APIRoute } from "astro";

const BOTS = ["Googlebot", "Google-Extended", "Bingbot", "GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "Applebot", "Applebot-Extended", "CCBot", "Meta-ExternalAgent", "DuckDuckBot", "YandexBot"];

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const body = [...BOTS.map((b) => `User-agent: ${b}\nAllow: /\n`), "User-agent: *\nAllow: /\n", `Sitemap: ${new URL(`${base}/sitemap-index.xml`, site).href}`, ""].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
