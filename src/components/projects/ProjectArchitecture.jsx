
import { useState } from 'react'
import { ArrowDown, Layers3 } from 'lucide-react'
import { resolvePublicAsset } from '../../utils/assetPath'
import { ProjectCaseStudySection } from './ProjectCaseStudySection'

function ArchitectureImage({ imagePath, projectTitle }) {
    const [failed, setFailed] = useState(false)

    if (!imagePath || failed) {
        return null
    }

    return (
        <figure className="mt-6 overflow-hidden rounded-xl border border-border bg-surface">
            <img
                src={resolvePublicAsset(imagePath)}
                alt={`${projectTitle} architecture diagram`}
                loading="lazy"
                decoding="async"
                onError={() => setFailed(true)}
                className="h-auto w-full object-contain"
            />

            <figcaption className="border-t border-border px-4 py-3 text-center text-xs text-text-secondary">
                System architecture diagram
            </figcaption>
        </figure>
    )
}

/**
 * Responsive architecture flow using verified project stages.
 */
export function ProjectArchitecture({
    stages = [],
    imagePath,
    projectTitle,
}) {
    const validStages = stages.filter(Boolean)

    if (validStages.length === 0 && !imagePath) {
        return null
    }

    return (
        <ProjectCaseStudySection
            id="project-architecture"
            title="System Architecture"
            description={
                validStages.length > 0
                    ? 'A high-level view of the main components and processing stages.'
                    : undefined
            }
        >
            {validStages.length > 0 ? (
                <div className="rounded-xl border border-border bg-surface p-5 sm:p-8">
                    <ol className="mx-auto max-w-xl">
                        {validStages.map((stage, index) => (
                            <li key={`${index}-${stage}`}>
                                {index > 0 ? (
                                    <div className="flex justify-center py-3">
                                        <ArrowDown
                                            size={20}
                                            aria-hidden="true"
                                            className="text-accent"
                                        />
                                    </div>
                                ) : null}

                                <div className="flex items-center gap-4 rounded-lg border border-border bg-bg p-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent-surface">
                                        <Layers3
                                            size={20}
                                            aria-hidden="true"
                                            className="text-accent-cool"
                                        />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="font-mono text-xs tracking-wider text-text-secondary uppercase">
                                            Stage {String(index + 1).padStart(2, '0')}
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-text-primary sm:text-base">
                                            {stage}
                                        </p>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            ) : null}

            {imagePath ? (
                <ArchitectureImage
                    key={imagePath}
                    imagePath={imagePath}
                    projectTitle={projectTitle}
                />
            ) : null}
        </ProjectCaseStudySection>
    )
}
