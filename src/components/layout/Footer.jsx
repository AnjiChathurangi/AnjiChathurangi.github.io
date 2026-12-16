import { profile, siteConfig } from '../../data'
import { Container } from '../common/Container'

const CURRENT_YEAR = new Date().getFullYear()

/**
 * Minimal foundational footer.
 */
export function Footer() {
  const owner = profile.fullName || siteConfig.copyrightOwner

  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-6 text-sm text-slate-600">
      <Container className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
        <p>&copy; {CURRENT_YEAR} {owner}</p>
        <p>Portfolio Foundation — Phase 01</p>
      </Container>
    </footer>
  )
}
