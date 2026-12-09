import { TelegramButton, WhatsAppButton } from '../components/CtaButton'
import { useContact } from '../config/ContactContext'
import { IconArrow, IconCopy, IconTelegram, IconWhatsApp } from '../components/Icons'
import expert from '../content/expert.json'
import { useToast } from '../components/Toast'

// Direct contact page — no form, no database (PRD v1.2 §5.2).
// Telegram is active: the card links straight to the t.me URL in
// config/contact.js, same as WhatsApp.
export default function Contact() {
  const { telegramUrl } = useContact()
  const showToast = useToast()

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(expert.email)
      showToast('Email copied')
    } catch {
      showToast('Email: ' + expert.email)
    }
  }

  return (
    <main className="section contact-page">
      <div className="container">
        <h1>Talk to the Expert</h1>
        <p className="section-sub">
          Tap below — you will be taken to WhatsApp or Telegram. No login, no form. Your conversation continues
          there, directly with {expert.name}.
        </p>
        <div className="contact-grid">
          <article className="contact-card contact-whatsapp">
            <span className="contact-icon" aria-hidden="true">
              <IconWhatsApp />
            </span>
            <h2>Chat on WhatsApp</h2>
            <p>1-to-1 chat with the expert. Best for questions about services and learning.</p>
            <WhatsAppButton source="contact">
              Chat on WhatsApp <IconArrow />
            </WhatsAppButton>
            <p className="contact-note">Opens the WhatsApp app, or WhatsApp Web in your browser.</p>
          </article>

          <article className="contact-card contact-telegram">
            <span className="contact-icon" aria-hidden="true">
              <IconTelegram />
            </span>
            <h2>Join / Chat on Telegram</h2>
            <p>Community and updates on Telegram.</p>
            <TelegramButton source="contact">
              Join on Telegram <IconArrow />
            </TelegramButton>
            <p className="contact-note">Opens the Telegram app, or Telegram Web in your browser.</p>
          </article>
        </div>

        <p className="contact-email">
          Prefer email? Write to <a href={`mailto:${expert.email}`}>{expert.email}</a>{' '}
          <button type="button" className="copy-btn" onClick={copyEmail}>
            <IconCopy /> Copy email
          </button>
        </p>
      </div>
    </main>
  )
}
