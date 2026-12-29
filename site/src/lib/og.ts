// Pictures for link previews (WhatsApp, Telegram, Facebook…): the photo from the top of the page cut to 1200×630, with no
// words on it. The title and the text next to it come from the page's own meta tags in its language, so one file serves
// all languages. A page without a photo of its own shows the photo of its section. Files: pages/og/[name].jpg.ts.
import type { ImageMetadata } from "astro";
import { BASE } from "./climate";
import type { Cover } from "./covers";

const covers = import.meta.glob<string>("../assets/covers/**/*-{1000,640}.avif", { eager: true, query: "?url", import: "default" });
const photos = import.meta.glob<ImageMetadata>("../assets/photos/**/*.jpg", { eager: true, import: "default" });
const DEFAULT = "photo-hero-petra-tou-romiou";

/** Every picture by its name in /og/ (its file), and the name by the address the page itself uses for the photo. */
export const OG = new Map<string, string>();
const byUrl = new Map<string, string>();
const add = (name: string, path: string, url: string) => {
  if (OG.has(name)) throw new Error(`Two preview pictures are called ${name}`);
  OG.set(name, path.replace("../", "src/"));
  byUrl.set(url, name);
};
for (const [path, url] of Object.entries(covers)) {
  const [, section, town, slug, size] = path.match(/covers\/([^/]+)\/(.+?)__(.+)-(1000|640)\.avif$/)!;
  // The smaller file only where there is no big one (trails have no big one). Pictures no page uses are dropped after
  // the build (astro.config.mjs).
  if (size === "640" && covers[path.replace("-640.", "-1000.")]) continue;
  add([section, ...(town === section ? [] : [town]), slug].join("-"), path, url);
}
for (const [path, img] of Object.entries(photos)) add(`photo-${path.match(/photos\/(.+)\.jpg$/)![1].replace("/", "-")}`, path, img.src);

/** The preview picture of a page: the cover of its place if there is one, else the photo given (its section's or town's). */
export function ogOf(img?: ImageMetadata, cover?: Cover): string {
  const name = (cover && byUrl.get(cover.wide ?? cover.big)) || (img && byUrl.get(img.src)) || DEFAULT;
  return `${BASE}/og/${name}.jpg`;
}
