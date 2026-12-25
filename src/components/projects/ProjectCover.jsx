
import { useState } from 'react'
import {
    BrainCircuit,
    Wallet,
    GraduationCap,
    Sprout,
    ChartNoAxesCombined,
    Database,
    ShoppingCart,
    Car,
    CalendarHeart,
    Package,
    ClipboardList,
    FolderCode,
} from 'lucide-react'
import { isPublicImageAvailable, resolvePublicAsset } from '../../utils/assetPath'

const PROJECT_ICONS = {
    BrainCircuit,
    Wallet,
    GraduationCap,
    Sprout,
    ChartNoAxesCombined,
    Database,
    ShoppingCart,
    Car,
    CalendarHeart,
    Package,
    ClipboardList,
}

/**
 * Theme-aware project cover with local image support
 * and a designed fallback for unavailable images.
 */
export function ProjectCover({ project, className = '' }) {
    const [failedImage, setFailedImage] = useState(null)

    const Icon = PROJECT_ICONS[project.icon] || FolderCode

    const imageUrl =
        isPublicImageAvailable(project.imagePath)
            ? resolvePublicAsset(project.imagePath)
            : ''

    const showImage =
        Boolean(imageUrl) && failedImage !== imageUrl

    return (
        <div
            className={`relative aspect-video w-full overflow-hidden border-b border-border bg-accent-panel ${className}`.trim()}
        >
            {showImage ? (
                <img
                    src={imageUrl}
                    alt={project.imageAlt || project.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                    onError={() => setFailedImage(imageUrl)}
                />
            ) : (
                <div
                    aria-hidden="true"
                    className="relative flex h-full w-full items-center justify-center overflow-hidden"
                >
                    {/* Subtle technical grid */}
                    <div
                        className="absolute inset-0 opacity-[0.07]"
                        style={{
                            backgroundImage:
                                'linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)',
                            backgroundSize: '24px 24px',
                        }}
                    />

                    {/* Decorative background elements */}
                    <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full border border-accent/15" />

                    <div className="absolute -right-4 -top-6 h-32 w-32 rounded-full border border-accent/10" />

                    <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-accent/5" />

                    {/* Central icon */}
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-accent/20 bg-surface/80 shadow-sm transition-transform duration-300 motion-safe:group-hover:scale-105 sm:h-24 sm:w-24">
                        <Icon
                            size={42}
                            strokeWidth={1.4}
                            className="text-accent dark:text-accent-cool"
                        />
                    </div>

                    {/* Project reference */}
                    <span className="absolute left-4 top-4 font-mono text-[10px] font-medium tracking-widest text-text-secondary">
                        PROJECT / {String(project.displayOrder).padStart(2, '0')}
                    </span>

                    <span className="absolute bottom-4 right-4 font-mono text-[10px] tracking-widest text-accent uppercase">
                        Portfolio
                    </span>
                </div>
            )}
        </div>
    )
}
