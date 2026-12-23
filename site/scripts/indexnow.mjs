// Tell Bing, Yandex, Seznam, Naver and other IndexNow engines which pages changed.
// Run after a deploy is live:   node scripts/indexnow.mjs            (every URL in the live sitemap)
//                               node scripts/indexnow.mjs URL [URL…]  (only these)
// The key file public/315694e91ac508d494307698ec3bf320.txt proves we own the host. The key is public by design.
const SITE = process.env.SITE_URL ?? "https://locals.cy";
const KEY = "315694e91ac508d494307698ec3bf320";
const host = new URL(SITE).host;

async function sitemapUrls() {
  const get = async (u) => (await (await fetch(u)).text());
  const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const index = await get(new URL("/sitemap-index.xml", SITE).href);
  const out = [];
  for (const sm of locs(index)) out.push(...locs(await get(sm)));
  return out;
}

const urls = process.argv.length > 2 ? process.argv.slice(2) : await sitemapUrls();
const keyCheck = await fetch(new URL(`/${KEY}.txt`, SITE));
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  console.error("Key file is not live yet at", keyCheck.url, "- deploy first.");
  process.exit(1);
}
for (let i = 0; i < urls.length; i += 10000) {
  const urlList = urls.slice(i, i + 10000);
  const r = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key: KEY, keyLocation: new URL(`/${KEY}.txt`, SITE).href, urlList }),
  });
  console.log(`IndexNow: ${urlList.length} URLs -> HTTP ${r.status} ${await r.text()}`);
}
