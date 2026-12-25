
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '../common/Badge'
import { Card } from '../common/Card'
import { ProjectCover } from './ProjectCover'

const MAX_VISIBLE_TAGS = 4
const MAX_VISIBLE_HIGHLIGHTS = 2

/**
 * Reusable project preview card.
 *
 * Used by the featured project section, project listing
 * and future related project recommendations.
 */
export function ProjectCard({ project }) {
    const visibleTags = (project.tags || []).slice(
        0,
        MAX_VISIBLE_TAGS,
    )

    const remainingTags = Math.max(
        0,
        (project.tags || []).length - MAX_VISIBLE_TAGS,
    )

    const visibleHighlights = (project.highlights || []).slice(
        0,
        MAX_VISIBLE_HIGHLIGHTS,
    )

    const projectRoute = `/projects/${project.slug}`

    return (
        <Card
            as="article"
            className="group flex h-full min-w-0 flex-col overflow-hidden transition-all duration-300 hover:border-accent/40 hover:shadow-card-hover motion-safe:hover:-translate-y-1"
        >
            <ProjectCover project={project} />

            <div className="flex flex-1 flex-col p-5 sm:p-6">
                {/* Project Category */}
                <div className="mb-3">
                    <p className="font-mono text-[11px] font-medium leading-relaxed tracking-wide text-accent-cool uppercase">
                        {project.category}
                    </p>
                </div>

                {/* Project title */}
                <h3 className="text-xl leading-snug font-semibold tracking-tight text-text-primary">
                    {project.title}
                </h3>

                {/* Project summary */}
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {project.summary}
                </p>

                {/* Key project highlights */}
                {visibleHighlights.length > 0 ? (
                    <ul className="mt-5 space-y-2">
                        {visibleHighlights.map((highlight) => (
                            <li
                                key={highlight}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                            >
                                <CheckCircle2
                                    size={15}
                                    strokeWidth={1.7}
                                    aria-hidden="true"
                                    className="mt-0.5 shrink-0 text-success"
                                />

                                <span>{highlight}</span>
                            </li>
                        ))}
                    </ul>
                ) : null}

                {/* Technology stack */}
                {visibleTags.length > 0 ? (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                        {visibleTags.map((tag) => (
                            <Badge key={tag} variant="cool">
                                {tag}
                            </Badge>
                        ))}

                        {remainingTags > 0 ? (
                            <Badge variant="neutral">
                                +{remainingTags} more
                            </Badge>
                        ) : null}
                    </div>
                ) : null}

                {/* Bottom-aligned case study action */}
                <div className="mt-auto pt-6">
                    <div className="border-t border-border pt-4">
                        <Link
                            to={projectRoute}
                            aria-label={`View case study: ${project.title}`}
                            className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-accent transition-colors duration-150 hover:text-accent-hover"
                        >
                            View Case Study

                            <ArrowUpRight
                                size={17}
                                strokeWidth={1.8}
                                aria-hidden="true"
                                className="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                            />
                        </Link>
                    </div>
                </div>
            </div>
        </Card>
    )
}
