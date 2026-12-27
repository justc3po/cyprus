// /og/<name>.jpg — the picture of a link preview, 1200×630, one for all languages (names and sources: lib/og.ts).
import type { APIRoute, GetStaticPaths } from "astro";
import sharp from "sharp";
import { OG } from "../../lib/og";

export const getStaticPaths = (() => [...OG.keys()].map((name) => ({ params: { name } }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ params }) => {
  const jpg = await sharp(`${process.cwd()}/${OG.get(params.name!)}`).resize(1200, 630).jpeg({ quality: 78, progressive: true }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { "Content-Type": "image/jpeg" } });
};
