/**
 * @typedef {Object} ProjectItem
 * @property {string} slug - URL-safe unique identifier used in `/projects/:slug`.
 * @property {string} title - Project title.
 * @property {string} summary - Short one- or two-sentence overview for cards.
 * @property {string} description - Detailed project description for the detail view.
 * @property {string} category - Domain category (e.g. "Machine Learning", "Data Engineering").
 * @property {string} status - Project state (e.g. "Completed", "In Progress").
 * @property {string} date - Display timeframe or completion date.
 * @property {boolean} featured - Whether to highlight on the homepage.
 * @property {string[]} tags - Tools, frameworks, and methods used.
 * @property {string[]} highlights - Key outcomes or measurable takeaways.
 * @property {string} imagePath - Relative path under `public/` (e.g. "images/projects/example.webp").
 * @property {string} repoUrl - Source repository URL, if public.
 * @property {string} liveUrl - Live demo or notebook URL, if applicable.
 */

/** @type {ProjectItem[]} */
export const projects = []
