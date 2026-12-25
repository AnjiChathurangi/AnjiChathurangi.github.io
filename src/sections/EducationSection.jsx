import { ArrowUpRight, GraduationCap, MapPin } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Badge } from '../components/common/Badge'
import { Card } from '../components/common/Card'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'
import { education } from '../data'
import { isPublicImageAvailable, resolvePublicAsset } from '../utils/assetPath'

/**
 * Formats optional academic timeframe without inventing missing dates.
 *
 * @param {import('../data/education.js').EducationItem} item
 * @returns {string}
 */
function formatAcademicPeriod(item) {
  if (item.graduationDate) {
    return item.graduationDate
  }
  if (item.startYear && item.graduationYear) {
    return `${item.startYear} — ${item.graduationYear}`
  }
  return item.graduationYear || item.startYear || ''
}

/**
 * Validates an optional external institution URL.
 *
 * @param {string} [url]
 * @returns {boolean}
 */
function isValidExternalUrl(url) {
  return typeof url === 'string' && /^https?:\/\//i.test(url.trim())
}

/**
 * Renders a single academic qualification block.
 *
 * @param {{ item: import('../data/education.js').EducationItem }} props
 */
function EducationEntry({ item }) {
  const [logoFailed, setLogoFailed] = useState(false)
  const logoSrc =
    isPublicImageAvailable(item.logoPath) && !logoFailed
      ? resolvePublicAsset(item.logoPath)
      : ''
  const periodLabel = formatAcademicPeriod(item)
  const hasUrl = isValidExternalUrl(item.institutionUrl)
  const examinations = Array.isArray(item.examinations) ? item.examinations : []
  const coursework = Array.isArray(item.coursework) ? item.coursework : []
  const highlights = Array.isArray(item.highlights) ? item.highlights : []

  const hasStandingBlock = Boolean(item.grade || item.wgpa || periodLabel)

  return (
    <Card as="article" className="p-6 sm:p-8">
      <div className="grid gap-6 md:grid-cols-12 md:items-start">
        {/* Left: Qualification & institution details */}
        <div className="space-y-4 md:col-span-8">
          <div className="flex items-start gap-3.5">
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={item.logoAlt || `${item.institution} logo`}
                loading="lazy"
                decoding="async"
                onError={() => setLogoFailed(true)}
                className="h-12 w-12 shrink-0 rounded-md border border-border bg-white object-contain p-1.5"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-border bg-bg text-accent"
              >
                <GraduationCap className="h-5 w-5" />
              </div>
            )}

            <div className="min-w-0 space-y-1">
              <h3 className="font-heading text-lg font-semibold text-text-primary sm:text-xl">
                {item.degree}
              </h3>

              {item.fieldOfStudy ? (
                <p className="text-sm font-medium text-accent-cool">
                  Specialization in {item.fieldOfStudy}
                </p>
              ) : null}

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-sm text-text-secondary">
                {hasUrl ? (
                  <a
                    href={item.institutionUrl.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-text-primary transition-colors hover:text-accent"
                  >
                    <span>{item.institution}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-medium text-text-primary">{item.institution}</span>
                )}

                {item.location ? (
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-text-secondary">
                    <MapPin className="h-3.5 w-3.5 text-accent-cool" aria-hidden="true" />
                    {item.location}
                  </span>
                ) : null}
              </div>
            </div>
          </div>

          {examinations.length > 0 ? (
            <div className="space-y-4 border-t border-border pt-4">
              <p className="font-mono text-xs font-medium tracking-wider text-text-secondary uppercase">
                National Examinations
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                {examinations.map((exam) => (
                  <div
                    key={exam.id || exam.title}
                    className="rounded-lg border border-nested-border bg-nested-surface p-4"
                  >
                    <div className="space-y-1">
                      <h4 className="font-heading text-sm font-semibold text-text-primary">
                        {exam.title}
                      </h4>
                      {exam.session ? (
                        <p className="font-mono text-xs text-text-secondary">
                          {exam.session}
                        </p>
                      ) : null}
                      {exam.stream ? (
                        <p className="text-xs font-medium text-accent-cool">
                          Stream: {exam.stream}
                        </p>
                      ) : null}
                    </div>

                    {Array.isArray(exam.subjects) && exam.subjects.length > 0 ? (
                      <dl className="mt-3 divide-y divide-border border-t border-border pt-2">
                        {exam.subjects.map((subject) => (
                          <div
                            key={subject.subject}
                            className="flex items-center justify-between py-1.5 text-sm"
                          >
                            <dt className="text-text-secondary">{subject.subject}</dt>
                            <dd className="font-mono font-semibold text-accent">
                              {subject.grade}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    ) : null}

                    {exam.summary ? (
                      <p className="mt-3 border-t border-border pt-2.5 text-sm font-medium text-text-primary">
                        {exam.summary}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {item.researchProject ? (
            <div className="border-t border-border pt-4">
              <p className="font-mono text-xs font-medium tracking-wider text-text-secondary uppercase">
                Research Project
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                {item.researchProject}
              </p>
            </div>
          ) : null}

          {highlights.length > 0 ? (
            <ul className="space-y-1.5 border-t border-border pt-4 text-sm text-text-secondary">
              {highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {coursework.length > 0 ? (
            <div className="border-t border-border pt-4">
              <p className="font-mono text-xs font-medium tracking-wider text-text-secondary uppercase">
                Relevant Coursework
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {coursework.map((course) => (
                  <li key={course}>
                    <Badge variant="cool">{course}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        {/* Right: Academic standing & metrics */}
        {hasStandingBlock ? (
          <dl className="divide-y divide-border rounded-lg border border-nested-border bg-nested-surface p-4 md:col-span-4">
            {item.grade ? (
              <div className="pb-3">
                <dt className="font-mono text-xs tracking-wider text-text-secondary uppercase">
                  Classification
                </dt>
                <dd className="mt-1 text-sm font-semibold text-accent">{item.grade}</dd>
              </div>
            ) : null}

            {item.wgpa ? (
              <div className={item.grade ? 'py-3' : 'pb-3'}>
                <dt className="font-mono text-xs tracking-wider text-text-secondary uppercase">
                  WGPA
                </dt>
                <dd className="mt-1 font-heading text-xl font-bold text-text-primary">
                  {item.wgpa}
                </dd>
              </div>
            ) : null}

            {periodLabel ? (
              <div className={item.grade || item.wgpa ? 'pt-3' : ''}>
                <dt className="font-mono text-xs tracking-wider text-text-secondary uppercase">
                  {item.startYear && item.graduationYear
                    ? 'Attendance'
                    : item.graduationDate || item.graduationYear
                      ? 'Graduation'
                      : 'Period'}
                </dt>
                <dd className="mt-1 font-mono text-sm font-medium text-text-primary">
                  {periodLabel}
                </dd>
              </div>
            ) : null}
          </dl>
        ) : null}
      </div>
    </Card>
  )
}

/**
 * Education section consuming `src/data/education.js`.
 */
export function EducationSection() {
  const entries = Array.isArray(education) ? education.filter(Boolean) : []

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-20 border-b border-border bg-bg py-14 sm:py-20"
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
            eyebrow="Academic Background"
            title="Education"
            description="Formal academic training in Information Technology and Data Science."
            headingId="education-heading"
          />

          {entries.length === 0 ? (
            <p className="text-sm text-text-secondary">
              Education details will appear here once added to{' '}
              <code className="rounded bg-accent-surface px-1.5 py-0.5 font-mono text-xs text-accent dark:text-accent-cool">
                src/data/education.js
              </code>
              .
            </p>
          ) : (
            <div className="space-y-6">
              {entries.map((item) => (
                <EducationEntry key={item.id || `${item.institution}-${item.degree}`} item={item} />
              ))}
            </div>
          )}
        </motion.div>
      </Container>
    </section>
  )
}
