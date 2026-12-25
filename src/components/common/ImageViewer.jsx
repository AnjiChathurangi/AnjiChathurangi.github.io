import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef } from 'react'

/**
 * Accessible lightbox/enlargement modal for screenshots, architecture diagrams,
 * research figures, and volunteering photographs.
 *
 * @param {{
 *   isOpen: boolean,
 *   src: string,
 *   alt: string,
 *   title?: string,
 *   caption?: string,
 *   onClose: () => void,
 * }} props
 */
export function ImageViewer({ isOpen, src, alt, title, caption, onClose }) {
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)
  const titleId = useId()
  const captionId = useId()

  useEffect(() => {
    if (!isOpen) {
      return undefined
    }

    previousFocusRef.current = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus()
    }, 0)

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key === 'Tab') {
        // Keep keyboard focus on the modal close button while the viewer is open.
        event.preventDefault()
        closeButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (
        previousFocusRef.current &&
        typeof previousFocusRef.current.focus === 'function'
      ) {
        previousFocusRef.current.focus()
      }
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && src ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={title ? titleId : undefined}
          aria-describedby={caption ? captionId : undefined}
          aria-label={title ? undefined : alt || 'Enlarged image'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-xs sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-lg"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-5">
              <div className="min-w-0">
                {title ? (
                  <h3
                    id={titleId}
                    className="truncate font-heading text-sm font-semibold text-text-primary sm:text-base"
                  >
                    {title}
                  </h3>
                ) : (
                  <p className="truncate text-sm font-medium text-text-primary">
                    {alt}
                  </p>
                )}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close enlarged image"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-bg text-text-primary transition-colors hover:border-accent hover:bg-accent-surface hover:text-accent"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Image viewport preserving aspect ratio and diagram readability */}
            <div className="flex-1 overflow-auto bg-bg p-3 sm:p-6">
              <div className="flex min-h-full items-center justify-center">
                <img
                  src={src}
                  alt={alt}
                  className="max-h-[75vh] w-auto max-w-full rounded-md object-contain"
                />
              </div>
            </div>

            {/* Optional caption */}
            {caption ? (
              <div className="border-t border-border bg-surface px-4 py-3 sm:px-5">
                <p
                  id={captionId}
                  className="text-xs leading-relaxed text-text-secondary sm:text-sm"
                >
                  {caption}
                </p>
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
