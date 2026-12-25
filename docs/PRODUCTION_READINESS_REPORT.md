# Phase 09 — Production Readiness Report

**Project:** Personal Portfolio (`d:\Portfolio`)
**Target Production URL:** `https://anjichathurangi.github.io/` *(intended deployment address; not yet deployed)*
**Hosting Target:** GitHub Pages (`base: './'` + `HashRouter`)

---

## 1. Optimization Baseline vs. Post-Optimization Bundle Sizes

| Asset / Chunk | Baseline (Pre-Phase 09) | Optimized (Post-Phase 09) | Notes |
| :--- | :--- | :--- | :--- |
| **Entry JS (`index-*.js`)** | `527.90 kB` (`160.02 kB` gzip) | `142.37 kB` (`35.74 kB` gzip) | **-73.0%** raw / **-77.7%** gzip |
| **Shared `react-vendor` JS** | Bundled in entry | `248.34 kB` (`78.85 kB` gzip) | React, React DOM, React Router |
| **Shared `motion-vendor` JS** | Split partially (`54.51 kB` + entry) | `164.34 kB` (`57.38 kB` gzip) | Motion / Framer Motion |
| **Rolldown runtime JS** | `0.59 kB` (`0.35 kB` gzip) | `0.77 kB` (`0.44 kB` gzip) | Module runtime |
| **Initial Homepage JS Transfer** | `583.00 kB` (`173.70 kB` gzip) | `555.82 kB` (`172.41 kB` gzip) | Entry + Vendors + Runtime |
| **`ProjectsPage` chunk (lazy)** | Bundled in entry | `7.64 kB` (`2.65 kB` gzip) + `0.45 kB` icon | Loaded only on `/#/projects` |
| **`ProjectDetailPage` chunk (lazy)** | Bundled in entry | `20.19 kB` (`5.22 kB` gzip) | Loaded only on `/#/projects/:slug` |
| **`NotFoundPage` chunk (lazy)** | Bundled in entry | `0.97 kB` (`0.51 kB` gzip) | Loaded only on unmatched routes |
| **Total JS (all chunks)** | `583.00 kB` (`173.70 kB` gzip) | `585.07 kB` (`181.08 kB` gzip) | Includes lazy chunk wrappers |
| **CSS (`index-*.css`)** | `45.59 kB` (`8.62 kB` gzip) | `45.16 kB` (`8.56 kB` gzip) | Tailwind CSS v4 |
| **`index.html`** | `1.42 kB` (`0.65 kB` gzip) | `4.88 kB` (`1.37 kB` gzip) | Includes SEO, OG & JSON-LD |
| **Vite >500 kB Chunk Warning** | Present (`527.90 kB`) | **Resolved (0 warnings)** | No threshold override used |

---

## 2. Implemented Improvements

1. **Route-Based Code Splitting (`src/App.jsx`):** Eagerly loads `HomePage`; lazy-loads `ProjectsPage`, `ProjectDetailPage`, and `NotFoundPage` via `React.lazy` and `Suspense` with a theme-aware `RouteFallback`.
2. **Vendor Chunking (`vite.config.js`):** Separates `react-vendor` and `motion-vendor` via `build.rolldownOptions.output.manualChunks` for independent browser caching.
3. **Image & Asset Optimization:** Added `fetchPriority="high"` and `decoding="async"` to the above-the-fold Hero portrait and `ProjectDetailPage` cover; retained `loading="lazy"` and `decoding="async"` for below-the-fold images; verified `virtual:public-images` add/remove behavior with a temporary test file (subsequently removed).
4. **SEO, Open Graph & Structured Data (`index.html`, `src/hooks/useDocumentMetadata.js`):** Added homepage title, description, robots, canonical URL, light/dark `theme-color`, Open Graph tags, Twitter/X `summary` card, Schema.org JSON-LD (`WebSite`, `ProfilePage`, `Person`), and client-side route title/description updates.
5. **Original Favicon (`public/favicon.svg`):** Replaced the 9.5 KB Vite starter icon with a lightweight `AK` indigo (`#4F46E5`) SVG favicon referenced via `./favicon.svg`.
6. **Targeted Accessibility (`ButtonLink.jsx`, `CertificationsSection.jsx`):** Added `ariaExpanded` and `ariaControls` forwarding on `ButtonLink` for the Certifications disclosure toggle (`aria-controls="certifications-grid"`), and enforced `rel="noopener noreferrer"` for all `target="_blank"` links.

