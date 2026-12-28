
import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Layers3,
  FolderOpen,
} from 'lucide-react'
import { useParams } from 'react-router-dom'

import { Badge } from '../components/common/Badge'
import { ButtonLink } from '../components/common/ButtonLink'
import { Card } from '../components/common/Card'
import { Container } from '../components/common/Container'

import { ProjectCard } from '../components/projects/ProjectCard'
import { ProjectCaseStudySection } from '../components/projects/ProjectCaseStudySection'
import { ProjectMetrics } from '../components/projects/ProjectMetrics'
import { ProjectArchitecture } from '../components/projects/ProjectArchitecture'
import { ProjectResources } from '../components/projects/ProjectResources'
import { ProjectGallery } from '../components/projects/ProjectGallery'

import { projects } from '../data'
import { useDocumentMetadata } from '../hooks/useDocumentMetadata'
import { isPublicImageAvailable, resolvePublicAsset } from '../utils/assetPath'

/**
 * Select related projects based on shared categories
 * and technologies.
 */
function getRelatedProjects(currentProject) {
  const currentCategories = new Set(
    currentProject.categories || [],
  )

  const currentTags = new Set(
    currentProject.tags || [],
  )

  return projects
    .filter(
      (project) => project.slug !== currentProject.slug,
    )
    .map((project) => {
      const categoryScore = (
        project.categories || []
      ).filter((category) =>
        currentCategories.has(category),
      ).length

      const technologyScore = (
        project.tags || []
      ).filter((tag) => currentTags.has(tag)).length

      return {
        project,
        score: categoryScore * 5 + technologyScore,
      }
    })
    .filter((item) => item.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.project.displayOrder - b.project.displayOrder,
    )
    .slice(0, 3)
    .map((item) => item.project)
}

/**
 * Large project cover with availability and error handling.
 */
function DetailCover({ project }) {
  const [failed, setFailed] = useState(false)

  const hasImage =
    isPublicImageAvailable(project.imagePath) &&
    !failed

  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-accent-panel">
      {hasImage ? (
        <img
          src={resolvePublicAsset(project.imagePath)}
          alt={project.imageAlt || project.title}
          fetchPriority="high"
          decoding="async"
          onError={() => setFailed(true)}
          className="aspect-video max-h-[480px] w-full bg-surface object-contain"
        />
      ) : (
        <div className="relative flex min-h-64 flex-col items-center justify-center overflow-hidden px-6 py-12 text-center sm:min-h-80">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />

          <span className="absolute left-5 top-5 font-mono text-xs tracking-widest text-text-secondary">
            PROJECT /{' '}
            {String(project.displayOrder).padStart(2, '0')}
          </span>

          <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-border bg-surface shadow-sm">
            <Layers3
              size={44}
              strokeWidth={1.5}
              aria-hidden="true"
              className="text-accent-cool"
            />
          </div>

          <p className="relative mt-6 max-w-xl font-heading text-xl font-semibold text-text-primary sm:text-2xl">
            {project.shortTitle || project.title}
          </p>

          <p className="relative mt-2 font-mono text-xs tracking-wider text-accent uppercase">
            {project.category}
          </p>
        </div>
      )}
    </div>
  )
}

/**
 * Optional publication information.
 */
function PublicationDetails({ project }) {
  if (
    !project.publicationTitle &&
    !project.publicationVenue &&
    !project.doi
  ) {
    return null
  }

  return (
    <ProjectCaseStudySection
      id="project-publication"
      title="Research Publication"
    >
      <Card className="p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent-surface">
            <BookOpen
              size={23}
              aria-hidden="true"
              className="text-accent"
            />
          </div>

          <div className="min-w-0 flex-1">
            {project.publicationVenue ? (
              <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
                {project.publicationVenue}
              </p>
            ) : null}

            {project.publicationTitle ? (
              <h3 className="mt-2 text-lg font-semibold leading-relaxed text-text-primary">
                {project.publicationTitle}
              </h3>
            ) : null}

            {project.doi ? (
              <p className="mt-3 break-all font-mono text-xs text-text-secondary">
                DOI: {project.doi}
              </p>
            ) : null}
          </div>
        </div>
      </Card>
    </ProjectCaseStudySection>
  )
}

/**
 * Technology stack and project highlights sidebar.
 */
