# Portfolio Maintenance Guide

This document describes the centralized content architecture, design system, theme management, and update workflows for the portfolio. (It will be expanded further after the remaining content sections are implemented.)

---

## 1. Design System & Semantic Tokens

Design tokens are defined in `src/index.css` using CSS custom properties on `:root` (Light theme default) and `.dark` (Dark theme), mapped into Tailwind CSS v4 utilities via `@theme inline`:

- **Surfaces & Borders:** `--bg` (`#D5D5D9` light / `#111827` dark), `--section-alt` (`#DEDEE2` light / `#202B38` dark), `--surface` (`#E9E9EC` light / `#202B38` dark), `--navbar-bg` (`#E5E5E8` light / `#202B38` dark), `--footer-bg` (`#DEDEE2` light / `#202B38` dark), `--border` (`#B9BBC2` light / `#49515C` dark), `--accent-surface` (`#DAD7ED` light / `#303039` dark), `--portrait-surface` (`#E9E9EC` light / `#2A292E` dark)
- **Typography:** `--text-primary` (`#242630` light / `#F5F2EB` dark), `--text-secondary` (`#454752` light / `#C4CBD4` dark), `--font-heading` (`Space Grotesk` + system fallback), `--font-sans` (`Inter` + system fallback), `--font-mono` (system monospace)
- **Accents & Contrast:** `--accent` (`#4F46E5` light / `#D4B982` dark champagne gold), `--accent-hover` (`#4338CA` light / `#E5CCA0` dark), `--accent-secondary` (`#7C3AED` light / `#A8C5E5` dark), `--accent-cool` (`#4F46E5` light / `#A8C5E5` dark muted blue), `--accent-foreground` (`#FFFFFF` light / `#171C24` dark), `--success` (`#047857` light / `#6EE7B7` dark)
- **Elevation, Spacing & Interaction:** `--shadow-xs`, `--shadow-sm`, `--shadow-md`, `--shadow-card` (`0 4px 12px rgba(36, 38, 48, 0.08)` light), `--shadow-card-hover` (`0 8px 20px rgba(36, 38, 48, 0.12)` light), `--content-max-width`, `--focus-ring`, `--duration-fast/normal/slow`, `--z-sticky/drawer/skip`

No external font CDN requests are made at runtime; commented `@font-face` blocks in `src/index.css` show where optional self-hosted `.woff2` files can be added later.

---

## 2. Theme Architecture

- **Pre-render initialization (`index.html`):** An inline `<head>` script safely reads `localStorage.getItem('portfolio-theme')` inside `try/catch`, applies `.dark` and `colorScheme` before first paint when `'dark'` is stored, and defaults all first-time visitors or invalid values to `'light'`.
- **Runtime state (`src/context/themeContext.js`, `src/context/ThemeProvider.jsx`, `src/hooks/useTheme.js`):** Keeps React state, document root class, `colorScheme`, and `localStorage` synchronized while gracefully handling restricted storage.
- **Reduced motion:** `src/main.jsx` wraps the app in `<MotionConfig reducedMotion="user">`, and `src/index.css` sets CSS `@media (prefers-reduced-motion: reduce)` fallbacks.

---

## 3. Reusable Components

Core UI primitives in `src/components/common/`:

- `Container` — Consistent `max-w-6xl` responsive content container
- `SectionHeading` — Eyebrow, heading, and optional description hierarchy
- `ButtonLink` — Unified internal route `<Link>`, external `<a>`, `<button>`, and disabled/unavailable states
- `Badge` — Restrained technical/category tag (`neutral`, `accent`, `success`)
- `Card` — Bordered surface container with restrained radius and shadow
- `ThemeToggle` — Accessible `Sun`/`Moon` button with `aria-pressed` and 44px touch target
- `SocialLinks` — Validates external URLs and renders safe links (`rel="noopener noreferrer"`), omitting invalid/empty entries
- `SkipLink` — Moves keyboard focus and scrolls to `#main-content` programmatically without modifying `window.location.hash`

