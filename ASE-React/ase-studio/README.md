# ÀṢẸ Studio

React + React Router + Vite. All photos, fonts and SVG artwork are local. The site has 13 views; it does not require a database or environment variables.

## Run locally

Use Node.js 22 LTS or newer and npm. From the directory containing `package.json`:

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Use `npm run format` to format the source.

## File guide

- `index.html` — metadata and application mount point.
- `src/main.jsx` — React entry point and CSS imports.
- `src/App.jsx` — routes, layout, page titles and navigation behavior.
- `src/pages/` — home, studio, work, project, blog, article and contact views. Booking uses the contact form with additional fields.
- `src/components/` — reusable navigation, icons, image tiles, page headings and links. `home/` contains the hero, statement and trust panel.
- `src/data/` — editable project, journal and service data. Article content is stored in structured text blocks, not raw HTML.
- `src/hooks/useHomeMotion.js` — load, scroll, recorder and reduced-motion behavior. Try `/?rec=1#/home` for timed animation.
- `src/styles/` — theme tokens and base styles, homepage layout, inner pages and responsive styles. One rem represents one design unit; see `base.css` for the scale.
- `public/images/`, `public/fonts/`, `public/mark.svg` — WebP images, variable fonts with licenses and the favicon.

## Editing content

Add a project in `src/data/projects.js` with a unique slug, and save its cover in `public/images/<slug>.webp`. Add its alt text to `src/components/Editorial.jsx`. The work index and case study route read from the same data. The first item in `src/data/posts.js` is the featured article.

This is a fictional studio concept. Replace the demo address in `src/pages/Contact.jsx` before publishing. Forms generate a reviewable `mailto:` draft, not a server submission or calendar reservation.

## Production

```sh
npm run build
npm run preview
```

Serve the contents of `dist/` at the root of a static host. Hash routes such as `/#/work/ori` and `/#/blog/the-first-sketch` can be opened directly without server rewrite rules. Use an HTTP server rather than opening `index.html` as a local file.

## Studio photography

The Studio route uses two documentary photographs of NESA by Makers in Lagos, Nigeria, by [X (@disruptxn)](https://unsplash.com/@disruptxn), under the [Unsplash License](https://unsplash.com/license). They illustrate collaboration, not actual staff of the fictional agency.

- [Studio panorama — July 13, 2018](https://unsplash.com/photos/IgUR1iX0mqM)
- [Process detail — June 13, 2018](https://unsplash.com/photos/kwzWjTnDPLk)
