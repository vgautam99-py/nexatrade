import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import services from '../content/services.json'
import { TelegramButton, WhatsAppButton } from './CtaButton'
import {
  IconArrow,
  IconBook,
  IconCandles,
  IconCap,
  IconChart,
  IconClose,
  IconDoc,
  IconHelp,
  IconHome,
  IconMail,
  IconMenu,
  IconPeople,
  IconTrend,
  IconUser,
} from './Icons'
import { useContact } from '../config/ContactContext'

const NAV = [
  { label: 'Home', to: '/', anchor: null, icon: IconHome },
  { label: 'Services', to: '/', anchor: 'services', dropdown: true, icon: IconChart },
  { label: 'About', to: '/', anchor: 'expert', icon: IconUser },
  { label: 'FAQ', to: '/', anchor: 'faq', icon: IconHelp },
]

// Same per-service icons as the service cards (Services.jsx).
const SERVICE_ICONS = {
  intraday: IconCandles,
  swing: IconTrend,
  technical: IconBook,
  education: IconCap,
  community: IconPeople,
  ipo: IconDoc,
}

// No /contact page: the Contact nav item opens the contact-form modal.
// Transparent over the hero: the header is fixed over the full-screen
// hero photo with white links/logo until the user starts scrolling
// (scrollY > 10), then it turns solid white with dark navy links. On
// non-home pages (white background) it is solid white from page load.
//
// Mobile (<=900px): the nav becomes a slide-in drawer from the right
// with a dim backdrop. The Services submenu starts collapsed; tapping
// Services expands it in place and never closes the drawer. Desktop
// behaviour is unchanged: horizontal nav, hover dropdown, and tapping
// Services scrolls to the #services section.
export default function Header({ onContact }) {
  const [open, setOpen] = useState(false)
  const [dropOpen, setDropOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches,
  )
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

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)')
    const onChange = (e) => setIsMobile(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const closeDrawer = () => {
    setOpen(false)
    setDropOpen(false)
  }

  // Esc closes the drawer; body scroll is locked while it is open.
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') closeDrawer()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    if (!open || !isMobile) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open, isMobile])

  const goAnchor = (e, anchor) => {
    e.preventDefault()
    closeDrawer()
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Desktop: tapping Services scrolls to the section (unchanged).
  // Mobile: tapping Services expands/collapses the submenu in place —
  // the drawer stays open.
  const onServicesClick = (e) => {
    if (isMobile) {
      e.preventDefault()
      setDropOpen((v) => !v)
    } else {
      goAnchor(e, 'services')
    }
  }

  return (
    <header className={`site-header${isTop ? ' is-top' : ' is-scrolled'}${open ? ' drawer-open' : ''}`}>
      {open ? <div className="drawer-backdrop" aria-hidden="true" onClick={closeDrawer} /> : null}
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={closeDrawer} aria-label="NexaTrade — home">
          <span className="brand-wordmark">Nexa<span className="brand-wordmark-accent">Trade</span></span>
        </Link>

        <nav className={`main-nav ${open ? 'open' : ''}`} aria-label="Main navigation">
          <div className="drawer-head">
            <Link to="/" className="drawer-brand" onClick={closeDrawer} aria-label="NexaTrade — home">
              <span className="brand-wordmark">Nexa<span className="brand-wordmark-accent">Trade</span></span>
            </Link>
            <button type="button" className="drawer-close" aria-label="Close menu" onClick={closeDrawer}>
              <IconClose />
            </button>
          </div>

          {NAV.map((item) => {
            const ItemIcon = item.icon
            return item.dropdown ? (
              <div
                key={item.label}
                className="nav-dropdown"
                onMouseEnter={() => {
                  if (!isMobile) setDropOpen(true)
                }}
                onMouseLeave={() => {
                  if (!isMobile) setDropOpen(false)
                }}
              >
                <button
                  type="button"
                  className="nav-link"
                  aria-expanded={dropOpen}
                  aria-haspopup="true"
                  onClick={onServicesClick}
                >
                  <span className="nav-ico" aria-hidden="true">
                    <ItemIcon />
                  </span>
                  Services <span className="nav-chevron" aria-hidden="true">▾</span>
                </button>
                <div className={`dropdown-menu ${dropOpen ? 'show' : ''}`}>
                  {services.map((s) => {
                    const ServiceIcon = SERVICE_ICONS[s.id] || IconBook
                    return (
                      <a
                        key={s.id}
                        href={`#service-${s.id}`}
                        onClick={(e) => goAnchor(e, `service-${s.id}`)}
                      >
                        <span className="nav-ico" aria-hidden="true">
                          <ServiceIcon />
                        </span>
                        {s.title}
                      </a>
                    )
                  })}
                  <a href="#services" className="dropdown-all" onClick={(e) => goAnchor(e, 'services')}>
                    <span className="nav-ico" aria-hidden="true">
                      <IconArrow />
                    </span>
                    All Services →
                  </a>
                </div>
              </div>
            ) : item.anchor ? (
              <a
                key={item.label}
                href={`#${item.anchor}`}
                className="nav-link"
                onClick={(e) => goAnchor(e, item.anchor)}
              >
                <span className="nav-ico" aria-hidden="true">
                  <ItemIcon />
                </span>
                {item.label}
              </a>
            ) : (
              <Link key={item.label} to="/" className="nav-link" onClick={closeDrawer}>
                <span className="nav-ico" aria-hidden="true">
                  <ItemIcon />
                </span>
                {item.label}
              </Link>
            )
          })}
          <button
            type="button"
            className="nav-link"
            onClick={() => {
              closeDrawer()
              onContact()
            }}
          >
            <span className="nav-ico" aria-hidden="true">
              <IconMail />
            </span>
            Contact
          </button>
          <div className="nav-ctas">
            <WhatsAppButton source="header">Chat on WhatsApp</WhatsAppButton>
            <TelegramButton source="header">Chat on Telegram</TelegramButton>
            <p className="drawer-tagline">Trade Smart. Grow Better.</p>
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
          onClick={() => {
            if (open) {
              closeDrawer()
            } else {
              // Every fresh open starts with the Services submenu collapsed.
              setDropOpen(false)
              setOpen(true)
            }
          }}
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>
    </header>
  )
}
