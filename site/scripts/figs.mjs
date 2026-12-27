#!/usr/bin/env node
// Encodes pictures for the inside of articles and place pages (components/Figs.astro): node scripts/figs.mjs <picks.json>
// picks: { "<name>": { file, pos? } } → assets/figs/<name>-{480,920}.avif and -640.webp, 16:9. Only photos and frames we
// may use: the author and the page they come from stand in the data next to the picture (`by`, `page`).
import sharp from "sharp";
import { readFileSync, mkdirSync } from "node:fs";
const dir = new URL("../src/assets/figs/", import.meta.url).pathname.replace(/%20/g, " "); mkdirSync(dir, { recursive: true });
let bytes = 0;
await Promise.all(Object.entries(JSON.parse(readFileSync(process.argv[2], "utf8"))).flatMap(([name, p]) => [[480, "avif", 50], [920, "avif", 47], [640, "webp", 66]].map(async ([w, ext, quality]) => {
  const { size } = await sharp(p.file).rotate().resize(w, w === 920 ? 516 : Math.round((w * 9) / 16), { fit: "cover", position: p.pos ?? "centre" })[ext]({ quality }).toFile(`${dir}${name}-${w}.${ext}`); bytes += size;
})));
console.log(Math.round(bytes / 1024), "KB");
