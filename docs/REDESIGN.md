# ALFANDHY — Creative Enthusiast × Tech Creative

Redesign log for alfandhy.my.id (branch `redesign-brand`, cut from `redesign-seo`).

---

## Phase 1 — Audit

### Stack
| Item | Finding |
|---|---|
| Framework | Astro 7 (static output), TypeScript |
| Styling | Tailwind CSS v4 via `@tailwindcss/vite`, tokens in `src/styles/global.css` (`@theme`) |
| Package manager | npm (`package-lock.json`), Node ≥ 22.12 |
| Routing | File-based. Indonesian at `/`, English mirror at `/en/`. `/shop` EN-only, `/ebook` ID-only |
| Content | Content collections `work` and `ebook` (`src/content.config.ts`) |
| i18n | `src/data/i18n.ts` (`DICT.id` / `DICT.en`) |
| Deploy | Netlify (`netlify.toml`, `public/_headers`, `public/_redirects`), strict CSP: `script-src 'self'`, `img-src 'self' data:` |
| SEO | `SEO.astro` (title, canonical, hreflang, OG, Twitter, JSON-LD), `@astrojs/sitemap`, `robots.txt`, GSC verification |
| Build | `npm run build` → 17 pages, passes. Build fetches Gumroad/Etsy thumbnails for `/shop` |

### Preserve
- Astro + Tailwind architecture, bilingual routing, Netlify config, CSP and redirects.
- All real content: bio, teaching at SMK Negeri Tapango, SMEGTA MEDIA, Sandeq Rush (full game + privacy pages), Kenali Komponenmu ebook, Liquid Chrome and Sportswear Patterns (Behance), shop links (Etsy, Gumroad), Adobe Stock, YouTube, education, skills.
- Verified links only: `SOCIALS`, `SHOP_LINKS`, `CONTACT.email` in `src/data/site.ts`.
- Selected-work carousel (recent work) and the build-time product loader (`src/lib/products.ts`).

### Improve
- Brand: the site reads as "teacher who makes games"; it does not yet express the Creative × Tech identity.
- Visual system: generic dark theme, single font (Plus Jakarta Sans), ocean-cyan accent. No logo — header is plain text; favicon is a serif "A" on cream using the retired palette; `manifest.webmanifest` colours are from an older light theme.
- OG image (`og-default.png`) uses the retired light/serif style and says "AI enthusiast".

### Redesign
- Global design system (colour, type, spacing, components), header/navigation, footer, homepage hero.

### Missing
- **`/about/` and `/en/about/` are linked in the nav and hero but do not exist (404).**
- No Creative Works, Tech & AI, Projects, Digital Products or Contact pages.
- No 404 page.
- Person JSON-LD points to `/alfandhy-portrait.jpg`, which does not exist.
- No TikTok URL anywhere in the project (not invented — see Remaining tasks).

### Technical risks
- Nested `<main>` in 12 pages (game, privacy) inside the layout's `<main>` — invalid landmark structure.
- CSP forbids inline scripts and external images: every script must be bundled (`assetsInlineLimit: 0` already set) and remote images must go through `astro:assets`.
- Two case-study entries (`smegta-media`, `rgb-vs-cmyk`) have placeholder bodies (`[ISI STUDI KASUS…]`) and no covers — must not be published as detail pages.
- Game pages hard-code Tailwind colour utilities; retheming must go through the existing token names (`paper`, `ink`, `rule`, `accent`) so they inherit the new palette without rewrites.

---

## Phase 2 — Strategy

### Sitemap
```
/                    Home (hero, dual identity, selected work, intro, explore hub, now)
/works/              Creative Works — filter: Graphic Design · Vector Illustration · Digital Art · Branding & Typography · Creative Assets
/tech-ai/            Tech & AI — philosophy, workflow, experiments, toolkit
/projects/           Projects — Sandeq Rush, game lab, education & motion projects
  /game/             (existing) game index
  /game/sandeq-rush/ (existing) game page + privacy
/products/           Digital Products — categories, stores, trending, free ebooks
  /shop/             (existing) link-in-bio store page
  /ebook/            (existing) free ebook shelf
/about/              About — story, philosophy, design, technology, journey, direction, roles, education, skills
/contact/            Contact — email, socials (by purpose), stores, collaboration topics
/privacy/            (existing)
/404                 Not found
```
Every page except `/shop` and `/ebook` has an `/en/` mirror.

### Design system
| Token | Value | Use |
|---|---|---|
| `paper` | `#101318` | Primary background |
| `paper-2` | `#181D24` | Secondary surfaces |
| `paper-3` | `#1F252E` | Raised / hover surfaces |
| `ink` | `#F4F5F2` | Primary text |
| `ink-2` | `#AEB4BE` | Secondary text |
| `muted` | `#8D959F` | Metadata |
| `rule` | `#272D36` | Hairlines, borders |
| `accent` | `#A6F078` | Lime — selective: active states, ×, focus, one CTA per view |

