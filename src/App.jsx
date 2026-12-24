import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import ScrollToTop from './components/ScrollToTop'
import PageTransition from './components/PageTransition'
import SEO from './components/SEO'

const pages = import.meta.glob(['./pages/*.jsx', './pages/services/*.jsx'])
const page = (name) => lazy(pages[`./pages/${name}.jsx`])

const routes = [
  ['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/contact', 'Contact'], ['/get-quote', 'GetQuote'],
  ['/privacy-policy', 'PrivacyPolicy'], ['/terms', 'Terms'],
  ['/services/cloud-database-management', 'services/CloudDatabaseManagement'],
  ['/services/data-processing-etl', 'services/DataProcessingETL'],
  ['/services/cloud-data-storage-backup', 'services/CloudDataStorageBackup'],
  ['/services/data-analytics-bi', 'services/DataAnalyticsBI'],
  ['/services/managed-database-hosting', 'services/ManagedDatabaseHosting'],
  ['/services/data-migration-integration', 'services/DataMigrationIntegration'],
  ['/services/data-security-compliance', 'services/DataSecurityCompliance'],
  ['*', 'NotFound'],
].map(([path, name]) => [path, page(name)])

const Loading = () => <div role="status" className="grid min-h-screen place-content-center"><span className="size-10 animate-spin rounded-full border-4 border-mint border-t-teal" /><span className="sr-only">Loading page</span></div>

export default function App() {
  const location = useLocation()
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-mint focus:px-4 focus:py-2">Skip to content</a>
      <SEO />
      <Navbar />
      {/* Jump to the top only after the old page has faded out. */}
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
        <PageTransition key={location.pathname}>
          <Suspense fallback={<Loading />}>
            <Routes location={location}>
              {routes.map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)}
            </Routes>
          </Suspense>
        </PageTransition>
      </AnimatePresence>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </MotionConfig>
  )
}
