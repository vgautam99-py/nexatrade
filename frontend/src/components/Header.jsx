import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import services from '../content/services.json'
import { TelegramButton, WhatsAppButton } from './CtaButton'
import { IconClose, IconMenu } from './Icons'
import { useContact } from '../config/ContactContext'

const NAV = [
  { label: 'Home', to: '/', anchor: null },
  { label: 'Services', to: '/', anchor: 'services', dropdown: true },
  { label: 'About', to: '/', anchor: 'expert' },
  { label: 'FAQ', to: '/', anchor: 'faq' },
]

// No /contact page: the Contact nav item opens the contact-form modal.
// Transparent over the hero: the header is fixed over the full-screen
// hero photo with white links/logo until the user starts scrolling
// (scrollY > 10), then it turns solid white with dark navy links. On
// non-home pages (white background) it is solid white from page load.
export default function Header({ onContact }) {
  const [open, setOpen] = useState(false)
  const [dropOpen, setDropOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { telegramUrl } = useContact()
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'
  const isTop = isHome && !scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goAnchor = (e, anchor) => {
    e.preventDefault()
    setOpen(false)
    setDropOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className={`site-header${isTop ? ' is-top' : ' is-scrolled'}`}>
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)} aria-label="NexaTrade — home">
          <span className="brand-wordmark">Nexa<span className="brand-wordmark-accent">Trade</span></span>
        </Link>

        <nav className={`main-nav ${open ? 'open' : ''}`} aria-label="Main navigation">
          {NAV.map((item) =>
            item.dropdown ? (
              <div
                key={item.label}
                className="nav-dropdown"
                onMouseEnter={() => setDropOpen(true)}
                onMouseLeave={() => setDropOpen(false)}
              >
                <button
                  type="button"
                  className="nav-link"
                  aria-expanded={dropOpen}
                  aria-haspopup="true"
                  onClick={(e) => goAnchor(e, item.anchor)}
                >
                  Services <span aria-hidden="true">▾</span>
                </button>
                <div className={`dropdown-menu ${dropOpen ? 'show' : ''}`}>
                  {services.map((s) => (
                    <a key={s.id} href={`#service-${s.id}`} onClick={(e) => goAnchor(e, `service-${s.id}`)}>
                      {s.title}
                    </a>
                  ))}
                </div>
              </div>
            ) : item.anchor ? (
              <a key={item.label} href={`#${item.anchor}`} className="nav-link" onClick={(e) => goAnchor(e, item.anchor)}>
                {item.label}
              </a>
            ) : (
              <Link key={item.label} to="/" className="nav-link" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ),
          )}
          <button
            type="button"
            className="nav-link"
            onClick={() => {
              setOpen(false)
              onContact()
            }}
          >
            Contact
          </button>
          <div className="nav-ctas">
            <WhatsAppButton source="header">Join WhatsApp</WhatsAppButton>
            <TelegramButton source="header">Join Telegram</TelegramButton>
          </div>
        </nav>

        <div className="header-ctas">
          <WhatsAppButton source="header">Join WhatsApp</WhatsAppButton>
          <TelegramButton source="header">Join Telegram</TelegramButton>
        </div>

        <button
          type="button"
          className="menu-btn"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>
    </header>
  )
}
