
import { useEffect } from 'react'
import {
  useLocation,
  useNavigate,
} from 'react-router-dom'

import { useDocumentMetadata } from '../hooks/useDocumentMetadata'
import { scrollToSectionElement } from '../hooks/useSectionNavigation'

import { AboutSection } from '../sections/AboutSection'
import { AchievementsSection } from '../sections/AchievementsSection'
import { CertificationsSection } from '../sections/CertificationsSection'
import { ContactSection } from '../sections/ContactSection'
import { EducationSection } from '../sections/EducationSection'
import { ExperienceSection } from '../sections/ExperienceSection'
import { FeaturedProjectsSection } from '../sections/FeaturedProjectsSection'
import { HeroSection } from '../sections/HeroSection'
import { ResearchSection } from '../sections/ResearchSection'
import { SkillsSection } from '../sections/SkillsSection'
import { VolunteeringSection } from '../sections/VolunteeringSection'

/**
 * Complete portfolio homepage.
 *
 * Supports cross-route navigation to individual homepage sections.
 */
export function HomePage() {
  const location = useLocation()
  const navigate = useNavigate()

  useDocumentMetadata()

  useEffect(() => {
    const targetSection = location.state?.scrollTo

    if (!targetSection) {
      return
    }

    scrollToSectionElement(targetSection)

    navigate(location.pathname, {
      replace: true,
      state: null,
    })
  }, [location.pathname, location.state, navigate])

  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <FeaturedProjectsSection />
      <ResearchSection />
      <CertificationsSection />
      <AchievementsSection />
      <VolunteeringSection />
      <ContactSection />
    </>
  )
}
