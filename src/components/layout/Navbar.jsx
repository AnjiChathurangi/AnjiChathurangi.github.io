import { NavLink } from 'react-router-dom'
import { profile, siteConfig } from '../../data'
import { useSectionNavigation } from '../../hooks/useSectionNavigation'
import { Container } from '../common/Container'

/**
 * Minimal foundational navigation bar supporting route links and
 * HashRouter-safe homepage section navigation.
 */
export function Navbar() {
  const { navigateToSection } = useSectionNavigation()
  const brandTitle = profile.fullName || siteConfig.title

  const navLinkClass = ({ isActive }) =>
    `text-sm transition-colors ${
      isActive ? 'font-semibold text-slate-900' : 'text-slate-600 hover:text-slate-900'
    }`

  return (
    <header className="border-b border-slate-200 bg-white">
      <Container className="flex h-14 items-center justify-between gap-4">
        <NavLink to="/" className="text-base font-semibold text-slate-900">
          {brandTitle}
        </NavLink>

        <nav aria-label="Primary navigation" className="flex items-center gap-5">
          {siteConfig.primaryNav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => navigateToSection('about')}
            className="cursor-pointer text-sm text-slate-600 transition-colors hover:text-slate-900"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => navigateToSection('contact')}
            className="cursor-pointer text-sm text-slate-600 transition-colors hover:text-slate-900"
          >
            Contact
          </button>
        </nav>
      </Container>
    </header>
  )
}
