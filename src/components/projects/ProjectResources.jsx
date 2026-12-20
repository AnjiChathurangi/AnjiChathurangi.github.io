
import {
    GitFork,
    ExternalLink,
    BookOpen,
    Globe,
    FileText,
} from 'lucide-react'
import { ButtonLink } from '../common/ButtonLink'
import { ProjectCaseStudySection } from './ProjectCaseStudySection'

const RESOURCE_ICONS = {
    github: GitFork,
    publication: BookOpen,
    demo: Globe,
    documentation: FileText,
}

/**
 * Accept only valid HTTP or HTTPS resource URLs.
 */
function isValidResourceUrl(value) {
    if (typeof value !== 'string' || !value.trim()) {
        return false
    }

    try {
        const url = new URL(value)

        return ['http:', 'https:'].includes(url.protocol)
    } catch {
        return false
    }
}

/**
 * Collect available resources while respecting
 * explicit visibility controls.
 */
function collectResources(project) {
    const resources = []

    if (project.repoUrl && project.repoEnabled !== false) {
        resources.push({
            label: 'Source Repository',
            url: project.repoUrl,
            type: 'github',
        })
    }

    if (project.liveUrl) {
        resources.push({
            label: 'Live Demonstration',
            url: project.liveUrl,
            type: 'demo',
        })
    }

    if (project.publicationUrl) {
        resources.push({
            label: 'Research Publication',
            url: project.publicationUrl,
            type: 'publication',
        })
    }

    resources.push(...(project.resources || []))

    const seenUrls = new Set()

    return resources.filter((resource) => {
        if (
            !resource ||
            resource.enabled === false ||
            !isValidResourceUrl(resource.url) ||
            seenUrls.has(resource.url)
        ) {
            return false
        }

        seenUrls.add(resource.url)

        return true
    })
}

/**
 * Project links and supporting resources.
 */
export function ProjectResources({ project }) {
    const resources = collectResources(project)

    if (resources.length === 0) {
        return null
    }

    return (
        <ProjectCaseStudySection
            id="project-resources"
            title="Project Resources"
            description="Explore the available source code, publications and supporting project materials."
        >
            <div className="flex flex-wrap gap-3">
                {resources.map((resource) => {
                    const Icon =
                        RESOURCE_ICONS[resource.type] || ExternalLink

                    return (
                        <ButtonLink
                            key={resource.url}
                            href={resource.url}
                            variant="secondary"
                        >
                            <Icon size={17} aria-hidden="true" />

                            <span>
                                {resource.label || 'Open Resource'}
                            </span>

                            <ExternalLink
                                size={14}
                                aria-hidden="true"
                                className="text-text-secondary"
                            />
                        </ButtonLink>
                    )
                })}
            </div>
        </ProjectCaseStudySection>
    )
}
