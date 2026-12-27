// What a visitor does on the site, as Google Analytics events, so a journey can be read step by step: which page they
// landed on, which block they used (a list card, a filter, "More for your trip", "Nearby", the header...), where it led,
// and whether they left for a venue's website, Google Maps or a phone call. Runs only after the visitor accepts Google
// Analytics (components/Consent.astro starts it); nothing here loads or stores anything by itself.
//
// Every event carries the page it happened on (set once per page, see pageContext):
//   content_group  section: weather, restaurants, hotel-day-pass... ("home" for the front page)
//   page_type      home | hub (a section's front page) | list (an area's list) | place (one venue, trail, town) |
//                  month (weather by month) | article (guides, rules, methods)
//   page_area      the area or town in the path (limassol, paphos...), empty when none
//   page_key       the path without the language, so the same page in ten languages is one row (/spa/limassol/)
//   page_lang      en, ru, el...
// Events (how to read them in Google Analytics: site/ANALYTICS.md):
//   nav_click      a link to another page of the site: block, to_path, to_section, card_position, list_size, card_part
//   anchor_click   a link to a block of the same page (#photos, the comparison table): block, anchor
//   outbound_click a link that leaves the site: link_type (website, map, instagram, phone...), link_domain, block, item_path
//   filter_use     an area or kind button: filter_key, filter_value, results (cards left on screen)
//   details_open   a card or block that opens in place: block, item_path
//   photos_open    the Instagram posts of a place are loaded: via
//   lang_switch    from_lang, to_lang
//   search         the place search on the weather map: search_term, to_path
//   map_layer      a layer button on the weather map: layer
//   read_depth     how far down the page they got: percent_scrolled (25, 50, 75; Google's own scroll event adds 90)

type Params = Record<string, string | number>;
type Send = (name: string, params: Params) => void;

const LANGS = new Set(["ru", "el", "de", "he", "pl", "sv", "ro", "fr", "hu"]);
const MONTHS = new Set(["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"]);
const WEATHER_PAGES = new Set(["methodology", "sea-temperature", "best-time-to-visit"]);
const CARDS = ".linkcard, .spot";

