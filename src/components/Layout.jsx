import { Outlet } from 'react-router'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { Suspense } from 'react'
import { Loading } from './Status.jsx'
import ReloadPrompt from './ReloadPrompt.jsx'
import OfflineBanner from './OfflineBanner.jsx'

// A layout route: Header and Footer appear on every page, and <Outlet />
// is the hole where the matching child page (Home, Vendor, Cart...) is drawn.
function Layout() {
  return (
    <>
      <Header />
      <OfflineBanner />
        <main className="container">
          <Suspense fallback={<Loading />}> {/* shown while a lazy page downloads */}
              <Outlet />
          </Suspense>
        </main>
      <Footer />
<ReloadPrompt />
    </>
  )
}

export default Layout

