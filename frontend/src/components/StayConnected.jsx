import { TelegramButton, TelegramComingSoon, WhatsAppButton } from './CtaButton'
import { useContact } from '../config/ContactContext'
import { IconArrow } from './Icons'
import Reveal from './Reveal'

const BANNER_BG =
  'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1600'

// Stay Connected as a full photo band: community photo under a navy
// gradient overlay. Telegram renders only when telegramUrl is set in
// config/contact.js; until then the coming-soon note shows (no t.me invented).
export default function StayConnected() {
  const { telegramUrl } = useContact()
  return (
    <section className="section stay-section">
      <div className="container">
        <Reveal>
          <div
            className="banner banner-photo"
            style={{
              backgroundImage:
                'linear-gradient(100deg, rgba(13, 34, 59, 0.93) 0%, rgba(13, 34, 59, 0.78) 55%, rgba(8, 166, 90, 0.55) 100%), url(' +
                BANNER_BG +
                ')',
            }}
          >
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
        </Reveal>
      </div>
    </section>
  )
}
