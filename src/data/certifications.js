/**
 * @typedef {Object} CertificationItem
 * @property {string} id - Unique identifier.
 * @property {string} title - Certification or course title.
 * @property {string} issuer - Issuing organization.
 * @property {string} issueDate - Date earned.
 * @property {string} expiryDate - Optional expiration date.
 * @property {string} credentialId - Optional credential ID.
 * @property {string} credentialUrl - Optional verification URL.
 * @property {string} imagePath - Relative path under `public/` (e.g. "images/certificates/cert.webp").
 */

/** @type {CertificationItem[]} */
export const certifications = []
