/**
 * Reusable section heading with consistent typographic hierarchy.
 *
 * @param {{
 *   eyebrow?: string,
 *   title: string,
 *   description?: string,
 *   headingId?: string,
 *   className?: string,
 * }} props
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  headingId,
  className = '',
}) {
  return (
    <div className={`max-w-2xl space-y-2 ${className}`.trim()}>
      {eyebrow ? (
        <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={headingId}
        className="text-2xl font-semibold tracking-tight text-text-primary sm:text-3xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="text-sm leading-relaxed text-text-secondary sm:text-base">{description}</p>
      ) : null}
    </div>
  )
}
