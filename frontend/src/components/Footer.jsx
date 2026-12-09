import { Link } from 'react-router-dom'
import { TelegramButton, TelegramComingSoon, WhatsAppButton } from './CtaButton'
import { useContact } from '../config/ContactContext'

// Legal texts (Privacy Policy / Terms / Disclaimer / Risk Disclosure) are
// NOT shipped as links — the texts have not been supplied or reviewed yet,
// so linking them would be a dead link. They are listed as plain text
// below, and the full risk disclosure is printed in the footer itself.
export default function Footer() {
  const { telegramUrl } = useContact()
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
          <a href="#services">Services</a>
          <a href="#market">Market Insights</a>
          <a href="#expert">About</a>
        </nav>
        <div>
          <h3>Legal</h3>
          <p className="legal-text">Privacy Policy · Terms &amp; Conditions · Disclaimer · Risk Disclosure</p>
          <p className="legal-text small">
            Full legal texts are being reviewed and will be published here. SEBI registration status and the
            exact disclosure wording are pending legal review — do not treat this site as regulated investment
            advice.
          </p>
        </div>
        <div>
          <h3>Connect With Us</h3>
          <div className="footer-ctas">
            <WhatsAppButton source="footer">Join WhatsApp</WhatsAppButton>
            {telegramUrl ? <TelegramButton source="footer">Join Telegram</TelegramButton> : <TelegramComingSoon />}
          </div>
          <p className="footer-email">
            <a href="mailto:vikas1726gh@gmail.com">vikas1726gh@gmail.com</a>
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
        <p>© {new Date().getFullYear()} NexaTrade. All rights reserved.</p>
      </div>
    </footer>
  )
}