---

## 4. Routing & Homepage Section Navigation

The app uses `HashRouter` so deep links and page refreshes work on GitHub Pages without server-side URL rewriting:

- `/` — `HomePage` (`HeroSection` + lightweight section anchors)
- `/projects` — `ProjectsPage`
- `/projects/:slug` — `ProjectDetailPage` (gracefully handles unknown slugs)
- `*` — `NotFoundPage`

### HashRouter Section Navigation Rule
Do **not** use `<a href="#section-id">` for homepage section links or skip links, as mutating `window.location.hash` conflicts with `HashRouter` routes (`#/`). Use `useSectionNavigation()` (`src/hooks/useSectionNavigation.js`), which passes `{ state: { scrollTo: sectionId } }` through React Router, and `SkipLink` (`src/components/common/SkipLink.jsx`), which calls `focus()` + `scrollIntoView()` programmatically.

---

## 5. Updating Profile, Portrait, CV & Social Links

All personal content is stored in `src/data/profile.js`, `src/data/siteConfig.js`, and `src/data/education.js`:

### Updating Hero & About Content
Edit `profile` in `src/data/profile.js`:
- **Hero fields:** `fullName`, `eyebrow`, `headline`, `heroIntro`, `location`, `heroHighlights`.
- **About fields:** `aboutEyebrow`, `aboutTitle`, `aboutParagraphs` (array of paragraphs; falls back to `summary`), `aboutHighlights` (`{ id, label, value }` rows), and `targetRoles`.

### Adding or Removing Technical Skills
Edit `skills` in `src/data/skills.js`. Each category object supports:
- `id` (unique string), `category` (heading), `items` (array of technology strings)
- Optional `icon` (`"code" | "analytics" | "ml" | "mlops" | "database" | "tools"`; falls back to a default icon) and optional `description`
Empty categories or missing optional fields are safely skipped by `SkillsSection.jsx`.

### Adding Professional Experience
Edit `experience` in `src/data/experience.js`. Each entry supports:
- Required/core: `id`, `organization`, `role`, `employmentType`, `location`, `startDate`
- Optional: `endDate` (omit/leave empty if unknown; never invented), `summary`, `responsibilities` (array), `contributions` (array), `technologies` (array), `logoPath` (relative to `public/`), `logoAlt`, and `url` (`https://` link)
`ExperienceSection.jsx` gracefully hides empty optional arrays, missing dates, and broken/empty logos.

### Updating Education Details
Edit `education` in `src/data/education.js`. Each entry supports:
- Core: `id`, `institution`, `degree`, `fieldOfStudy`, `grade`, `wgpa`, `graduationYear`
- Optional: `startYear`, `graduationDate`, `location`, `logoPath`, `logoAlt`, `coursework`, `highlights`, `researchProject`, `institutionUrl`
Missing optional fields and empty arrays are omitted automatically by `EducationSection.jsx`.

### Enabling the Profile Photograph
1. Place the portrait image at `public/images/profile/profile.webp`.
2. In `src/data/profile.js`, confirm `avatarPath: 'images/profile/profile.webp'` and set `avatarAvailable: true`.
3. `HeroSection` resolves the path via `resolvePublicAsset()` (base-path compatible) and falls back to the `AK` monogram placeholder if `avatarAvailable` is `false` or loading fails.

### Enabling the Downloadable CV
1. Place the PDF at `public/resume/Anjana_Kuruppuarachchi_CV.pdf`.
2. In `src/data/profile.js`, confirm `resumePath: 'resume/Anjana_Kuruppuarachchi_CV.pdf'` and set `resumeAvailable: true`.
3. Until `resumeAvailable` is `true`, the Download CV button is hidden so no broken or disabled placeholder button is shown.

