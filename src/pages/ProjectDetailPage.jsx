import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Container } from '../components/common/Container'
import { projects } from '../data'
import { resolvePublicAsset } from '../utils/assetPath'

/**
 * Dedicated project detail route (`/projects/:slug`).
 * Safely handles unknown slugs and missing project fields.
 */
export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item?.slug === slug)

  if (!project) {
    return (
      <Container className="py-12">
        <div className="rounded-lg border border-slate-200 p-8">
          <h1 className="text-2xl font-bold text-slate-900">Project Not Found</h1>
          <p className="mt-2 text-sm text-slate-600">
            No project matched the slug{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">
              {slug || 'unknown'}
            </code>
            .
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-800 underline underline-offset-4 hover:text-slate-950"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Projects
            </Link>
            <Link
              to="/"
              className="text-sm font-medium text-slate-600 underline underline-offset-4 hover:text-slate-900"
            >
              Go Home
            </Link>
          </div>
        </div>
      </Container>
    )
  }

  const imageUrl = resolvePublicAsset(project.imagePath)

  return (
    <Container className="space-y-6 py-12">
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Projects
      </Link>

      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          {project.title || 'Untitled Project'}
        </h1>
        {project.summary ? <p className="text-base text-slate-600">{project.summary}</p> : null}
      </div>

      {imageUrl ? (
        <img
          src={imageUrl}
          alt={project.title || 'Project preview'}
          className="max-h-96 w-full rounded-lg border border-slate-200 object-cover"
        />
      ) : null}

      {project.description ? (
        <p className="max-w-3xl text-sm leading-relaxed text-slate-700">{project.description}</p>
      ) : null}
    </Container>
  )
}
