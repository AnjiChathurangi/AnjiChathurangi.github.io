# Portfolio Visual Asset Guide

This guide documents all supported image paths, dimensions, automatic availability detection, privacy considerations, and workflows for adding or replacing visual assets in `d:\Portfolio`.

---

## 1. Automatic Image Availability Mechanism

Images under `public/images/` are detected automatically at dev-server startup/refresh and production build time via the `portfolio-public-images` Vite plugin in `vite.config.js` (`virtual:public-images`) and `isPublicImageAvailable()` in `src/utils/assetPath.js`:

- **No manual flag edits required for `public/images/`:** Placing an image at its configured path makes it appear automatically after a dev server refresh/restart or production `npm run build`.
- **Zero 404 requests for unsupplied images:** Paths not present in `public/images/` are skipped before rendering an `<img>` tag, and existing `onError` handlers remain active as a runtime fallback.
- **GitHub Pages compatibility:** All paths are stored relative to `public/` (no leading `/`) and resolved through `resolvePublicAsset()`.

> **Note on PDFs (CV and Certificates):** Non-image PDFs under `public/resume/` and `public/certificates/` are not part of `virtual:public-images`. `profile.resumeAvailable` in `src/data/profile.js` controls the CV button, and `certificatePath` entries in `src/data/certifications.js` point to existing PDFs.

---

## 2. Current Asset Status Summary

### Already Supplied
- `public/images/profile/profile.webp` — Profile portrait in Hero section
- `public/resume/Anjana_Kuruppuarachchi_CV.pdf` — Downloadable CV PDF
- `public/certificates/ai-ml-engineer-stage-1.pdf` — SLIIT AI/ML Engineer - Stage 1 certificate PDF
- `public/certificates/research-methodology.pdf` — SLIIT Research Methodology certificate PDF
- `public/certificates/python-for-beginners.pdf` — University of Moratuwa Python for Beginners certificate PDF

### Configured & Ready for Image Files (Not Yet Supplied)
All paths below are already wired in `src/data/` and will activate automatically when the corresponding image files are placed in `public/images/`.

---

## 3. Complete Image Path & Dimension Reference

### A. Profile & Social Sharing
| Path (under `public/`) | Purpose | Recommended Format & Size |
| :--- | :--- | :--- |
| `images/profile/profile.webp` | Hero portrait photograph (already supplied) | `.webp`, 4:5 portrait (`800 × 1000 px`), `< 200 KB` |
| `images/social/og-cover.webp` | Optional Open Graph / Twitter social preview image (not yet supplied) | `.webp`, `1200 × 630 px` (1.91:1), `< 300 KB` |

> Until `public/images/social/og-cover.webp` is supplied, `index.html` omits `og:image` and `twitter:image` (using `twitter:card="summary"`). Once added, add `<meta property="og:image" content="https://anjichathurangi.github.io/images/social/og-cover.webp" />`, `<meta name="twitter:image" content="https://anjichathurangi.github.io/images/social/og-cover.webp" />`, and switch `twitter:card` to `summary_large_image`.

### B. Education & Experience Logos
| Path (under `public/`) | Purpose | Recommended Format & Size |
| :--- | :--- | :--- |
| `images/education/sliit.webp` | SLIIT logo (shared by Education & SLIIT Certificates) | `.webp` (or transparent PNG converted to WebP), square `256 × 256 px` |
| `images/education/dharmapala-vidyalaya.webp` | Dharmapala Vidyalaya, Pannipitiya logo | `.webp`, square `256 × 256 px` |
| `images/experience/north-sails.webp` | North Sails Sri Lanka logo | `.webp`, square `256 × 256 px` |

> Institution logos render with `object-contain` on a clean white badge (`bg-white`) so dark or transparent logos stay legible in both Light and Dark themes.

### C. Certification Logos
| Path (under `public/`) | Purpose | Recommended Format & Size |
| :--- | :--- | :--- |
| `images/education/sliit.webp` | Reused for SLIIT-issued certificates | Shared with Education above |
| `images/certificates/logos/dataexpert.webp` | DataExpert.io issuer logo | `.webp`, square `256 × 256 px` |
| `images/certificates/logos/uom.webp` | University of Moratuwa issuer logo | `.webp`, square `256 × 256 px` |

### D. Research Publication
| Path (under `public/`) | Purpose | Recommended Format & Size |
| :--- | :--- | :--- |
| `images/research/ichora-2026.webp` | IEEE ICHORA 2026 figure / system visual (enlargeable) | `.webp`, 16:9 or 4:3 (`1280 × 720 px`+), `< 350 KB` |

### E. Volunteering (AIESEC Global Classroom & Global Village)
| Path (under `public/`) | Purpose | Recommended Format & Size |
| :--- | :--- | :--- |
| `images/volunteering/global-classroom-hyderabad/cover.webp` | Global Classroom overview photograph (enlargeable) | `.webp`, 16:9 (`1280 × 720 px`), `< 300 KB` |
| `images/volunteering/global-classroom-hyderabad/classroom/photo-01.webp` | Global Classroom gallery photo 1 | `.webp`, 16:9 (`1280 × 720 px`), `< 300 KB` |
| `images/volunteering/global-classroom-hyderabad/classroom/photo-02.webp` | Global Classroom gallery photo 2 | `.webp`, 16:9 (`1280 × 720 px`), `< 300 KB` |
| `images/volunteering/global-classroom-hyderabad/classroom/photo-03.webp` | Global Classroom gallery photo 3 | `.webp`, 16:9 (`1280 × 720 px`), `< 300 KB` |
| `images/volunteering/global-classroom-hyderabad/classroom/photo-04.webp` | Global Classroom gallery photo 4 | `.webp`, 16:9 (`1280 × 720 px`), `< 300 KB` |
| `images/volunteering/global-classroom-hyderabad/global-village/photo-01.webp` | Global Village cultural exchange photo 1 | `.webp`, 16:9 (`1280 × 720 px`), `< 300 KB` |
| `images/volunteering/global-classroom-hyderabad/global-village/photo-02.webp` | Global Village cultural exchange photo 2 | `.webp`, 16:9 (`1280 × 720 px`), `< 300 KB` |
| `images/volunteering/global-classroom-hyderabad/global-village/photo-03.webp` | Global Village cultural exchange photo 3 | `.webp`, 16:9 (`1280 × 720 px`), `< 300 KB` |
| `images/volunteering/global-classroom-hyderabad/global-village/photo-04.webp` | Global Village cultural exchange photo 4 | `.webp`, 16:9 (`1280 × 720 px`), `< 300 KB` |

### F. Project Visual Assets

#### 1. Architecture Diagrams (All 11 Projects)
Place a `.png` diagram at `public/images/projects/<project-slug>/architecture.png` (recommended `1400–2000 px` wide, readable text, transparent or light background; diagrams render inside `bg-white` and open full-size in `ImageViewer`):

- `images/projects/customer-retention-intelligence/architecture.png`
- `images/projects/expense-intelligence/architecture.png`
- `images/projects/adaptive-intelligent-tutoring/architecture.png`
- `images/projects/smart-micro-greenhouse/architecture.png`
- `images/projects/smart-greenhouse-visual-analytics/architecture.png`
- `images/projects/sales-data-warehouse-bi/architecture.png`
- `images/projects/product-recommendation-system/architecture.png`
- `images/projects/road-traffic-accident-severity/architecture.png`
- `images/projects/wedding-planning-system/architecture.png`
- `images/projects/stock-management-system/architecture.png`
- `images/projects/online-examination-system/architecture.png`

#### 2. Project Covers & Screenshots (3 Projects with Visual Screenshots)
For the remaining 8 projects, icon-based covers are retained automatically unless a `cover.webp` is added. For the 3 visual projects below, place `cover.webp` (`1280 × 720 px`, 16:9) and `screenshot-01.webp` through `screenshot-04.webp` (`1280 × 720 px`+, `< 350 KB`):

1. **Adaptive Intelligent Tutoring System (`adaptive-intelligent-tutoring`)**
   - `images/projects/adaptive-intelligent-tutoring/cover.webp`
   - `images/projects/adaptive-intelligent-tutoring/screenshots/screenshot-01.webp`
   - `images/projects/adaptive-intelligent-tutoring/screenshots/screenshot-02.webp`
   - `images/projects/adaptive-intelligent-tutoring/screenshots/screenshot-03.webp`
   - `images/projects/adaptive-intelligent-tutoring/screenshots/screenshot-04.webp`
2. **Smart Micro-Greenhouse Monitoring System (`smart-micro-greenhouse`)**
   - `images/projects/smart-micro-greenhouse/cover.webp`
   - `images/projects/smart-micro-greenhouse/screenshots/screenshot-01.webp`
   - `images/projects/smart-micro-greenhouse/screenshots/screenshot-02.webp`
   - `images/projects/smart-micro-greenhouse/screenshots/screenshot-03.webp`
   - `images/projects/smart-micro-greenhouse/screenshots/screenshot-04.webp`
3. **Smart Greenhouse Visual Analytics Dashboard (`smart-greenhouse-visual-analytics`)**
   - `images/projects/smart-greenhouse-visual-analytics/cover.webp`
   - `images/projects/smart-greenhouse-visual-analytics/screenshots/screenshot-01.webp`
   - `images/projects/smart-greenhouse-visual-analytics/screenshots/screenshot-02.webp`
   - `images/projects/smart-greenhouse-visual-analytics/screenshots/screenshot-03.webp`
   - `images/projects/smart-greenhouse-visual-analytics/screenshots/screenshot-04.webp`

---

## 4. Adding, Replacing & Expanding Galleries

1. **Replacing an existing image:** Overwrite the target file in `public/images/...` keeping the exact filename and extension.
2. **Adding more project screenshots:**
   - Place `screenshot-05.webp` (etc.) in `public/images/projects/<slug>/screenshots/`.
   - Add `{ imagePath: 'images/projects/<slug>/screenshots/screenshot-05.webp', alt: '...', title: '...' }` to the project's `screenshots` array in `src/data/projects.js`.
3. **Adding more volunteering photographs:**
   - Place `photo-05.webp` (etc.) in `classroom/` or `global-village/`.
   - Append `{ imagePath: '...', alt: '...' }` to `photos` or `globalVillage.photos` in `src/data/volunteering.js`.

---

## 5. Privacy & Publication Considerations

- **No confidential employer data:** Do not publish internal dashboards, proprietary metrics, or confidential documents from North Sails Sri Lanka.
- **No private personal documents:** Do not upload national IDs, full academic transcripts, or private contact numbers.
- **Volunteering & student privacy:** Only publish classroom or cultural exchange photographs where sharing is appropriate and respects student/participant privacy; avoid identifiable close-ups of minors without permission.
- **Strip EXIF metadata:** Remove GPS/camera metadata from photographs before converting to `.webp`.

---

## 6. Rebuilding After Adding Images

1. In development, refresh the browser or restart `npm run dev` so `virtual:public-images` picks up new files.
2. Before deploying, run:
   ```sh
   npm run lint
   npm run build
   ```
3. Preview the production output locally with `npm run preview` to verify all newly added images load cleanly.
