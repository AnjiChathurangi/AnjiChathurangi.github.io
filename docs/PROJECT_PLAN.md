# Portfolio Project Plan

## Overview

This repository implements a static, zero-cost personal portfolio website for Anjana Kuruppuarachchi targeting roles in Data Science, Data Analytics, Machine Learning, Artificial Intelligence, Business Intelligence, and Data Engineering.

- **Stack:** React 19, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), React Router DOM v7 (`HashRouter`), Lucide React, Motion, Oxlint
- **Hosting Model:** Static build compatible with GitHub Pages (`base: './'` + `HashRouter`, zero paid APIs, backends, or databases)
- **Architecture:** Hybrid single-page homepage with dedicated project listing (`/projects`) and project detail (`/projects/:slug`) routes

---

## Four-Day Development Roadmap

### Day 1 — Phase 01: Project Foundation (Completed)
- Configured Tailwind CSS v4 via `@tailwindcss/vite` while preserving React and Vite DevTools plugins.
- Configured `base: './'` and `HashRouter` for GitHub Pages compatibility.
- Removed Vite starter template assets and boilerplate CSS/JSX.
- Established scalable directory structure and JSDoc-documented data modules.
- Implemented minimal layout shell, routes (`/`, `/projects`, `/projects/:slug`, `*`), and HashRouter-safe section navigation.

### Day 2 — Phase 02: Design System, Theme, Navigation, Footer & Hero (Completed)
- Defined CSS-first Light (default) and Dark semantic design tokens and Tailwind CSS v4 `@theme inline` utilities in `src/index.css` (including accessible `--accent-foreground` contrast tokens and self-hosted font preparation for Space Grotesk and Inter).
- Added pre-render theme initialization in `index.html` and implemented `ThemeContext` / `ThemeProvider` / `useTheme` with safe `localStorage` persistence and `color-scheme` syncing.
- Wrapped the application in `<MotionConfig reducedMotion="user">` for OS reduced-motion compliance.
- Created reusable accessible components (`Container`, `SectionHeading`, `ButtonLink`, `Badge`, `Card`, `ThemeToggle`, `SocialLinks`, `SkipLink`).
- Redesigned `Navbar` (sticky scroll state, `AK` monogram, active route/section tracking, accessible mobile drawer with Escape-key focus restoration) and `Footer` (monogram, bio, quick links, verified social links, Oxlint-safe copyright year, back-to-top button).
- Implemented `src/sections/HeroSection.jsx` with verified profile data, `AK` monogram portrait placeholder, CV unavailability guard, and restrained professional highlights strip.
- Updated `HomePage`, `ProjectsPage`, `ProjectDetailPage`, and `NotFoundPage` to use semantic theme tokens.

### Day 2 — Phase 02.1 & 02.2: Theme Refinements (Completed)
- Refined dark theme to a Midnight Navy & Champagne palette (`#111827` bg, `#202B38` surface, `#F5F2EB` warm ivory, `#C4CBD4` silver grey, `#D4B982` champagne gold, `#A8C5E5` muted blue, `#2A292E` warm charcoal portrait surface) while preserving Light theme unchanged.
- Hid unavailable CV download CTA until `resumeAvailable` is enabled and configured `devtools.embeddedVisibility: 'hidden'`.

### Day 3 — Phase 03: Profile, Skills, Experience & Education Sections (Completed)
- Implemented `src/sections/AboutSection.jsx` (editorial two-column bio + focus summary).
- Implemented `src/sections/SkillsSection.jsx` (categorized grid consuming `src/data/skills.js` with optional icons and descriptions).
- Implemented `src/sections/ExperienceSection.jsx` (timeline layout consuming `src/data/experience.js` with North Sails Sri Lanka internship details).
- Implemented `src/sections/EducationSection.jsx` (academic specification layout consuming `src/data/education.js` with SLIIT BSc (Hons) IT — Data Science, Second Class Honours Upper Division, WGPA 3.43, Graduation 2026).
- Integrated all four sections into `src/pages/HomePage.jsx` while preserving anchors for upcoming sections.


