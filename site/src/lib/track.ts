// What a visitor does on the site, as Google Analytics events, so a journey can be read step by step: which page they
// landed on, what they pressed and where on the page it was, where it led, and whether they left for a venue's website,
// Google Maps or a phone call. Runs only after the visitor accepts Google Analytics (components/Consent.astro starts it);
// nothing here loads or stores anything by itself. How to read it in Google Analytics: site/ANALYTICS.md.
//
// Every event carries the page it happened on (set once per page, see pageContext):
//   content_group  section: weather, restaurants, hotel-day-pass... ("home" for the front page)
//   page_type      home | hub (a section's front page) | list (an area's list) | place (one venue, trail, town) |
//                  month (weather by month) | article (guides, rules, methods)
//   page_area      the area or town in the path (limassol, paphos...), empty when none
//   page_key       the path without the language, so the same page in ten languages is one row (/spa/limassol/)
//   page_lang      en, ru, el...
//
// Every click on anything that can be pressed (a link, a button, a filter, a disclosure) is one event, named by what it
// does, and all of them carry the same parameters:
//   block          where on the page: header, lang_menu, footer, crumbs, filter, card, card_buttons, page_head,
//                  place_buttons, facts, photos, faq, sources, nearby, more_links, more_for_trip, table, map, text...
//   element        what was pressed: logo, section_tab, language, card, card_map, card_website, card_photos, place_map,
//                  place_website, place_photos, phone, filter_area, filter_kind, faq_question, month, instagram_post...
//   item_path      the venue it is about: the card's own page in a list, else this page
//   card_position, list_size   in a list: the card's place among the cards on screen, and how many there are
//   target         where it leads: a path on the site, a domain, or #anchor; target_section for a page of the site
//   value          what a button or filter set (the area, the kind, the layer, open or close)
// Events:
//   nav_click      to another page of the site (to_lang too, for the language menu)
//   contact_click  to the venue itself: its website or Facebook, Google Maps, a phone call, email, WhatsApp, booking
//                  or car rental (link_type says which). The one to mark as a key event.
//   outbound_click any other link that leaves the site: sources, Instagram posts, data credits (link_type)
//   anchor_click   to a block of the same page (#photos, the comparison table)
//   ui_click       a button that changes the page in place: filters (filter_key, results = cards left on screen),
//                  "Show photos", cards and questions that open, map layers, season tabs, the cookie settings
//   search         the place search on the weather map: search_term, target
//   section_view   a block of the page came into view, once each: section (facts, photos, faq, sources, nearby...;
//                  text_1, text_2... for the article's own headings, which have no id)
//   read_depth     how far down the page they got: percent_scrolled (25, 50, 75; Google's own scroll event adds 90)

type Params = Record<string, string | number>;
type Send = (name: string, params: Params) => void;

const LANGS = new Set(["ru", "el", "de", "he", "pl", "sv", "ro", "fr", "hu"]);
const MONTHS = new Set(["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"]);
const WEATHER_PAGES = new Set(["methodology", "sea-temperature", "best-time-to-visit"]);
/** List cards: they decide whether a page is a list. */
const CARDS = ".linkcard, .spot";
/** Anything that stands for one venue in a list, guide items included. */
const ITEMS = ".linkcard, .spot, .gitem";
/** What a visitor can press. */
const CONTROLS = "a[href], button, summary, [role=button], [data-map] .sugg li";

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

/** Blocks of a page known by their heading's id (`<h2 id="facts-h">`), under one name in every section. */
const HEADINGS: Record<string, string> = {
  "facts-h": "facts", "ig-h": "photos", "faq-h": "faq", "src-h": "sources", "more-h": "more_links", "near-h": "nearby",
  "explore-h": "more_for_trip", "now-h": "weather_now", "mp-h": "by_month", "yc-h": "year_chart", "tb-h": "table", "it-h": "places",
};
const headingName = (id: string) => HEADINGS[id] ?? id.replace(/-h$/, "").replace(/-/g, "_");

