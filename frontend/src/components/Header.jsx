import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import services from '../content/services.json'
import { TelegramButton, TelegramComingSoon, WhatsAppButton } from './CtaButton'
import { IconClose, IconMenu } from './Icons'
import { useContact } from '../config/ContactContext'

const NAV = [
  { label: 'Home', to: '/', anchor: null },
  { label: 'Services', to: '/', anchor: 'services', dropdown: true },
  { label: 'Market Insights', to: '/', anchor: 'market' },
  { label: 'Education', to: '/', anchor: 'services' },
  { label: 'About', to: '/', anchor: 'expert' },
  { label: 'FAQ', to: '/', anchor: 'faq' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [dropOpen, setDropOpen] = useState(false)
  const { telegramUrl } = useContact()
  const location = useLocation()
  const navigate = useNavigate()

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
    <header className="site-header">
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
          <Link to="/contact" className="nav-link" onClick={() => setOpen(false)}>
            Contact
          </Link>
          <div className="nav-ctas">
            <WhatsAppButton source="header">Join WhatsApp</WhatsAppButton>
            {telegramUrl ? <TelegramButton source="header">Join Telegram</TelegramButton> : <TelegramComingSoon />}
          </div>
        </nav>

        <div className="header-ctas">
          <WhatsAppButton source="header">Join WhatsApp</WhatsAppButton>
          {telegramUrl ? <TelegramButton source="header">Join Telegram</TelegramButton> : null}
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
