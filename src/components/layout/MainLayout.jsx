import { Outlet } from 'react-router-dom'
import { SkipLink } from '../common/SkipLink'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

/**
 * Shared application shell rendering skip navigation, sticky header,
 * focusable main landmark, and footer.
 */
export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-bg text-text-primary">
      <SkipLink targetId="main-content" />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
