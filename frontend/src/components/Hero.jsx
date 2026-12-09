import { TelegramButton, TelegramComingSoon, WhatsAppButton } from './CtaButton'
import { useContact } from '../config/ContactContext'
import { IconArrow } from './Icons'

export default function Hero() {
  const { telegramUrl } = useContact()
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-badge">
            <span className="dot" aria-hidden="true" /> Market Updates
          </p>
          <h1>
            Trade the Markets.
            <span className="hero-accent"> Grow Your Wealth.</span>
          </h1>
          <p className="hero-sub">
            Get expert insights, technical analysis and trading education to make informed decisions in the
            stock market.
          </p>
          <div className="hero-ctas">
            <WhatsAppButton source="hero">
              Join WhatsApp <IconArrow />
            </WhatsAppButton>
            {telegramUrl ? (
              <TelegramButton source="hero">
                Join Telegram <IconArrow />
              </TelegramButton>
            ) : (
              <TelegramComingSoon />
            )}
          </div>
          <p className="hero-trust">Education-first · No guaranteed returns · Talk before you decide</p>
        </div>
        <div className="hero-visual">
          <img
            src="https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Printed candlestick chart being studied with a magnifying glass — illustrative image"
            className="hero-img hero-img-chart"
            loading="eager"
          />
          <figure className="hero-photo-card">
            <img
              src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Smiling professional — illustrative stock photo of a community member, not the expert"
              className="hero-img hero-img-person"
              loading="lazy"
            />
            <figcaption>Learn with a community — illustrative photo, not the expert.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
