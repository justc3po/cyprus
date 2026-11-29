// robots.txt. Crawlers read it only at the host root, so it takes effect once the site runs on its own domain
// (on justc3po.github.io/cyprus/ it sits under a sub-path and is ignored; submit the sitemap in Search Console instead).
import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${new URL(`${base}/sitemap-index.xml`, site).href}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
