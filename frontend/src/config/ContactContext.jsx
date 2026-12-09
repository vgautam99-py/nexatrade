import { createContext, useContext, useEffect, useState } from 'react'
import { FALLBACK_CONTACT, buildWhatsAppUrlFor } from './contact'

const ContactContext = createContext({
  whatsappNumber: FALLBACK_CONTACT.whatsappNumber,
  telegramUrl: null,
  loaded: false,
})

export function useContact() {
  return useContext(ContactContext)
}

export function ContactProvider({ children }) {
  const [contact, setContact] = useState({
    whatsappNumber: FALLBACK_CONTACT.whatsappNumber,
    telegramUrl: null,
    loaded: false,
  })

  useEffect(() => {
    let cancelled = false
    fetch('/api/v1/config')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data) return
        setContact({
          // Server value wins when present; fallback keeps the page working.
          whatsappNumber: data.whatsappNumber || FALLBACK_CONTACT.whatsappNumber,
          telegramUrl: data.telegramUrl || null,
          loaded: true,
        })
      })
      .catch(() => {
        if (!cancelled) setContact((c) => ({ ...c, loaded: true }))
      })
    return () => {
      cancelled = true
    }
  }, [])

  return <ContactContext.Provider value={contact}>{children}</ContactContext.Provider>
}

export function useWhatsAppUrl(source, service) {
  const { whatsappNumber } = useContact()
  return buildWhatsAppUrlFor(whatsappNumber, source, service)
}
