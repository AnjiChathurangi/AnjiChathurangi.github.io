import { useCallback, useState } from 'react'
import { ImageOff, ZoomIn } from 'lucide-react'
import { availablePublicImages } from 'virtual:public-images'

import {
    isPublicImageAvailable,
    resolvePublicAsset,
} from '../../utils/assetPath'

import { ImageViewer } from '../common/ImageViewer'
import { ProjectCaseStudySection } from './ProjectCaseStudySection'

/**
 * Discovers numbered project screenshots automatically.
 * Existing screenshot metadata remains supported.
 */
function getProjectScreenshots(project) {
    const directory = `images/projects/${project.slug}/screenshots/`

    const screenshots = new Map()

    // Preserve explicitly configured screenshots and their alt text.
    for (const screenshot of project.screenshots || []) {
        if (
            screenshot?.imagePath &&
            isPublicImageAvailable(screenshot.imagePath)
        ) {
            screenshots.set(screenshot.imagePath, {
                ...screenshot,
                alt: screenshot.alt || `${project.title} screenshot`,
            })
        }
    }

    // Automatically discover additional numbered screenshots.
    for (const imagePath of availablePublicImages) {
        if (!imagePath.startsWith(directory)) {
            continue
        }

        const filename = imagePath.slice(directory.length)

        const match = filename.match(
            /^screenshot-(\d+)\.(webp|png|jpe?g|avif)$/i,
        )

        if (!match || screenshots.has(imagePath)) {
            continue
        }

        screenshots.set(imagePath, {
            imagePath,
            alt: `${project.title} screenshot ${Number(match[1])}`,
        })
    }

    return [...screenshots.values()].sort((a, b) =>
        a.imagePath.localeCompare(b.imagePath, undefined, {
            numeric: true,
        }),
    )
}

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
        </figure>
    )
}

/**
 * Automatic screenshot gallery with accessible image enlargement.
 * Empty galleries are omitted entirely.
 */
export function ProjectGallery({ project }) {
    const [activeImage, setActiveImage] = useState(null)

    const closeImage = useCallback(() => {
        setActiveImage(null)
    }, [])

    const validScreenshots = getProjectScreenshots(project)

    if (validScreenshots.length === 0) {
        return null
    }

    return (
        <ProjectCaseStudySection
            id="project-gallery"
            title="Project Gallery"
        >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {validScreenshots.map((screenshot) => (
                    <GalleryImage
                        key={screenshot.imagePath}
                        screenshot={screenshot}
                        onEnlarge={setActiveImage}
                    />
                ))}
            </div>

            <ImageViewer
                isOpen={Boolean(activeImage)}
                src={activeImage?.src || ''}
                alt={activeImage?.alt || ''}
                onClose={closeImage}
            />
        </ProjectCaseStudySection>
    )
}