Type: **Sora** display (hero/page titles) · **Space Grotesk** brand, headings, buttons · **Inter** body · **IBM Plex Mono** labels and metadata.
Scale (fluid): display `clamp(2.6rem, 6.2vw, 5.6rem)`, h1 `clamp(2.25rem,4.6vw,4rem)`, h2 `clamp(1.75rem,3.2vw,2.75rem)`, h3 `1.375rem`, body `1.0625rem`, small `0.875rem`, mono label `0.75rem / 0.14em tracking`.
Spacing: 4px base; section rhythm `py-20 → sm:py-28`. Radius: 2px (sharp, technical) / 999px (pills). Motion: 180–600ms, `cubic-bezier(.2,.7,.2,1)`, disabled under `prefers-reduced-motion`.

### Logo (C × X)
- **Mark (C×)**: a 270° geometric "C" ring, opening to the right, with an "×" seated in the opening; the × is lime. Built on a 64-unit grid with 8-unit strokes so it holds at 16px.
- **Wordmark**: `ALFANDHY` in Space Grotesk, wide tracking.
- **Lockup**: `CREATIVE × TECH` (mono, × in lime).
- Delivered as `src/components/Logo.astro` (variants `mark`, `wordmark`, `lockup`), `public/favicon.svg`, `public/apple-touch-icon.png`, `public/icon-512.png` (social profile icon), `public/og-default.png`.

### Components
`Logo`, `Header` (sticky, active state, mobile dialog), `Footer` (brand statement, sitemap, socials), `PageHero`, `SectionLabel`, `Button` (primary/ghost), `ProjectCard` (cover or generated placeholder, category, tools, external link), `HeroVisual` (C× construction drawing), `WorkCarousel` (kept), `SocialIcon` (kept).

### Homepage wireframe
```
[Header: C× ALFANDHY ··· Works  Tech&AI  Projects  Products  About  Contact | EN | Let's connect]
[HERO  mono: CREATIVE × TECH — POLEWALI MANDAR
       H1  I Create at the Intersection of Creativity & Technology.     | C× construction
       p   I'm Alfandhy…                                               | drawing (grid,
       [EXPLORE MY WORK] [LET'S CONNECT]   socials                     |  circles, ×)
       strip: THINK. DESIGN. INNOVATE. · Now building Sandeq Rush · Teaching at SMK N Tapango]
[C — CREATIVE ENTHUSIAST   ×   X — TECH CREATIVE]   philosophy line
[SELECTED WORK carousel]
[INTRO portrait + short bio → About]
[EXPLORE 01–05 hub: Works · Tech & AI · Projects · Products · Ebook]
[NOW: building / teaching / learning]
[Footer: Think Creatively. Build Digitally. Create Value. + contact]
```

### Content strategy
- Navigation, labels and short statements in English on both locales.
- Long copy (story, descriptions) fully in Indonesian on `/` and English on `/en/`.
- Only facts already present in the project are used. No invented clients, awards, numbers or availability.

---

## Phase 4 — QA (2026-11-29)
| Check | Result |
|---|---|
| `npm run build` | Pass — 30 pages, sitemap regenerated |
| Routes (dev) | 21 routes return 200; unknown path returns 404 page |
| Internal links (built HTML) | 0 broken (404-page language toggle fixed) |
| CSP | No inline scripts in built HTML; remote product images go through `astro:assets` |
| Horizontal overflow | None at 375px and 768px on 15 representative pages |
| Headings / landmarks | One `<h1>` per page, no skipped levels, one `<main>` per page (12 nested `<main>` fixed) |
| SEO | Title, description, canonical, hreflang, OG/Twitter image and JSON-LD on every page |
| Interactions | Mobile menu (focus, Escape, aria-expanded), works filter, carousel, copy email |
| Console | No errors on clean page loads |
| Reduced motion | All animations, reveals and view transitions disabled under `prefers-reduced-motion` |

Not verified: Safari/Firefox rendering, real-device touch, Lighthouse scores, external link reachability (Instagram/LinkedIn block automated checks).

## Phase 5 — Remaining tasks
- **TikTok**: no URL exists in the project. Add `{ id: 'tiktok', label: 'TikTok', href: '…' }` to `SOCIALS` in `src/data/site.ts` and a TikTok glyph to `SocialIcon.astro`.
- **Works content**: Vector Illustration, Digital Art and Branding & Typography have no entries yet. Add a `.md` file in `src/content/work/` with `kind: work` and the matching `category`.
- **Case studies**: `smegta-media.md` and `rgb-vs-cmyk.md` still have placeholder bodies and no cover images.
- **Vector EPS** product category is marked "Coming soon" until a store link exists (`src/data/catalog.ts`).
- Unused legacy components kept, not deleted: `HeroAnimation.astro`, `WorkRow.astro`, `Timeline.astro`, `Button.astro`, `Tag.astro` (Tag is still used by the carousel).
- Light mode not implemented (dark identity is the brand).

## Deployment
Netlify builds from git (`npm run build`, publish `dist`). To ship:
1. Review on the `redesign-brand` branch (Netlify deploy preview if the branch is pushed).
2. Merge into `main` → Netlify production deploy. No DNS or Netlify config changes are needed.
3. Brand rasters are regenerated with `node scripts/brand-assets.mjs`.