/** Which block of the page an element sits in. The first match wins, so the narrower blocks come first. */
const BLOCKS: [string, string][] = [
  ["header.site .langmenu", "lang_menu"],
  ["header.site", "header"],
  ["footer.foot", "footer"],
  [".ck[data-ga]", "consent"],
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
  [".cardacts, .acts, .wacts, .gacts", "card_buttons"],
  [ITEMS, "card"],
  [".tiles, .tile", "tiles"],
  ["#photos, .photos", "photos"],
  [".faq", "faq"],
  [".hero, .hero-row", "hero"],
];
function blockOf(el: Element): string {
  const known = BLOCKS.find(([sel]) => el.closest(sel));
  if (known) return known[1];
  // Otherwise the nearest box of the page that has a name: its heading's id, its own id, or its class.
  for (let box = el.closest("section, nav, aside, article, header"); box && box.closest("main"); box = box.parentElement?.closest("section, nav, aside, article, header") ?? null) {
    const h = box.querySelector(":scope > h2[id], :scope > * > h2[id]");
    if (h) return headingName(h.id);
    if (box.id && box.id !== "main") return box.id.replace(/-/g, "_");
    if (box.matches("article")) return "text";
    const cls = [...box.classList].find((c) => !/^(card|pad|wrap|in|band|box|astro-)/.test(c));
    if (cls) return cls.replace(/-/g, "_");
  }
  return el.closest(".prose, article") ? "text" : "other";
}

/** What was pressed, under one name across the site. The first match wins. */
const ELEMENTS: [string, string][] = [
  [".brand, .fbrand", "logo"],
  ["header.site .sect a", "section_tab"],
  [".langmenu summary", "lang_menu"],
  [".langs a", "language"],
  [".skip", "skip_link"],
  [".ck-open", "cookie_settings"],
  [".crumbs a", "crumb"],
  [".areanav [data-to]", "filter_area"],
  [".areanav [data-kind]", "filter_kind"],
  [".fjump", "filter_jump"],
  [".fbar .fbtn", "filter"],
  [".sjump", "page_jump"],
  [".igjump", "place_photos"],
  [".topacts .mapbtn", "place_map"],
  [".topacts .sitebtn", "place_website"],
  ["[data-igopen], .cig", "card_photos"],
  [".cmap, .acts .mapbtn, .gmap", "card_map"],
  [".sitebtn.oncard", "card_website"],
  [".gown", "card"],
  [".ig-all", "photos_load"],
  [".ig-tile", "instagram_post"],
  ["[data-map] [data-k]", "map_layer"],
  ["[data-map] .sugg li", "search_suggestion"],
  ["[data-map] a", "map_place"],
  [".stabs button", "season_tab"],
  [".months a, .mpills a, .smonths a", "month"],
  [".pager a", "pager"],
  [".fsrc a", "data_credit"],
  [".tile", "tile"],
  [".faq summary", "faq_question"],
  [`:is(${ITEMS}) summary`, "card_open"],
  [`:is(${ITEMS}) :is(h2, h3, h4) a`, "card"],
  [".btn", "button"],
  [".chip", "chip"],
];
function elementOf(el: Element, url?: URL): string {
  const own = (el as HTMLElement).dataset?.track;
  if (own) return own;
  const known = ELEMENTS.find(([sel]) => el.matches(sel));
  if (known) return known[1];
  if (url && url.origin !== location.origin) return linkType(el, url);
  if (url) return url.pathname === location.pathname && url.hash ? "anchor_link" : "link";
  return el.matches("summary") ? "toggle" : "button";
}

/** The venue a click is about: in a list, the card's own page (or its #id when it has none); elsewhere this page. */
function itemOf(el: Element): string {
  const card = el.closest(ITEMS);
  const here = split(location.pathname).key;
  if (!card) return here;
  const own = card.querySelector<HTMLAnchorElement>(":is(h2, h3, h4) a, a.gown");
  if (own) return split(new URL(own.href).pathname).key;
  return card.id ? `${here}#${card.id}` : here;
}

/** Position of a card among the cards on screen in its list, and how many there are. */
function position(el: Element): Params {
  const card = el.closest(ITEMS);
  if (!card?.parentElement) return {};
  const shown = [...card.parentElement.children].filter((c) => c.matches(ITEMS) && !(c as HTMLElement).hidden);
  return { card_position: shown.indexOf(card) + 1, list_size: shown.length };
}

/** Links that take a visitor to the venue itself, as opposed to reading about it. */
const CONTACT = new Set(["website", "facebook", "map", "phone", "email", "whatsapp", "booking", "rental"]);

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
  if (a.closest(".sources, .fsrc")) return "source";
  // The venue's own site: the website button, or the address in a page's "At a glance" box.
  if (a.matches(".sitebtn") || a.closest("aside dd, .topacts")) return "website";
  return "other";
}

