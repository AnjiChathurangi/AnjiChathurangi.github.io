import { motion } from 'motion/react'
import { Link } from 'react-router-dom'

const VARIANT_CLASSES = {
  primary:
    'bg-accent text-accent-fg border border-transparent hover:bg-accent-hover shadow-xs',
  secondary:
    'bg-surface text-text-primary border border-border hover:border-accent hover:bg-accent-surface shadow-xs',
  ghost:
    'bg-transparent text-text-secondary border border-transparent hover:text-text-primary hover:bg-accent-surface/40',
}

const SIZE_CLASSES = {
  md: 'min-h-11 px-5 py-2.5 text-sm',
  sm: 'min-h-10 px-3.5 py-2 text-sm',
}

/**
 * Reusable accessible button and link component supporting React Router routes,
 * external links, native buttons, and unavailable/disabled states.
 *
 * @param {{
 *   children: import('react').ReactNode,
 *   to?: string,
 *   href?: string,
 *   onClick?: import('react').MouseEventHandler,
 *   variant?: 'primary' | 'secondary' | 'ghost',
 *   size?: 'md' | 'sm',
 *   disabled?: boolean,
 *   download?: boolean | string,
 *   target?: string,
 *   rel?: string,
 *   ariaLabel?: string,
 *   ariaExpanded?: boolean,
 *   ariaControls?: string,
 *   title?: string,
 *   className?: string,
 *   type?: 'button' | 'submit' | 'reset',
 * }} props
 */
export function ButtonLink({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  download,
  target,
  rel,
  ariaLabel,
  ariaExpanded,
  ariaControls,
  title,
  className = '',
  type = 'button',
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
  const variantClasses = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
  const sizeClasses = SIZE_CLASSES[size] || SIZE_CLASSES.md
  const disabledClasses = disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'
  const composedClasses =
    `${baseClasses} ${variantClasses} ${sizeClasses} ${disabledClasses} ${className}`.trim()

  if (disabled) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        aria-label={ariaLabel}
        title={title}
        className={composedClasses}
      >
        {children}
      </button>
    )
  }

  const interactiveProps = {
    whileHover: { y: -1 },
    whileTap: { scale: 0.99 },
    transition: { duration: 0.15, ease: 'easeOut' },
  }

  if (to) {
    return (
      <motion.span className="inline-flex" {...interactiveProps}>
        <Link to={to} onClick={onClick} aria-label={ariaLabel} title={title} className={composedClasses}>
          {children}
        </Link>
      </motion.span>
    )
  }

  if (href) {
    const isExternal = /^https?:\/\//i.test(href)
    const computedTarget = isExternal ? target || '_blank' : target
    const computedRel =
      isExternal || computedTarget === '_blank' ? rel || 'noopener noreferrer' : rel

    return (
      <motion.a
        href={href}
        download={download}
        target={computedTarget}
        rel={computedRel}
        onClick={onClick}
        aria-label={ariaLabel}
        title={title}
        className={composedClasses}
        {...interactiveProps}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
      title={title}
      className={composedClasses}
      {...interactiveProps}
    >
      {children}
    </motion.button>
  )
}
