import { motion } from 'motion/react'
import { Badge } from '../components/common/Badge'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'
import { profile } from '../data'

/**
 * Editorial About Me section consuming centralized data from `src/data/profile.js`.
 */
export function AboutSection() {
  const paragraphs =
    Array.isArray(profile.aboutParagraphs) && profile.aboutParagraphs.length > 0
      ? profile.aboutParagraphs
      : profile.summary
        ? [profile.summary]
        : []

  const highlights = Array.isArray(profile.aboutHighlights) ? profile.aboutHighlights : []
  const targetRoles = Array.isArray(profile.targetRoles) ? profile.targetRoles : []

  if (paragraphs.length === 0 && highlights.length === 0 && targetRoles.length === 0) {
    return null
  }

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-b border-border bg-section-alt py-14 sm:py-20"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          {/* Left column: Editorial narrative */}
          <div className="space-y-6 lg:col-span-7">
            <SectionHeading
              eyebrow={profile.aboutEyebrow || 'Profile'}
              title={profile.aboutTitle || 'About Me'}
              headingId="about-heading"
            />

            <div className="max-w-2xl space-y-4 text-base leading-relaxed text-text-secondary">
              {paragraphs.map((text, index) => (
                <p key={`about-p-${index}`}>{text}</p>
              ))}
            </div>
          </div>

          {/* Right column: Structured profile summary & focus areas */}
          {(highlights.length > 0 || targetRoles.length > 0) ? (
            <aside
              aria-label="Profile overview"
              className="rounded-lg border border-border bg-surface p-6 shadow-card lg:col-span-5 dark:bg-bg"
            >
              {highlights.length > 0 ? (
                <dl className="divide-y divide-border">
                  {highlights.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <dt className="font-mono text-xs tracking-wider text-text-secondary uppercase">
                        {item.label}
                      </dt>
                      <dd className="text-sm font-medium text-text-primary sm:text-right">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}

              {targetRoles.length > 0 ? (
                <div className={highlights.length > 0 ? 'mt-6 border-t border-border pt-5' : ''}>
                  <p className="font-mono text-xs font-medium tracking-wider text-text-secondary uppercase">
                    Focus Areas
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {targetRoles.map((role) => (
                      <li key={role}>
                        <Badge variant="cool">{role}</Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </aside>
          ) : null}
        </motion.div>
      </Container>
    </section>
  )
}
