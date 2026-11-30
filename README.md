# Toomalie Day

**A Wonderland-inspired tea room & kitchen — a concept restaurant site.**

Live: **https://restaurantalia.netlify.app/**

Toomalie Day is a fictional restaurant on “11 Magical Street, London”: all-day brunch, seasonal bowls,
market salads, unbirthday cake and bottomless pots of tea. It is a design and front-end portfolio piece by
[Citron Red](https://www.citronred.com/), not a real business — the address, phone number and bookings are
for demonstration only.

> Originally built in 2020 (Gatsby, styled-components, Contentful), rebuilt in 2026 (Astro + TypeScript).
> See more work at **[citronred.com](https://www.citronred.com/)**.

## Stack

- [Astro 7](https://astro.build/) — static output, zero JS by default
- TypeScript (strict) + `astro check` in the build
- Astro content collections (Zod-validated) for the menu
- `astro:assets` / sharp — responsive AVIF + WebP images generated at build time
- Self-hosted variable fonts via Fontsource (Fraunces, Inter, Caveat)
- Netlify hosting + Netlify Forms

## Features

- **Modern CSS Grid showcase** — the original project was a CSS Grid exercise, so the rebuild doubles down:
  - a named-line page grid (`full` / `popout` / `content`) instead of wrapper divs
  - an overlapping 12-track hero collage (text, neon sign and dining room share the same tracks)
  - a `grid-template-areas` bento gallery, with captions stacked in the same grid cell instead of absolute positioning
  - **subgrid** dish cards so titles, descriptions and ingredients line up across a row
  - subgrid opening-hours rows and a dotted-leader menu layout
- **Menu as data** — every dish is a Markdown file in `src/content/menu/` with a typed schema
  (price in pence, dietary tags, required alt text whenever there's a photo).
- **Booking form** on Netlify Forms with a honeypot field, native validation, a `/thanks/` page and a
  tiny script that stops past dates.
- **“Open now” badge** calculated in London time with `Intl` — progressive enhancement, the hours table works without it.
- **SEO** — per-page titles/descriptions, canonical URLs, Open Graph image, sitemap, and schema.org
  `Restaurant` (with `openingHoursSpecification`) and `Menu` JSON-LD generated from the same data as the UI.
- **Accessible** — semantic landmarks, skip link, visible focus styles, alt text on every content image,
  labelled form fields, AA-contrast palette.
- **Motion-aware** — scroll-driven reveal animations and cross-document view transitions are pure CSS and only
  run when `prefers-reduced-motion` allows.
- **Fixed URLs** — the old `/contact` page redirects to `/visit/`.

## What changed from 2020

| 2020                                     | 2026                                         |
| ---------------------------------------- | -------------------------------------------- |
| Gatsby 2 + styled-components             | Astro 7 + scoped CSS, TypeScript             |
| Menu in Contentful (access since lost)   | Menu extracted into a typed content collection |
| Empty About / Menu / Contact pages       | Full menu, story page, visit + booking form  |
| Placeholder social links, starter README | Real content, concept disclaimer, this README |
| 6000px JPEGs                              | Resized sources, AVIF/WebP `srcset` at build |

## Running locally

Requires Node 22.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # type-checks, then builds to dist/
npm run preview   # serve the production build
```

### Project layout

```
src/
  content/menu/        one Markdown file per dish
  content.config.ts    menu schema
  data/site.ts         name, address, opening hours (shared by UI + JSON-LD)
  components/          Header, Footer, Hours, DishCard, PageHero…
  pages/               index, menu, about, visit, thanks, 404
  styles/global.css    tokens, page grid, shared utilities
```

## Credits

Food and interior photography from [Unsplash](https://unsplash.com/) (Taylor Kiser, Eiliv Sonas Aceron,
Monika Grabkowska, Cayla1 and others). The poem on the Story page is from Lewis Carroll’s
*Through the Looking-Glass* (1871, public domain).

Design & build: [Citron Red](https://www.citronred.com/). Licensed under the MIT licence (see `LICENSE`).