### Phase 04: Project Showcase & Case Studies (Completed)

#### Phase 04.1 — Project Data Configuration
- Established a centralized, JSDoc-documented project data schema in `src/data/projects.js`.
- Added 11 verified projects across eight technical categories.
- Configured six featured projects with unique slugs and display ordering.
- Added optional datasets, methodologies, architecture stages, metrics, publications, contributions, limitations, screenshots, and resource links.
- Preserved simulation assumptions and distinguished simulated business outcomes from actual commercial results.

#### Phase 04.2 — Featured Projects & Reusable Project Cards
- Implemented reusable project cards and project cover components.
- Implemented `FeaturedProjectsSection.jsx` and integrated it into the homepage.
- Added responsive project grids and navigation to individual case studies.
- Corrected navbar active-section tracking for featured projects.
- Removed visible project status badges.
- Preserved the approved Light and Midnight Navy & Champagne themes.

#### Phase 04.3 — All Projects, Search & Filtering
- Implemented the dedicated `/projects` route.
- Added case-insensitive project search across project content and technologies.
- Added category filtering, result counts, clear-filter functionality, and empty states.
- Supported combined search and category filtering.

#### Phase 04.4 — Detailed Project Case Studies
- Implemented a reusable dynamic project detail page for all 11 projects.
- Added conditional case study sections, project metrics, architecture flows, research publication information, technology stacks, and individual contributions.
- Implemented reusable `ProjectCaseStudySection`, `ProjectMetrics`, `ProjectArchitecture`, `ProjectResources`, and `ProjectGallery` components.
- Added related project recommendations based on shared categories and technologies.
- Added missing-image fallbacks, resource visibility controls, unknown-project handling, and scroll reset on project navigation.
- Preserved a single main accessibility landmark through `MainLayout`.

#### Phase 04.5 — Validation & Documentation
- Validated all 11 projects and six featured projects.
- Verified unique slugs, unique display order, required fields, and category consistency.
- Prepared individual project asset directories.
- Validated HTTPS formatting for enabled external resources.
- Completed 24 manual browser verification checks.
- Verified responsive layouts, theme consistency, project navigation, search, filtering, and missing-content handling.
- Passed Oxlint validation across 50 source files with zero errors and zero warnings.
- Successfully generated the production build.
- Prepared maintenance instructions for future project updates.

**Outstanding content assets:**
- Actual project cover images.
- Project screenshots and visualizations.
- Optional detailed architecture diagrams.
- Additional verified repository and demonstration links.

These assets can be added later without modifying the project page architecture.


### Phase 05: Research, Publications & Volunteering (Completed)

#### Phase 05.1 — Content & Data Configuration
- Extended the centralized publication and volunteering data schemas.
- Added IEEE ICHORA 2026 research publication details, DOI, research keywords, and supervisor information.
- Distinguished individual reinforcement learning contributions from collaborative research contributions.
- Added AIESEC Global Classroom international volunteering experience in Hyderabad, India.
- Configured optional research images and volunteering photograph galleries.

#### Phase 05.2 — Research & Publications Section
- Implemented `src/sections/ResearchSection.jsx`.
- Added publication metadata, research summary, individual contribution, research areas, and supervisor information.
- Added external publication navigation and internal research case study navigation.
- Implemented optional research image rendering with missing-image handling.

#### Phase 05.3 — Volunteering & International Experience
- Implemented `src/sections/VolunteeringSection.jsx`.
- Added volunteering program details, placement institution, location, dates, and duration.
- Added contribution areas, educational focus areas, professional skills, and personal development reflection.
- Implemented optional photograph gallery with full-size image navigation and missing-image handling.

