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

Since 30 Dec 2026 every click on anything that can be pressed is one event: links, buttons, filters, cards and
questions that open, the language menu, the cookie settings. The event's name says what the click does; the
parameters are the same for all of them, so one report can show every click on a page.

| Event | When |
| --- | --- |
| `nav_click` | to another page of the site (`to_lang` too, for the language menu) |
| `contact_click` | to the venue itself: its website or Facebook, Google Maps, a phone call, email, WhatsApp, booking, car rental. **The key event.** |
| `outbound_click` | any other link that leaves the site: sources, Instagram posts and accounts, data credits |
| `anchor_click` | to a block of the same page (`#photos`, the comparison table) |
| `ui_click` | a button that changes the page in place: filters (with `filter_key` and `results`, the cards left on screen), "See Instagram posts", cards and questions that open or close, map layers, season tabs, cookie settings |
| `search` | the place search on the weather map: `search_term`, `target` |
| `section_view` | a block of the page came into view, once each: `section` |
| `read_depth` | 25, 50 and 75 % down the page, once each: `percent_scrolled` (Google's own `scroll` event adds 90) |

Parameters of every click:

| Parameter | What | Examples |
| --- | --- | --- |
| `block` | where on the page | `header`, `lang_menu`, `footer`, `crumbs`, `filter`, `card`, `card_buttons`, `page_head`, `place_buttons`, `facts` ("At a glance"), `photos`, `faq`, `sources`, `nearby`, `more_links`, `more_for_trip`, `guide_links`, `table`, `map`, `tiles`, `hero`, `seasons`, `text`; other boxes go by their heading's id or class |
| `element` | what was pressed | `logo`, `section_tab`, `lang_menu`, `language`, `crumb`, `card` (the whole list card), `card_map`, `card_website`, `card_photos`, `card_open`, `place_map`, `place_website`, `place_photos`, `phone`, `website`, `map`, `instagram`, `instagram_post`, `photos_load`, `filter_area`, `filter_kind`, `filter`, `faq_question`, `month`, `season_tab`, `tile`, `map_layer`, `cookie_settings`; else `link`, `button`, `toggle` |
| `item_path` | the venue it is about: in a list, the card's own page; elsewhere this page | `/restaurants/limassol/shibui/` |
| `card_position`, `list_size` | in a list: the card's place among the cards on screen, and how many | `3`, `50` |
| `target` | where it leads: a path of the site, a domain, `tel` or `#anchor` | `/hotels/`, `neonphaliron.com` |
| `target_section` | the section of that path | `hotels` |
| `link_type` | for links that leave the site | `website`, `facebook`, `map`, `phone`, `email`, `whatsapp`, `booking`, `rental`, `instagram`, `source`, `other` |
| `value` | what a button or filter set | `pick`, `troodos`, `all`, `open`, `close` |

`section` in `section_view` uses the same names as `block` (`facts`, `photos`, `faq`, `sources`, `nearby`,
`more_links`, `more_for_trip`...). The article's own headings have no id and are counted in order: `text_1`, `text_2`...
on a restaurant page these are "The room", "What to order", "Hours and booking".

Clicks a page's own script makes are not counted (the page-head photos button presses the photos block's button: only
the visitor's click counts). Google's enhanced measurement still sends its own `click` (outbound links), `scroll`
(90 %) and `user_engagement`.

Before 30 Dec 2026 the events were `nav_click`, `anchor_click`, `outbound_click`, `filter_use`, `details_open`,
`photos_open`, `lang_switch` and `map_layer`, with `to_path`, `to_section`, `link_domain`, `anchor`, `card_part`,
`filter_value`, `via`, `from_lang` and `layer` for parameters. No custom dimension had been created by then, so none of
those parameters shows in reports anyway.

## Setup in GA4 (once)

1. **Custom dimensions.** Admin → Custom definitions → Create custom dimension, scope "Event", one for each parameter:
   `page_type`, `page_area`, `page_key`, `page_lang`, `block`, `element`, `item_path`, `card_position`, `list_size`,
   `target`, `target_section`, `link_type`, `value`, `filter_key`, `results`, `section`, `to_lang`.
   `content_group` ("Content group"), `search_term` and `percent_scrolled` are built in.
   Data shows in reports only from the day a dimension is created. **Done on 30 Dec 2026:** all 17 exist.
   **Key event:** Admin → Events → «Недавние события» → star `contact_click`. GA4 lists an event there only after its
   first hit, so on 30 Dec 2026 it could not be marked yet; the daily traffic task (reports/traffic/README.md, step 7)
   marks it the first morning it is listed.
2. **Team traffic.** Open the site once on each team device with `?team=1` at the end of the address (`?team=0`
   undoes it) and accept cookies. Those devices then send `traffic_type=internal`. Admin → Data filters → "Internal
   traffic" has been Active since 28 Dec 2026: their events are dropped and do not reach any report (data from
   before that day still includes team visits).
   From 30 Dec 2026 a marked device also sends nothing to Cloudflare Web Analytics (a script at the top of
   `layouts/Base.astro` drops the beacon's calls to `/cdn-cgi/rum`). That part needs no cookie consent: opening
   `?team=1` once is enough.

## Reading a journey

- **Path exploration** (Explore → Path exploration): start from `session_start` or a `page_view` with a given
  `page_key`, then step by event name. Add `block` and `element` as breakdowns to see what led to the next page.
- **Do people use the lists?** Free form: rows `content_group` × `page_type`, values `nav_click` event count, filter
  `block = card`. Compare with `ui_click` where `block = filter`, and with `card_position` (do they click the first
  cards only?).
- **Does a page lead to the venue?** `contact_click` by `item_path`, `element` and `link_type`: website, map and phone
  are the real conversions for restaurants, spas and day passes; `block` says whether it came from a list card or the
  venue's own page.
- **How far into a place page?** `section_view` by `section`, filter `page_type = place`: how many reach the photos,
  the questions, the sources.
- **Everything pressed on one page:** Free form, filter `page_key`, rows `event_name` × `block` × `element`.
- **One page and gone?** Sessions with one `page_view` and no `nav_click`/`contact_click`, by `content_group`.
  Weather pages are normal here: the forecast is on the first screen.

## Checking

Add `?track=debug` to an address once (`?track=off` stops it) and accept cookies: events go to the browser console and
the whole journey to `sessionStorage["lc-track-log"]`. This also works on `localhost` and previews, where nothing is
sent to Google.
