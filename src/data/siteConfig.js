/**
 * @typedef {Object} NavRouteItem
 * @property {string} label - Display label shown in navigation.
 * @property {string} to - React Router path (e.g. "/", "/projects").
 */

/**
 * @typedef {Object} HomeSectionItem
 * @property {string} label - Display label for homepage section navigation.
 * @property {string} sectionId - DOM element ID on the homepage (used via router state, never URL hash).
 */

/**
 * @typedef {Object} SiteConfig
 * @property {string} title - Browser tab / site brand title placeholder.
 * @property {string} description - Default meta description.
 * @property {string} copyrightOwner - Neutral footer owner placeholder.
 * @property {NavRouteItem[]} primaryNav - Top-level route navigation links.
 * @property {HomeSectionItem[]} homeSections - Planned homepage section targets.
 */

/** @type {SiteConfig} */
export const siteConfig = {
  title: 'Portfolio',
  description: 'Portfolio foundation for Data Science and Analytics.',
  copyrightOwner: 'Portfolio Owner',
  primaryNav: [
    { label: 'Home', to: '/' },
    { label: 'Projects', to: '/projects' },
  ],
  homeSections: [
    { label: 'Hero', sectionId: 'hero' },
    { label: 'About', sectionId: 'about' },
    { label: 'Skills', sectionId: 'skills' },
    { label: 'Experience', sectionId: 'experience' },
    { label: 'Education', sectionId: 'education' },
    { label: 'Featured Projects', sectionId: 'featured-projects' },
    { label: 'Publications', sectionId: 'publications' },
    { label: 'Certifications', sectionId: 'certifications' },
    { label: 'Volunteering', sectionId: 'volunteering' },
    { label: 'Achievements', sectionId: 'achievements' },
    { label: 'Contact', sectionId: 'contact' },
  ],
}
