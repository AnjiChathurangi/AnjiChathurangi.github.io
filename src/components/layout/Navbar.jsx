import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { siteConfig } from '../../data'
import { scrollToSectionElement, useSectionNavigation } from '../../hooks/useSectionNavigation'
import { Container } from '../common/Container'
import { ThemeToggle } from '../common/ThemeToggle'

const TRACKED_SECTION_IDS = ['hero', 'about', 'skills', 'experience', 'featured-projects', 'research', 'contact']

/**
 * Sticky responsive navigation bar with AK monogram, route/section active indicators,
 * theme toggle, and keyboard-accessible mobile drawer.
 */
export function Navbar() {
  const location = useLocation()
  const { navigateToSection } = useSectionNavigation()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const menuButtonRef = useRef(null)

  const isHomeRoute = location.pathname === '/'
  const isProjectsRoute = location.pathname.startsWith('/projects')

  // Subtle header border/shadow elevation when scrolling.
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])


  // Track the active homepage section in both scroll directions.
  useEffect(() => {
    if (!isHomeRoute) {
      return undefined
    }

    const elements = TRACKED_SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (elements.length === 0) {
      return undefined
    }

    let frameId = null

    const updateActiveSection = () => {
      const activationPoint = window.innerHeight * 0.3

      let currentSection = elements[0].id

      for (const element of elements) {
        const rect = element.getBoundingClientRect()

        if (rect.top <= activationPoint) {
          currentSection = element.id
        } else {
          break
        }
      }

      // Ensure Contact becomes active at the bottom of the page.
      const isAtBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 8

      if (isAtBottom) {
        currentSection = elements[elements.length - 1].id
      }

      setActiveSection(currentSection)
    }

    const handleScroll = () => {
      if (frameId !== null) {
        return
      }

      frameId = window.requestAnimationFrame(() => {
        updateActiveSection()
        frameId = null
      })
    }

    updateActiveSection()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    window.addEventListener('resize', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [isHomeRoute])


  // Close mobile menu on Escape and return focus to toggle button.
  useEffect(() => {
    if (!isMenuOpen) {
      return undefined
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const isItemActive = (item) => {
    if (item.type === 'route') {
      if (item.to === '/') {
        return isHomeRoute && activeSection === 'hero'
      }
      if (item.to === '/projects') {
        return (
          isProjectsRoute ||
          (isHomeRoute && activeSection === 'featured-projects')
        )
      }
      return location.pathname === item.to
    }

    return isHomeRoute && activeSection === item.sectionId
  }

  const handleHomeClick = () => {
    setIsMenuOpen(false)
    if (isHomeRoute) {
      setActiveSection('hero')
      scrollToSectionElement('hero')
    }
  }

  const handleSectionClick = (sectionId) => {
    setIsMenuOpen(false)
    if (isHomeRoute) {
      setActiveSection(sectionId)
    }
    navigateToSection(sectionId)
  }

  const getDesktopItemClass = (active) =>
    `inline-flex min-h-10 items-center px-2 py-1 text-sm font-medium transition-colors duration-150 border-b-2 ${active
      ? 'border-accent text-text-primary'
      : 'border-transparent text-text-secondary hover:text-text-primary'
    }`

  const getMobileItemClass = (active) =>
    `flex min-h-11 w-full items-center rounded-md px-3 py-2 text-left text-sm font-medium transition-colors duration-150 ${active
      ? 'bg-accent-surface text-accent'
      : 'text-text-secondary hover:bg-bg hover:text-text-primary'
    }`

  return (
    <header
      className={`sticky top-0 z-40 border-b border-border transition-all duration-200 ${isScrolled
        ? 'bg-navbar/95 shadow-sm backdrop-blur-sm dark:bg-surface/95'
        : 'bg-navbar/95 backdrop-blur-sm dark:bg-bg/95'
        }`}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          onClick={handleHomeClick}
          aria-label={`${siteConfig.title} — Home`}
          className="inline-flex min-h-11 items-center gap-2.5 rounded-md px-1 font-heading text-base font-bold tracking-tight text-text-primary transition-colors hover:text-accent"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-accent/25 bg-accent-surface text-sm font-bold text-accent">
            {siteConfig.monogram}
          </span>
          <span className="hidden text-sm font-semibold sm:inline">
            {siteConfig.title}
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-2 md:flex">
          <nav aria-label="Primary navigation" className="flex items-center gap-1 lg:gap-2">
            {siteConfig.navItems.map((item) => {
              const active = isItemActive(item)

              if (item.type === 'route') {
                return (
                  <Link
                    key={item.id}
                    to={item.to}
                    onClick={item.to === '/' ? handleHomeClick : () => setIsMenuOpen(false)}
                    aria-current={
                      active
                        ? isHomeRoute && item.to === '/projects'
                          ? 'location'
                          : 'page'
                        : undefined
                    }
                    className={getDesktopItemClass(active)}
                  >
                    {item.label}
                  </Link>
                )
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSectionClick(item.sectionId)}
                  aria-current={active ? 'location' : undefined}
                  className={`cursor-pointer ${getDesktopItemClass(active)}`}
                >
                  {item.label}
                </button>
              )
            })}
          </nav>

          <div className="ml-2 border-l border-border pl-3">
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-text-primary transition-colors hover:border-accent/50"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {isMenuOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden border-t border-border bg-surface md:hidden"
          >
            <Container className="flex flex-col gap-1 py-3">
              {siteConfig.navItems.map((item) => {
                const active = isItemActive(item)

                if (item.type === 'route') {
                  return (
                    <Link
                      key={item.id}
                      to={item.to}
                      onClick={item.to === '/' ? handleHomeClick : () => setIsMenuOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={getMobileItemClass(active)}
                    >
                      {item.label}
                    </Link>
                  )
                }

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSectionClick(item.sectionId)}
                    aria-current={active ? 'location' : undefined}
                    className={`cursor-pointer ${getMobileItemClass(active)}`}
                  >
                    {item.label}
                  </button>
                )
              })}
            </Container>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
