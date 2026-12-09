import { Link, useLocation, useNavigate } from 'react-router-dom'
import { TelegramButton, WhatsAppButton } from './CtaButton'

// Richer footer: brand + tagline, quick links (including the real Privacy
// Policy and Terms & Conditions pages), and contact actions. The "Send us
// a message" button opens the contact-form modal — there is no /contact
// page. No email address is displayed anywhere on the site.
export default function Footer({ onContact }) {
  const location = useLocation()
  const navigate = useNavigate()

  // Anchor links must work from every page: if we are not on Home, go
  // there first, then smooth-scroll to the section.
  const goAnchor = (e, anchor) => {
    e.preventDefault()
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
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <span className="brand-wordmark footer-wordmark">Nexa<span className="brand-wordmark-accent">Trade</span></span>
          <p className="footer-tag">Trade Smart. Grow Better.</p>
          <p className="footer-note">
            NexaTrade offers market education, market insights and a trading community. It is not a trading
            platform — you cannot place trades on this website.
          </p>
        </div>
        <nav aria-label="Quick links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <a href="#services" onClick={(e) => goAnchor(e, 'services')}>
            Services
          </a>
          <a href="#testimonials" onClick={(e) => goAnchor(e, 'testimonials')}>
            Testimonials
          </a>
          <a href="#faq" onClick={(e) => goAnchor(e, 'faq')}>
            FAQ
          </a>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms &amp; Conditions</Link>
        </nav>
        <div>
          <h3>Contact</h3>
          <div className="footer-ctas">
            <WhatsAppButton source="footer">Join WhatsApp</WhatsAppButton>
            <TelegramButton source="footer">Join Telegram</TelegramButton>
            <button type="button" className="btn btn-outline footer-msg-btn" onClick={onContact}>
              Send us a message
            </button>
          </div>
          <p className="footer-note footer-contact-note">
            Prefer email? Tap “Send us a message” — your message goes straight to the expert.
          </p>
        </div>
      </div>
      <div className="container risk">
        <p>
          <strong>Risk Disclosure:</strong> Trading and investing in the stock market involve risk, including
          the loss of capital. Past performance does not guarantee future results. NexaTrade does not promise
          guaranteed profits, risk-free trading or any specific returns. Do your own research and consult a
          SEBI-registered investment adviser where personalised advice is needed.
        </p>
      </div>
      <div className="container footer-bottom">
        <p>Copyright © {new Date().getFullYear()} NexaTrade. All rights reserved.</p>
        <p>Created and maintained by SIIIT</p>
      </div>
    </footer>
  )
}
