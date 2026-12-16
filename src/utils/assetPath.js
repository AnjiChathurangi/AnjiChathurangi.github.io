/**
 * Resolves a path inside `public/` against Vite's configured `BASE_URL`
 * so assets load reliably across root and subpath GitHub Pages deployments.
 *
 * @param {string} relativePath - Path relative to `public/` (e.g. "images/profile/avatar.webp").
 * @returns {string} Base-aware URL string, or empty string when `relativePath` is empty.
 */
export function resolvePublicAsset(relativePath) {
  if (!relativePath) {
    return ''
  }

  const normalizedBase = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`
  const normalizedPath = relativePath.replace(/^\/+/, '')

  return `${normalizedBase}${normalizedPath}`
}
