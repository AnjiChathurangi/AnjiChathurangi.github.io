
import { useState } from 'react'
import {
    Award,
    BookOpen,
    BrainCircuit,
    CalendarDays,
    ChevronDown,
    ChevronUp,
    Code,
    ExternalLink,
    FileText,
    GraduationCap,
} from 'lucide-react'
import { motion } from 'motion/react'

import { Badge } from '../components/common/Badge'
import { ButtonLink } from '../components/common/ButtonLink'
import { Card } from '../components/common/Card'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'

import { certifications } from '../data'
import { isPublicImageAvailable, resolvePublicAsset } from '../utils/assetPath'

const INITIAL_VISIBLE_COUNT = 6

const CATEGORY_ICONS = {
    'AI & Cloud Computing': BrainCircuit,
    'Machine Learning': GraduationCap,
    Programming: Code,
    'Academic Research': BookOpen,
}

const sortedCertifications = [...certifications].sort(
    (a, b) => a.displayOrder - b.displayOrder,
)

function CertificationLogo({ certification }) {
    const [failed, setFailed] = useState(false)

    const Icon =
        CATEGORY_ICONS[certification.category] || Award

    const showLogo =
        isPublicImageAvailable(certification.logoPath) &&
        !failed

    return (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-accent-surface text-accent">
            {showLogo ? (
                <img
                    src={resolvePublicAsset(certification.logoPath)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={() => setFailed(true)}
                    className="h-full w-full bg-white object-contain p-1.5"
                />
            ) : (
                <Icon size={24} aria-hidden="true" />
            )}
        </div>
    )
}

function CertificatePreview({ certification }) {
    const [failed, setFailed] = useState(false)

    if (
        !isPublicImageAvailable(certification.imagePath) ||
        failed
    ) {
        return null
    }

    const imageUrl = resolvePublicAsset(
        certification.imagePath,
    )

    return (
        <a
            href={imageUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View certificate image: ${certification.title}`}
            className="block overflow-hidden rounded-md border border-border bg-bg"
        >
            <img
                src={imageUrl}
                alt={`${certification.title} certificate`}
                loading="lazy"
                decoding="async"
                onError={() => setFailed(true)}
                className="aspect-video w-full object-contain"
            />
        </a>
    )
}

function CertificationCard({ certification }) {
    const hasActions =
        certification.certificatePath ||
        certification.credentialUrl

    return (
        <Card
            as="article"
            className="flex h-full min-w-0 flex-col p-5 sm:p-6"
        >
            {/* Issuing organization */}
            <div className="flex items-center gap-3">
                <CertificationLogo
                    key={certification.logoPath || certification.id}
                    certification={certification}
                />

                <div className="min-w-0">
                    <p className="text-sm font-semibold text-text-primary">
                        {certification.issuer}
                    </p>

                    <div className="mt-1 flex items-center gap-1.5 text-xs text-text-secondary">
                        <CalendarDays
                            size={13}
                            className="shrink-0"
                            aria-hidden="true"
                        />

                        {certification.issueDate}
                    </div>
                </div>
            </div>

            {/* Credential information */}
            <div className="mt-5 flex flex-1 flex-col gap-3">
                <div className="flex flex-wrap gap-2">
                    <Badge variant="cool">
                        {certification.category}
                    </Badge>
                </div>

                <h3 className="font-heading text-lg leading-snug font-semibold text-text-primary">
                    {certification.title}
                </h3>

                <p className="text-xs text-text-secondary">
                    {certification.type}
                </p>

                {certification.description && (
                    <p className="text-sm leading-relaxed text-text-secondary">
                        {certification.description}
                    </p>
                )}

                {certification.skills?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                        {certification.skills.map((skill) => (
                            <Badge key={skill}>{skill}</Badge>
                        ))}
                    </div>
                )}

                <CertificatePreview
                    key={certification.imagePath || certification.id}
                    certification={certification}
                />

                {certification.credentialId && (
                    <div className="mt-auto pt-2">
                        <p className="font-mono text-xs text-text-secondary">
                            {certification.id === 'python-for-beginners'
                                ? 'Verification Code'
                                : 'Credential ID'}
                        </p>

                        <p className="mt-1 font-mono text-xs break-all text-text-primary">
                            {certification.credentialId}
                        </p>
                    </div>
                )}

                {certification.expiryDate && (
                    <p className="text-xs text-text-secondary">
                        Expires: {certification.expiryDate}
                    </p>
                )}
            </div>

            {/* Certificate actions */}
            {hasActions && (
                <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
                    {certification.certificatePath && (
                        <ButtonLink
                            href={resolvePublicAsset(
                                certification.certificatePath,
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="secondary"
                            size="sm"
                            ariaLabel={`View certificate: ${certification.title}`}
                            className="flex-1"
                        >
                            <FileText size={15} aria-hidden="true" />
                            View Certificate
                        </ButtonLink>
                    )}

                    {certification.credentialUrl && (
                        <ButtonLink
                            href={certification.credentialUrl}
                            variant="secondary"
                            size="sm"
                            ariaLabel={`Verify credential: ${certification.title}`}
                            className="flex-1"
                        >
                            Verify Credential
                            <ExternalLink
                                size={14}
                                aria-hidden="true"
                            />
                        </ButtonLink>
                    )}
                </div>
            )}
        </Card>
    )
}

export function CertificationsSection() {
    const [expanded, setExpanded] = useState(false)

    if (!sortedCertifications.length) {
        return null
    }

    const visibleCertifications = expanded
        ? sortedCertifications
        : sortedCertifications.slice(
            0,
            INITIAL_VISIBLE_COUNT,
        )

    const institutionCount = new Set(
        sortedCertifications.map((item) => item.issuer),
    ).size

    const hasMore =
        sortedCertifications.length > INITIAL_VISIBLE_COUNT

    return (
        <section
            id="certifications"
            aria-labelledby="certifications-heading"
            className="scroll-mt-20 bg-bg py-section lg:py-section-lg"
        >
            <Container>
                <SectionHeading
                    eyebrow="Continuous Learning"
                    title="Certifications & Professional Development"
                    description="Expanding my technical knowledge through structured learning, industry-focused credentials, and continuous professional development."
                    headingId="certifications-heading"
                />

                {/* Credential summary */}
                <div className="mt-5 flex flex-wrap items-center gap-2">
                    <Badge variant="accent">
                        <Award size={14} aria-hidden="true" />
                        {sortedCertifications.length} Credentials
                    </Badge>

                    <Badge>
                        <GraduationCap
                            size={14}
                            aria-hidden="true"
                        />
                        {institutionCount} Institutions
                    </Badge>
                </div>

                {/* Responsive credential grid */}
                <div
                    id="certifications-grid"
                    className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 lg:mt-10"
                >
                    {visibleCertifications.map(
                        (certification, index) => (
                            <motion.div
                                key={certification.id}
                                initial={{ opacity: 0, y: 14 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.1 }}
                                transition={{
                                    duration: 0.35,
                                    delay: (index % 3) * 0.05,
                                }}
                                className="h-full min-w-0"
                            >
                                <CertificationCard
                                    certification={certification}
                                />
                            </motion.div>
                        ),
                    )}
                </div>

                {/* Expand or collapse credentials */}
                {hasMore && (
                    <div className="mt-8 flex flex-col items-center gap-3">
                        <ButtonLink
                            variant="secondary"
                            ariaExpanded={expanded}
                            ariaControls="certifications-grid"
                            onClick={() => setExpanded((value) => !value)}
                        >
                            {expanded
                                ? 'Show Fewer Certifications'
                                : `Show All Certifications (${sortedCertifications.length})`}

                            {expanded ? (
                                <ChevronUp size={17} aria-hidden="true" />
                            ) : (
                                <ChevronDown size={17} aria-hidden="true" />
                            )}
                        </ButtonLink>

                        <p
                            role="status"
                            className="text-xs text-text-secondary"
                        >
                            Showing {visibleCertifications.length} of{' '}
                            {sortedCertifications.length} credentials
                        </p>
                    </div>
                )}
            </Container>
        </section>
    )
}
