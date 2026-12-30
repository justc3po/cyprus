# Analytics: events for customer journeys

Google Analytics 4 (property "Fleet" → locals.cy, stream `G-ZHC0VV53RB`) loads only after a visitor presses
"Accept" in the cookie notice (`src/components/Consent.astro`). After that, `src/lib/track.ts` reports what they do on
the page. Nothing is sent before consent, and nothing is sent from previews or the dev server.

## What every event carries

Sent once per page with `gtag("set")`, so each event below, `page_view` included, carries these too:

| Parameter | Values | Example |
| --- | --- | --- |
| `content_group` | section, or `home` | `restaurants`, `hotel-day-pass`, `weather` |
| `page_type` | `home`, `hub` (front page of a section), `list` (an area's list), `place` (one venue, trail or weather town), `month` (weather by month), `article` (guides, rules, methods) | `list` |
| `page_area` | area or town from the path, empty when there is none | `paphos` |
| `page_key` | path without the language, so one page in ten languages is one row | `/spa/limassol/sunny-bunny/` |
| `page_lang` | `en`, `ru`, `el`, `de`, `he`, `pl`, `sv`, `ro`, `fr`, `hu` | `ru` |
| `traffic_type` | `internal` on team devices only | |

## Events

| Event | When | Parameters |
| --- | --- | --- |
| `nav_click` | a link to another page of the site | `block`, `to_path`, `to_section`; in lists also `card_position`, `list_size`, `card_part` (`title` or `photos`) |
| `anchor_click` | a link to a block on the same page (the comparison table, `#photos`) | `block`, `anchor` |
| `outbound_click` | a link that leaves the site | `link_type` (`website`, `map`, `instagram`, `facebook`, `phone`, `email`, `whatsapp`, `booking`, `rental`, `source`, `other`), `link_domain`, `block`, `item_path` (the venue: its page, or `list#id`) |
| `filter_use` | an area or kind button above a list | `filter_key` (`area`, `region`, `kind`, `types`, `level`…), `filter_value` (`all` for "All"), `results` (cards left on screen) |
| `details_open` | a card or block that opens in place (places, trails) | `block`, `item_path` |
| `photos_open` | the Instagram posts of a place are loaded | `via` (`page_button`, `photos_block`) |
| `lang_switch` | a language in the header menu | `from_lang`, `to_lang` |
| `search` | the place search on the weather map | `search_term`, `to_path` |
| `map_layer` | a layer button on the weather map | `layer` |
| `read_depth` | 25, 50 and 75 % down the page, once each | `percent_scrolled` (Google's own `scroll` event adds 90) |

`block` says where on the page the click happened: `header`, `lang_menu`, `footer`, `crumbs`, `page_head`, `filter`,
`card`, `card_buttons`, `place_buttons`, `table`, `tiles` (home page), `more_for_trip`, `nearby` (weather towns),
`guide_links`, `pager`, `map`, `photos`, `sources`, `faq`, `text`, `other`.

Google's enhanced measurement still sends its own `click` (outbound links), `scroll` (90 %) and `user_engagement`.
`outbound_click` duplicates `click` on purpose: it says what kind of link it was and from which block.

## Setup in GA4 (once)

1. **Custom dimensions.** Admin → Custom definitions → Create custom dimension, scope "Event", one for each parameter:
   `page_type`, `page_area`, `page_key`, `page_lang`, `block`, `to_path`, `to_section`, `card_position`, `list_size`,
   `card_part`, `link_type`, `link_domain`, `item_path`, `filter_key`, `filter_value`, `results`, `anchor`, `via`,
   `from_lang`, `to_lang`, `layer`. `content_group` ("Content group"), `search_term` and `percent_scrolled` are built in.
   Data shows in reports only from the day a dimension is created.
2. **Team traffic.** Open the site once on each team device with `?team=1` at the end of the address (`?team=0`
   undoes it) and accept cookies. Those devices then send `traffic_type=internal`. Admin → Data filters → "Internal
   traffic" has been Active since 28 Dec 2026: their events are dropped and do not reach any report (data from
   before that day still includes team visits).
   From 30 Dec 2026 a marked device also sends nothing to Cloudflare Web Analytics (a script at the top of
   `layouts/Base.astro` drops the beacon's calls to `/cdn-cgi/rum`). That part needs no cookie consent: opening
   `?team=1` once is enough.

## Reading a journey

- **Path exploration** (Explore → Path exploration): start from `session_start` or a `page_view` with a given
  `page_key`, then step by event name. Add `block` as a breakdown to see which block led to the next page.
- **Do people use the lists?** Free form: rows `content_group` × `page_type`, values `nav_click` event count, filter
  `block = card`. Compare with `filter_use` and `card_position` (do they click the first cards only?).
- **Does a page lead to the venue?** `outbound_click` by `item_path` and `link_type`: website, map and phone are the
  real conversions for restaurants, spas and day passes.
- **One page and gone?** Sessions with one `page_view` and no `nav_click`/`outbound_click`, by `content_group`.
  Weather pages are normal here: the forecast is on the first screen.

## Checking

Add `?track=debug` to an address once (`?track=off` stops it) and accept cookies: events go to the browser console and
the whole journey to `sessionStorage["lc-track-log"]`. This also works on `localhost` and previews, where nothing is
sent to Google.