/** Cards left on screen after a filter: read after the page's own script has hidden the rest. */
const visibleCards = () => [...document.querySelectorAll<HTMLElement>(CARDS)].filter((c) => c.offsetParent !== null).length;

/** The parameters every click carries: where on the page, what, about which venue, and its place in a list. */
function where(el: Element, url?: URL): Params {
  return { block: blockOf(el), element: elementOf(el, url), item_path: itemOf(el), ...position(el) };
}

export function startTracking(send: Send) {
  document.addEventListener("click", (e) => {
    // Clicks a page's own script makes (the page-head photos button pressing the photos block's button) are not
    // the visitor's: the visitor's own click has been counted already.
    if (!e.isTrusted) return;
    const t = e.target as Element | null;
    const el = t?.closest?.(CONTROLS);
    if (!el) return;

    // Filters: area and kind buttons (FilterBar, AreaNav), also the area links that open the area's own page.
    if (el.matches(".fbar .fbtn, .areanav [data-kind], .areanav a[data-to]")) {
      const f = el as HTMLElement;
      const key = f.dataset.f ?? ("kind" in f.dataset ? "kind" : "area"), value = f.dataset.v ?? f.dataset.kind ?? f.dataset.to ?? "";
      const p: Params = { ...where(f), filter_key: key, value: value || "all" };
      setTimeout(() => send("ui_click", { ...p, results: visibleCards() }), 0);
      return;
    }

    // The place search's suggestions on the weather map navigate by script, not by a link.
    if (el.matches("[data-map] .sugg li")) {
      const form = el.closest("form");
      const opt = [...(form?.querySelector("template")?.content.querySelectorAll<HTMLOptionElement>("option") ?? [])].find((o) => o.value === el.textContent?.trim());
      send("search", { ...where(el), search_term: (form?.querySelector("input")?.value ?? "").trim().slice(0, 100), target: opt ? split(opt.dataset.href ?? "").key : "" });
      return;
    }

    if (!el.matches("a[href]")) {
      const b = el as HTMLElement, p = where(b);
      // A disclosure (a card, a question, the language menu) is about to open or close.
      const d = b.matches("summary") ? b.parentElement : null;
      const value = d instanceof HTMLDetailsElement ? (d.open ? "close" : "open") : b.dataset.v ?? b.dataset.k ?? b.dataset.season ?? b.dataset.kind ?? "";
      send("ui_click", value ? { ...p, value } : p);
      return;
    }

    const raw = el.getAttribute("href") ?? "";
    let url: URL;
    try { url = new URL(raw, location.href); } catch { return; }
    const p = where(el, url);

    if (url.origin !== location.origin) {
      const type = linkType(el, url);
      p.link_type = type;
      p.target = url.hostname.replace(/^www\./, "") || url.protocol.replace(":", "");
      send(CONTACT.has(type) ? "contact_click" : "outbound_click", p);
      return;
    }
    if (url.pathname === location.pathname && url.hash) {
      send("anchor_click", { ...p, target: url.hash.slice(0, 100) });
      return;
    }
    const to = split(url.pathname);
    p.target = to.key;
    p.target_section = to.seg[0] ?? "home";
    if (el.closest(".langmenu") && el.hasAttribute("hreflang")) p.to_lang = el.getAttribute("hreflang")!;
    send("nav_click", p);
  }, { capture: true });

  // The place search: Enter in the field goes to the first suggestion.
  document.addEventListener("submit", (e) => {
    const form = (e.target as Element).closest?.("[data-map] form");
    const q = form?.querySelector("input")?.value.trim();
    if (q) send("search", { block: "map", element: "search_field", search_term: q.slice(0, 100), target: "" });
  }, { capture: true });

  // Blocks of the page that come into view, once each: how far into a place page people read, block by block.
  // Card titles in lists are left out (they are venues, not blocks of the page).
  if ("IntersectionObserver" in window) {
    let n = 0;
    const names = new Map<Element, string>();
    for (const h of document.querySelectorAll("main h2")) {
      if (h.closest(ITEMS)) continue;
      names.set(h, h.id ? headingName(h.id) : `text_${++n}`);
    }
    const io = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        io.unobserve(en.target);
        send("section_view", { section: names.get(en.target)! });
      }
    });
    names.forEach((_, h) => io.observe(h));
  }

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