/** The page path split into language, section and the rest. */
function split(path: string) {
  const seg = path.split(/[?#]/)[0].split("/").filter(Boolean);
  const lang = LANGS.has(seg[0]) ? seg.shift()! : "en";
  return { lang, seg, key: seg.length ? `/${seg.join("/")}/` : "/" };
}

export function pageContext(): Params {
  const { lang, seg, key } = split(location.pathname);
  const section = seg[0] ?? "home", rest = seg.slice(1);
  const cards = document.querySelectorAll(CARDS).length;
  let type: string;
  if (!seg.length) type = "home";
  else if (!rest.length) type = "hub";
  else if (section === "weather") type = MONTHS.has(rest[0]) ? "month" : WEATHER_PAGES.has(rest[0]) ? "article" : "place";
  else if (cards >= 3) type = "list";
  else if (document.querySelector(".topacts")) type = "place";
  else type = "article";
  const area = rest.length >= 2 ? rest[0] : type === "list" ? rest[0] : "";
  return { content_group: section, page_type: type, page_area: area, page_key: key, page_lang: lang };
}

/** Which block of the page an element sits in. The first match wins, so the narrower blocks come first. */
const BLOCKS: [string, string][] = [
  ["header.site .langmenu", "lang_menu"],
  ["header.site", "header"],
  ["footer.foot", "footer"],
  [".crumbs", "crumbs"],
  [".areanav, .fbar", "filter"],
  [".explore", "more_for_trip"],
  [".near", "nearby"],
  [".glinks", "guide_links"],
  [".pager", "pager"],
  ["[data-map]", "map"],
  ["table, .tablecard", "table"],
  [".sources", "sources"],
  [".topacts", "place_buttons"],
  ["header.stop, .pagehead", "page_head"],
  [".cardacts, .acts, .wacts", "card_buttons"],
  [CARDS, "card"],
  [".tiles, .tile", "tiles"],
  ["#photos, .photos", "photos"],
  [".faq", "faq"],
  [".prose", "text"],
];
const blockOf = (el: Element) => BLOCKS.find(([sel]) => el.closest(sel))?.[1] ?? "other";

/** The venue a click inside a list card is about: the card's own page, or its #id when it has none. */
function itemOf(el: Element): string {
  const card = el.closest(CARDS);
  if (!card) return split(location.pathname).key;
  const own = card.querySelector<HTMLAnchorElement>("h2 a, h3 a");
  if (own) return split(new URL(own.href).pathname).key;
  return card.id ? `${split(location.pathname).key}#${card.id}` : split(location.pathname).key;
}

/** Position of a card among the cards on screen in its list, and how many there are. */
function position(el: Element): Params {
  const card = el.closest(CARDS);
  if (!card?.parentElement) return {};
  const shown = [...card.parentElement.children].filter((c) => c.matches(CARDS) && !(c as HTMLElement).hidden);
  return { card_position: shown.indexOf(card) + 1, list_size: shown.length };
}

function linkType(a: Element, url: URL): string {
  const h = url.hostname.replace(/^www\./, ""), p = url.protocol;
  if (p === "tel:") return "phone";
  if (p === "mailto:") return "email";
  if (/(^|\.)google\.[a-z.]+$/.test(h) && url.pathname.startsWith("/maps") || /^maps\.(app\.)?goo\.gl$|^goo\.gl$|^maps\.google\./.test(h)) return "map";
  if (/instagram\.com$/.test(h)) return "instagram";
  if (/facebook\.com$|fb\.com$/.test(h)) return "facebook";
  if (/wa\.me$|whatsapp\.com$/.test(h)) return "whatsapp";
  if (/booking\.com$|tripadvisor\.|airbnb\.|expedia\./.test(h)) return "booking";
  if (/localrent\./.test(h)) return "rental";
  if (a.closest(".sources")) return "source";
  if (a.matches(".sitebtn")) return "website";
  return "other";
}

/** Cards left on screen after a filter: read after the page's own script has hidden the rest. */
const visibleCards = () => [...document.querySelectorAll<HTMLElement>(CARDS)].filter((c) => c.offsetParent !== null).length;

export function startTracking(send: Send) {
  const here = split(location.pathname);

  document.addEventListener("click", (e) => {
    const t = e.target as Element | null;
    if (!t?.closest) return;

    // Filters: area and kind buttons (FilterBar, AreaNav). An area link that leaves for the area's page counts here too.
    const f = t.closest<HTMLElement>(".fbar .fbtn, .areanav [data-kind], .areanav a[data-to]");
    if (f) {
      const key = f.dataset.f ?? ("kind" in f.dataset ? "kind" : "area"), value = f.dataset.v ?? f.dataset.kind ?? f.dataset.to ?? "";
      setTimeout(() => send("filter_use", { filter_key: key, filter_value: value || "all", results: visibleCards() }), 0);
      return;
    }

    // The weather map: layer buttons and the place search's suggestions (they navigate by script, not by a link).
    const layer = t.closest<HTMLElement>("[data-map] [data-k]");
    if (layer) { send("map_layer", { layer: layer.dataset.k! }); return; }
    const sugg = t.closest("[data-map] .sugg li");
    if (sugg) {
      const input = sugg.closest("form")?.querySelector("input");
      const opt = [...(sugg.closest("form")?.querySelector("template")?.content.querySelectorAll<HTMLOptionElement>("option") ?? [])].find((o) => o.value === sugg.textContent?.trim());
      send("search", { search_term: (input?.value ?? "").trim().slice(0, 100), to_path: opt ? split(opt.dataset.href ?? "").key : "" });
      return;
    }

    // "Show photos" buttons that load the Instagram posts on this page.
    // The button in the page head presses the block's own button by script, as does a page opened from a card's
    // "Show photos": those script clicks are not counted twice.
    const ph = t.closest(".ig-all, .igjump");
    if (ph) { if (ph.matches(".igjump") || e.isTrusted) send("photos_open", { via: ph.matches(".igjump") ? "page_button" : "photos_block" }); return; }

    const a = t.closest("a");
    if (!a) return;
    const raw = a.getAttribute("href") ?? (a as unknown as SVGAElement).href?.baseVal;
    if (!raw) return;
    let url: URL;
    try { url = new URL(raw, location.href); } catch { return; }
    const block = blockOf(a);

    if (a.closest(".langmenu") && a.hasAttribute("hreflang")) { send("lang_switch", { from_lang: here.lang, to_lang: a.getAttribute("hreflang")! }); return; }

    if (url.origin !== location.origin) {
      send("outbound_click", { link_type: linkType(a, url), link_domain: url.hostname.replace(/^www\./, "") || url.protocol.replace(":", ""), block, item_path: itemOf(a) });
      return;
    }
    if (url.pathname === location.pathname && url.hash) {
      send("anchor_click", { block, anchor: url.hash.slice(0, 100) });
      return;
    }
    const to = split(url.pathname);
    const p: Params = { block, to_path: to.key, to_section: to.seg[0] ?? "home", ...position(a) };
    if (block === "card") p.card_part = a.matches("[data-igopen], .cig") ? "photos" : "title";
    send("nav_click", p);
  }, { capture: true });

  // The place search: Enter in the field goes to the first suggestion.
  document.addEventListener("submit", (e) => {
    const form = (e.target as Element).closest?.("[data-map] form");
    const q = form?.querySelector("input")?.value.trim();
    if (q) send("search", { search_term: q.slice(0, 100), to_path: "" });
  }, { capture: true });

  // Cards and blocks that open in place (<details>); the language menu is left out, its links count instead.
  document.addEventListener("toggle", (e) => {
    const d = e.target as HTMLDetailsElement;
    if (!(d instanceof HTMLDetailsElement) || !d.open || d.closest(".langmenu")) return;
    send("details_open", { block: blockOf(d), item_path: itemOf(d) });
  }, { capture: true });

  // How far down the page: once per mark.
  const marks = [25, 50, 75];
  let timer = 0;
  const depth = () => {
    timer = 0;
    const h = document.documentElement.scrollHeight - innerHeight;
    if (h < 200) return;
    const pct = (scrollY / h) * 100;
    while (marks.length && pct >= marks[0]) send("read_depth", { percent_scrolled: marks.shift()! });
    if (!marks.length) removeEventListener("scroll", onScroll);
  };
  const onScroll = () => { if (!timer) timer = window.setTimeout(depth, 250); };
  addEventListener("scroll", onScroll, { passive: true });
}

/** A team member's device: `?team=1` once marks it (`?team=0` unmarks), and its visits are tagged as internal traffic,
 *  so Google Analytics can leave them out. The parameter is removed from the address before anything is sent. */
export function teamFlag(): boolean {
  const u = new URL(location.href), v = u.searchParams.get("team");
  try {
    if (v === "1") localStorage.setItem("lc-team", "1");
    if (v === "0") localStorage.removeItem("lc-team");
  } catch { /* storage off */ }
  if (v !== null) { u.searchParams.delete("team"); history.replaceState(history.state, "", u.pathname + u.search + u.hash); }
  try { return localStorage.getItem("lc-team") === "1"; } catch { return false; }
}

/** `?track=debug` once (`?track=off` to stop): events are written to the console, also on previews and the dev server. */
export function debugFlag(): boolean {
  const u = new URL(location.href), v = u.searchParams.get("track");
  try {
    if (v === "debug") localStorage.setItem("lc-track", "debug");
    if (v === "off") localStorage.removeItem("lc-track");
    return localStorage.getItem("lc-track") === "debug";
  } catch { return false; }
}