function ProjectSidebar({ project }) {
  return (
    <aside
      aria-label="Project summary and technologies"
      className="min-w-0 space-y-6"
    >
      {project.highlights?.length > 0 ? (
        <Card className="p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-text-primary">
            Project Highlights
          </h2>

          <ul className="mt-4 space-y-3">
            {project.highlights.map((highlight, index) => (
              <li
                key={`${index}-${highlight}`}
                className="flex items-start gap-3 text-sm leading-relaxed text-text-secondary"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />

                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </Card>
      ) : null}

      {project.tags?.length > 0 ? (
        <Card className="p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-text-primary">
            Technology Stack
          </h2>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <Badge
                key={tag}
                variant="cool"
                className="max-w-full whitespace-normal break-words"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </Card>
      ) : null}

      <Card className="p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-text-primary">
          Project Information
        </h2>

        <dl className="mt-4 space-y-4">
          {project.projectType ? (
            <div>
              <dt className="text-xs text-text-secondary">
                Project Type
              </dt>

              <dd className="mt-1 text-sm font-medium text-text-primary">
                {project.projectType}
              </dd>
            </div>
          ) : null}

          {project.date ? (
            <div>
              <dt className="text-xs text-text-secondary">
                Timeframe
              </dt>

              <dd className="mt-1 text-sm font-medium text-text-primary">
                {project.date}
              </dd>
            </div>
          ) : null}

          <div>
            <dt className="text-xs text-text-secondary">
              Primary Category
            </dt>

            <dd className="mt-1 text-sm font-medium text-text-primary">
              {project.category}
            </dd>
          </div>

          {project.categories?.length > 1 ? (
            <div>
              <dt className="text-xs text-text-secondary">
                Related Domains
              </dt>

              <dd className="mt-2 flex flex-wrap gap-2">
                {project.categories
                  .filter(
                    (category) =>
                      category !== project.category,
                  )
                  .map((category) => (
                    <Badge
                      key={category}
                      variant="neutral"
                      className="max-w-full whitespace-normal"
                    >
                      {category}
                    </Badge>
                  ))}
              </dd>
            </div>
          ) : null}
        </dl>
      </Card>
    </aside>
  )
}

/**
 * Dedicated project detail route.
 */
export function ProjectDetailPage() {
  const { slug } = useParams()

  const project = projects.find(
    (item) => item.slug === slug,
  )

  useDocumentMetadata({
    title: project
      ? `${project.title} | Anjana Kuruppuarachchi`
      : 'Project Not Found | Anjana Kuruppuarachchi',
    description: project?.summary || undefined,
  })

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [slug])

  if (!project) {
    return (
      <Container className="py-section lg:py-section-lg">
        <Card className="mx-auto max-w-2xl p-8 text-center sm:p-12">
          <FolderOpen
            size={44}
            aria-hidden="true"
            className="mx-auto text-accent"
          />

          <h1 className="mt-5 text-3xl font-semibold text-text-primary">
            Project Not Found
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-text-secondary">
            The requested project could not be found.
            Explore the project collection to discover
            other case studies.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ButtonLink to="/projects">
              <ArrowLeft size={17} aria-hidden="true" />
              Back to Projects
            </ButtonLink>

            <ButtonLink to="/" variant="secondary">
              Go Home
            </ButtonLink>
          </div>
        </Card>
      </Container>
    )
  }

  const relatedProjects = getRelatedProjects(project)

  return (
    <div className="bg-bg py-section lg:py-section-lg">
      <Container>
        {/* Navigation */}
        <ButtonLink
          to="/projects"
          variant="ghost"
          size="sm"
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Back to Projects
        </ButtonLink>

        {/* Project introduction */}
        <header className="mt-8 max-w-4xl space-y-5">
          <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
            Project /{' '}
            {String(project.displayOrder).padStart(2, '0')}
          </p>

          <div className="flex flex-wrap gap-2">
            {(project.categories || [project.category]).map(
              (category) => (
                <Badge key={category} variant="cool">
                  {category}
                </Badge>
              ),
            )}
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {project.summary}
          </p>

          {project.projectType || project.date ? (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-text-secondary">
              {project.projectType ? (
                <span className="inline-flex items-center gap-2">
                  <FolderOpen
                    size={16}
                    aria-hidden="true"
                    className="text-accent-cool"
                  />
                  {project.projectType}
                </span>
              ) : null}

              {project.date ? (
                <span className="inline-flex items-center gap-2">
                  <CalendarDays
                    size={16}
                    aria-hidden="true"
                    className="text-accent-cool"
                  />
                  {project.date}
                </span>
              ) : null}
            </div>
          ) : null}
        </header>

        {/* Cover image or fallback */}
        <div className="mt-8">
          <DetailCover
            key={project.slug}
            project={project}
          />
        </div>

        {/* Main case study layout */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_320px]">
          <article className="min-w-0 space-y-10">
            {/* Overview */}
            <section aria-labelledby="overview-heading">
              <h2
                id="overview-heading"
                className="text-2xl font-semibold text-text-primary"
              >
                Project Overview
              </h2>

              <p className="mt-4 whitespace-pre-line leading-relaxed text-text-secondary">
                {project.description}
              </p>
            </section>

            {/* Individual contribution */}
            <ProjectCaseStudySection
              id="project-contribution"
              title="My Contribution"
              description={project.personalContribution}
            />

            {/* Business or research problem */}
            <ProjectCaseStudySection
              id="project-problem"
              title="Problem Statement"
              description={project.problemStatement}
            />

            {/* Objectives */}
            <ProjectCaseStudySection
              id="project-objectives"
              title="Project Objectives"
              items={project.objectives}
            />

            {/* Dataset */}
            {project.dataset?.name ? (
              <ProjectCaseStudySection
                id="project-dataset"
                title="Dataset"
              >
                <Card className="p-5 sm:p-6">
                  <h3 className="text-lg font-semibold text-text-primary">
                    {project.dataset.name}
                  </h3>

                  {project.dataset.description ? (
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                      {project.dataset.description}
                    </p>
                  ) : null}

                  {project.dataset.details?.length > 0 ? (
                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-text-secondary marker:text-accent">
                      {project.dataset.details.map(
                        (detail, index) => (
                          <li key={`${index}-${detail}`}>
                            {detail}
                          </li>
                        ),
                      )}
                    </ul>
                  ) : null}
                </Card>
              </ProjectCaseStudySection>
            ) : null}

            {/* Methodology */}
            <ProjectCaseStudySection
              id="project-methodology"
              title="Methodology & Implementation"
              items={project.methodology}
              numbered
            />

            {/* Architecture */}
            <ProjectArchitecture
              stages={project.architecture}
              imagePath={project.architectureImagePath}
              projectTitle={project.title}
            />

            {/* Features */}
            <ProjectCaseStudySection
              id="project-features"
              title="Key Features"
              items={project.keyFeatures}
            />

            {/* Evaluation */}
            <ProjectCaseStudySection
              id="project-evaluation"
              title="Evaluation & Findings"
              items={project.evaluation}
            />

            {/* Quantitative results */}
            <ProjectMetrics
              groups={project.metricGroups}
            />

            {/* Simulation assumptions */}
            <ProjectCaseStudySection
              id="project-assumptions"
              title="Simulation Assumptions"
              items={project.assumptions}
            />

            {/* Business relevance */}
            <ProjectCaseStudySection
              id="project-impact"
              title="Business Impact"
              items={project.businessImpact}
            />

            {/* Research publication */}
            <PublicationDetails project={project} />

            {/* Research team */}
            <ProjectCaseStudySection
              id="project-team"
              title="Team & Supervision"
              items={project.teamInformation}
            />

            {/* Project images */}
            <ProjectGallery
              key={project.slug}
              project={project}
            />

            {/* Limitations */}
            <ProjectCaseStudySection
              id="project-limitations"
              title="Limitations"
              items={project.limitations}
            />

            {/* Future work */}
            <ProjectCaseStudySection
              id="project-future"
              title="Future Improvements"
              items={project.futureImprovements}
            />

            {/* External links */}
            <ProjectResources project={project} />
          </article>

          {/* Sidebar */}
          <ProjectSidebar project={project} />
        </div>

        {/* Related projects */}
        {relatedProjects.length > 0 ? (
          <section
            aria-labelledby="related-projects-heading"
            className="mt-16 border-t border-border pt-10 sm:mt-20"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
                  Continue Exploring
                </p>

                <h2
                  id="related-projects-heading"
                  className="mt-2 text-2xl font-semibold text-text-primary sm:text-3xl"
                >
                  Related Projects
                </h2>
              </div>

              <ButtonLink
                to="/projects"
                variant="secondary"
                size="sm"
              >
                All Projects
                <ArrowRight size={16} aria-hidden="true" />
              </ButtonLink>
            </div>

            <div className="mt-8 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
              {relatedProjects.map((relatedProject) => (
                <ProjectCard
                  key={relatedProject.slug}
                  project={relatedProject}
                />
              ))}
            </div>
          </section>
        ) : null}

        {/* Bottom navigation */}
        <div className="mt-12 flex flex-wrap justify-center gap-3 border-t border-border pt-8">
          <ButtonLink to="/projects">
            <ArrowLeft size={17} aria-hidden="true" />
            Back to All Projects
          </ButtonLink>

          <ButtonLink to="/" variant="secondary">
            Return Home
          </ButtonLink>
        </div>
      </Container>
    </div>
  )
}