### Updating Social Links
Add or update entries in `profile.socialLinks` (`src/data/profile.js`):
```js
{ id: 'github', label: 'GitHub', url: 'https://github.com/AnjiChathurangi' }
```
Supported icon keys in `SocialLinks.jsx` include `github`, `linkedin`, and `email` (with `Globe` fallback). Entries with empty or non-`http(s)`/`mailto:` URLs are automatically omitted.

---


## 6. Project Showcase Architecture

All project content is maintained in `src/data/projects.js`.

The project showcase uses centralized data and reusable components rather than separate hardcoded pages for each project.

### Project Routes

- `/#/projects` — Complete project collection with search and filtering.
- `/#/projects/:slug` — Individual project case study.
- Unknown project slugs display a Project Not Found page.

### Project Components

Reusable components are located in `src/components/projects/`:

- `ProjectCard.jsx` — Project summary card.
- `ProjectCover.jsx` — Project cover image and fallback.
- `ProjectFilters.jsx` — Project search and category filters.
- `ProjectEmptyState.jsx` — Empty search results.
- `ProjectCaseStudySection.jsx` — Reusable conditional case study section.
- `ProjectMetrics.jsx` — Grouped project performance metrics.
- `ProjectArchitecture.jsx` — Architecture stages and optional diagram.
- `ProjectResources.jsx` — Repository, publication, and demonstration links.
- `ProjectGallery.jsx` — Optional project screenshot gallery.

Homepage featured projects are rendered by `src/sections/FeaturedProjectsSection.jsx`.

The complete project listing and individual case studies are rendered by `src/pages/ProjectsPage.jsx` and `src/pages/ProjectDetailPage.jsx`.

---

## 7. Adding and Updating Projects

### Core Project Fields

Each project should include:

- `slug` — Unique, URL-safe project identifier.
- `title` — Full project title.
- `summary` — Concise project card description.
- `description` — Detailed project overview.
- `category` — Primary technical category.
- `categories` — All applicable technical categories.
- `featured` — Whether the project appears on the homepage.
- `displayOrder` — Unique project sorting order.
- `icon` — Supported project icon identifier.
- `tags` — Technologies, frameworks, and methods.
- `highlights` — Key outcomes and project capabilities.

Optional fields are documented in the `ProjectItem` JSDoc definition.

### Featured Projects

Set `featured: true` to display a project in the homepage project showcase.

Use `displayOrder` to control the order of projects.

Maintain a unique slug and display order for every project.

### Project Categories

Available categories are defined in `projectCategories`:

- Data Science & Machine Learning
- Data Analytics & Business Intelligence
- Data Engineering
- Artificial Intelligence & Research
- IoT & Edge AI
- UX & Data Visualization
- Software & Web Development
- MLOps

A project may belong to multiple categories.

The primary category must also appear in the project's `categories` array.

### Detailed Case Study Content

Optional case study fields include:

- `problemStatement`
- `objectives`
- `dataset`
- `methodology`
- `architecture`
- `keyFeatures`
- `evaluation`
- `metricGroups`
- `assumptions`
- `businessImpact`
- `personalContribution`
- `teamInformation`
- `limitations`
- `futureImprovements`
- `publicationTitle`
- `publicationVenue`
- `doi`
- `publicationUrl`
- `architectureImagePath`
- `screenshots`
- `resources`

Empty optional sections are automatically omitted.

Do not invent performance metrics, project contributions, publication details, or deployment claims.

Project status may be maintained internally in the data, but visible status badges are intentionally omitted.

### Updating Project Metrics

Metrics are grouped using the `metricGroups` array.

Example:

```js
metricGroups: [
  {
    title: 'Model Performance',
    description: 'Results from the held-out test dataset.',
    metrics: [
      { label: 'Accuracy', value: '77.15%' },
      { label: 'Recall', value: '72.19%' },
    ],
  },
],
```

