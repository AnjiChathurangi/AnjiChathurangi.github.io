import { useState } from 'react'
import {
    CalendarDays,
    Clock,
    Code,
    Globe,
    GraduationCap,
    HeartHandshake,
    MapPin,
    Monitor,
    Users,
    ZoomIn,
} from 'lucide-react'
import { motion } from 'motion/react'

import { Badge } from '../components/common/Badge'
import { Card } from '../components/common/Card'
import { Container } from '../components/common/Container'
import { ImageViewer } from '../components/common/ImageViewer'
import { SectionHeading } from '../components/common/SectionHeading'

import { volunteering } from '../data'
import { isPublicImageAvailable, resolvePublicAsset } from '../utils/assetPath'

const ACTIVITY_ICONS = {
    monitor: Monitor,
    code: Code,
    graduation: GraduationCap,
    users: Users,
}

function VolunteerImage({ imagePath, alt, caption, title, onEnlarge }) {
    const [failed, setFailed] = useState(false)

    if (!isPublicImageAvailable(imagePath) || failed) {
        return null
    }

    const imageUrl = resolvePublicAsset(imagePath)

    return (
        <figure className="overflow-hidden rounded-lg border border-border bg-bg">
            <button
                type="button"
                onClick={() =>
                    onEnlarge({
                        src: imageUrl,
                        alt,
                        title,
                        caption,
                    })
                }
                aria-label={`Enlarge photograph: ${alt}`}
                className="group relative block w-full cursor-zoom-in text-left"
            >
                <img
                    src={imageUrl}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                    onError={() => setFailed(true)}
                    className="aspect-video w-full object-cover transition-opacity group-hover:opacity-90"
                />
                <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-border bg-surface/90 px-2 py-1 font-mono text-[11px] text-text-primary shadow-xs">
                    <ZoomIn size={12} aria-hidden="true" />
                    <span>View</span>
                </span>
            </button>

            {caption && (
                <figcaption className="px-4 py-3 text-xs leading-relaxed text-text-secondary">
                    {caption}
                </figcaption>
            )}
        </figure>
    )
}

function ActivityCard({ activity }) {
    const Icon = ACTIVITY_ICONS[activity.icon] || HeartHandshake

    return (
        <div className="flex items-start gap-4 rounded-lg border border-nested-border bg-nested-surface p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent-surface text-accent">
                <Icon size={20} aria-hidden="true" />
            </div>

            <div className="min-w-0 space-y-2">
                <h4 className="text-sm font-semibold text-text-primary">
                    {activity.title}
                </h4>

                <p className="text-sm leading-relaxed text-text-secondary">
                    {activity.description}
                </p>
            </div>
        </div>
    )
}

