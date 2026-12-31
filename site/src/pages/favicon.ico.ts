// /favicon.ico: browsers and crawlers ask for it at the root even when the page names favicon.svg. The same island
// outline as PNG pictures of 16, 32 and 48 px inside an ICO file (an ICO may hold PNG data as is).
import type { APIRoute } from "astro";
import sharp from "sharp";
import { iconSvg } from "./favicon.svg";

export const GET: APIRoute = async () => {
  const sizes = [16, 32, 48];
  const pngs = await Promise.all(sizes.map((s) => sharp(Buffer.from(iconSvg()), { density: 300 }).resize(s, s).png().toBuffer()));
  const head = Buffer.alloc(6 + 16 * sizes.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4); // reserved, type 1 = icon, count
  let offset = head.length;
  sizes.forEach((s, i) => {
    const e = 6 + 16 * i;
    head.writeUInt8(s, e); head.writeUInt8(s, e + 1); // width, height
    head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6); // colour planes, bits per pixel
    head.writeUInt32LE(pngs[i].length, e + 8); head.writeUInt32LE(offset, e + 12); // size and place of the PNG data
    offset += pngs[i].length;
  });
  return new Response(new Uint8Array(Buffer.concat([head, ...pngs])), { headers: { "Content-Type": "image/x-icon" } });
};