Metric values are formatted strings and can contain percentages, financial values, numeric scores, or descriptive text.

Simulated business outcomes must include appropriate descriptions and assumptions.

---

## 8. Project Images & Visual Assets

Store project assets inside:

```text
public/images/projects/<project-slug>/
```

Recommended filenames:

```text
cover.webp
architecture.webp
dashboard.webp
results.webp
screenshot-01.webp
screenshot-02.webp
```

Use optimized WebP images where practical.

### Enabling a Project Cover Image

1. Add the actual project image to its asset directory.
2. Update the corresponding project in `src/data/projects.js`.
3. Set the relative image path and accessible alternative text.
4. Set `imageAvailable: true`.

Example:

```js
imagePath: 'images/projects/expense-intelligence/cover.webp',
imageAlt: 'Expense Intelligence System dashboard',
imageAvailable: true,
```

When `imageAvailable` is false, a technical cover placeholder is displayed.

If an enabled image fails to load, the interface falls back gracefully.

### Adding Project Screenshots

Populate the project's `screenshots` array.

Example:

```js
screenshots: [
  {
    imagePath: 'images/projects/expense-intelligence/dashboard.webp',
    alt: 'Financial overview dashboard showing expense patterns',
    title: 'Financial Overview',
    caption: 'Interactive transaction monitoring and financial analytics.',
  },
],
```

The gallery is hidden when no screenshots are configured.

Images can be opened at full size in a separate browser tab.

### Adding Architecture Diagrams

Add the diagram to the project directory and configure:

```js
architectureImagePath:
  'images/projects/expense-intelligence/architecture.webp',
```

The existing `architecture` array renders a high-level process flow independently of the image.

### Asset Guidelines

- Use actual project screenshots and diagrams.
- Avoid exposing personal, customer, or confidential business information.
- Remove credentials, API keys, tokens, and connection strings from screenshots.
- Use descriptive alternative text.
- Do not reference files that have not been added.
- Keep asset paths relative to `public/`.
- Resolve public assets using `resolvePublicAsset()`.

---

## 9. Project Resource Links

Project links are configured through:

- `repoUrl`
- `repoEnabled`
- `liveUrl`
- `publicationUrl`
- `resources`

Example:

```js
resources: [
  {
    label: 'Frontend Repository',
    url: 'https://github.com/username/repository',
    type: 'github',
    enabled: true,
  },
],
```

Supported resource types include:

- `github`
- `publication`
- `demo`
- `documentation`

Other resource types use a generic external-link icon.

Resource links must use valid HTTP or HTTPS URLs.

Duplicate resource URLs are omitted.

Set `repoEnabled: false` to hide a primary repository link.

Set `enabled: false` to hide an individual resource.

Disabled links must not be displayed in the public interface.

### Repository Security

Before enabling a repository link:

- Review the repository for exposed credentials.
- Check environment files and configuration files.
- Remove sensitive information from source code.
- Rotate any exposed credentials.
- Review repository history where necessary.

The Wedding Planning System backend repository link remains disabled pending a security review.

Hiding a repository link does not make the repository private or remove its URL from the compiled project data.

---

## 10. Related Projects

Related projects are selected automatically using:

- Shared project categories.
- Shared technologies.
- Project display order as a tie-breaker.

A maximum of three related projects is displayed.

The current project is excluded from its own recommendations.

---

## 11. Validation & Maintenance Workflow

After updating project content:

1. Confirm required fields are populated.
2. Confirm project slugs and display orders are unique.
3. Confirm categories are valid.
4. Verify all configured image files exist.
5. Verify enabled external links are accessible.
6. Test the homepage and All Projects page.
7. Test the affected project detail pages.
8. Verify both Light and Dark themes.
9. Check responsive layouts and keyboard navigation.
10. Run lint and production build.

```powershell
npm run lint
npm run build
```

To inspect the production build locally:

```powershell
npm run preview
```

To inspect repository changes:

