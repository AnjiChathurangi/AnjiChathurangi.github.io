import { Link } from 'react-router-dom'
import { Container } from '../components/common/Container'

/**
 * Fallback page for unmatched routes (`*`).
 */
export function NotFoundPage() {
  return (
    <Container className="py-16">
      <div className="space-y-3">
        <p className="font-mono text-sm text-slate-500">404</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Page Not Found</h1>
        <p className="text-sm text-slate-600">
          The requested route does not exist in this portfolio application.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <Link
            to="/"
            className="text-sm font-medium text-slate-800 underline underline-offset-4 hover:text-slate-950"
          >
            Return to Home
          </Link>
          <Link
            to="/projects"
            className="text-sm font-medium text-slate-600 underline underline-offset-4 hover:text-slate-900"
          >
            Browse Projects
          </Link>
        </div>
      </div>
    </Container>
  )
}
