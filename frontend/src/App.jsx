import { useCallback, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import ContactForm from './components/ContactForm'
import PopupForm from './components/PopupForm'
import Home from './pages/Home'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// There is no /contact page anymore: every "Contact" / "Talk to Expert"
// action opens the ContactForm modal, which lives here in App so it works
// from the header, footer and any section. A direct visit to /contact
// falls through to the 404 page.
export default function App() {
  const [contactOpen, setContactOpen] = useState(false)
  const openContact = useCallback(() => setContactOpen(true), [])
  const [popupOpen, setPopupOpen] = useState(false)
  const { pathname } = useLocation()

  // Auto-popup: 10s after the home page loads, show the contact popup
  // on EVERY visit — no once-per-session flag, no never-after-submit
  // suppression. Never on /privacy, /terms or 404, and never stacked on
  // top of another modal that is already open (then it is skipped for
  // this load only; the next visit tries again).
  useEffect(() => {
    if (pathname !== '/') return undefined
    const timer = setTimeout(() => {
      // A modal (contact / testimonial) is already open — skip this load.
      if (document.querySelector('.modal-backdrop')) return
      setPopupOpen(true)
    }, 10000)
    return () => clearTimeout(timer)
  }, [pathname])

  return (
    <div className="app">
      <ScrollToTop />
      <Header onContact={openContact} />
      <Routes>
        <Route path="/" element={<Home onContact={openContact} />} />
        <Route path="/privacy" element={<Privacy onContact={openContact} />} />
        <Route path="/terms" element={<Terms onContact={openContact} />} />
        <Route path="*" element={<NotFound onContact={openContact} />} />
      </Routes>
      <Footer onContact={openContact} />
      <FloatingWhatsApp />
      <ContactForm open={contactOpen} onClose={() => setContactOpen(false)} />
      <PopupForm open={popupOpen} onClose={() => setPopupOpen(false)} />
    </div>
  )
}
