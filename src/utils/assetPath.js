import { availablePublicImages } from 'virtual:public-images'

/**
 * Normalizes a relative asset path under `public/` to forward-slash format without leading slashes.
 *
 * @param {string} relativePath
 * @returns {string}
 */
export function normalizePublicPath(relativePath) {
  if (typeof relativePath !== 'string') {
    return ''
  }

  return relativePath.trim().replace(/^\.?\//, '').replace(/^\/+/, '')
}

/**
 * Checks whether an image path under `public/images/` was detected at build/dev-server time.
 * Prevents unnecessary 404 requests for unsupplied optional images.
 *
 * @param {string} relativePath - Path relative to `public/` (e.g. "images/profile/profile.webp").
 * @returns {boolean}
 */
export function isPublicImageAvailable(relativePath) {
  const normalized = normalizePublicPath(relativePath)
  if (!normalized) {
    return false
  }

  return availablePublicImages.has(normalized)
}

/**
 * Resolves a path inside `public/` against Vite's configured `BASE_URL`
 * so assets load reliably across root and subpath GitHub Pages deployments.
 *
 * @param {string} relativePath - Path relative to `public/` (e.g. "images/profile/avatar.webp").
 * @returns {string} Base-aware URL string, or empty string when `relativePath` is empty.
 */
export function resolvePublicAsset(relativePath) {
  const normalizedPath = normalizePublicPath(relativePath)
  if (!normalizedPath) {
    return ''
  }

  const normalizedBase = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`

  return `${normalizedBase}${normalizedPath}`
}
