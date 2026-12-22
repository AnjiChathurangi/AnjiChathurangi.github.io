/**
 * @typedef {Object} SocialLink
 * @property {string} id - Supported icon identifier (e.g. "github", "linkedin", "email").
 * @property {string} label - Accessible link label.
 * @property {string} url - Valid external `https://` URL (or `mailto:` for email). Leave empty if unavailable.
 */

/**
 * @typedef {Object} HeroHighlight
 * @property {string} id - Unique identifier.
 * @property {string} title - Primary highlight label (e.g. "BSc (Hons)").
 * @property {string} detail - Concise supporting label (e.g. "Data Science").
 */

/**
 * @typedef {Object} AboutHighlight
 * @property {string} id - Unique identifier.
 * @property {string} label - Short category label.
 * @property {string} value - Concise factual detail.
 */

/**
 * @typedef {Object} ProfileData
 * @property {string} fullName - Owner's full display name.
 * @property {string} eyebrow - Subtle introductory label above the hero heading.
 * @property {string} headline - Professional branding statement (not a current employment title).
 * @property {string} heroIntro - Short introductory statement rendered in the hero section.
 * @property {string[]} targetRoles - Professional focus areas.
 * @property {string} location - Country or city label.
 * @property {string} summary - Concise single-paragraph summary.
 * @property {string} aboutEyebrow - Introductory label for the About section.
 * @property {string} aboutTitle - Heading for the About section.
 * @property {string[]} aboutParagraphs - Editorial paragraphs displayed in the About section.
 * @property {AboutHighlight[]} aboutHighlights - Concise factual highlights shown alongside the About bio.
 * @property {string} email - Contact email address (empty if not yet published).
 * @property {string} avatarPath - Relative path under `public/` (resolved via `resolvePublicAsset`).
 * @property {boolean} avatarAvailable - Set to `true` once `public/images/profile/profile.webp` is added.
 * @property {string} avatarAlt - Accessible alt text for the profile photograph.
 * @property {string} resumePath - Relative CV path under `public/` (resolved via `resolvePublicAsset`).
 * @property {boolean} resumeAvailable - Set to `true` once `public/resume/Anjana_Kuruppuarachchi_CV.pdf` is added.
 * @property {HeroHighlight[]} heroHighlights - Restrained highlight strip displayed below the hero.
 * @property {SocialLink[]} socialLinks - Verified external profile links.
 */

/** @type {ProfileData} */
export const profile = {
  fullName: 'Anjana Kuruppuarachchi',
  eyebrow: 'Data Science & AI Portfolio',
  headline: 'Data Science & AI Professional',
  heroIntro:
    'Transforming complex data into meaningful insights, intelligent systems and practical business solutions.',
  targetRoles: [
    'Data Science',
    'Data Analytics',
    'Machine Learning',
    'Artificial Intelligence',
    'Business Intelligence',
    'Data Engineering',
  ],
  location: 'Sri Lanka',
  summary:
    'Anjana Kuruppuarachchi is an Information Technology graduate specializing in Data Science, with experience in data analytics, business intelligence, applied machine learning and AI research.',
  aboutEyebrow: 'Profile',
  aboutTitle: 'About Me',
  aboutParagraphs: [
    'Anjana Kuruppuarachchi is an Information Technology graduate specializing in Data Science, with experience in data analytics, business intelligence, applied machine learning and AI research.',
    'Her background includes manufacturing analytics, dashboard development, operational data analysis and developing data-driven solutions through academic and personal projects.',
    'Her professional interests span Data Science, Data Analytics, Machine Learning, Business Intelligence and Data Engineering—focusing on turning raw operational and research data into clear, actionable systems.',
  ],
  aboutHighlights: [
    {
      id: 'degree',
      label: 'Academic Specialization',
      value: 'BSc (Hons) IT — Data Science',
    },
    {
      id: 'research',
      label: 'Research Output',
      value: 'IEEE Research Publication',
    },
    {
      id: 'focus',
      label: 'Applied Experience',
      value: 'Manufacturing Analytics & BI',
    },
    {
      id: 'base',
      label: 'Based In',
      value: 'Sri Lanka',
    },
  ],
  email: 'anjana.chathurangi1027@gmail.com',
  avatarPath: 'images/profile/profile.webp',
  avatarAvailable: true,
  avatarAlt: 'Portrait of Anjana Kuruppuarachchi',
  resumePath: 'resume/Anjana_Kuruppuarachchi_CV.pdf',
  resumeAvailable: true,
  heroHighlights: [
    {
      id: 'degree',
      title: 'BSc (Hons)',
      detail: 'Data Science',
    },
    {
      id: 'research',
      title: 'IEEE',
      detail: 'Research Publication',
    },
    {
      id: 'solutions',
      title: 'AI & ML',
      detail: 'End-to-End Solutions',
    },
  ],
  socialLinks: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/anjana-kuruppuarachchi',
    },
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/AnjiChathurangi',
    },
  ],
}
