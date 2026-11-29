// Home-screen icon (iOS), 180×180 PNG rendered from the same outline.
import type { APIRoute } from "astro";
import sharp from "sharp";
import { iconSvg } from "./favicon.svg";

export const GET: APIRoute = async () => {
  const png = await sharp(Buffer.from(iconSvg("#ffffff", "#0d7d8c", 90))).resize(180, 180).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
