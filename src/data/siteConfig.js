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
    'Personal portfolio of Anjana Chathurangi Kuruppuarachchi, a Data Science graduate showcasing technical projects, industry experience, academic research and professional development.',

  footerDescription:
    'Data Science graduate with interests in analytics, artificial intelligence, data engineering and technology-driven business solutions.',

  copyrightOwner: 'Anjana Chathurangi Kuruppuarachchi',

  navItems: [
    {
      id: 'home',
      label: 'Home',
      type: 'route',
      to: '/',
    },
    {
      id: 'about',
      label: 'About',
      type: 'section',
      sectionId: 'about',
    },
    {
      id: 'skills',
      label: 'Skills',
      type: 'section',
      sectionId: 'skills',
    },
    {
      id: 'experience',
      label: 'Experience',
      type: 'section',
      sectionId: 'experience',
    },
    {
      id: 'projects',
      label: 'Projects',
      type: 'route',
      to: '/projects',
    },
    {
      id: 'research',
      label: 'Research',
      type: 'section',
      sectionId: 'research',
    },
    {
      id: 'contact',
      label: 'Contact',
      type: 'section',
      sectionId: 'contact',
    },
  ],

  homeSections: [
    { label: 'Home', sectionId: 'hero' },
    { label: 'Professional Profile', sectionId: 'about' },
    { label: 'Technical Skills', sectionId: 'skills' },
    { label: 'Industry Experience', sectionId: 'experience' },
    { label: 'Academic Background', sectionId: 'education' },
    { label: 'Selected Projects', sectionId: 'featured-projects' },
    { label: 'Research & Publications', sectionId: 'research' },
    { label: 'Certifications', sectionId: 'certifications' },
    { label: 'Academic Achievements', sectionId: 'achievements' },
    { label: 'International Experience', sectionId: 'volunteering' },
    { label: 'Contact', sectionId: 'contact' },
  ],
}

