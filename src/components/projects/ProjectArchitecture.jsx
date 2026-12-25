import { useState } from 'react'
import { ArrowDown, Layers3, ZoomIn } from 'lucide-react'
import { isPublicImageAvailable, resolvePublicAsset } from '../../utils/assetPath'
import { ImageViewer } from '../common/ImageViewer'
import { ProjectCaseStudySection } from './ProjectCaseStudySection'

function ArchitectureImage({ imagePath, projectTitle, onEnlarge }) {
    const [failed, setFailed] = useState(false)

    if (!isPublicImageAvailable(imagePath) || failed) {
        return null
    }

    const imageUrl = resolvePublicAsset(imagePath)
    const imageAlt = `${projectTitle} architecture diagram`

    return (
        <figure className="mt-6 overflow-hidden rounded-xl border border-border bg-surface">
            <button
                type="button"
                onClick={() =>
                    onEnlarge({
                        src: imageUrl,
                        alt: imageAlt,
                        title: `${projectTitle} — System Architecture`,
                        caption: 'System architecture diagram',
                    })
                }
                aria-label={`Enlarge architecture diagram for ${projectTitle}`}
                className="group relative block w-full cursor-zoom-in text-left"
            >
                <img
                    src={imageUrl}
                    alt={imageAlt}
                    loading="lazy"
                    decoding="async"
                    onError={() => setFailed(true)}
                    className="h-auto w-full bg-white object-contain p-2 transition-opacity group-hover:opacity-95 sm:p-4"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-border bg-surface/90 px-2.5 py-1 font-mono text-xs text-text-primary shadow-xs">
                    <ZoomIn size={13} aria-hidden="true" />
                    <span>Enlarge Diagram</span>
                </span>
            </button>

            <figcaption className="border-t border-border px-4 py-3 text-center text-xs text-text-secondary">
                System architecture diagram
            </figcaption>
        </figure>
    )
}

/**
 * Responsive architecture flow using verified project stages
 * alongside an optional enlargeable architecture diagram.
 */
export function ProjectArchitecture({
    stages = [],
    imagePath,
    projectTitle,
}) {
    const [activeDiagram, setActiveDiagram] = useState(null)

    const validStages = stages.filter(Boolean)
    const hasArchitectureImage = isPublicImageAvailable(imagePath)

    if (validStages.length === 0 && !hasArchitectureImage) {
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
                <div className="rounded-xl border border-border bg-surface p-5 shadow-card sm:p-8">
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

                                <div className="flex items-center gap-4 rounded-lg border border-nested-border bg-nested-surface p-4">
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

            {hasArchitectureImage ? (
                <ArchitectureImage
                    key={imagePath}
                    imagePath={imagePath}
                    projectTitle={projectTitle}
                    onEnlarge={setActiveDiagram}
                />
            ) : null}

            <ImageViewer
                isOpen={Boolean(activeDiagram)}
                src={activeDiagram?.src || ''}
                alt={activeDiagram?.alt || ''}
                title={activeDiagram?.title}
                caption={activeDiagram?.caption}
                onClose={() => setActiveDiagram(null)}
            />
        </ProjectCaseStudySection>
    )
}
