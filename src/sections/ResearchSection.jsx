
import { useState } from 'react'
import {
    ArrowRight,
    BookOpen,
    BrainCircuit,
    CalendarDays,
    ExternalLink,
    GraduationCap,
    Users,
    ZoomIn,
} from 'lucide-react'
import { motion } from 'motion/react'

import { Badge } from '../components/common/Badge'
import { ButtonLink } from '../components/common/ButtonLink'
import { Card } from '../components/common/Card'
import { Container } from '../components/common/Container'
import { ImageViewer } from '../components/common/ImageViewer'
import { SectionHeading } from '../components/common/SectionHeading'

import { publications } from '../data'
import { isPublicImageAvailable, resolvePublicAsset } from '../utils/assetPath'

function PublicationImage({ publication, onEnlarge }) {
    const [failed, setFailed] = useState(false)

    if (
        !isPublicImageAvailable(publication.imagePath) ||
        failed
    ) {
        return null
    }

    const imageUrl = resolvePublicAsset(publication.imagePath)
    const imageAlt = publication.imageAlt || publication.title

    return (
        <figure className="overflow-hidden rounded-lg border border-border bg-bg">
            <button
                type="button"
                onClick={() =>
                    onEnlarge({
                        src: imageUrl,
                        alt: imageAlt,
                        title: publication.venue || publication.title,
                        caption: publication.title,
                    })
                }
                aria-label={`Enlarge research image: ${imageAlt}`}
                className="group relative block w-full cursor-zoom-in text-left"
            >
                <img
                    src={imageUrl}
                    alt={imageAlt}
                    loading="lazy"
                    decoding="async"
                    onError={() => setFailed(true)}
                    className="max-h-96 w-full object-contain transition-opacity group-hover:opacity-95"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-border bg-surface/90 px-2.5 py-1 font-mono text-xs text-text-primary shadow-xs">
                    <ZoomIn size={13} aria-hidden="true" />
                    <span>Enlarge</span>
                </span>
            </button>
        </figure>
    )
}

