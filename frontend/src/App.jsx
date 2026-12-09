import { useCallback, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import ContactForm from './components/ContactForm'
import PopupForm from './components/PopupForm'
import { hasContactSubmitted } from './utils/contactSubmitted'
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
  // once per browser session — never on /privacy, /terms or 404, and
  // never while another modal is already open (then it is skipped for
  // this session). Closing it never shows it again this session. And
  // once the visitor has successfully submitted the contact form or
  // the popup form, the popup never appears again, in any session.
  useEffect(() => {
    if (pathname !== '/') return undefined
    if (hasContactSubmitted()) return undefined
    let shown = false
    try {
      shown = sessionStorage.getItem('nexatrade-popup-shown') === '1'
    } catch {
      shown = false
    }
    if (shown) return undefined
    const timer = setTimeout(() => {
      // Submitted in the meantime (e.g. via the contact form) — never show.
      if (hasContactSubmitted()) return
      // A modal (contact / testimonial) is already open — skip this session.
      if (document.querySelector('.modal-backdrop')) {
        try {
          sessionStorage.setItem('nexatrade-popup-shown', '1')
        } catch {
          // Storage blocked — popup simply won't re-fire this load.
        }
        return
      }
      try {
        sessionStorage.setItem('nexatrade-popup-shown', '1')
      } catch {
        // Storage blocked — still show it this once.
      }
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
