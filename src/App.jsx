import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Container } from './components/common/Container'
import { MainLayout } from './components/layout/MainLayout'
import { HomePage } from './pages/HomePage'

const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((module) => ({ default: module.ProjectsPage })),
)
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((module) => ({
    default: module.ProjectDetailPage,
  })),
)
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })),
)

/**
 * Lightweight, theme-consistent, layout-stable fallback displayed while
 * lazy-loaded route chunks load. Reserves at least full viewport height
 * to prevent footer movement and Cumulative Layout Shift (CLS).
 */
function RouteFallback() {
  return (
    <div className="min-h-screen bg-bg py-section lg:py-section-lg">
      <Container>
        <div role="status" aria-live="polite">
          <span className="sr-only">Loading page content...</span>

          <div aria-hidden="true" className="space-y-8">
            <div className="h-9 w-32 rounded-lg border border-border bg-surface" />

            <div className="max-w-3xl space-y-4">
              <div className="h-4 w-36 rounded bg-surface" />
              <div className="h-10 w-3/4 rounded-lg bg-surface sm:h-12" />
              <div className="h-5 w-full rounded bg-surface" />
              <div className="h-5 w-5/6 rounded bg-surface" />
            </div>

            <div className="h-36 rounded-xl border border-border bg-surface shadow-card" />

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              <div className="h-80 rounded-xl border border-border bg-surface shadow-card" />
              <div className="h-80 rounded-xl border border-border bg-surface shadow-card" />
              <div className="hidden h-80 rounded-xl border border-border bg-surface shadow-card xl:block" />
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

/**
 * Root application router configuring the eagerly loaded homepage
 * and lazy-loaded secondary routes.
 */
function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route
          path="projects"
          element={
            <Suspense fallback={<RouteFallback />}>
              <ProjectsPage />
            </Suspense>
          }
        />
        <Route
          path="projects/:slug"
          element={
            <Suspense fallback={<RouteFallback />}>
              <ProjectDetailPage />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <Suspense fallback={<RouteFallback />}>
              <NotFoundPage />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  )
}

export default App
