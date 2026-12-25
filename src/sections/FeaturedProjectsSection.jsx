
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'
import { ButtonLink } from '../components/common/ButtonLink'
import { ProjectCard } from '../components/projects/ProjectCard'
import { projects } from '../data'

const featuredProjects = projects
    .filter((project) => project.featured === true)
    .sort((a, b) => a.displayOrder - b.displayOrder)

const sectionVariants = {
    hidden: {
        opacity: 0,
        y: 12,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.4,
            ease: 'easeOut',
        },
    },
}

const gridVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.07,
        },
    },
}

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 12,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.35,
            ease: 'easeOut',
        },
    },
}

/**
 * Homepage showcase of selected projects.
 *
 * Featured project selection and display order
 * are controlled entirely through projects.js.
 */
export function FeaturedProjectsSection() {
    if (featuredProjects.length === 0) {
        return null
    }

    return (
        <section
            id="featured-projects"
            aria-labelledby="featured-projects-heading"
            className="scroll-mt-20 border-y border-border bg-section-alt py-section lg:py-section-lg"
        >
            <Container>
                {/* Section heading */}
                <motion.div
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{
                        once: true,
                        amount: 0.2,
                    }}
                >
                    <SectionHeading
                        eyebrow="Selected Work"
                        title="Featured Projects"
                        description="Explore selected projects spanning data science, machine learning, artificial intelligence, business intelligence and intelligent software systems."
                        headingId="featured-projects-heading"
                    />
                </motion.div>

                {/* Featured project grid */}
                <motion.div
                    variants={gridVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{
                        once: true,
                        amount: 0.05,
                    }}
                    className="mt-8 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3 lg:mt-10"
                >
                    {featuredProjects.map((project) => (
                        <motion.div
                            key={project.slug}
                            variants={cardVariants}
                            className="h-full min-w-0"
                        >
                            <ProjectCard project={project} />
                        </motion.div>
                    ))}
                </motion.div>

                {/* All projects navigation */}
                <div className="mt-10 flex flex-col items-center gap-3 lg:mt-12">
                    <ButtonLink
                        to="/projects"
                        variant="primary"
                        ariaLabel="View all portfolio projects"
                    >
                        View All Projects

                        <ArrowRight
                            size={17}
                            aria-hidden="true"
                        />
                    </ButtonLink>

                    <p className="text-center text-xs text-text-secondary">
                        Explore the complete collection of {projects.length}{' '}
                        projects.
                    </p>
                </div>
            </Container>
        </section>
    )
}
