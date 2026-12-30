#!/usr/bin/env node
// Encodes card covers in advance (lib/covers.ts): node scripts/covers.mjs <picks.json> [--force]
// picks: { "<section>/<town>__<slug>": { file, pos?, page, url, by?, license?, credited? } } → assets/covers/** and
// data/covers.json (not for `credited` photos: their credit is in data/photos.ts). Files that exist are left as they are
// unless --force. The 1000 px file is for the header of a place's own page (trails have pages too since 30 Dec 2026),
// so places without one (data/spots/<id>.json) skip it.
import sharp from "sharp";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname } from "node:path";
const root = new URL("../src/", import.meta.url).pathname.replace(/%20/g, " "), list = `${root}data/covers.json`, force = process.argv.includes("--force");
const picks = JSON.parse(readFileSync(process.argv[2], "utf8")), out = existsSync(list) ? JSON.parse(readFileSync(list, "utf8")) : {};
const day = new Date().toISOString().slice(0, 10);
let bytes = 0, files = 0;
const one = async ([key, p]) => {
  const base = `${root}assets/covers/${key}`; mkdirSync(dirname(base), { recursive: true });
  const { width, height, orientation = 1 } = await sharp(p.file).metadata(), [w0, h0] = orientation > 4 ? [height, width] : [width, height];
  const save = async (w, ext, opt) => {
    const f = `${base}-${w}.${ext}`; if (existsSync(f) && !force) return;
    const { size } = await sharp(p.file).rotate().resize(w, Math.round((w * 9) / 16), { fit: "cover", position: p.pos ?? "attention" })[ext](opt).toFile(f); bytes += size; files++;
  };
  await save(400, "avif", { quality: 50, effort: 5 }); await save(640, "avif", { quality: 48, effort: 5 }); await save(560, "webp", { quality: 64 });
  const page = key.startsWith("places/") ? existsSync(`${root}data/spots/${key.split("__")[1]}.json`) : true;
  if (page && Math.min(w0, (h0 * 16) / 9) >= 900) await save(1000, "avif", { quality: 46, effort: 4 });
  if (!p.credited) out[key] = { page: p.page, url: p.url, ...(p.title ? { title: p.title } : {}), ...(p.by ? { by: p.by } : {}), ...(p.license ? { license: p.license, licenseUrl: p.licenseUrl } : {}), date: out[key]?.date ?? day };
};
const queue = Object.entries(picks);
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await one(queue.shift()); }));
writeFileSync(list, JSON.stringify(Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b))), null, 2) + "\n");
console.log(files, "files,", Math.round(bytes / 1024), "KB, covers in the list:", Object.keys(out).length);
