import { ArrowRight, Download, MapPin } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { ButtonLink } from '../components/common/ButtonLink'
import { Card } from '../components/common/Card'
import { Container } from '../components/common/Container'
import { SocialLinks } from '../components/common/SocialLinks'
import { profile, siteConfig } from '../data'
import { isPublicImageAvailable, resolvePublicAsset } from '../utils/assetPath'

/**
 * Phase 02 Hero section featuring two-column introduction, CTA hierarchy,
 * configurable portrait/AK monogram placeholder, and professional highlights strip.
 */
export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false)

  const showPortraitImage =
    isPublicImageAvailable(profile.avatarPath) && !imageFailed
  const portraitSrc = showPortraitImage ? resolvePublicAsset(profile.avatarPath) : ''
  const resumeHref =
    profile.resumeAvailable && profile.resumePath ? resolvePublicAsset(profile.resumePath) : ''

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="scroll-mt-20 border-b border-border bg-bg py-14 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Introduction & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="min-w-0 space-y-6 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs font-medium tracking-wider text-text-secondary uppercase">
              <span className="text-accent">{profile.eyebrow}</span>
              {profile.location ? (
                <>
                  <span aria-hidden="true" className="text-border">
                    /
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-accent-cool" aria-hidden="true" />
                    {profile.location}
                  </span>
                </>
              ) : null}
            </div>

            <div className="space-y-3">
              <h1
                id="hero-heading"
                className="text-3xl leading-[1.12] font-bold tracking-tight text-text-primary sm:text-5xl lg:text-[3.25rem]"
              >
                {profile.fullName}
              </h1>
              <p className="font-heading text-lg font-medium text-accent-cool sm:text-xl">
                {profile.headline}
              </p>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {profile.heroIntro}
            </p>

            {/* Primary, secondary, and tertiary action hierarchy */}
            <div className="flex flex-col gap-4 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <ButtonLink to="/projects" variant="primary">
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>

                {resumeHref ? (
                  <ButtonLink
                    href={resumeHref}
                    download="Anjana_Kuruppuarachchi_CV.pdf"
                    variant="secondary"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download CV</span>
                  </ButtonLink>
                ) : null}
              </div>

              <SocialLinks links={profile.socialLinks} />
            </div>
          </motion.div>

          {/* Right column: Portrait frame or neutral AK monogram placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: 'easeOut' }}
            className="mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-5 lg:max-w-none"
          >
            <div className="relative rounded-xl border border-border bg-surface p-3 shadow-card">
              <div
                className="relative aspect-[4/5] overflow-hidden rounded-lg border border-border bg-portrait-surface"
              >
                {showPortraitImage ? (
                  <img
                    src={portraitSrc}
                    alt={profile.avatarAlt || profile.fullName}
                    fetchPriority="high"
                    decoding="async"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`${profile.fullName} monogram placeholder`}
                    className="flex h-full w-full flex-col items-center justify-center p-8 text-center"
                  >
                    <div className="flex h-24 w-24 items-center justify-center rounded-xl border border-accent/40 bg-surface shadow-xs sm:h-28 sm:w-28">
                      <span className="font-heading text-3xl font-bold tracking-tight text-accent sm:text-4xl">
                        {siteConfig.monogram}
                      </span>
                    </div>
                    <p className="mt-5 font-heading text-sm font-semibold text-text-primary">
                      {profile.fullName}
                    </p>
                    <p className="mt-1 font-mono text-xs text-text-secondary dark:text-accent-cool">
                      {profile.headline}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Restrained professional highlights strip */}
        {Array.isArray(profile.heroHighlights) && profile.heroHighlights.length > 0 ? (
          <ul
            aria-label="Professional highlights"
            className="mt-12 grid gap-4 sm:grid-cols-3 lg:mt-16"
          >
            {profile.heroHighlights.map((item) => {
              const isAchievement = item.id === 'research'
              return (
                <Card
                  key={item.id}
                  as="li"
                  className={`px-5 py-4 ${
                    isAchievement
                      ? 'dark:border-l-2 dark:border-l-accent'
                      : 'dark:border-l-2 dark:border-l-accent-cool'
                  }`}
                >
                  <p
                    className={`font-heading text-base font-semibold ${
                      isAchievement ? 'text-text-primary dark:text-accent' : 'text-text-primary'
                    }`}
                  >
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-sm text-text-secondary">{item.detail}</p>
                </Card>
              )
            })}
          </ul>
        ) : null}
      </Container>
    </section>
  )
}
