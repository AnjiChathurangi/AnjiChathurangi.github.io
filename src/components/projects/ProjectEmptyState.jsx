
import { SearchX, RotateCcw } from 'lucide-react'
import { ButtonLink } from '../common/ButtonLink'

/**
 * Empty search results state with filter recovery.
 */
export function ProjectEmptyState({ onClearFilters }) {
    return (
        <div className="flex min-h-80 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface px-6 py-12 text-center">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border border-accent/20 bg-accent-surface">
                <SearchX
                    size={34}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="text-accent"
                />
            </div>

            <h2 className="text-xl font-semibold text-text-primary">
                No projects found
            </h2>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-text-secondary">
                No projects match your current search and category
                filters. Try a different keyword or explore another
                project category.
            </p>

            <div className="mt-6">
                <ButtonLink
                    variant="secondary"
                    onClick={onClearFilters}
                >
                    <RotateCcw size={16} aria-hidden="true" />
                    Clear all filters
                </ButtonLink>
            </div>
        </div>
    )
}
