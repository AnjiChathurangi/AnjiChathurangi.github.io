
import { useState } from 'react'
import {
    ArrowUpRight,
    Check,
    Copy,
    Download,
    GitFork,
    Mail,
    MapPin,
    Users,
} from 'lucide-react'
import { motion } from 'motion/react'

import { ButtonLink } from '../components/common/ButtonLink'
import { Card } from '../components/common/Card'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'

import { profile } from '../data'
import { resolvePublicAsset } from '../utils/assetPath'

const SOCIAL_DETAILS = {
    linkedin: {
        icon: Users,
        description: 'Connect professionally and explore my career background.',
    },
    github: {
        icon: GitFork,
        description: 'Explore my technical projects and development work.',
    },
}

/**
 * Email contact card with direct email and clipboard functionality.
 */
function EmailContactCard({ email }) {
    const [copyStatus, setCopyStatus] = useState('idle')

    const handleCopyEmail = async () => {
        try {
            if (!navigator.clipboard?.writeText) {
                throw new Error('Clipboard unavailable')
            }

            await navigator.clipboard.writeText(email)
            setCopyStatus('success')
        } catch {
            setCopyStatus('error')
        }
    }

    return (
        <Card
            as="article"
            className="flex h-full min-w-0 flex-col justify-center p-6 sm:p-8"
        >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-accent/25 bg-accent-surface text-accent">
                <Mail size={26} aria-hidden="true" />
            </div>

            <h3 className="mt-5 font-heading text-xl font-semibold text-text-primary">
                Email Address
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                Reach out directly for professional enquiries,
                collaborations, or project discussions.
            </p>

            <a
                href={`mailto:${email}`}
                className="mt-5 text-sm font-medium break-all text-accent transition-colors hover:underline sm:text-base"
            >
                {email}
            </a>

            <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink
                    href={`mailto:${email}`}
                    variant="primary"
                >
                    <Mail size={16} aria-hidden="true" />
                    Email Me
                </ButtonLink>

                <ButtonLink
                    onClick={handleCopyEmail}
                    variant="secondary"
                >
                    {copyStatus === 'success' ? (
                        <Check size={16} aria-hidden="true" />
                    ) : (
                        <Copy size={16} aria-hidden="true" />
                    )}

                    {copyStatus === 'success'
                        ? 'Copied!'
                        : 'Copy Email'}
                </ButtonLink>
            </div>

            <p
                role="status"
                aria-live="polite"
                className="mt-3 min-h-5 text-xs text-text-secondary"
            >
                {copyStatus === 'success' &&
                    'Email address copied to clipboard.'}

                {copyStatus === 'error' &&
                    'Unable to copy automatically. Please select and copy the email address manually.'}
            </p>
        </Card>
    )
}

/**
 * External professional profile card.
 */
function SocialContactCard({ social }) {
    const details = SOCIAL_DETAILS[social.id]

    if (!details) {
        return null
    }

    const Icon = details.icon

    return (
        <Card
            as="article"
            className="flex h-full min-w-0 flex-col p-5 sm:p-6"
        >
            <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-accent-surface text-accent-cool">
                <Icon size={22} aria-hidden="true" />
            </div>

            <h3 className="mt-4 font-heading text-lg font-semibold text-text-primary">
                {social.label}
            </h3>

            <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                {details.description}
            </p>

            <div className="mt-5">
                <ButtonLink
                    href={social.url}
                    variant="ghost"
                    size="sm"
                    ariaLabel={`View ${social.label} profile`}
                >
                    View Profile
                    <ArrowUpRight size={15} aria-hidden="true" />
                </ButtonLink>
            </div>
        </Card>
    )
}

/**
 * Professional contact section.
 * All contact information is sourced from centralized profile data.
 * No backend or external form service is required.
 */
export function ContactSection() {
    const email = profile.email?.trim()

    const resumeHref =
        profile.resumeAvailable && profile.resumePath
            ? resolvePublicAsset(profile.resumePath)
            : ''

    const socialLinks = profile.socialLinks.filter(
        (item) =>
            SOCIAL_DETAILS[item.id] &&
            typeof item.url === 'string' &&
            /^https:\/\//i.test(item.url),
    )

    return (
        <section
            id="contact"
            aria-labelledby="contact-heading"
            className="scroll-mt-20 border-t border-border bg-bg py-section lg:py-section-lg"
        >
            <Container>
                <SectionHeading
                    eyebrow="Get in Touch"
                    title="Let's Connect"
                    description="Interested in connecting, discussing data-driven solutions, exploring professional collaborations, or learning more about my projects? I'd be happy to hear from you."
                    headingId="contact-heading"
                />

                <div className="mt-8 grid items-stretch gap-5 lg:mt-10 lg:grid-cols-12">
                    {/* Primary contact method */}
                    {email && (
                        <motion.div
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.35 }}
                            className="flex min-w-0 flex-col lg:col-span-7"
                        >
                            <EmailContactCard email={email} />
                        </motion.div>
                    )}

                    {/* Professional profiles */}
                    {socialLinks.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{
                                duration: 0.35,
                                delay: 0.06,
                            }}
                            className={`grid min-w-0 gap-5 sm:grid-cols-2 ${email
                                ? 'lg:col-span-5 lg:grid-cols-1'
                                : 'lg:col-span-12'
                                }`}
                        >
                            {socialLinks.map((social) => (
                                <SocialContactCard
                                    key={social.id}
                                    social={social}
                                />
                            ))}
                        </motion.div>
                    )}
                </div>

                {/* Location and downloadable CV */}
                {(profile.location || resumeHref) && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.35 }}
                        className="mt-6"
                    >
                        <Card className="flex flex-col items-start justify-between gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
                            {profile.location && (
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-accent-surface text-accent">
                                        <MapPin
                                            size={21}
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <div>
                                        <p className="text-xs text-text-secondary">
                                            Based In
                                        </p>

                                        <p className="mt-1 font-medium text-text-primary">
                                            {profile.location}
                                        </p>
                                    </div>
                                </div>
                            )}

                            {resumeHref && (
                                <ButtonLink
                                    href={resumeHref}
                                    download="Anjana_Kuruppuarachchi_CV.pdf"
                                    variant="secondary"
                                >
                                    <Download
                                        size={17}
                                        aria-hidden="true"
                                    />
                                    Download My CV
                                </ButtonLink>
                            )}
                        </Card>
                    </motion.div>
                )}
            </Container>
        </section>
    )
}
