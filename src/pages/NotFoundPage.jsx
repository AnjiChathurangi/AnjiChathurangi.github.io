import { ButtonLink } from '../components/common/ButtonLink'
import { Container } from '../components/common/Container'
import { useDocumentMetadata } from '../hooks/useDocumentMetadata'

/**
 * Fallback page for unmatched routes (`*`).
 */
export function NotFoundPage() {
  useDocumentMetadata({
    title: 'Page Not Found | Anjana Kuruppuarachchi',
    description: 'The requested page could not be found.',
  })

  return (
    <Container className="py-16 sm:py-24">
      <div className="max-w-lg space-y-4">
        <p className="font-mono text-sm font-medium text-accent">404</p>
        <h1 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
          Page Not Found
        </h1>
        <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
          The requested route does not exist in this portfolio application.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <ButtonLink to="/" variant="primary" size="sm">
            Return to Home
          </ButtonLink>
          <ButtonLink to="/projects" variant="secondary" size="sm">
            Browse Projects
          </ButtonLink>
        </div>
      </div>
    </Container>
  )
}
