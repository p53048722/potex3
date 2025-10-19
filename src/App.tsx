import { HashRouter, Route, Routes } from 'react-router'
import HomePage from './pages/Home'
import ServicesPage from './pages/Services'
import DoctorsPage from './pages/Doctors'
import VisitPage from './pages/Visit'
import ArticlesPage from './pages/Articles'
import AboutPage from './pages/About'
import ContactPage from './pages/Contact'
import AdminPage from './pages/Admin'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import CloudSyncProvider from './components/CloudSyncProvider'
import './styles/tokens.css'

/**
 * App root
 * Purpose: Define routes, layout (Navbar + Footer), and global styles.
 */
export default function App() {
  return (
    <HashRouter>
      <CloudSyncProvider>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/doctors" element={<DoctorsPage />} />
              <Route path="/visit" element={<VisitPage />} />
              <Route path="/articles" element={<ArticlesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/admin" element={<AdminPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </CloudSyncProvider>
    </HashRouter>
  )
}
