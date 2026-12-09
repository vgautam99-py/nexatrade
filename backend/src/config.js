// NexaTrade backend config — reads env, validates contact links (TRD v1.2 §5.2/§5.4).
// No secrets exist in v1.2: WhatsApp / Telegram are public deep links only.
// Defaults use the confirmed WhatsApp number so `npm start` works locally
// with no .env file. Telegram stays null until TELEGRAM_USERNAME is set —
// a phone number does NOT make a t.me link.
function cleanNumber(raw) {
  return String(raw || '').replace(/\D/g, '')
}

function telegramUrlFromEnv() {
  const invite = String(process.env.TELEGRAM_INVITE_URL || '').trim()
  if (invite && /^https:\/\/t\.me\/\+[A-Za-z0-9_-]+$/.test(invite)) return invite
  const username = String(process.env.TELEGRAM_USERNAME || '').trim().replace(/^@/, '')
  if (/^[A-Za-z0-9_]{5,}$/.test(username)) return `https://t.me/${username}`
  return null
}

const whatsappNumber = cleanNumber(process.env.WHATSAPP_NUMBER || '917424883950')
const whatsappValid = /^\d{10,15}$/.test(whatsappNumber)

if (!whatsappValid) {
  console.error('[nexatrade] Invalid WHATSAPP_NUMBER — WhatsApp buttons will be hidden.')
}

module.exports = {
  port: Number(process.env.PORT || 3000),
  nodeEnv: process.env.NODE_ENV || 'development',
  siteUrl: String(process.env.SITE_URL || '').trim() || null,
  whatsappNumber: whatsappValid ? whatsappNumber : null,
  whatsappUrl: whatsappValid
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        'Hi NexaTrade, I want to talk to the expert about your services.',
      )}`
    : null,
  // TODO: set TELEGRAM_USERNAME (or TELEGRAM_INVITE_URL) to enable Telegram buttons.
  telegramUrl: telegramUrlFromEnv(),
}
