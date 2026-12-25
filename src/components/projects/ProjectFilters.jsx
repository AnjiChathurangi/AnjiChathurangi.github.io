
import { Search, X, RotateCcw } from 'lucide-react'

/**
 * Controlled search and category filters for the project collection.
 */
export function ProjectFilters({
    searchQuery,
    onSearchChange,
    selectedCategory,
    onCategoryChange,
    categories,
    onClearFilters,
}) {
    const hasActiveFilters =
        searchQuery.length > 0 || selectedCategory !== 'all'

    return (
        <div className="space-y-5 rounded-xl border border-border bg-section-alt p-4 shadow-card sm:p-6 dark:bg-surface">
            {/* Search input */}
            <div>
                <label
                    htmlFor="project-search"
                    className="mb-2 block text-sm font-medium text-text-primary"
                >
                    Search projects
                </label>

                <div className="relative">
                    <Search
                        size={19}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary"
                    />

                    <input
                        id="project-search"
                        type="search"
                        value={searchQuery}
                        onChange={(event) =>
                            onSearchChange(event.target.value)
                        }
                        placeholder="Search by project name, technology or keyword..."
                        autoComplete="off"
                        className="min-h-12 w-full rounded-lg border border-border bg-surface py-3 pl-12 pr-12 text-sm text-text-primary transition-colors placeholder:text-text-secondary/75 hover:border-accent/50 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 dark:bg-bg [&::-webkit-search-cancel-button]:hidden"
                    />

                    {searchQuery ? (
                        <button
                            type="button"
                            onClick={() => onSearchChange('')}
                            aria-label="Clear project search"
                            className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-accent-surface hover:text-accent"
                        >
                            <X size={17} aria-hidden="true" />
                        </button>
                    ) : null}
                </div>
            </div>

            {/* Category filters */}
            <fieldset>
                <legend className="mb-3 text-sm font-medium text-text-primary">
                    Filter by category
                </legend>

                <div className="flex flex-wrap gap-2">
                    <button
                        type="button"
                        aria-pressed={selectedCategory === 'all'}
                        onClick={() => onCategoryChange('all')}
                        className={`min-h-10 cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${selectedCategory === 'all'
                            ? 'border-accent bg-accent text-accent-fg'
                            : 'border-border bg-bg text-text-secondary hover:border-accent/50 hover:text-text-primary'
                            }`}
                    >
                        All Projects
                    </button>

                    {categories.map((category) => {
                        const isSelected =
                            selectedCategory === category

                        return (
                            <button
                                key={category}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => onCategoryChange(category)}
                                className={`min-h-10 cursor-pointer rounded-lg border px-3.5 py-2 text-left text-xs font-medium transition-colors sm:text-sm ${isSelected
                                    ? 'border-accent bg-accent text-accent-fg'
                                    : 'border-border bg-surface text-text-secondary hover:border-accent/50 hover:text-text-primary dark:bg-bg'
                                    }`}
                            >
                                {category}
                            </button>
                        )
                    })}
                </div>
            </fieldset>

            {/* Reset controls */}
            {hasActiveFilters ? (
                <div className="flex justify-end border-t border-border pt-4">
                    <button
                        type="button"
                        onClick={onClearFilters}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-md px-2 py-1 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
                    >
                        <RotateCcw size={15} aria-hidden="true" />
                        Clear filters
                    </button>
                </div>
            ) : null}
        </div>
    )
}
