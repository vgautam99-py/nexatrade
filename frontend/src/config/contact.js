// Public contact config — the ONLY source of contact details now.
// Frontend-only site: there is no backend.
// Telegram is ACTIVE: telegramUrl is the t.me link for Vikash's number
// (verified: Telegram resolves it to a chat with +91 74248 83950).
// To change it later, edit telegramUrl below and redeploy.
export const FALLBACK_CONTACT = {
  whatsappNumber: '917424883950',
  whatsappLabel: 'Chat on WhatsApp',
  telegramUrl: 'https://t.me/+917424883950',
  telegramLabel: 'Join on Telegram',
}

const MESSAGES = {
  generic: 'Hi NexaTrade, I want to talk to the expert about your services.',
  contact: 'Hi NexaTrade, I found your contact page and want to talk to the expert.',
}

// One helper for every WhatsApp link on the site (TRD v1.2 §5.2).
export function buildWhatsAppUrl(source, service) {
  const text = service
    ? `Hi NexaTrade, I want to know more about ${service}.`
    : MESSAGES[source] || MESSAGES.generic
  return `https://wa.me/${FALLBACK_CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`
}

// Build a WhatsApp URL from the configured number (same rule, one place).
export function buildWhatsAppUrlFor(number, source, service) {
  const text = service
    ? `Hi NexaTrade, I want to know more about ${service}.`
    : MESSAGES[source] || MESSAGES.generic
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}
