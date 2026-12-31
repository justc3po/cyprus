// The order of the sections everywhere on the site: the menu, the home page, "More for your trip", the footer, llms.txt.
// Car rental first (the site's own product), then by how often people search for the subject together with "Cyprus"
// (Google Trends, worldwide, the 12 months to December 2026); restaurants stand third, then hotel day passes, places to visit, guides and spas by choice (user, 31 Dec 2026).
export const SECTION_ORDER = ["rent", "weather", "food", "dp", "places", "guides", "spa", "cafes", "hotels", "beaches", "golf", "hikes", "parks", "clubs", "night", "diving", "wineries", "bikes", "beer", "rooftops"] as const;
export type SectionId = (typeof SECTION_ORDER)[number];
export const byOrder = (a: SectionId, b: SectionId) => SECTION_ORDER.indexOf(a) - SECTION_ORDER.indexOf(b);
