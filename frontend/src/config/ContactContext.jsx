import { createContext, useContext } from 'react'
import { FALLBACK_CONTACT, buildWhatsAppUrlFor } from './contact'

// Frontend-only: contact details live in ./contact.js (FALLBACK_CONTACT).
// There is no backend / /api/v1/config anymore — edit contact.js to change
// the WhatsApp number or add a Telegram URL, then redeploy.
const ContactContext = createContext({
  whatsappNumber: FALLBACK_CONTACT.whatsappNumber,
  telegramUrl: FALLBACK_CONTACT.telegramUrl,
  loaded: true,
})

export function useContact() {
  return useContext(ContactContext)
}

export function ContactProvider({ children }) {
  const contact = {
    whatsappNumber: FALLBACK_CONTACT.whatsappNumber,
    telegramUrl: FALLBACK_CONTACT.telegramUrl,
    loaded: true,
  }
  return <ContactContext.Provider value={contact}>{children}</ContactContext.Provider>
}

export function useWhatsAppUrl(source, service) {
  const { whatsappNumber } = useContact()
  return buildWhatsAppUrlFor(whatsappNumber, source, service)
}
