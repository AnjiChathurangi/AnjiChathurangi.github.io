/**
 * @typedef {Object} ExperienceItem
 * @property {string} id - Unique identifier.
 * @property {string} organization - Company or institution name.
 * @property {string} role - Job title or neutral role label.
 * @property {string} [employmentType] - Employment classification (e.g. "Internship", "Full-time").
 * @property {string} [location] - City, country, or remote designation.
 * @property {string} [startDate] - Start date string (e.g. "January 2025").
 * @property {string} [endDate] - End date string, or leave empty if unspecified.
 * @property {string} [summary] - Optional concise overview paragraph.
 * @property {string[]} [responsibilities] - Key operational or technical responsibilities.
 * @property {string[]} [contributions] - Optional notable deliverables or project outcomes.
 * @property {string[]} [technologies] - Technologies, tools, or methods applied.
 * @property {string} [logoPath] - Optional relative path under `public/` (resolved via `resolvePublicAsset`).
 * @property {string} [logoAlt] - Accessible alt text for the organization logo.
 * @property {string} [url] - Optional organization or reference `https://` URL.
 */

/** @type {ExperienceItem[]} */
export const experience = [
  {
    id: 'north-sails-internship',
    organization: 'North Sails Sri Lanka',
    role: 'Intern',
    employmentType: 'Internship',
    location: 'Biyagama, Sri Lanka',
    startDate: 'January 2025',
    endDate: '',
    summary: '',
    responsibilities: [
      'Developed Power BI dashboards for manufacturing and operational data.',
      'Analyzed electricity consumption across different usage periods.',
      'Examined production hours and energy usage efficiency.',
      'Worked with equipment downtime and CMMS work order data.',
      'Explored anomaly detection and water consumption forecasting.',
      'Analyzed Overall Equipment Effectiveness for manufacturing equipment.',
      'Supported operational reporting using Excel and analytical tools.',
    ],
    contributions: [],
    technologies: ['Power BI', 'Excel'],
    logoPath: 'images/experience/north-sails.webp',
    logoAlt: 'North Sails Sri Lanka logo',
    url: '',
  },
]
