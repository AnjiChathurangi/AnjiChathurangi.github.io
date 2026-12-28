import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Layers,
  Workflow,
  Wrench,
} from 'lucide-react'
import { motion } from 'motion/react'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'
import { skills } from '../data'

const CATEGORY_ICONS = {
  code: Code2,
  analytics: BarChart3,
  ml: BrainCircuit,
  mlops: Workflow,
  database: Database,
  tools: Wrench,
}

/**
 * Categorized Technical Skills section consuming `src/data/skills.js`.
 */
export function SkillsSection() {
  const validCategories = Array.isArray(skills)
    ? skills.filter(
        (group) => group && group.category && Array.isArray(group.items) && group.items.length > 0,
      )
    : []

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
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
            eyebrow="Skills & Competencies"
            title="Technical Skills"
            description="Technologies, analytical methods and development tools applied across industry experience, academic research and independent projects."
            headingId="skills-heading"
          />

          {validCategories.length === 0 ? (
            <p className="text-sm text-text-secondary">
              Technical skills will be listed here once added to{' '}
              <code className="rounded bg-accent-surface px-1.5 py-0.5 font-mono text-xs text-accent dark:text-accent-cool">
                src/data/skills.js
              </code>
              .
            </p>
          ) : (
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {validCategories.map((group) => {
                const Icon = CATEGORY_ICONS[group.icon] || Layers

                return (
                  <div
                    key={group.id || group.category}
                    className="border-t border-border pt-5"
                  >
                    <div className="flex items-start gap-2.5">
                      <Icon
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent-cool"
                        aria-hidden="true"
                      />
                      <h3 className="font-heading text-base font-semibold text-text-primary">
                        {group.category}
                      </h3>
                    </div>

                    {group.description ? (
                      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                        {group.description}
                      </p>
                    ) : null}

                    <ul className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs font-medium text-text-primary dark:text-accent-cool"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          )}
        </motion.div>
      </Container>
    </section>
  )
}
