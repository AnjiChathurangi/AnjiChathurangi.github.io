
import {
    ArrowRight,
    Award,
    BookOpen,
    ExternalLink,
    GraduationCap,
    Trophy,
} from 'lucide-react'
import { motion } from 'motion/react'

import { Badge } from '../components/common/Badge'
import { ButtonLink } from '../components/common/ButtonLink'
import { Card } from '../components/common/Card'
import { Container } from '../components/common/Container'
import { SectionHeading } from '../components/common/SectionHeading'

import { achievements } from '../data'
import { scrollToSectionElement } from '../hooks/useSectionNavigation'

const ACHIEVEMENT_ICONS = {
    award: Award,
    graduation: GraduationCap,
    book: BookOpen,
    trophy: Trophy,
}

const sortedAchievements = [...achievements].sort(
    (a, b) => a.displayOrder - b.displayOrder,
)

function AchievementCard({ achievement }) {
    const Icon =
        ACHIEVEMENT_ICONS[achievement.icon] || Award

    const hasActions =
        achievement.url ||
        achievement.projectSlug ||
        achievement.sectionId

    return (
        <Card
            as="article"
            className="flex h-full min-w-0 flex-col p-6 sm:p-7"
        >
            {/* Recognition icon */}
            <div className="flex items-start justify-between gap-3">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent-surface text-accent">
                    <Icon size={28} aria-hidden="true" />
                </div>

                {achievement.category && (
                    <Badge variant="accent">
                        {achievement.category}
                    </Badge>
                )}
            </div>

            {/* Achievement content */}
            <div className="mt-6 flex flex-1 flex-col gap-3">
                <h3 className="font-heading text-xl leading-snug font-semibold text-text-primary">
                    {achievement.title}
                </h3>

                <div className="space-y-1">
                    <p className="text-sm font-medium text-accent">
                        {achievement.issuer}
                    </p>

                    <p className="font-mono text-xs text-text-secondary">
                        {achievement.date}
                    </p>
                </div>

                <p className="text-sm leading-relaxed text-text-secondary">
                    {achievement.description}
                </p>

                {achievement.evidence && (
                    <div className="mt-auto pt-3">
                        <p className="rounded-md border border-nested-border bg-nested-surface px-3 py-2 text-xs leading-relaxed text-text-secondary">
                            {achievement.evidence}
                        </p>
                    </div>
                )}
            </div>

            {/* Supporting references */}
            {hasActions && (
                <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
                    {achievement.url && (
                        <ButtonLink
                            href={achievement.url}
                            variant="secondary"
                            size="sm"
                        >
                            View Publication
                            <ExternalLink
                                size={14}
                                aria-hidden="true"
                            />
                        </ButtonLink>
                    )}

                    {achievement.projectSlug && (
                        <ButtonLink
                            to={`/projects/${achievement.projectSlug}`}
                            variant="ghost"
                            size="sm"
                        >
                            Case Study
                            <ArrowRight
                                size={15}
                                aria-hidden="true"
                            />
                        </ButtonLink>
                    )}

                    {achievement.sectionId && (
                        <ButtonLink
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                                scrollToSectionElement(
                                    achievement.sectionId,
                                )
                            }
                        >
                            View Education
                            <ArrowRight
                                size={15}
                                aria-hidden="true"
                            />
                        </ButtonLink>
                    )}
                </div>
            )}
        </Card>
    )
}

export function AchievementsSection() {
    if (!sortedAchievements.length) {
        return null
    }

    return (
        <section
            id="achievements"
            aria-labelledby="achievements-heading"
            className="scroll-mt-20 border-y border-border bg-section-alt py-section lg:py-section-lg"
        >
            <Container>
                <SectionHeading
                    eyebrow="Academic Excellence"
                    title="Achievements & Recognition"
                    description="Academic distinctions and research accomplishments reflecting a commitment to excellence and continuous learning."
                    headingId="achievements-heading"
                />

                <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 lg:mt-10">
                    {sortedAchievements.map(
                        (achievement, index) => (
                            <motion.div
                                key={achievement.id}
                                initial={{ opacity: 0, y: 14 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.1 }}
                                transition={{
                                    duration: 0.35,
                                    delay: index * 0.05,
                                }}
                                className="h-full min-w-0"
                            >
                                <AchievementCard
                                    achievement={achievement}
                                />
                            </motion.div>
                        ),
                    )}
                </div>
            </Container>
        </section>
    )
}
