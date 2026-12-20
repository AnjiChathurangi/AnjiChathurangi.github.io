import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Container } from '../components/common/Container'
import { siteConfig } from '../data'
import { scrollToSectionElement } from '../hooks/useSectionNavigation'
import { AboutSection } from '../sections/AboutSection'
import { EducationSection } from '../sections/EducationSection'
import { ExperienceSection } from '../sections/ExperienceSection'
import { FeaturedProjectsSection } from '../sections/FeaturedProjectsSection'
import { HeroSection } from '../sections/HeroSection'
import { SkillsSection } from '../sections/SkillsSection'

const IMPLEMENTED_SECTION_IDS = new Set(['hero', 'about', 'skills', 'experience', 'education', 'featured-projects'])
const UPCOMING_SECTIONS = siteConfig.homeSections.filter(
  (item) => !IMPLEMENTED_SECTION_IDS.has(item.sectionId),
)

/**
 * Homepage combining Phase 02 HeroSection, Phase 03 profile/skills/experience/education
 * sections, and lightweight anchors for upcoming sections.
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
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <FeaturedProjectsSection />

      <Container className="divide-y divide-border py-8">
        {UPCOMING_SECTIONS.map((section) => (
          <section
            key={section.sectionId}
            id={section.sectionId}
            aria-labelledby={`${section.sectionId}-heading`}
            className="scroll-mt-20 py-10"
          >
            <p className="font-mono text-xs tracking-wider text-text-secondary uppercase">
              Upcoming Section
            </p>
            <h2
              id={`${section.sectionId}-heading`}
              className="mt-1 text-xl font-semibold text-text-primary"
            >
              {section.label}
            </h2>
          </section>
        ))}
      </Container>
    </>
  )
}
