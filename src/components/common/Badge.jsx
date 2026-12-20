const BADGE_VARIANTS = {
  neutral: 'border-border bg-surface text-text-secondary',
  accent: 'border-accent/25 bg-accent-surface text-accent',
  cool: 'border-accent/25 bg-accent-surface text-accent dark:border-accent-cool/35 dark:bg-surface dark:text-accent-cool',
  success: 'border-success/25 bg-success/10 text-success',
}

/**
 * Restrained label/badge component avoiding excessive pill styling.
 *
 * @param {{
 *   children: import('react').ReactNode,
 *   variant?: 'neutral' | 'accent' | 'cool' | 'success',
 *   className?: string,
 * }} props
 */
export function Badge({ children, variant = 'neutral', className = '' }) {
  const variantClasses = BADGE_VARIANTS[variant] || BADGE_VARIANTS.neutral

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-medium ${variantClasses} ${className}`.trim()}
    >
      {children}
    </span>
  )
}
