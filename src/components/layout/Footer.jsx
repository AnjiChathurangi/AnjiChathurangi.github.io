import { ArrowUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile, siteConfig } from '../../data'
import { useSectionNavigation } from '../../hooks/useSectionNavigation'
import { Container } from '../common/Container'
import { SocialLinks } from '../common/SocialLinks'

const CURRENT_YEAR = new Date().getFullYear()

/**
 * Redesigned responsive footer with monogram, concise bio, quick navigation,
 * verified social links, Oxlint-safe copyright year, and back-to-top button.
 */
export function Footer() {
  const { navigateToSection } = useSectionNavigation()
  const owner = profile.fullName || siteConfig.copyrightOwner

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-border bg-footer py-10 text-sm text-text-secondary">
      <Container className="space-y-8">
        <div className="grid gap-8 md:grid-cols-12 md:items-start">
          {/* Identity & concise description */}
          <div className="space-y-3 md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-accent/25 bg-accent-surface font-heading text-sm font-bold text-accent">
                {siteConfig.monogram}
              </span>
              <span className="font-heading text-base font-semibold text-text-primary">
                {owner}
              </span>
            </div>
            <p className="max-w-md leading-relaxed text-text-secondary">
              {siteConfig.footerDescription}
            </p>
          </div>

          {/* Quick navigation */}
          <nav aria-label="Footer navigation" className="md:col-span-4">
            <p className="font-mono text-xs font-medium tracking-wider text-text-primary uppercase">
              Navigation
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
              {siteConfig.navItems.map((item) => (
                <li key={item.id}>
                  {item.type === 'route' ? (
                    <Link
                      to={item.to}
                      className="inline-flex min-h-8 items-center text-text-secondary transition-colors hover:text-text-primary"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => navigateToSection(item.sectionId)}
                      className="inline-flex min-h-8 cursor-pointer items-center text-left text-text-secondary transition-colors hover:text-text-primary"
                    >
                      {item.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Verified social links */}
          <div className="space-y-3 md:col-span-3">
            <p className="font-mono text-xs font-medium tracking-wider text-text-primary uppercase">
              Connect
            </p>
            <SocialLinks links={profile.socialLinks} />
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-text-secondary">
            &copy; {CURRENT_YEAR} {owner}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-medium text-text-secondary transition-colors hover:border-accent hover:bg-accent-surface hover:text-text-primary dark:bg-bg"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </Container>
    </footer>
  )
}