```powershell
git status --short
git diff --stat
```

---

## 12. Current Status & Verification

### Completed Development Phases

- Phase 01 — Project Foundation.
- Phase 02 — Design System, Theme, Navigation, Footer & Hero.
- Phase 02.1 & 02.2 — Theme Refinements.
- Phase 03 — Profile, Skills, Experience & Education.
- Phase 04 — Project Showcase & Case Studies.

### Phase 04 Validation Results

| Validation | Result |
|---|---|
| Total projects | 11 |
| Featured projects | 6 |
| Project categories | 8 |
| Duplicate slugs | 0 |
| Duplicate display orders | 0 |
| Required project data | Passed |
| Enabled resource URL format | Passed |
| Manual browser checks | 24/24 passed |
| Source files linted | 50 |
| Lint warnings | 0 |
| Lint errors | 0 |
| Production build | Passed |
| Build duration | 986 ms |
| Main JavaScript bundle | 476.27 kB |
| Compressed main JavaScript | 149.91 kB |
| CSS bundle | 40.71 kB |
| Compressed CSS | 7.88 kB |

### Outstanding Work

- Add actual project cover images and screenshots.
- Add professional profile photograph.
- Add downloadable CV.
- Add remaining homepage content sections.
- Perform final accessibility and SEO review.
- Verify external resource availability and repository security.
- Deploy the portfolio to GitHub Pages.


---

## 13. Research & Publications

Research publication content is maintained in `src/data/publications.js` and rendered by `src/sections/ResearchSection.jsx`.

### Publication Fields

Core fields:

- `id` — Unique publication identifier.
- `title` — Full publication title.
- `abstract` — Portfolio-friendly research summary.
- `url` — Publication or DOI URL.

Optional fields:

- `publisher`
- `venue`
- `year`
- `type`
- `doi`
- `contribution`
- `supervisors`
- `keywords`
- `projectSlug`
- `imagePath`
- `imageAlt`
- `imageAvailable`

### Research Content Guidelines

- Preserve the official publication title and DOI.
- Distinguish individual contributions from collaborative research outcomes.
- Do not invent research metrics or publication details.
- Use `projectSlug` to connect a publication to its existing project case study.
- Ensure the related project slug exists in `src/data/projects.js`.

### Adding Research Images

Store research images in:

`public/images/research/`

The current publication image path is:

`images/research/ichora-2026.webp`

After adding the actual image, set `imageAvailable: true`.

Missing or unavailable images are omitted automatically.

---

## 14. Volunteering & International Experience

Volunteering content is maintained in `src/data/volunteering.js` and rendered by `src/sections/VolunteeringSection.jsx`.

### Volunteering Fields

Core fields:

- `id`
- `role`
- `organization`
- `startDate`
- `endDate`
- `description`

Optional fields:

- `program`
- `hostOrganization`
- `institution`
- `location`
- `duration`
- `activities`
- `learningAreas`
- `skills`
- `reflection`
- `imagePath`
- `imageAlt`
- `imageAvailable`
- `photos`

### Contribution Activities

Each activity supports a title, description, and icon identifier.

Supported icon identifiers:

- `monitor`
- `code`
- `graduation`
- `users`

Unsupported identifiers use the default HeartHandshake icon.

### Adding Volunteering Photographs

Store photographs in:

`public/images/volunteering/<experience-id>/`

For the Global Classroom experience:

`public/images/volunteering/global-classroom-hyderabad/`

Enable the cover image by setting `imageAvailable: true` after adding the corresponding file.

Additional photographs can be configured through the `photos` array. Each photograph supports:

- `imagePath`
- `alt`
- `caption`

The gallery is omitted when no photographs are configured.

Only publish photographs with appropriate permission, particularly photographs containing school students.

---

## 15. Phase 05 Validation & Current Status

### Validation Results

