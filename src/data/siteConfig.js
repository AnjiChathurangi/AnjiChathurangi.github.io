/**
 * @typedef {Object} NavItem
 * @property {string} id - Unique navigation item identifier.
 * @property {string} label - Display label shown in navigation.
 * @property {'route' | 'section'} type - Route navigation or HashRouter-safe homepage section scroll.
 * @property {string} [to] - React Router path when `type === 'route'`.
 * @property {string} [sectionId] - Homepage section element ID when `type === 'section'`.
 */

/**
 * @typedef {Object} HomeSectionItem
 * @property {string} label - Display label for homepage section anchors.
 * @property {string} sectionId - DOM element ID on the homepage (never written to URL hash).
 */

/**
 * @typedef {Object} SiteConfig
 * @property {string} monogram - Short typographic brand monogram (e.g. "AK").
 * @property {string} title - Brand/browser title.
 * @property {string} description - Default meta description.
 * @property {string} footerDescription - Concise professional description shown in the footer.
 * @property {string} copyrightOwner - Name displayed in copyright notice.
 * @property {NavItem[]} navItems - Primary navigation items for desktop and mobile menus.
 * @property {HomeSectionItem[]} homeSections - Planned homepage section targets.
 */

/** @type {SiteConfig} */
export const siteConfig = {
  monogram: 'AK',
  title: 'Anjana Kuruppuarachchi',
  description:
    'Portfolio of Anjana Kuruppuarachchi — Data Science & AI Professional focusing on Data Science, Analytics, Machine Learning, AI, Business Intelligence, and Data Engineering.',
  footerDescription:
    'Data Science & AI Professional transforming complex data into meaningful insights and practical systems.',
  copyrightOwner: 'Anjana Kuruppuarachchi',
  navItems: [
    { id: 'home', label: 'Home', type: 'route', to: '/' },
    { id: 'about', label: 'About', type: 'section', sectionId: 'about' },
    { id: 'skills', label: 'Skills', type: 'section', sectionId: 'skills' },
    { id: 'experience', label: 'Experience', type: 'section', sectionId: 'experience' },
    { id: 'projects', label: 'Projects', type: 'route', to: '/projects' },
    { id: 'research', label: 'Research', type: 'section', sectionId: 'research' },
    { id: 'contact', label: 'Contact', type: 'section', sectionId: 'contact' },
  ],
  homeSections: [
    { label: 'Hero', sectionId: 'hero' },
    { label: 'About', sectionId: 'about' },
    { label: 'Skills', sectionId: 'skills' },
    { label: 'Experience', sectionId: 'experience' },
    { label: 'Education', sectionId: 'education' },
    { label: 'Featured Projects', sectionId: 'featured-projects' },
    { label: 'Research & Publications', sectionId: 'research' },
    { label: 'Certifications', sectionId: 'certifications' },
    { label: 'Volunteering', sectionId: 'volunteering' },
    { label: 'Achievements', sectionId: 'achievements' },
    { label: 'Contact', sectionId: 'contact' },
  ],
}
