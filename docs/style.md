# Style note

How the CIN / LLPIN checker should look so it can sit next to FileSure's [compliance check](https://www.filesure.in/tools/compliance-check). Values are copied from FileSure's own CSS (their design tokens), read on 24 December 2026 from the compliance-check page and the home page. **[screenshot]** means it was seen only in screenshots. **[unsure]** means I couldn't confirm it. **[ours]** means it's our choice, not FileSure's. The Reliance company page returned 403 (a Cloudflare bot check), so its look comes from the screenshot plus the same overview that the home page embeds.

## The page

- **Simple tool page, results first.** The order is: a short title and one line, then the paste box, then the results. Nothing (stats, feature cards, FAQ) goes between the box and the results. The "valid format means…" line appears once, under the results.
- **Each result:** the result pill first, then the number, then its parts.
- **Each part of the CIN gets its own label:** Listing, Industry, State, Year, Type, Reg. no. The characters are in Geist Mono, with the meaning under them (L → Listed). A part with a problem gets the Invalid colours and its own "found / expected" line. **[ours]**
- **No fancy animations.** No entrance or scroll effects; only colour changes on hover and focus. Hover colours (result rows and buttons) show only with a mouse, because on a phone a tapped row or button would keep them. **[ours]** FileSure cuts all motion to 1 ms under `prefers-reduced-motion`; we do the same.
- **Match the look, not the brand.** No FileSure logo, menu or footer, because it isn't their page. At the bottom, one small line (12px, `#6b6e78`): "This is a take-home project, not an official FileSure page." **[ours]**

## Colours

| Use | Hex | Use | Hex |
|---|---|---|---|
| Buttons; values that are links | `#864d94` | Headings, values | `#192839` |
| Button hover **[ours]** | `#72417e` | Body text | `#545454` |
| Brand purple, only for small accents: title words, focus ring, input focus border, dots | `#a860b9` | Labels, notes | `#6b6e78` |
| Brand tints: hover background / focus ring | `#fcefff` / `#fbebff` | Borders | `#e5e7eb` |
| Page, cards | `#ffffff` | Input border | `#d1d5db` |
| Grey band, table header row | `#fafafa` | | |

**Result pills:** each has a background, a 1px border, coloured text and a 6px dot. The colours are FileSure's ("filed on time / late / overdue"); which result gets which colour is **[ours]**.

| Result | Background | Border | Text |
|---|---|---|---|
| Valid format | `#ecfdf3` | `#bbf7d0` | `#15803d` |
| Warning | `#fff6ed` | `#f2e6da` | `#a75707` |
| Invalid | `#fef2f2` | `#fecaca` | `#de1818` |

**Contrast:** everything above passes 4.5:1, with two exceptions:
- **Light grey `#a4a4a4` (2.5:1):** FileSure uses it for small all-caps labels. We use `#6b6e78` instead.
- **White on `#a860b9` (4.2:1):** that's FileSure's own button, just under 4.5:1 at 14px. **Decided:** our buttons use `#864d94` (6.0:1), and `#a860b9` is kept for small accents that aren't body text.

## Fonts

- **Geist** for everything and **Geist Mono** for codes. The company page shows the CIN in mono. **[screenshot]** Fallback: `system-ui, -apple-system, sans-serif`.
- **Sizes (size / line height):** 12/18 small, 14/20 body, 16/24 emphasis, 20/26 title, 24/32 page, 32 display. Weights 400, 500, 600, 700.
- **Title:** 32px, weight 600, line height 1.1, letter spacing −1.2px (−0.8px on phones), `#192839`, with the last words in `#a860b9` ("…status, free.").
- **Intro:** 16px, line height 1.55, `#545454`, max 640px wide.
- **Small labels:** 12px, weight 600, all caps, letter spacing 0.08em.
- **Numbers:** `tabular-nums`.
- **Case:** headings are in sentence case. FileSure's buttons are mixed ("Book a demo", "Get Started"); we use sentence case. **[ours]**

## Spacing and shape

- **Spacing scale:** 4, 8, 12, 16, 24, 32, 40, 48px.
- **Content:** max 1200px wide. Padding is 48px top and 32px sides; on phones (≤ 640px), 24px and 16px.
- **Up to 900px wide** (a phone turned sideways, small tablets): one column, with the card under the paste box, 24px below it. Side by side, the box would be too narrow for a CIN. **[ours]**
- **Corners:** buttons 6px, fields 10px, cards 14px, pills fully round.
- **Cards:** white, 1px `#e5e7eb` border, 14px corners, 16px padding, shadow `0 2px 20px rgba(0,0,0,.04)`.

## Buttons

- **Primary:** `#864d94` background, white text, 14px weight 600, 40px tall, 24px side padding (16px on phones), 6px corners. Hover `#72417e` **[ours]**; disabled at 70% opacity.
- **Secondary:** white background, 1px `#d1d5db` border, `#192839` text, 14px weight 500, 32px tall, 12px side padding, 6px corners.
- **Outline:** 1px `#864d94` border and text, hover background `#fcefff`. FileSure's header "Book a demo" uses `#a860b9`; ours is darker so the text is easy to read.
- **Focus:** 2px solid `#a860b9` outline, 2px offset.

## Inputs

- **Search box:** a white card with a 1px `#d1d5db` border, 14px corners and the card shadow. On focus, the border turns `#a860b9` with a 3px `#fbebff` ring. The field is 56px tall (48px on phones), with 16px text and a `#6b6e78` placeholder. The Search button sits inside it on the right.
- **Label above:** small caps label. **Hint below:** 12px, `#6b6e78`.
- **Ours is a multi-line paste box,** so the fixed height doesn't apply. Keep the border, corners, focus ring and button. **[ours]**
- **Its buttons:** Clear at the left, away from Check numbers; Try an example and Check numbers at the right. On phones, Clear and Try an example share the first row and Check numbers fills the second. **[ours]**

## Tables and rows

- **Data tables:** full width. The header row is `#fafafa`, 12px weight 600. Cells have 8px × 12px padding and 14px text (12px in compact tables), with a 1px `#e5e7eb` line under each row and none under the last. Numbers are right-aligned.
- **Label / value rows (company overview):** a label column 104–140px wide in `#6b6e78`, values in `#192839` weight 500, 12px text, a 1px line between rows. Values that are links are purple. **[screenshot]**
- **List rows ("What you'll see" card):** 12px padding top and bottom, a 1px `#f2f2f2` line, a 14px bold name with a 12px line under it, then a pill, then the fee right-aligned. **This is the closest FileSure pattern to our results list.**
- **Phones:** their tables rearrange into stacked rows instead of scrolling sideways. **[unsure]** of the exact width for each table.