| Validation | Result |
|---|---|
| Research publications | 1 |
| Volunteering experiences | 1 |
| Volunteering contribution areas | 4 |
| Manual browser checks | 20/20 passed |
| Source files linted | 52 |
| Lint warnings | 0 |
| Lint errors | 0 |
| Production build | Passed |
| Build duration | 990 ms |
| Main JavaScript bundle | 492.49 kB |
| Compressed main JavaScript | 153.19 kB |
| CSS bundle | 41.87 kB |
| Compressed CSS | 8.03 kB |

### Completed Phases

- Phase 01 — Project Foundation.
- Phase 02 — Design System, Theme, Navigation, Footer & Hero.
- Phase 02.1 & 02.2 — Theme Refinements.
- Phase 03 — Profile, Skills, Experience & Education.
- Phase 04 — Project Showcase & Case Studies.
- Phase 05 — Research, Publications & Volunteering.


---

## 16. Certifications & Professional Development

Certification content is maintained in `src/data/certifications.js` and rendered by `src/sections/CertificationsSection.jsx`.

### Core Fields

- `id`
- `title`
- `issuer`
- `issueDate`
- `category`
- `type`
- `displayOrder`

### Optional Fields

- `expiryDate`
- `credentialId`
- `credentialUrl`
- `certificatePath`
- `logoPath`
- `logoAvailable`
- `imagePath`
- `imageAvailable`
- `description`
- `skills`

### Adding New Certifications

1. Add a new object to the certifications array.
2. Assign a unique identifier and display order.
3. Include the official credential title and issuing organization.
4. Add verified credential URLs where available.
5. Add PDF certificates to `public/certificates/` when appropriate.
6. Configure optional logos and certificate images.
7. Run lint and production build validation.

The certification count and institution count update automatically.

The first six credentials are displayed initially, with an expandable control for additional credentials.

### Certificate Assets

PDF certificates are stored in:

`public/certificates/`

Institution logos are stored in:

`public/images/certificates/logos/`

Enable `logoAvailable` only after adding the corresponding image.

Enable `imageAvailable` only after adding an actual certificate preview image.

All assets under `public/` become publicly accessible after deployment. Review certificates for sensitive information before publishing.

---

## 17. Achievements & Recognition

Achievement content is maintained in `src/data/achievements.js` and rendered by `src/sections/AchievementsSection.jsx`.

### Core Fields

- `id`
- `title`
- `issuer`
- `date`
- `description`
- `category`
- `icon`
- `displayOrder`

### Optional Fields

- `evidence`
- `url`
- `projectSlug`
- `sectionId`

### Supported Icons

- `award`
- `graduation`
- `book`
- `trophy`

Unsupported icon identifiers use the default Award icon.

### Achievement Guidelines

- Include only confirmed achievements.
- Do not invent award dates, rankings, or academic results.
- Supporting evidence may be described without publishing private documents.
- Ensure related project slugs and homepage section identifiers exist.

Dean's List recognition is supported by the official academic transcript, which is not published on the portfolio.

---

## 18. Phase 06 Validation

- Total credentials: 9
- Issuing institutions: 3
- Digital credentials: 6
- PDF certificates: 3
- Credential verification URLs: 7
- Academic and research achievements: 3
- Manual browser verification: 22/22 passed
- Additional dependencies: None
- Source files linted: 54
- Lint warnings: 0
- Lint errors: 0
- Manual browser checks: 22/22 passed
- Production build: Successful
- Build duration: 883 ms
- Main JavaScript bundle: 506.19 kB
- Compressed main JavaScript: 155.88 kB
- CSS bundle: 42.05 kB
- Compressed CSS: 8.07 kB
- Known performance warning: Main JavaScript chunk exceeds
  the default 500 kB threshold.
- Planned resolution: Route-based code splitting and
  bundle optimization during Phase 09.

### Next Development Phase

Phase 07 - Contact, Professional Photograph & Downloadable CV.

