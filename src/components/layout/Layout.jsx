import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Navbar from './Navbar'
import ScrollManager from '../common/ScrollManager'

// Wraps every page with shared navigation, footer, and route content.
function Layout() {
  return (
    <>
      <ScrollManager />
      <a className="layout__skip-link" href="#main-content">Skip to main content</a>
      <Navbar />
      <main className="site-main" id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout
