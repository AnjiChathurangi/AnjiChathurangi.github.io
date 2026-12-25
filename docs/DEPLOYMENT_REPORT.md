# Production Deployment Report

## 1. Project Information

- Project: Anjana Kuruppuarachchi — Professional Portfolio
- Production URL: https://anjichathurangi.github.io/
- Repository: https://github.com/AnjiChathurangi/AnjiChathurangi.github.io
- Hosting Platform: GitHub Pages
- Deployment Method: GitHub Actions
- Production Branch: main
- Initial Production Commit: dffe5fa
- Deployment Date: December 25, 2026
- Hosting Cost: LKR 0

## 2. Technology Stack

- React
- Vite
- Tailwind CSS
- Motion
- Lucide React
- React Router
- JavaScript
- Node.js
- npm
- Git
- GitHub
- GitHub Actions
- GitHub Pages
- Google Search Console
- Oxlint

## 3. Deployment Architecture

The portfolio is implemented as a static, component-based React application. Vite generates the production build, which is deployed to GitHub Pages through an automated GitHub Actions workflow.

The deployment pipeline performs:

1. Repository checkout.
2. Node.js environment configuration.
3. Dependency installation using npm ci.
4. Automated lint validation.
5. Production build generation.
6. GitHub Pages configuration.
7. Production artifact upload.
8. Website deployment.

The deployment workflow is triggered automatically when changes are pushed to the main branch. Manual workflow execution is also supported.

## 4. Production Functional Validation

| Validation Category | Passed | Total |
|---|---:|---:|
| General functionality | 6 | 6 |
| Projects and research | 6 | 6 |
| Professional assets and contact | 6 | 6 |
| Technical validation | 5 | 5 |
| Total | 23 | 23 |

All production functional acceptance checks passed during manual testing.

## 5. Production Lighthouse Results

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---:|---:|---:|---:|
| Homepage — Desktop | 100 | 96 | 100 | 100 |
| Homepage — Mobile | 93 | 96 | 100 | 100 |
| Projects — Desktop | 100 | 95 | 100 | 100 |
| Projects — Mobile | 99 | 95 | 100 | 100 |
| Case Study — Desktop | 100 | 96 | 100 | 100 |
| Case Study — Mobile | 99 | 96 | 100 | 100 |
| Average | 98.50 | 95.67 | 100 | 100 |

All 24 Lighthouse acceptance criteria passed.

## 6. Performance Improvements

| Metric | Initial | Optimized Local | Live Production |
|---|---:|---:|---:|
| Average Performance | 83.83 | 98.17 | 98.50 |
| Average Accessibility | 95.67 | 95.67 | 95.67 |
| Average Best Practices | 100 | 100 | 100 |
| Average SEO | 92 | 100 | 100 |

Average Lighthouse performance improved by 14.67 points compared with initial testing.

## 7. Search Engine Optimization

- Page title and description metadata implemented.
- Canonical homepage URL configured.
- Open Graph metadata implemented.
- Twitter metadata implemented.
- JSON-LD structured data implemented.
- robots.txt deployed and validated.
- Google Search Console ownership verified.
- Homepage indexing requested.

Independent production HTML metadata inspection remains to be confirmed. Google indexing is pending and is not guaranteed.

## 8. Privacy and Security

The portfolio owner approved the public deployment privacy review, including the professional photograph, downloadable CV, certificates and sensitive-file review.

Future photographs and documents must be reviewed before publication.

## 9. Automatic Deployment Validation

A second production deployment was performed by adding the Google Search Console verification HTML file.

All six automatic deployment and ownership verification checks passed.

## 10. Known Limitations

- The application uses static hosting without a backend.
- Hash-based project routes have limited independent search engine indexing.
- Lighthouse results may vary depending on network conditions and device performance.
- Lighthouse accessibility scores do not establish full WCAG compliance.
- Additional project images, architecture diagrams and volunteering photographs may be added later.
- Google indexing and search rankings are not guaranteed.

## 11. Final Acceptance

- Production deployment: Passed
- Functional acceptance: 23/23
- Lighthouse acceptance: 24/24
- Automatic deployment verification: 6/6
- Google Search Console ownership: Verified
- Homepage indexing: Requested
- Production HTML metadata inspection: Pending confirmation

The portfolio is operational and ready for professional use, with ongoing content maintenance and search indexing monitoring.