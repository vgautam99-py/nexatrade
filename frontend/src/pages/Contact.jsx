import { useState } from 'react'
import { TelegramButton, WhatsAppButton } from '../components/CtaButton'
import ContactForm from '../components/ContactForm'
import { IconArrow, IconTelegram, IconWhatsApp } from '../components/Icons'
import expert from '../content/expert.json'

// Direct contact page — WhatsApp / Telegram are direct links, and the
// "Prefer email?" form below sends a message via FormSubmit (no backend).
// Telegram is active: the card links straight to the t.me URL in
// config/contact.js, same as WhatsApp.
// No email address is shown anywhere on the site (owner's request).
export default function Contact() {
  const [formOpen, setFormOpen] = useState(false)
  return (
    <main className="section contact-page">
      <div className="container">
        <h1>Talk to the Expert</h1>
        <p className="section-sub">
          Tap below — you will be taken to WhatsApp or Telegram. No login needed. Your conversation continues
          there, directly with {expert.name}. Prefer email? Use the form below.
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
        <div className="email-form-row">
          <p>Prefer email?</p>
          <button type="button" className="btn btn-say" onClick={() => setFormOpen(true)}>
            Send us a message
          </button>
        </div>
      </div>
      <ContactForm open={formOpen} onClose={() => setFormOpen(false)} />
    </main>
  )
}
