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
 * @property {boolean} avatarAvailable - Set to `true` once `public/images/profile/profile-professional.webp` is added.
 * @property {string} avatarAlt - Accessible alt text for the profile photograph.
 * @property {string} resumePath - Relative CV path under `public/` (resolved via `resolvePublicAsset`).
 * @property {boolean} resumeAvailable - Set to `true` once `public/resume/Anjana_Kuruppuarachchi_CV.pdf` is added.
 * @property {HeroHighlight[]} heroHighlights - Restrained highlight strip displayed below the hero.
 * @property {SocialLink[]} socialLinks - Verified external profile links.
 */

/** @type {ProfileData} */
export const profile = {
  fullName: 'Anjana Chathurangi Kuruppuarachchi',
  eyebrow: 'Personal Portfolio',
  headline: 'Data Science Graduate',

  heroIntro:
    'Turning data into meaningful insights, developing intelligent solutions and supporting informed business decisions through technology.',

  targetRoles: [
    'Data Science',
    'Data Analytics',
    'Machine Learning',
    'Artificial Intelligence',
    'Business Intelligence',
    'Data Engineering',
    'Business Analytics',
  ],

  location: 'Sri Lanka',

  summary:
    'An Information Technology graduate specializing in Data Science, with practical experience in manufacturing analytics, business intelligence, applied machine learning, data engineering and AI research.',

  aboutEyebrow: 'About Me',
  aboutTitle: 'Professional Profile',

  aboutParagraphs: [
    'I am an Information Technology graduate specializing in Data Science from the Sri Lanka Institute of Information Technology (SLIIT), where I graduated with Second Class Honours (Upper Division).',

    'My industry experience in manufacturing analytics has provided practical exposure to operational data analysis, performance monitoring, dashboard development and data-driven decision-making.',

    'Through academic research and independent projects, I have developed solutions in predictive analytics, machine learning, customer retention, supply chain intelligence, marketing analytics, data engineering and business intelligence.',

    'I am particularly interested in bridging the gap between technical solutions and business needs by transforming complex data into reliable insights, scalable analytical systems and practical recommendations. I am committed to continuous learning and developing solutions that address real-world challenges.',
  ],

  aboutHighlights: [
    {
      id: 'degree',
      label: 'Academic Qualification',
      value: 'BSc (Hons) IT - Data Science',
    },
    {
      id: 'research',
      label: 'Research Publication',
      value: 'IEEE Conference Publication',
    },
    {
      id: 'focus',
      label: 'Industry Experience',
      value: 'Manufacturing Analytics & BI',
    },
    {
      id: 'base',
      label: 'Location',
      value: 'Sri Lanka',
    },
  ],

  email: 'anjana.chathurangi1027@gmail.com',

  avatarPath: 'images/profile/profile-professional.webp',
  avatarAvailable: true,
  avatarAlt: 'Professional portrait of Anjana Chathurangi Kuruppuarachchi',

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
      title: 'Applied Analytics',
      detail: 'Business & Technical Solutions',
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