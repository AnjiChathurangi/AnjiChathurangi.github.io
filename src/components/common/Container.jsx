/**
 * Responsive page-width container aligned with the design system's maximum content width.
 *
 * @param {{ children: import('react').ReactNode, className?: string }} props
 */
export function Container({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`.trim()}>
      {children}
    </div>
  )
}
