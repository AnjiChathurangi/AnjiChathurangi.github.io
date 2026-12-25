/**
 * Reusable surface card using restrained border radius and shadow tokens.
 *
 * @param {{
 *   children: import('react').ReactNode,
 *   as?: 'div' | 'article' | 'section' | 'li',
 *   className?: string,
 * }} props
 */
export function Card({ children, as: Component = 'div', className = '' }) {
  return (
    <Component
      className={`rounded-lg border border-border bg-surface shadow-card transition-colors duration-200 ${className}`.trim()}
    >
      {children}
    </Component>
  )
}