#### Phase 05.4 — Integration & Validation
- Integrated Research and Volunteering sections into `HomePage.jsx`.
- Removed corresponding upcoming-section placeholders.
- Preserved existing HashRouter-safe navigation and semantic theme tokens.
- Completed all 20 manual browser verification checks.
- Passed Oxlint validation across 52 source files with zero errors and zero warnings.
- Successfully generated the production build in 990 ms.
- Implemented both sections without additional dependencies.

**Outstanding content assets:**
- Research publication or conference photographs.
- Volunteering cover photograph.
- Additional approved volunteering photographs.

- Implement a dedicated research and publications section.
- Present the IEEE research publication and individual research contribution.
- Implement a volunteering and international experience section.
- Present the AIESEC Global Classroom volunteering experience.
- Integrate both sections into the homepage.


### Phase 06: Certifications & Achievements (Completed)

#### Phase 06.1 — Content & Data Configuration
- Extended the centralized certification and achievement data schemas.
- Added nine credentials from DataExpert.io, SLIIT, and the University of Moratuwa.
- Configured six DataExpert.io digital credential links and the University of Moratuwa verification link.
- Added three original PDF certificates.
- Added Dean's List recognition, Second Class Honours (Upper Division), and IEEE research publication achievements.

#### Phase 06.2 — Certifications Section
- Implemented `src/sections/CertificationsSection.jsx`.
- Added responsive certification cards with issuer details, categories, issue dates, credential IDs, and technical skills.
- Implemented certificate viewing and external credential verification.
- Added dynamic credential and institution counts.
- Implemented expandable certification display with six initially visible credentials.
- Added optional institution logos and certificate image previews with graceful fallbacks.

#### Phase 06.3 — Achievements Section
- Implemented `src/sections/AchievementsSection.jsx`.
- Added three academic and research recognition cards.
- Included Dean's List recognition documented in the official academic transcript.
- Added related education, publication, and project navigation.

#### Phase 06.4 — Integration & Validation
- Integrated both sections into `HomePage.jsx`.
- Removed corresponding upcoming-section placeholders.
- Preserved responsive layouts and Light/Dark theme compatibility.
- Completed all 22 manual browser verification checks.
- Implemented both sections without additional dependencies.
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

**Outstanding assets:**
- Optional institution logos.
- Optional certificate preview images.


## Phase 07 — Contact, Professional Photograph & CV

### Completed Implementations

- Configured professional email address.
- Integrated LinkedIn and GitHub profiles.
- Added professional profile photograph.
- Enabled downloadable PDF CV.
- Implemented responsive Contact section.
- Implemented direct email functionality.
- Implemented clipboard copying with feedback.
- Integrated contact information with centralized profile data.
- Refined contact card alignment.
- Removed remaining homepage placeholders.
- Preserved light and dark theme compatibility.
- Retained existing navigation and footer functionality.
- Excluded phone number and availability status from the interface.

### Validation

- Previous lint: 55 files, 0 errors, 0 warnings.
- Previous production build: Successful.
- Final configuration and browser validation pending.
- Additional dependencies: None.

### Phase 08 — Visual Refinement & Content Enhancement (Completed)
- Implemented build-time public image availability detection via `virtual:public-images` in `vite.config.js` and `isPublicImageAvailable()` in `src/utils/assetPath.js`.
- Created accessible `src/components/common/ImageViewer.jsx` modal (keyboard focus management, Escape support, scroll lock, aspect-ratio preservation, reduced-motion support, and Light/Dark theme compatibility) integrated across project galleries, architecture diagrams, research publication visuals, and volunteering photographs.
- Enhanced `src/data/education.js` and `src/sections/EducationSection.jsx` with Dharmapala Vidyalaya (2008–2022, G.C.E. A/L and O/L results) in reverse chronological order alongside SLIIT, plus optional institution logo paths.
- Enhanced `src/data/volunteering.js` and `src/sections/VolunteeringSection.jsx` with the dedicated Global Village — International Cultural Exchange subsection and separate configurable Classroom and Global Village photo galleries.
- Configured optional `architectureImagePath` across all 11 projects, `screenshots` for the 3 visual projects, `images/research/ichora-2026.webp`, and institution/certification logo paths (reusing `images/education/sliit.webp` for SLIIT credentials).
- Created `docs/ASSET_GUIDE.md` and updated `docs/MAINTENANCE.md` and `docs/PROJECT_PLAN.md`.

