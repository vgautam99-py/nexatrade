import { useWhatsAppUrl } from '../config/ContactContext'
import { useToast } from './Toast'
import { IconWhatsApp } from './Icons'

export default function FloatingWhatsApp() {
  const href = useWhatsAppUrl('generic')
  const showToast = useToast()
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-wa"
      aria-label="Chat with the expert on WhatsApp"
      onClick={() => showToast('Opening WhatsApp…')}
    >
      <IconWhatsApp />
    </a>
  )
}
