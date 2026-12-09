// Public contact config — fallback values used when /api/v1/config is
// briefly unavailable. The API value wins when it is available.
// TODO: set TELEGRAM_USERNAME on the server to enable Telegram buttons.
// A phone number does NOT make a t.me link, so telegramUrl stays null
// until a real Telegram username / invite URL is configured.
export const FALLBACK_CONTACT = {
  whatsappNumber: '917424883950',
  whatsappLabel: 'Chat on WhatsApp',
  telegramUrl: null,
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

// Build a WhatsApp URL from a server-supplied number (same rule, one place).
export function buildWhatsAppUrlFor(number, source, service) {
  const text = service
    ? `Hi NexaTrade, I want to know more about ${service}.`
    : MESSAGES[source] || MESSAGES.generic
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}
