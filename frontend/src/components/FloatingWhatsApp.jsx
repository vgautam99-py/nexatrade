import { useContact, useWhatsAppUrl } from '../config/ContactContext'
import { useToast } from './Toast'
import { IconMail, IconTelegram, IconWhatsApp } from './Icons'

// Floating action stack, bottom-right: WhatsApp, Telegram and Email —
// all three visible at once, no hidden toggle. The email address lives
// in the mailto: link only and is never displayed as text on the page.
const EMAIL_HREF = 'mailto:vikas1726gh@gmail.com'

export default function FloatingWhatsApp() {
  const href = useWhatsAppUrl('generic')
  const { telegramUrl } = useContact()
  const showToast = useToast()
  return (
    <div className="floating-stack" aria-label="Quick contact">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn floating-wa"
        aria-label="Chat with the expert on WhatsApp"
        onClick={() => showToast('Opening WhatsApp…')}
      >
        <IconWhatsApp />
      </a>
      {telegramUrl ? (
        <a
          href={telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="floating-btn floating-tg"
          aria-label="Chat with the expert on Telegram"
          onClick={() => showToast('Opening Telegram…')}
        >
          <IconTelegram />
        </a>
      ) : null}
      <a
        href={EMAIL_HREF}
        className="floating-btn floating-mail"
        aria-label="Email the expert"
        onClick={() => showToast('Opening email…')}
      >
        <IconMail />
      </a>
    </div>
  )
}
