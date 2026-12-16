/**
 * @typedef {Object} SocialLink
 * @property {string} id - Unique identifier (e.g. "github", "linkedin").
 * @property {string} label - Accessible link label.
 * @property {string} url - External profile URL.
 */

/**
 * @typedef {Object} ProfileData
 * @property {string} fullName - Owner's display name.
 * @property {string} headline - Target role or professional headline.
 * @property {string[]} targetRoles - Roles targeted by the portfolio.
 * @property {string} location - City / country or availability label.
 * @property {string} summary - Short bio / About Me text.
 * @property {string} email - Contact email address.
 * @property {string} avatarPath - Relative path under `public/` (resolved via `resolvePublicAsset`).
 * @property {string} resumePath - Relative CV path under `public/` (e.g. "resume/cv.pdf").
 * @property {SocialLink[]} socialLinks - External links list.
 */

/** @type {ProfileData} */
export const profile = {
  fullName: '',
  headline: '',
  targetRoles: [],
  location: '',
  summary: '',
  email: '',
  avatarPath: '',
  resumePath: '',
  socialLinks: [],
}