function PublicationCard({ publication, onEnlarge }) {
    return (
        <Card as="article" className="overflow-hidden">
            <div className="grid lg:grid-cols-[240px_minmax(0,1fr)]">

                {/* Publication identity */}
                <div className="flex flex-col justify-between gap-8 border-b border-border bg-accent-panel p-6 sm:p-8 lg:border-r lg:border-b-0">

                    <div>
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-accent/25 bg-surface text-accent">
                            <BookOpen size={27} aria-hidden="true" />
                        </div>

                        <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
                            {publication.type || 'Research Publication'}
                        </p>

                        {publication.publisher && (
                            <p className="mt-3 font-heading text-4xl font-bold text-text-primary">
                                {publication.publisher}
                            </p>
                        )}

                        {publication.venue && (
                            <p className="mt-2 text-sm font-medium text-text-secondary">
                                {publication.venue}
                            </p>
                        )}
                    </div>

                    {publication.year && (
                        <div className="flex items-center gap-2 text-sm text-text-secondary">
                            <CalendarDays size={16} aria-hidden="true" />
                            {publication.year}
                        </div>
                    )}
                </div>

                {/* Research content */}
                <div className="min-w-0 space-y-7 p-6 sm:p-8 lg:p-10">

                    <div className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                            <Badge variant="accent">Research Publication</Badge>
                            {publication.type && (
                                <Badge>{publication.type}</Badge>
                            )}
                        </div>

                        <h3 className="font-heading text-xl leading-snug font-semibold text-text-primary sm:text-2xl">
                            {publication.title}
                        </h3>

                        <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                            {publication.abstract}
                        </p>
                    </div>

                    <PublicationImage
                        key={publication.id}
                        publication={publication}
                        onEnlarge={onEnlarge}
                    />

                    {/* Individual contribution */}
                    {publication.contribution && (
                        <div className="rounded-lg border border-nested-border bg-nested-surface p-5 sm:p-6">
                            <div className="mb-3 flex items-center gap-3">
                                <BrainCircuit
                                    size={21}
                                    className="shrink-0 text-accent"
                                    aria-hidden="true"
                                />

                                <h4 className="font-heading font-semibold text-text-primary">
                                    My Research Contribution
                                </h4>
                            </div>

                            <p className="text-sm leading-relaxed text-text-secondary">
                                {publication.contribution}
                            </p>
                        </div>
                    )}

                    {/* Research keywords */}
                    {publication.keywords?.length > 0 && (
                        <div className="space-y-3">
                            <h4 className="text-sm font-semibold text-text-primary">
                                Research Areas
                            </h4>

                            <div className="flex flex-wrap gap-2">
                                {publication.keywords.map((keyword) => (
                                    <Badge key={keyword} variant="cool">
                                        {keyword}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Supervisors */}
                    {publication.supervisors?.length > 0 && (
                        <div className="space-y-3 border-t border-border pt-6">
                            <div className="flex items-center gap-2">
                                <Users
                                    size={18}
                                    className="text-accent"
                                    aria-hidden="true"
                                />

                                <h4 className="text-sm font-semibold text-text-primary">
                                    Research Supervision
                                </h4>
                            </div>

                            <div className="flex flex-wrap gap-x-6 gap-y-3">
                                {publication.supervisors.map((supervisor) => (
                                    <div
                                        key={supervisor}
                                        className="flex items-center gap-2 text-sm text-text-secondary"
                                    >
                                        <GraduationCap
                                            size={16}
                                            className="shrink-0"
                                            aria-hidden="true"
                                        />
                                        {supervisor}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* DOI */}
                    {publication.doi && (
                        <div className="rounded-md border border-nested-border bg-nested-surface px-4 py-3">
                            <p className="font-mono text-xs text-text-secondary">
                                DOI
                            </p>

                            <p className="mt-1 font-mono text-xs break-all text-text-primary sm:text-sm">
                                {publication.doi}
                            </p>
                        </div>
                    )}

                    {/* Publication actions */}
                    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        {publication.url && (
                            <ButtonLink
                                href={publication.url}
                                variant="primary"
                            >
                                <BookOpen size={17} aria-hidden="true" />
                                View Publication
                                <ExternalLink size={14} aria-hidden="true" />
                            </ButtonLink>
                        )}

                        {publication.projectSlug && (
                            <ButtonLink
                                to={`/projects/${publication.projectSlug}`}
                                variant="secondary"
                            >
                                Research Case Study
                                <ArrowRight size={17} aria-hidden="true" />
                            </ButtonLink>
                        )}
                    </div>

                </div>
            </div>
        </Card>
    )
}

export function ResearchSection() {
    const [activeImage, setActiveImage] = useState(null)

    if (!publications.length) {
        return null
    }

    return (
        <section
            id="research"
            aria-labelledby="research-heading"
            className="scroll-mt-20 bg-bg py-section lg:py-section-lg"
        >
            <Container>
                <SectionHeading
                    eyebrow="Academic Research"
                    title="Research & Publications"
                    description="Exploring intelligent systems, adaptive learning, and applied artificial intelligence through academic research."
                    headingId="research-heading"
                />

                <div className="mt-8 space-y-6 lg:mt-10">
                    {publications.map((publication) => (
                        <motion.div
                            key={publication.id}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.4 }}
                        >
                            <PublicationCard
                                publication={publication}
                                onEnlarge={setActiveImage}
                            />
                        </motion.div>
                    ))}
                </div>
            </Container>

            <ImageViewer
                isOpen={Boolean(activeImage)}
                src={activeImage?.src || ''}
                alt={activeImage?.alt || ''}
                title={activeImage?.title}
                caption={activeImage?.caption}
                onClose={() => setActiveImage(null)}
            />
        </section>
    )
}
