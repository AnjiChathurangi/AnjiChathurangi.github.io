
import { Card } from '../common/Card'
import { ProjectCaseStudySection } from './ProjectCaseStudySection'

/**
 * Displays grouped project metrics with contextual
 * descriptions and responsive metric cards.
 */
export function ProjectMetrics({ groups = [] }) {
    const validGroups = groups.filter(
        (group) => group?.metrics?.length > 0,
    )

    if (validGroups.length === 0) {
        return null
    }

    return (
        <ProjectCaseStudySection
            id="project-results"
            title="Results & Key Metrics"
        >
            <div className="space-y-8">
                {validGroups.map((group, groupIndex) => (
                    <div key={`${groupIndex}-${group.title}`}>
                        <h3 className="text-lg font-semibold text-text-primary">
                            {group.title}
                        </h3>

                        {group.description ? (
                            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                                {group.description}
                            </p>
                        ) : null}

                        <dl className="mt-4 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 xl:grid-cols-3">
                            {group.metrics.map((metric, index) => (
                                <Card
                                    key={`${index}-${metric.label}`}
                                    className="min-w-0 p-5"
                                >
                                    <dt className="text-sm font-medium leading-relaxed text-text-secondary">
                                        {metric.label}
                                    </dt>

                                    <dd className="mt-3 text-2xl font-semibold tracking-tight break-words text-accent tabular-nums sm:text-3xl">
                                        {metric.value}
                                    </dd>

                                    {metric.description ? (
                                        <dd className="mt-2 text-xs leading-relaxed text-text-secondary">
                                            {metric.description}
                                        </dd>
                                    ) : null}
                                </Card>
                            ))}
                        </dl>
                    </div>
                ))}
            </div>
        </ProjectCaseStudySection>
    )
}
