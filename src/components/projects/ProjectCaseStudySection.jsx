
import { CheckCircle2 } from 'lucide-react'

/**
 * Reusable case study section with optional text,
 * list items and custom content.
 */
export function ProjectCaseStudySection({
    id,
    title,
    description,
    items = [],
    numbered = false,
    children,
}) {
    const validItems = items.filter(Boolean)

    if (!description && validItems.length === 0 && !children) {
        return null
    }

    return (
        <section
            id={id}
            aria-labelledby={`${id}-heading`}
            className="scroll-mt-24 border-t border-border pt-8 sm:pt-10"
        >
            <h2
                id={`${id}-heading`}
                className="text-2xl font-semibold tracking-tight text-text-primary"
            >
                {title}
            </h2>

            {description ? (
                <p className="mt-4 whitespace-pre-line leading-relaxed text-text-secondary">
                    {description}
                </p>
            ) : null}

            {validItems.length > 0 ? (
                numbered ? (
                    <ol className="mt-5 space-y-4">
                        {validItems.map((item, index) => (
                            <li
                                key={`${index}-${item}`}
                                className="flex items-start gap-3"
                            >
                                <span
                                    aria-hidden="true"
                                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-accent/20 bg-accent-surface font-mono text-xs font-medium text-accent"
                                >
                                    {String(index + 1).padStart(2, '0')}
                                </span>

                                <span className="pt-1 text-sm leading-relaxed text-text-secondary sm:text-base">
                                    {item}
                                </span>
                            </li>
                        ))}
                    </ol>
                ) : (
                    <ul className="mt-5 space-y-3">
                        {validItems.map((item, index) => (
                            <li
                                key={`${index}-${item}`}
                                className="flex items-start gap-3"
                            >
                                <CheckCircle2
                                    size={17}
                                    aria-hidden="true"
                                    className="mt-1 shrink-0 text-success"
                                />

                                <span className="text-sm leading-relaxed text-text-secondary sm:text-base">
                                    {item}
                                </span>
                            </li>
                        ))}
                    </ul>
                )
            ) : null}

            {children ? (
                <div className="mt-6">{children}</div>
            ) : null}
        </section>
    )
}
