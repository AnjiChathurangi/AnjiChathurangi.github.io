import { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Container } from '../components/common/Container'
import { profile, projects, siteConfig } from '../data'
import { scrollToSectionElement } from '../hooks/useSectionNavigation'

/**
 * Minimal foundational homepage for Phase 01.
 * Final portfolio sections will be implemented in subsequent phases.
 */
export function HomePage() {
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const targetSection = location.state?.scrollTo
    if (!targetSection) {
      return
    }

    scrollToSectionElement(targetSection)
    navigate(location.pathname, { replace: true, state: null })
  }, [location.pathname, location.state, navigate])

  return (
    <Container className="space-y-12 py-12">
      <section id="hero" className="scroll-mt-20 space-y-4">
        <p className="text-xs font-medium tracking-wider text-slate-500 uppercase">
          Phase 01 Foundation
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {profile.fullName || siteConfig.title}
        </h1>
        <p className="max-w-2xl text-base text-slate-600">
          {profile.headline ||
            'Application shell initialized with React, Vite, Tailwind CSS v4, and centralized data modules.'}
        </p>
        <div className="pt-2">
          <Link
            to="/projects"
            className="inline-flex items-center rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-100"
          >
            View Projects ({projects.length})
          </Link>
        </div>
      </section>

      <section id="about" className="scroll-mt-20 border-t border-slate-200 pt-8">
        <h2 className="text-xl font-semibold text-slate-900">About</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          {profile.summary ||
            'Placeholder section anchor for future About Me content stored in src/data/profile.js.'}
        </p>
      </section>

      <section id="contact" className="scroll-mt-20 border-t border-slate-200 pt-8">
        <h2 className="text-xl font-semibold text-slate-900">Contact</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          {profile.email ||
            'Placeholder section anchor for future Contact and CV details stored in src/data/profile.js.'}
        </p>
      </section>
    </Container>
  )
}