---

## 3. Link & Asset Validation Summary

- **Internal Routes & Slugs:** Verified all **11** unique project slugs in `src/data/projects.js` (`dupSlugs: []`), `/`, `/projects`, `/projects/:slug`, and `*` fallback, plus publication `projectSlug` (`adaptive-intelligent-tutoring`).
- **Existing Local Assets (Verified on Disk):**
  - `public/images/profile/profile.webp`
  - `public/resume/Anjana_Kuruppuarachchi_CV.pdf`
  - `public/certificates/ai-ml-engineer-stage-1.pdf`
  - `public/certificates/research-methodology.pdf`
  - `public/certificates/python-for-beginners.pdf`
  - `public/favicon.svg`
- **Optional Unsupplied Images (Gracefully Hidden / Fallback Active):**
  - Institution/certification logos, `ichora-2026.webp`, volunteering photos, project architecture diagrams, 3 project screenshot sets, and `public/images/social/og-cover.webp`.
- **Intentionally Disabled Resource (Preserved):**
  - `wedding-planning-system` Backend Repository (`enabled: false`).
- **External URLs (Valid `https://` Format — Live Reachability Requires Online Browser Verification):**
  - LinkedIn (`https://www.linkedin.com/in/anjana-kuruppuarachchi`), GitHub (`https://github.com/AnjiChathurangi`), 4 enabled project GitHub repositories, IEEE DOI (`https://doi.org/10.1109/ICHORA69329.2026.11537145`), 6 DataExpert.io badge URLs, and 1 University of Moratuwa verification URL.

---

## 4. Security & Privacy Review

- **`npm audit`:** Executed online outside sandbox — **`found 0 vulnerabilities`**.
- **Secrets & Debug Audit:** Zero `.env*` files, zero `console.log`/`debugger` statements, and zero hardcoded API keys, tokens, or passwords in `src/` or `index.html`.
- **Personal Privacy:** No personal phone number, private home address, national ID, or academic transcript scans are exposed. External `target="_blank"` links use `rel="noopener noreferrer"`.
- **Volunteering Photography Reminder:** Before placing classroom/event photographs into `public/images/volunteering/`, verify appropriate permission has been obtained for any identifiable individuals, especially school students.

---

## 5. Automated Validation vs. Manual Checks Required

### Automated Checks (Verified)
- `npm run lint` (`oxlint`): **0 warnings, 0 errors** across 57 files.
- `npm run build` (`vite build`): **Succeeded** (`1.17s`, 0 chunk warnings).
- `git diff --check`: **Passed** (no whitespace/conflict issues).
- `npm audit`: **0 vulnerabilities**.

### Checks Not Executed in This Environment (Manual Verification Required)
Live Chrome DevTools / Lighthouse auditing was unavailable in this environment (Chrome remote debugging `DevToolsActivePort` not active; `lighthouse` CLI not installed). Before Phase 10 deployment:

1. Run `npm run preview` and open in Chrome.
2. Run **Lighthouse** (Mobile & Desktop) on `/#/`, `/#/projects`, and `/#/projects/customer-retention-intelligence` targeting Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95, LCP ≤ 2.5s, CLS ≤ 0.1, TBT ≤ 200ms.
3. Verify keyboard-only navigation (SkipLink, mobile menu Escape/focus return, `ImageViewer` Escape/focus return, `Show All Certifications` `aria-expanded` state) and responsive layouts at `320px`, `375px`, `390px`, `768px`, `1024px`, `1440px`, and `1920px` in both Light and Dark themes.
4. Click external links (LinkedIn, GitHub, IEEE DOI, DataExpert.io, UoM verify) and local PDF downloads (CV + 3 certificates) to confirm live HTTP 200 responses.

---

## 6. Known Limitations & Phase 10 Prerequisites

