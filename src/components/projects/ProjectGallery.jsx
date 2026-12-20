
import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { resolvePublicAsset } from '../../utils/assetPath'
import { ProjectCaseStudySection } from './ProjectCaseStudySection'

function GalleryImage({ screenshot }) {
    const [failed, setFailed] = useState(false)

    const imageUrl = resolvePublicAsset(
        screenshot.imagePath,
    )

    return (
        <figure className="overflow-hidden rounded-xl border border-border bg-surface">
            {failed ? (
                <div className="flex aspect-video flex-col items-center justify-center gap-3 bg-bg text-text-secondary">
                    <ImageOff size={32} aria-hidden="true" />

                    <span className="text-sm">
                        Preview unavailable
                    </span>
                </div>
            ) : (
                <a
                    href={imageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open full-size image: ${screenshot.alt}`}
                    className="block cursor-zoom-in"
                >
                    <img
                        src={imageUrl}
                        alt={screenshot.alt}
                        loading="lazy"
                        decoding="async"
                        onError={() => setFailed(true)}
                        className="aspect-video w-full bg-bg object-contain"
                    />
                </a>
            )}

            {screenshot.title || screenshot.caption ? (
                <figcaption className="border-t border-border p-4">
                    {screenshot.title ? (
                        <p className="font-medium text-text-primary">
                            {screenshot.title}
                        </p>
                    ) : null}

                    {screenshot.caption ? (
                        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                            {screenshot.caption}
                        </p>
                    ) : null}
                </figcaption>
            ) : null}
        </figure>
    )
}

/**
 * Optional screenshot gallery with graceful image fallback.
 */
export function ProjectGallery({ screenshots = [] }) {
    const validScreenshots = screenshots.filter(
        (item) => item?.imagePath && item?.alt,
    )

    if (validScreenshots.length === 0) {
        return null
    }

    return (
        <ProjectCaseStudySection
            id="project-gallery"
            title="Project Gallery"
            description="Screenshots and visual examples from the project implementation."
        >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {validScreenshots.map((screenshot, index) => (
                    <GalleryImage
                        key={`${index}-${screenshot.imagePath}`}
                        screenshot={screenshot}
                    />
                ))}
            </div>
        </ProjectCaseStudySection>
    )
}
