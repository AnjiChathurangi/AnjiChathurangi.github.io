/**
 * Accessible skip-to-content control that programmatically moves focus and scrolls
 * to `#main-content` without modifying `window.location.hash` (preserving HashRouter routes).
 *
 * @param {{ targetId?: string }} props
 */
export function SkipLink({ targetId = 'main-content' }) {
  const handleSkip = () => {
    const mainElement = document.getElementById(targetId)
    if (!mainElement) {
      return
    }

    mainElement.focus({ preventScroll: true })
    mainElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <button
      type="button"
      onClick={handleSkip}
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-accent-fg focus:shadow-md"
    >
      Skip to main content
    </button>
  )
}
