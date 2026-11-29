// Site icon: the island outline in the accent orange.
import type { APIRoute } from "astro";
import { ISLAND_MINI as I } from "../lib/climate";

export const iconSvg = (fg = "#f2a35e", bg?: string, pad = 8) => {
  const w = I.w + pad * 2, h = Math.max(I.h + pad * 2, w); // square box, island centred
  const dy = (h - I.h) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${bg ? `<rect width="${w}" height="${h}" rx="${w * 0.2}" fill="${bg}"/>` : ""}<path transform="translate(${pad} ${dy})" d="${I.d}" fill="${fg}" stroke="${fg}" stroke-width="${pad * 0.8}" stroke-linejoin="round"/></svg>`;
};
export const GET: APIRoute = () => new Response(iconSvg(), { headers: { "Content-Type": "image/svg+xml" } });
