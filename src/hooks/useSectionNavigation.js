import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

/**
 * Scrolls to a DOM element ID on the homepage without modifying `window.location.hash`,
 * preventing conflicts with `HashRouter` route hashes.
 *
 * @param {string} sectionId - Target element ID on the homepage.
 * @returns {boolean} True if the element was found and scrolled to.
 */
export function scrollToSectionElement(sectionId) {
  if (!sectionId) {
    return false
  }

  const target = document.getElementById(sectionId)
  if (!target) {
    return false
  }

  target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return true
}

/**
 * Hook returning a HashRouter-safe helper to navigate to homepage sections
 * from either the homepage itself or secondary routes.
 */
export function useSectionNavigation() {
  const location = useLocation()
  const navigate = useNavigate()

  const navigateToSection = useCallback(
    (sectionId) => {
      if (!sectionId) {
        return
      }

      if (location.pathname === '/') {
        scrollToSectionElement(sectionId)
        return
      }

      navigate('/', { state: { scrollTo: sectionId } })
    },
    [location.pathname, navigate],
  )

  return { navigateToSection }
}