### Phase 08.10 — Modern Technology Medium Light Theme (Completed)
- Implemented the neutral Modern Technology Medium Light theme (`#D5D5D9` main bg, `#DEDEE2` alternate section bg & footer, `#E5E5E8` navbar, `#E9E9EC` card & portrait surface, `#B9BBC2` border, `#242630` primary text, `#454752` secondary text, `#DAD7ED` accent surface, `#047857` success).
- Separated alternating section backgrounds (`bg-section-alt`) from elevated card surfaces (`bg-surface` + `shadow-card` / `hover:shadow-card-hover`), eliminating card-to-section blending and large pure-white surfaces.
- Preserved the Midnight Navy & Champagne dark theme identically.

### Phase 09 — Performance, Accessibility, SEO & Production Readiness (Completed)
- Implemented route-based `React.lazy` + `Suspense` code splitting in `src/App.jsx` (`ProjectsPage`, `ProjectDetailPage`, `NotFoundPage`) and vendor chunking (`react-vendor`, `motion-vendor`) in `vite.config.js`, reducing the entry JS chunk from `527.90 kB` to `142.37 kB` (`35.74 kB` gzip) with zero chunk warnings.
- Prioritized above-the-fold hero portrait (`fetchPriority="high"`, `decoding="async"`) and verified `virtual:public-images` add/remove behavior.
- Configured homepage SEO, Open Graph, Twitter/X Card, JSON-LD structured data (`WebSite`, `ProfilePage`, `Person`), dynamic route document titles (`useDocumentMetadata`), and original `AK` SVG favicon (`public/favicon.svg`).
- Added `ariaExpanded` / `ariaControls` disclosure attributes to `CertificationsSection` via `ButtonLink` and enforced `rel="noopener noreferrer"` on `target="_blank"` links.
- Validated `npm audit` (`0` vulnerabilities), `npm run lint`, `npm run build`, and `git diff --check`; created `docs/PRODUCTION_READINESS_REPORT.md`.

### Phase 09.16 & 09.17 — Final CLS Optimization, SEO Correction & Validation (Completed)
- Diagnosed and resolved excessive Cumulative Layout Shift (`0.550` on Projects Mobile, `0.552` on Case Study Mobile) caused by the `min-h-48` `RouteFallback` in `src/App.jsx` pushing the `Footer` down when lazy routes mounted.
- Replaced `RouteFallback` with a `min-h-screen` layout-stable skeleton preserving `Container` widths, `role="status"` / `aria-live="polite"` accessibility, and both Light/Dark themes.
- Added `aspect-video` to `DetailCover` `<img>` in `src/pages/ProjectDetailPage.jsx` to reserve image dimensions before decode.
- Verified `public/robots.txt` and `dist/robots.txt` contain valid plain-text directives (`User-agent: *`, `Allow: /`).
- Completed manual Lighthouse validation across all six desktop and mobile audits: Performance `96`–`100` (avg `98.17`), Accessibility `95`–`96`, Best Practices `100`, SEO `100`, and Mobile CLS `0.000`. Phase 09 implementation and Lighthouse validation are complete; ready for Phase 10.

### Phase 10: GitHub Pages Deployment (Planned)
- Configure automated GitHub Actions deployment.
- Publish the production portfolio using GitHub Pages.
- Validate the live website and direct project links.
- Complete final deployment and maintenance documentation.
