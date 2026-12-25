import { useState } from 'react'
import { ImageOff, ZoomIn } from 'lucide-react'
import { isPublicImageAvailable, resolvePublicAsset } from '../../utils/assetPath'
import { ImageViewer } from '../common/ImageViewer'
import { ProjectCaseStudySection } from './ProjectCaseStudySection'

function GalleryImage({ screenshot, onEnlarge }) {
    const [failed, setFailed] = useState(false)

    const imageUrl = resolvePublicAsset(
        screenshot.imagePath,
    )

    return (
        <figure className="overflow-hidden rounded-xl border border-border bg-surface shadow-card">
            {failed ? (
                <div className="flex aspect-video flex-col items-center justify-center gap-3 bg-bg text-text-secondary">
                    <ImageOff size={32} aria-hidden="true" />

                    <span className="text-sm">
                        Preview unavailable
                    </span>
                </div>
            ) : (
                <button
                    type="button"
                    onClick={() =>
                        onEnlarge({
                            src: imageUrl,
                            alt: screenshot.alt,
                            title: screenshot.title,
                            caption: screenshot.caption,
                        })
                    }
                    aria-label={`Enlarge screenshot: ${screenshot.alt}`}
                    className="group relative block w-full cursor-zoom-in text-left"
                >
                    <img
                        src={imageUrl}
                        alt={screenshot.alt}
                        loading="lazy"
                        decoding="async"
                        onError={() => setFailed(true)}
                        className="aspect-video w-full bg-bg object-contain transition-opacity group-hover:opacity-95"
                    />
                    <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-border bg-surface/90 px-2 py-1 font-mono text-[11px] text-text-primary shadow-xs">
                        <ZoomIn size={12} aria-hidden="true" />
                        <span>Enlarge</span>
                    </span>
                </button>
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
 * Optional screenshot gallery with build-time availability filtering,
 * graceful image fallback, and accessible enlargement viewer.
 */
export function ProjectGallery({ screenshots = [] }) {
    const [activeImage, setActiveImage] = useState(null)

    const validScreenshots = screenshots.filter(
        (item) =>
            item?.imagePath &&
            item?.alt &&
            isPublicImageAvailable(item.imagePath),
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
                        onEnlarge={setActiveImage}
                    />
                ))}
            </div>

            <ImageViewer
                isOpen={Boolean(activeImage)}
                src={activeImage?.src || ''}
                alt={activeImage?.alt || ''}
                title={activeImage?.title}
                caption={activeImage?.caption}
                onClose={() => setActiveImage(null)}
            />
        </ProjectCaseStudySection>
    )
}
