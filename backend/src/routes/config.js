const config = require('../config')

// Public contact config only — never secrets. If a channel is not
// configured, its value is null and the frontend hides its buttons.
module.exports = (req, res) => {
  res.json({
    whatsappNumber: config.whatsappNumber,
    whatsappUrl: config.whatsappUrl,
    whatsappLabel: 'Chat on WhatsApp',
    telegramUrl: config.telegramUrl,
    telegramLabel: 'Join on Telegram',
    telegramConfigured: Boolean(config.telegramUrl),
  })
}
