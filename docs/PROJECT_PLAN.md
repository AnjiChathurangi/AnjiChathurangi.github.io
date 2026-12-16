# Portfolio Project Plan

## Overview

This repository implements a static, zero-cost personal portfolio website for a Data Science graduate targeting roles in Data Science, Data Analytics, Machine Learning, Data Engineering, Business Intelligence, and AI.

- **Stack:** React 19, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), React Router DOM v7 (`HashRouter`), Lucide React, Motion, Oxlint
- **Hosting Model:** Static build compatible with GitHub Pages (`base: './'` + `HashRouter`, zero paid APIs, backends, or databases)
- **Architecture:** Hybrid single-page homepage with dedicated project listing (`/projects`) and project detail (`/projects/:slug`) routes

---

## Four-Day Development Roadmap

### Day 1 — Phase 01: Project Foundation (Current Phase)
- Configure Tailwind CSS v4 via `@tailwindcss/vite` while preserving React and Vite DevTools plugins.
- Configure `base: './'` and `HashRouter` for GitHub Pages compatibility.
- Remove Vite starter template assets and boilerplate CSS/JSX.
- Establish scalable directory structure (`src/data/`, `src/components/`, `src/sections/`, `src/pages/`, `src/hooks/`, `src/utils/`, `public/images/`, `public/resume/`, `docs/`).
- Create centralized JSDoc-documented data modules with neutral placeholders and empty arrays.
- Implement minimal layout shell, routes (`/`, `/projects`, `/projects/:slug`, `*`), and HashRouter-safe section navigation.
- Validate lint, production build, routing, and Tailwind CSS compilation.

### Day 2 — Visual Design System & Homepage Sections
- Define design tokens (typography, color palette, spacing, light/dark surface support if desired) in `src/index.css` via `@theme`.
- Build reusable UI components in `src/components/common/`.
- Implement modular homepage sections under `src/sections/`:
  - Hero
  - About Me
  - Technical Skills
  - Professional Experience
  - Education
  - Featured Projects
  - Research and Publications
  - Certifications
  - Volunteering
  - Achievements
  - Contact & Downloadable CV

### Day 3 — Content Integration, Project Pages & Motion
- Populate verified personal data in `src/data/` and local media assets under `public/images/` and `public/resume/`.
- Build full `ProjectsPage` filtering/browsing and `ProjectDetailPage` presentation.
- Add subtle, accessible Motion transitions while respecting reduced-motion preferences.

### Day 4 — QA, Accessibility, Performance & Deployment Readiness
- Audit responsive breakpoints, keyboard navigation, semantic landmarks, contrast, and metadata.
- Expand `docs/MAINTENANCE.md` with final content and deployment instructions.
- Verify production build (`npm run build` / `npm run preview`) and deploy static output to GitHub Pages.
