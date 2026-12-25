
import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, FolderOpen } from 'lucide-react'
import { motion } from 'motion/react'
import { Container } from '../components/common/Container'
import { ButtonLink } from '../components/common/ButtonLink'
import { ProjectCard } from '../components/projects/ProjectCard'
import { ProjectFilters } from '../components/projects/ProjectFilters'
import { ProjectEmptyState } from '../components/projects/ProjectEmptyState'
import { projects, projectCategories } from '../data'
import { useDocumentMetadata } from '../hooks/useDocumentMetadata'

const ALL_CATEGORIES = 'all'

/**
 * Sort projects without modifying the original data.
 */
const sortedProjects = [...projects].sort(
  (a, b) => a.displayOrder - b.displayOrder,
)

/**
 * Normalize category options and avoid duplicate
 * All Projects controls.
 */
const availableCategories = [
  ...new Set(
    projectCategories.filter(
      (category) =>
        typeof category === 'string' &&
        category.trim() &&
        !['all', 'all projects'].includes(
          category.trim().toLowerCase(),
        ),
    ),
  ),
]

/**
 * Build searchable text from the existing project data.
 */
function buildSearchableText(project) {
  return [
    project.title,
    project.shortTitle,
    project.summary,
    project.description,
    project.category,
    ...(project.categories || []),
    ...(project.tags || []),
    ...(project.highlights || []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
}

/**
 * Precompute search indexes for the static project collection.
 */
const searchableProjects = sortedProjects.map((project) => ({
  project,
  searchableText: buildSearchableText(project),
}))

/**
 * Dedicated project collection page with instant search
 * and category-based filtering.
 */
export function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] =
    useState(ALL_CATEGORIES)

  useDocumentMetadata({
    title: 'Projects | Anjana Kuruppuarachchi',
    description:
      'Explore data science, machine learning, artificial intelligence, business intelligence and software engineering projects by Anjana Kuruppuarachchi.',
  })

  // Start at the top when navigating from the homepage
  // or an individual project detail page.
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [])

  /**
   * Apply search and category filters together.
   */
  const filteredProjects = useMemo(() => {
    const searchTerms = searchQuery
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)

    return searchableProjects
      .filter(({ project, searchableText }) => {
        const matchesCategory =
          selectedCategory === ALL_CATEGORIES ||
          project.category === selectedCategory ||
          (project.categories || []).includes(
            selectedCategory,
          )

        const matchesSearch = searchTerms.every(
          (term) => searchableText.includes(term),
        )

        return matchesCategory && matchesSearch
      })
      .map(({ project }) => project)
  }, [searchQuery, selectedCategory])

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategory(ALL_CATEGORIES)
  }

  return (
    <div className="min-h-screen bg-bg py-section lg:py-section-lg">
      <Container>
        {/* Return to homepage */}
        <div className="mb-8">
          <ButtonLink
            to="/"
            variant="ghost"
            size="sm"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            Back to Home
          </ButtonLink>
        </div>

        {/* Page introduction */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.35,
            ease: 'easeOut',
          }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
            Project Portfolio
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-text-primary sm:text-5xl">
            All Projects
          </h1>

          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            Explore my work across data science, machine
            learning, artificial intelligence, business
            intelligence, data engineering and software
            development.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent-cool">
            <FolderOpen size={18} aria-hidden="true" />

            <span>
              {projects.length} portfolio projects
            </span>
          </div>
        </motion.div>

        {/* Search and category controls */}
        <div className="mt-8 lg:mt-10">
          <ProjectFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            categories={availableCategories}
            onClearFilters={clearFilters}
          />
        </div>

        {/* Results summary */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <p
            role="status"
            aria-live="polite"
            className="text-sm text-text-secondary"
          >
            Showing{' '}
            <span className="font-semibold text-text-primary">
              {filteredProjects.length}
            </span>{' '}
            of {projects.length} projects
          </p>

          {selectedCategory !== ALL_CATEGORIES ? (
            <span className="rounded-md border border-accent/20 bg-accent-surface px-3 py-1.5 text-xs font-medium text-accent">
              {selectedCategory}
            </span>
          ) : null}
        </div>

        {/* Project results */}
        <div className="mt-6">
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                />
              ))}
            </div>
          ) : (
            <ProjectEmptyState
              onClearFilters={clearFilters}
            />
          )}
        </div>
      </Container>
    </div>
  )
}
