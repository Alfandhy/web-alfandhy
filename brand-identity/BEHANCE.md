# ALFANDHY — C× Brand Identity · Behance upload kit

## Upload order (behance/)

| # | File | Module caption (optional) |
|---|------|---------------------------|
| 01 | 01-cover.jpg | — (also use as project cover, crop 808×632) |
| 02 | 02-concept.jpg | C + × = C×. Creative and tech in one mark. |
| 03 | 03-construction.jpg | 64-unit grid, 8u ring, 270° sweep. |
| 04 | 04-logo-system.jpg | Mark, horizontal and stacked lockups, wordmark. |
| 05 | 05-colour.jpg | Dark, calm — and one signal. |
| 06 | 06-typography.jpg | Space Grotesk · Sora · Inter · IBM Plex Mono. |
| 07 | 07-variations-rules.jpg | Colour variants, clear space, minimum size, misuse. |
| 08 | 08-applications.jpg | App icon, social avatar, business card. |
| 09 | 09-graphic-language.jpg | The × grid as a pattern system. |
| 10 | 10-thank-you.jpg | — |

All boards are 2800 × 2100 px JPG (4:3). Upload them as image modules at full width, with no spacing between modules (set module spacing to 0 and the background to #101318).

## Title

ALFANDHY — C× Brand Identity

## Description (EN)

C× is the personal brand identity for ALFANDHY — Creative Enthusiast × Tech Creative.

The mark joins two ideas in one symbol: an open geometric C for creative work, and a lime × for technology and the point where the two meet. The ring is drawn on a 64-unit grid. It is 8 units thick and sweeps 270°, leaving its mouth open to the right, and the × sits inside that opening.

The system pairs a dark, calm palette (Midnight, Graphite, Paper, Silver, Steel) with a single accent, Signal Lime. Type is set in Space Grotesk, Sora, Inter and IBM Plex Mono.

Think. Design. Innovate.

Live at alfandhy.my.id

## Deskripsi (ID)

C× adalah identitas brand personal untuk ALFANDHY — Creative Enthusiast × Tech Creative.

Logonya menyatukan dua gagasan dalam satu simbol. Huruf C geometris yang terbuka mewakili kreativitas, dan tanda × hijau lime mewakili teknologi sekaligus titik temu keduanya. Cincinnya dibangun di atas grid 64 unit: tebal 8 unit, menyapu 270°, dengan bukaan di kanan tempat × berada.

Sistemnya memadukan palet gelap yang tenang dengan satu warna aksen, Signal Lime. Tipografinya memakai Space Grotesk, Sora, Inter, dan IBM Plex Mono.

## Tags (max 10)

brand identity, logo design, visual identity, monogram, personal branding, logo system, geometric logo, brand guidelines, minimal, tech branding

## Creative fields (max 3)

Branding · Graphic Design · Logo Design

## Tools used

Adobe Illustrator / Affinity Designer — change this to whatever you actually used. The masters were built as SVG.

## Source files

- svg/ — 8 editable SVG masters. The lockup text is live text, so install Space Grotesk and IBM Plex Mono before opening.
- src/ — the generators.

To regenerate:

```
node brand-identity/src/masters.mjs
node brand-identity/src/boards.mjs
node brand-identity/src/render.mjs
```

Rendering needs internet access, because the fonts load from Google Fonts.
