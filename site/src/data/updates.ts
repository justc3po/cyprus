// Site updates, newest first: what was added and when. The texts are in i18n/updates.ts (one per id and language);
// `links` name the sections an update points to (see lib/updates.ts). Only real additions go here: new sections,
// towns, data and languages, not fixes.
export type UpdateLink = "weather" | "method" | "rent" | "food" | "bikes" | "rules" | "daypass" | "places" | "hikes" | "spa" | "beaches" | "wineries" | "clubs" | "parks";
export interface Update { id: string; date: string; links: UpdateLink[] }

export const UPDATES: Update[] = [
  { id: "look", date: "2026-12-27", links: ["beaches", "food", "places", "hikes"] },
  { id: "rooftops", date: "2026-12-27", links: ["places", "clubs", "parks", "food"] },
  { id: "food-top", date: "2026-12-26", links: ["food"] },
  { id: "clubs", date: "2026-12-26", links: ["clubs"] },
  { id: "parks", date: "2026-12-26", links: ["parks"] },
  { id: "beaches-photos", date: "2026-12-26", links: ["beaches", "wineries"] },
  { id: "beaches", date: "2026-12-26", links: ["beaches"] },
  { id: "wineries", date: "2026-12-26", links: ["wineries"] },
  { id: "photos-more", date: "2026-12-26", links: ["spa", "daypass", "bikes", "hikes"] },
  { id: "food-instagram", date: "2026-12-26", links: ["food"] },
  { id: "spa", date: "2026-12-25", links: ["spa"] },
  { id: "food-larnaca", date: "2026-12-25", links: ["food"] },
  { id: "hikes-photos", date: "2026-12-25", links: ["hikes"] },
  { id: "hikes", date: "2026-12-25", links: ["hikes"] },
  { id: "places-more", date: "2026-12-25", links: ["places"] },
  { id: "places-covers", date: "2026-12-25", links: ["places"] },
  { id: "places", date: "2026-12-24", links: ["places"] },
  { id: "daypass", date: "2026-12-22", links: ["daypass"] },
  { id: "food-stats", date: "2026-12-22", links: ["food"] },
  { id: "bikes", date: "2026-12-21", links: ["bikes", "rules"] },
  { id: "food-nicosia-troodos", date: "2026-12-21", links: ["food"] },
  { id: "food-four-towns", date: "2026-12-21", links: ["food"] },
  { id: "rent-prices", date: "2026-12-20", links: ["rent"] },
  { id: "rent-data", date: "2026-12-17", links: ["rent"] },
  { id: "portal", date: "2026-12-16", links: [] },
  { id: "food-first", date: "2026-12-07", links: ["food"] },
  { id: "rent", date: "2026-12-04", links: ["rent"] },
  { id: "uv", date: "2026-12-04", links: ["weather"] },
  { id: "languages", date: "2026-11-29", links: [] },
  { id: "now", date: "2026-11-29", links: ["weather"] },
  { id: "weather", date: "2026-11-28", links: ["weather", "method"] },
];