---

## 19. Phase 08 Updates — Visual Assets, Viewer & Enhanced Content

- **Automatic Image Detection:** `vite.config.js` exposes `virtual:public-images`, consumed by `isPublicImageAvailable()` in `src/utils/assetPath.js`. Any image placed under `public/images/` is detected automatically on dev refresh/restart and production rebuild without updating manual flags. See [ASSET_GUIDE.md](./ASSET_GUIDE.md) for every exact path.
- **Accessible Image Viewer:** `src/components/common/ImageViewer.jsx` provides click/keyboard enlargement, Escape close, focus restoration, background scroll lock, and caption display for `ProjectGallery`, `ProjectArchitecture`, `ResearchSection`, and `VolunteeringSection`.
- **Education (`src/data/education.js`):** Supports `examinations` arrays (used for Dharmapala Vidyalaya G.C.E. A/L and O/L results) and optional `logoPath` (`object-contain` on `bg-white`).
- **Volunteering (`src/data/volunteering.js`):** Supports separate `photos` (Global Classroom) and `globalVillage` (`GlobalVillageSection` with its own `photos` gallery); unavailable photos are hidden automatically.
- **Adding Future Projects (e.g. Enterprise Supply Chain Intelligence):** Append a new `ProjectItem` object to `projects` in `src/data/projects.js` with a unique `slug` and `displayOrder`—`ProjectsPage`, `ProjectDetailPage`, `FeaturedProjectsSection`, and `ProjectArchitecture` / `ProjectGallery` render it automatically without component edits.

---

## 20. Phase 09 Updates — Performance, SEO & Production Readiness

- **Route Splitting & Vendor Chunks:** `src/App.jsx` eagerly loads `HomePage` and lazy-loads `ProjectsPage`, `ProjectDetailPage`, and `NotFoundPage` via `React.lazy` + `Suspense`. `vite.config.js` separates `react-vendor` and `motion-vendor` chunks for long-term caching.
- **SEO & Social Metadata:** Root metadata, Open Graph tags, Twitter/X Card tags, and Schema.org JSON-LD (`WebSite`, `ProfilePage`, `Person`) live in `index.html`. Client-side route titles/descriptions are managed by `src/hooks/useDocumentMetadata.js`.
- **Social Share Image (`public/images/social/og-cover.webp`):** Optional `1200 × 630 px` cover image slot documented in [ASSET_GUIDE.md](./ASSET_GUIDE.md); `og:image` is intentionally omitted until the file is supplied.
- **Production Readiness:** See [PRODUCTION_READINESS_REPORT.md](./PRODUCTION_READINESS_REPORT.md) for bundle metrics, link/asset validation, security audit, and manual browser/Lighthouse verification steps.




---

## 16. Phase 09.16 & 09.17 — Performance (CLS) & SEO Maintenance

- **Lazy Route Fallback:** `RouteFallback` in `src/App.jsx` reserves `min-h-screen` with `aria-hidden="true"` skeleton blocks and `.sr-only` status text so the `Footer` does not shift during chunk loading. Keep `min-h-screen` on any future route fallbacks to preserve `0.000` CLS.
- **Cover Image Dimensions:** `DetailCover` in `src/pages/ProjectDetailPage.jsx` uses `aspect-video max-h-[480px] w-full` to prevent layout shift before image decode. Reserve explicit aspect ratios on any new above-the-fold images.
- **`robots.txt`:** `public/robots.txt` (`User-agent: *`, `Allow: /`) is copied to `dist/robots.txt` by Vite. If a static host or preview server falls back to `index.html` for `/robots.txt`, ensure the server serves static files from `dist/` before SPA fallback rules.
- **Metadata & Structured Data:** Preserve `index.html` canonical, Open Graph, Twitter/X Card, and JSON-LD metadata, as well as `useDocumentMetadata` route titles. Do not add hash-based URLs to a sitemap.
