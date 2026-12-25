import { ArrowUpRight, Briefcase, Calendar, MapPin } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Badge } from '../components/common/Badge'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'
import { experience } from '../data'
import { isPublicImageAvailable, resolvePublicAsset } from '../utils/assetPath'

/**
 * Formats an optional start and end date range without inventing missing dates.
 *
 * @param {string} [startDate]
 * @param {string} [endDate]
 * @returns {string}
 */
function formatDateRange(startDate, endDate) {
  if (startDate && endDate) {
    return `${startDate} — ${endDate}`
  }
  if (startDate) {
    return `Started ${startDate}`
  }
  return endDate || ''
}

/**
 * Validates that an optional external organization URL uses `https://` or `http://`.
 *
 * @param {string} [url]
 * @returns {boolean}
 */
function isValidExternalUrl(url) {
  return typeof url === 'string' && /^https?:\/\//i.test(url.trim())
}

/**
 * Renders a single timeline item with graceful optional field handling.
 *
 * @param {{ item: import('../data/experience.js').ExperienceItem }} props
 */
function ExperienceEntry({ item }) {
  const [logoFailed, setLogoFailed] = useState(false)
  const logoSrc =
    isPublicImageAvailable(item.logoPath) && !logoFailed
      ? resolvePublicAsset(item.logoPath)
      : ''
  const dateLabel = formatDateRange(item.startDate, item.endDate)
  const hasUrl = isValidExternalUrl(item.url)
  const responsibilities = Array.isArray(item.responsibilities) ? item.responsibilities : []
  const contributions = Array.isArray(item.contributions) ? item.contributions : []
  const technologies = Array.isArray(item.technologies) ? item.technologies : []

  return (
    <li className="relative pl-7 sm:pl-9">
      {/* Timeline marker */}
      <span
        aria-hidden="true"
        className="absolute top-2 -left-[5px] h-2.5 w-2.5 rounded-full border-2 border-surface bg-accent ring-4 ring-section-alt"
      />

      <article className="rounded-lg border border-border bg-surface p-6 shadow-card dark:bg-bg">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3.5">
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={item.logoAlt || `${item.organization} logo`}
                loading="lazy"
                decoding="async"
                onError={() => setLogoFailed(true)}
                className="h-11 w-11 shrink-0 rounded-md border border-border bg-white object-contain p-1"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-accent-cool"
              >
                <Briefcase className="h-5 w-5" />
              </div>
            )}

            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-heading text-lg font-semibold text-text-primary">
                  {item.role || 'Role'}
                </h3>
                {item.employmentType ? (
                  <Badge variant="accent">{item.employmentType}</Badge>
                ) : null}
              </div>

              {hasUrl ? (
                <a
                  href={item.url.trim()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-accent-cool transition-colors hover:text-text-primary"
                >
                  <span>{item.organization}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <p className="text-sm font-medium text-accent-cool">{item.organization}</p>
              )}
            </div>
          </div>

          {(dateLabel || item.location) ? (
            <div className="flex flex-col gap-1 font-mono text-xs text-text-secondary sm:items-end">
              {dateLabel ? (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-accent-cool" aria-hidden="true" />
                  <span>{dateLabel}</span>
                </span>
              ) : null}
              {item.location ? (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-accent-cool" aria-hidden="true" />
                  <span>{item.location}</span>
                </span>
              ) : null}
            </div>
          ) : null}
        </div>

        {item.summary ? (
          <p className="mt-4 text-sm leading-relaxed text-text-secondary">{item.summary}</p>
        ) : null}

        {responsibilities.length > 0 ? (
          <div className="mt-5 border-t border-border pt-4">
            <p className="font-mono text-xs font-medium tracking-wider text-text-secondary uppercase">
              Key Responsibilities &amp; Work
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-text-secondary">
              {responsibilities.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cool"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {contributions.length > 0 ? (
          <div className="mt-4 border-t border-border pt-4">
            <p className="font-mono text-xs font-medium tracking-wider text-text-secondary uppercase">
              Contributions
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-text-secondary">
              {contributions.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {technologies.length > 0 ? (
          <ul aria-label="Technologies used" className="mt-5 flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <li key={tech}>
                <Badge variant="cool">{tech}</Badge>
              </li>
            ))}
          </ul>
        ) : null}
      </article>
    </li>
  )
}

/**
 * Professional Experience timeline section consuming `src/data/experience.js`.
 */
export function ExperienceSection() {
  const entries = Array.isArray(experience) ? experience.filter(Boolean) : []

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 border-b border-border bg-section-alt py-14 sm:py-20"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="space-y-10"
        >
          <SectionHeading
            eyebrow="Career"
            title="Professional Experience"
            description="Applied industry analytics, operational reporting, and data-driven workflow support."
            headingId="experience-heading"
          />

          {entries.length === 0 ? (
            <p className="text-sm text-text-secondary">
              Experience entries will appear here once added to{' '}
              <code className="rounded bg-accent-surface px-1.5 py-0.5 font-mono text-xs text-accent dark:text-accent-cool">
                src/data/experience.js
              </code>
              .
            </p>
          ) : (
            <ol className="relative space-y-8 border-l border-border">
              {entries.map((item) => (
                <ExperienceEntry key={item.id || `${item.organization}-${item.role}`} item={item} />
              ))}
            </ol>
          )}
        </motion.div>
      </Container>
    </section>
  )
}