function GlobalVillageSubsection({ section, onEnlarge }) {
    if (!section) {
        return null
    }

    const paragraphs = Array.isArray(section.description)
        ? section.description
        : section.description
            ? [section.description]
            : []

    const availablePhotos = (section.photos || []).filter(
        (photo) => photo?.imagePath && photo?.alt && isPublicImageAvailable(photo.imagePath),
    )

    return (
        <div className="space-y-6 border-t border-border pt-8">
            <div className="rounded-lg border border-nested-border bg-nested-surface p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="accent">Cultural Exchange</Badge>
                    {section.organization ? (
                        <Badge variant="cool">{section.organization}</Badge>
                    ) : null}
                </div>

                <h4 className="mt-3 font-heading text-lg font-semibold text-text-primary sm:text-xl">
                    {section.title}
                </h4>

                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs text-text-secondary sm:text-sm">
                    {section.date ? (
                        <span className="inline-flex items-center gap-1.5">
                            <CalendarDays size={15} className="text-accent-cool" aria-hidden="true" />
                            <span>{section.date}</span>
                        </span>
                    ) : null}

                    {section.location ? (
                        <span className="inline-flex items-center gap-1.5">
                            <MapPin size={15} className="text-accent-cool" aria-hidden="true" />
                            <span>{section.location}</span>
                        </span>
                    ) : null}
                </div>

                {paragraphs.length > 0 ? (
                    <div className="mt-4 space-y-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                        {paragraphs.map((text, index) => (
                            <p key={`gv-p-${index}`}>{text}</p>
                        ))}
                    </div>
                ) : null}

                {section.contributions?.length > 0 ? (
                    <div className="mt-6 border-t border-border pt-5">
                        <h5 className="font-mono text-xs font-medium tracking-wider text-text-secondary uppercase">
                            Key Contributions
                        </h5>
                        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-text-secondary">
                            {section.contributions.map((point) => (
                                <li key={point} className="flex items-start gap-2.5">
                                    <span
                                        aria-hidden="true"
                                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                                    />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ) : null}

                {section.skills?.length > 0 ? (
                    <div className="mt-6 border-t border-border pt-5">
                        <h5 className="text-sm font-semibold text-text-primary">
                            Skills Demonstrated
                        </h5>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {section.skills.map((skill) => (
                                <Badge key={skill} variant="cool">
                                    {skill}
                                </Badge>
                            ))}
                        </div>
                    </div>
                ) : null}
            </div>

            {availablePhotos.length > 0 ? (
                <div className="space-y-4">
                    <h5 className="font-heading text-base font-semibold text-text-primary">
                        Global Village Gallery
                    </h5>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {availablePhotos.map((photo) => (
                            <VolunteerImage
                                key={photo.imagePath}
                                imagePath={photo.imagePath}
                                alt={photo.alt}
                                caption={photo.caption}
                                title={section.title}
                                onEnlarge={onEnlarge}
                            />
                        ))}
                    </div>
                </div>
            ) : null}
        </div>
    )
}

function VolunteeringCard({ item, onEnlarge }) {
    const photos = (item.photos || []).filter(
        (photo) => photo?.imagePath && photo?.alt && isPublicImageAvailable(photo.imagePath),
    )
    const hasCoverImage = isPublicImageAvailable(item.imagePath)

    return (
        <Card as="article" className="overflow-hidden">

            {/* Experience header */}
            <div className="border-b border-border bg-accent-panel p-6 sm:p-8 lg:p-10">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start">

                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-surface text-accent">
                        <Globe size={32} aria-hidden="true" />
                    </div>

                    <div className="min-w-0 flex-1">
                        <div className="mb-3 flex flex-wrap gap-2">
                            <Badge variant="accent">
                                International Volunteering
                            </Badge>

                            {item.duration && (
                                <Badge>{item.duration}</Badge>
                            )}
                        </div>

                        <h3 className="font-heading text-2xl font-semibold text-text-primary sm:text-3xl">
                            {item.program || item.role}
                        </h3>

                        <p className="mt-2 text-base font-medium text-accent">
                            {item.organization} — {item.role}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm text-text-secondary">
                            {item.location && (
                                <div className="flex items-center gap-2">
                                    <MapPin size={16} aria-hidden="true" />
                                    {item.location}
                                </div>
                            )}

                            <div className="flex items-center gap-2">
                                <CalendarDays size={16} aria-hidden="true" />
                                <span>
                                    {item.startDate}
                                    {item.endDate && ` – ${item.endDate}`}
                                </span>
                            </div>

                            {item.duration && (
                                <div className="flex items-center gap-2">
                                    <Clock size={16} aria-hidden="true" />
                                    {item.duration}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Experience content */}
            <div className="space-y-8 p-6 sm:p-8 lg:p-10">

                <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">

                    <div className="space-y-4">
                        <h4 className="font-heading text-lg font-semibold text-text-primary">
                            About the Experience
                        </h4>

                        <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                            {item.description}
                        </p>

                        {hasCoverImage && (
                            <VolunteerImage
                                key={item.imagePath}
                                imagePath={item.imagePath}
                                alt={item.imageAlt || item.program || item.role}
                                title={item.program || item.role}
                                onEnlarge={onEnlarge}
                            />
                        )}
                    </div>

                    {/* Placement details */}
                    <div className="space-y-5 rounded-lg border border-nested-border bg-nested-surface p-5">
                        {item.hostOrganization && (
                            <div>
                                <p className="font-mono text-xs tracking-wide text-text-secondary uppercase">
                                    Host Organization
                                </p>

                                <p className="mt-2 text-sm font-semibold text-text-primary">
                                    {item.hostOrganization}
                                </p>
                            </div>
                        )}

                        {item.institution && (
                            <div>
                                <p className="font-mono text-xs tracking-wide text-text-secondary uppercase">
                                    Placement Institution
                                </p>

                                <p className="mt-2 text-sm leading-relaxed font-semibold text-text-primary">
                                    {item.institution}
                                </p>
                            </div>
                        )}

                        {item.location && (
                            <div>
                                <p className="font-mono text-xs tracking-wide text-text-secondary uppercase">
                                    Location
                                </p>

                                <p className="mt-2 text-sm font-semibold text-text-primary">
                                    {item.location}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Contribution areas */}
                {item.activities?.length > 0 && (
                    <div className="space-y-4 border-t border-border pt-8">
                        <h4 className="font-heading text-lg font-semibold text-text-primary">
                            Areas of Contribution
                        </h4>

                        <div className="grid gap-4 md:grid-cols-2">
                            {item.activities.map((activity) => (
                                <ActivityCard
                                    key={activity.title}
                                    activity={activity}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* Educational focus */}
                {item.learningAreas?.length > 0 && (
                    <div className="space-y-3">
                        <h4 className="text-sm font-semibold text-text-primary">
                            Educational Focus Areas
                        </h4>

                        <div className="flex flex-wrap gap-2">
                            {item.learningAreas.map((area) => (
                                <Badge key={area} variant="cool">
                                    {area}
                                </Badge>
                            ))}
                        </div>
                    </div>
                )}

                {/* Professional skills */}
                {item.skills?.length > 0 && (
                    <div className="space-y-3">
                        <h4 className="text-sm font-semibold text-text-primary">
                            Skills Demonstrated
                        </h4>

                        <div className="flex flex-wrap gap-2">
                            {item.skills.map((skill) => (
                                <Badge key={skill} variant="accent">
                                    {skill}
                                </Badge>
                            ))}
                        </div>
                    </div>
                )}

                {/* Professional development */}
                {item.reflection && (
                    <div className="rounded-lg border border-nested-border bg-nested-surface p-5 sm:p-6">
                        <div className="mb-3 flex items-center gap-3">
                            <HeartHandshake
                                size={22}
                                className="shrink-0 text-accent"
                                aria-hidden="true"
                            />

                            <h4 className="font-heading font-semibold text-text-primary">
                                Professional &amp; Personal Development
                            </h4>
                        </div>

                        <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                            {item.reflection}
                        </p>
                    </div>
                )}

                {/* Optional Global Classroom photograph gallery */}
                {photos.length > 0 && (
                    <div className="space-y-4 border-t border-border pt-8">
                        <h4 className="font-heading text-lg font-semibold text-text-primary">
                            Global Classroom Gallery
                        </h4>

                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {photos.map((photo) => (
                                <VolunteerImage
                                    key={photo.imagePath}
                                    imagePath={photo.imagePath}
                                    alt={photo.alt}
                                    caption={photo.caption}
                                    title={item.program || item.role}
                                    onEnlarge={onEnlarge}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* Dedicated Global Village subsection */}
                {item.globalVillage ? (
                    <GlobalVillageSubsection
                        section={item.globalVillage}
                        onEnlarge={onEnlarge}
                    />
                ) : null}

            </div>
        </Card>
    )
}

export function VolunteeringSection() {
    const [activePhoto, setActivePhoto] = useState(null)

    if (!volunteering.length) {
        return null
    }

    return (
        <section
            id="volunteering"
            aria-labelledby="volunteering-heading"
            className="scroll-mt-20 border-y border-border bg-section-alt py-section lg:py-section-lg"
        >
            <Container>
                <SectionHeading
                    eyebrow="Beyond Academics"
                    title="Volunteering & International Experience"
                    description="Contributing to communities through technology education, knowledge sharing, and cross-cultural collaboration."
                    headingId="volunteering-heading"
                />

                <div className="mt-8 space-y-6 lg:mt-10">
                    {volunteering.map((item) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.4 }}
                        >
                            <VolunteeringCard
                                item={item}
                                onEnlarge={setActivePhoto}
                            />
                        </motion.div>
                    ))}
                </div>
            </Container>

            <ImageViewer
                isOpen={Boolean(activePhoto)}
                src={activePhoto?.src || ''}
                alt={activePhoto?.alt || ''}
                title={activePhoto?.title}
                caption={activePhoto?.caption}
                onClose={() => setActivePhoto(null)}
            />
        </section>
    )
}
