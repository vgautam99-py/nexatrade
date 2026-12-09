import { TelegramButton, TelegramComingSoon, WhatsAppButton } from './CtaButton'
import { useContact } from '../config/ContactContext'
import { IconArrow } from './Icons'

export default function StayConnected() {
  const { telegramUrl } = useContact()
  return (
    <section className="section">
      <div className="container">
        <div className="banner">
          <div>
            <h2>Stay Connected With the Market</h2>
            <p>Join our WhatsApp and Telegram community for daily updates, trading tips and expert insights.</p>
          </div>
          <div className="banner-ctas">
            <WhatsAppButton source="banner">
              Join WhatsApp <IconArrow />
            </WhatsAppButton>
            {telegramUrl ? (
              <TelegramButton source="banner">
                Join Telegram <IconArrow />
              </TelegramButton>
            ) : (
              <TelegramComingSoon />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
