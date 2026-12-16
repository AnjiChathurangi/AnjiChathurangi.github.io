# Portfolio Maintenance Guide

This document explains the centralized content architecture of the portfolio and how future updates are managed without editing layout or page components. (It will be expanded once the visual sections and content are finalized.)

---

## 1. Centralized Data Architecture

All portfolio content lives in `src/data/` as plain JavaScript exports with JSDoc type definitions, separated from React presentation components:

| Module | Purpose |
| :--- | :--- |
| `src/data/siteConfig.js` | Site title, description, primary navigation routes, and homepage section IDs |
| `src/data/profile.js` | Name, headline, target roles, location, summary, contact email, avatar/CV paths, social links |
| `src/data/projects.js` | Array of portfolio projects (featured flag, `slug` for `/projects/:slug`, metadata, links) |
| `src/data/experience.js` | Work, internship, and research experience entries |
| `src/data/education.js` | Academic degrees, institutions, coursework, and dates |
| `src/data/certifications.js` | Certifications, issuers, credential IDs/links, and certificate image paths |
| `src/data/skills.js` | Categorized technical skills |
| `src/data/publications.js` | Research papers, articles, abstracts, and publication links |
| `src/data/volunteering.js` | Volunteering roles, organizations, descriptions, and optional images |
| `src/data/achievements.js` | Awards, honors, and competition placements |
| `src/data/index.js` | Barrel file re-exporting all data modules |

---

## 2. Managing Static Assets & GitHub Pages Compatibility

Store local media files in `public/` subdirectories rather than importing large media directly into bundles:

- `public/images/profile/` — Profile photos / avatars
- `public/images/projects/` — Project thumbnails and screenshots
- `public/images/certificates/` — Certificate previews
- `public/images/volunteering/` — Volunteering photos
- `public/resume/` — Downloadable CV / resume PDF

### Asset Path Convention
Because `vite.config.js` uses `base: './'` for flexible GitHub Pages hosting (supporting both user sites and `/<repo>/` project sites), **never hardcode leading-slash paths** like `/images/projects/demo.png` inside components or data files.

- In data files, store paths relative to `public/`, e.g. `"images/projects/demo.png"`.
- In components, resolve paths with `resolvePublicAsset(relativePath)` from `src/utils/assetPath.js`, which prepends `import.meta.env.BASE_URL`.

---

## 3. Routing & Homepage Section Navigation

The app uses `HashRouter` so deep links and page refreshes work on GitHub Pages without server-side URL rewriting:

- `/` — Homepage (single-page overview with scrollable sections)
- `/projects` — Full projects index
- `/projects/:slug` — Dedicated project detail view
- `*` — 404 fallback page

### HashRouter Section Navigation Rule
Do **not** use `<a href="#section-id">` for homepage section links, because changing `window.location.hash` overwrites the `HashRouter` route (`#/`). Instead, use `useSectionNavigation()` from `src/hooks/useSectionNavigation.js`, which passes `{ state: { scrollTo: sectionId } }` through React Router and scrolls smoothly to the target element ID.

---

## 4. Routine Validation Commands

Run these checks after updating data or components:

```sh
npm run lint
npm run build
```
