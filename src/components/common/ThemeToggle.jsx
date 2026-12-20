import { Moon, Sun } from 'lucide-react'
import { motion } from 'motion/react'
import { useTheme } from '../../hooks/useTheme'

/**
 * Accessible light/dark theme toggle button with 44px touch target.
 *
 * @param {{ className?: string }} props
 */
export function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme()
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme'

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-text-secondary transition-colors duration-150 hover:border-accent hover:bg-accent-surface hover:text-text-primary ${className}`.trim()}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-accent" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-text-secondary" aria-hidden="true" />
      )}
    </motion.button>
  )
}
