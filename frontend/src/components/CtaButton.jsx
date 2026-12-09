import { useContact, useWhatsAppUrl } from '../config/ContactContext'
import { useToast } from './Toast'
import { IconTelegram, IconWhatsApp } from './Icons'

// Every WhatsApp / Telegram call-to-action on the site goes through here.
// The toast is fire-and-forget: the link opens immediately and the toast
// never blocks navigation (TRD v1.2 §4.3a).
export function WhatsAppButton({ source, service, children, className = '', variant = 'primary' }) {
  const href = useWhatsAppUrl(source, service)
  const showToast = useToast()
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-whatsapp ${variant === 'outline' ? 'btn-outline' : ''} ${className}`}
      onClick={() => showToast('Opening WhatsApp…')}
    >
      <IconWhatsApp />
      {children || 'Join WhatsApp'}
    </a>
  )
}

export function TelegramButton({ source, children, className = '', variant = 'primary' }) {
  const { telegramUrl } = useContact()
  const showToast = useToast()
  // Telegram is HIDDEN until a username is configured — a phone number
  // does not make a t.me link, so no Telegram button is rendered at all.
  if (!telegramUrl) return null
  return (
    <a
      href={telegramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-telegram ${variant === 'outline' ? 'btn-outline' : ''} ${className}`}
      onClick={() => showToast('Opening Telegram…')}
    >
      <IconTelegram />
      {children || 'Join Telegram'}
    </a>
  )
}

// Placeholder shown only where the design calls for a Telegram button but
// none is configured yet — explains the state instead of linking nowhere.
export function TelegramComingSoon({ className = '' }) {
  return (
    <span className={`btn btn-telegram btn-disabled ${className}`} title="Telegram link coming soon">
      <IconTelegram />
      Telegram — coming soon
    </span>
  )
}