- **HashRouter SEO Limitation:** Client-side `useDocumentMetadata` updates browser tab titles and DOM meta tags, while search engines and social media scrapers only read root `index.html`.
- **Optional Visual Assets Pending:** Supplying `public/images/social/og-cover.webp` (`1200 × 630`) and optional project/volunteering/logo images before or after Phase 10 will activate them automatically.
- **Phase 10 Readiness:** Ready for GitHub Pages deployment setup (`gh-pages` or GitHub Actions workflow) once manual browser/Lighthouse checks are signed off.

---

## Phase 09.16 — Final CLS Optimization and SEO Correction

### Pre-Correction Lighthouse Scores (Manual Testing)

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---:|---:|---:|---:|
| Homepage Desktop | 99 | 96 | 100 | 92 |
| Homepage Mobile | 92 | 96 | 100 | 92 |
| Projects Desktop | 80 | 95 | 100 | 92 |
| Projects Mobile | 76 | 95 | 100 | 92 |
| Case Study Desktop | 80 | 96 | 100 | 92 |
| Case Study Mobile | 76 | 96 | 100 | 92 |

- **Projects Mobile:** FCP 1.5s, LCP 2.4s, TBT 70ms, **CLS 0.550**, Speed Index 1.5s
- **Case Study Mobile:** FCP 0.8s, LCP 2.3s, TBT 70ms, **CLS 0.552**, Speed Index 0.8s

### Diagnosed Causes
1. **Confirmed — Small `RouteFallback` in `src/App.jsx`:** The `Suspense` fallback used `min-h-48` (`192px`), causing the `Footer` to render high in the viewport during lazy route chunk loading and then shift downward by hundreds of pixels when `ProjectsPage` or `ProjectDetailPage` mounted.
2. **Confirmed — Unreserved `DetailCover` image dimensions in `src/pages/ProjectDetailPage.jsx`:** When `hasImage` was true, the cover `<img>` had `max-h-[480px] w-full` without an explicit `aspect-video` class to reserve space before image decode.
3. **Confirmed — `public/robots.txt`:** `public/robots.txt` is present with `User-agent: *` and `Allow: /`, and Vite copies it to `dist/robots.txt` during production builds.
4. **Ruled Out — Motion entrance animations:** `ProjectsPage.jsx` uses `opacity` and `y` (`translateY`) only, which are compositor-only and do not alter document flow.

### Implemented Corrections
- Replaced `RouteFallback` in `src/App.jsx` with a `min-h-screen` layout-stable skeleton matching `Container` and `py-section lg:py-section-lg` spacing, with `role="status"`, `aria-live="polite"`, `.sr-only` loading text, and `aria-hidden="true"` decorative skeleton blocks.
- Added `aspect-video` to `DetailCover` `<img>` in `src/pages/ProjectDetailPage.jsx`.
- Verified `public/robots.txt` and `dist/robots.txt` contain valid plain-text directives (`User-agent: *` / `Allow: /`).

### Build & Lint Verification
- `npm run lint`: 0 warnings, 0 errors (57 files).
- `npm run build`: Succeeded in 1.50s with zero chunk size warnings; `dist/robots.txt` verified.
- `git diff --check`: Passed.

### Post-Correction Lighthouse Results (Verified)

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---:|---:|---:|---:|
| Homepage Desktop | 100 | 96 | 100 | 100 |
| Homepage Mobile | 97 | 96 | 100 | 100 |
| Projects Desktop | 100 | 95 | 100 | 100 |
| Projects Mobile | 96 | 95 | 100 | 100 |
| Case Study Desktop | 100 | 96 | 100 | 100 |
| Case Study Mobile | 96 | 96 | 100 | 100 |

- **Projects Mobile CLS:** `0.550` -> `0.000`
- **Case Study Mobile CLS:** `0.552` -> `0.000`
- **Average Performance Score:** `83.83` -> `98.17`
- **SEO:** `92` -> `100` across all six audits
- **Best Practices:** `100` across all six audits
- **Accessibility:** `95`–`96` across all six audits

### Status & Remaining Manual Checks
- **Phase 09 Lighthouse Validation:** Complete. All Lighthouse score targets achieved.
- **Outstanding Manual Checks (Not Yet Signed Off):** Manual functional, responsive, external-link, and privacy checks remain pending final sign-off.
- **Phase 10 Readiness:** Ready to begin Phase 10 (GitHub Pages deployment setup).
