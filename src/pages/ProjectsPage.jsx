import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '../components/common/Container'
import { projects } from '../data'

/**
 * Dedicated projects listing page placeholder.
 */
export function ProjectsPage() {
  return (
    <Container className="py-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Projects</h1>
        <p className="text-sm text-slate-600">
          Project entries are loaded from centralized data modules.
        </p>
      </div>

      {projects.length === 0 ? (
        <div className="mt-8 rounded-lg border border-dashed border-slate-300 p-8 text-center">
          <p className="text-sm text-slate-600">
            No projects added yet. Add entries to{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">
              src/data/projects.js
            </code>{' '}
            to populate this page.
          </p>
          <Link
            to="/"
            className="mt-4 inline-block text-sm font-medium text-slate-800 underline underline-offset-4 hover:text-slate-950"
          >
            Return to Home
          </Link>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <li
              key={project.slug}
              className="rounded-lg border border-slate-200 p-5 transition-colors hover:border-slate-300"
            >
              <h2 className="text-lg font-semibold text-slate-900">{project.title}</h2>
              {project.summary ? (
                <p className="mt-1 text-sm text-slate-600">{project.summary}</p>
              ) : null}
              <Link
                to={`/projects/${project.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-800 hover:text-slate-950"
              >
                View details
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Container>
  )
}
