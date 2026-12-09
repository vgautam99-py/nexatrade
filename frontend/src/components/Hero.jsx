import { Link } from 'react-router-dom'
import { TelegramComingSoon, WhatsAppButton } from './CtaButton'
import { useContact } from '../config/ContactContext'
import { IconArrow, IconTelegram } from './Icons'

const HERO_BG =
  'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1600'

// Full-screen hero: candlestick-chart photo under a dark navy gradient
// overlay so white text stays readable. Entrance animation is CSS only
// (staggered .hero-anim delays). The stats row uses only verifiable
// facts: 5 services, 4 steps, direct chat — no invented community size,
// no returns, no market numbers.
export default function Hero() {
  const { telegramUrl } = useContact()
  return (
    <section
      className="hero hero-full"
      style={{
        backgroundImage:
          'linear-gradient(100deg, rgba(13, 34, 59, 0.94) 0%, rgba(13, 34, 59, 0.82) 45%, rgba(13, 34, 59, 0.45) 100%), url(' +
          HERO_BG +
          ')',
      }}
    >
      <div className="container hero-full-inner">
        <div className="hero-copy hero-copy-light">
          <p className="hero-badge hero-badge-glass hero-anim" style={{ animationDelay: '0.05s' }}>
            <span className="dot" aria-hidden="true" /> Market Updates
          </p>
          <h1 className="hero-anim" style={{ animationDelay: '0.15s' }}>
            Trade the Markets.
            <span className="hero-accent"> Grow Your Wealth.</span>
          </h1>
          <p className="hero-sub hero-sub-light hero-anim" style={{ animationDelay: '0.25s' }}>
            Get expert insights, technical analysis and trading education to make informed decisions in the
            stock market — then talk to the expert directly, one tap away.
          </p>
          <div className="hero-ctas hero-anim" style={{ animationDelay: '0.35s' }}>
            <WhatsAppButton source="hero">
              Join on WhatsApp <IconArrow />
            </WhatsAppButton>
            {telegramUrl ? (
              <a href={telegramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-telegram">
                <IconTelegram /> Join Telegram <IconArrow />
              </a>
            ) : (
              <TelegramComingSoon />
            )}
            <Link to="/contact" className="btn btn-hero-ghost">
              Talk to Expert <IconArrow />
            </Link>
          </div>
          <dl className="hero-stats hero-anim" style={{ animationDelay: '0.45s' }}>
            <div className="hero-stat">
              <dt>Services</dt>
              <dd>5</dd>
            </div>
            <div className="hero-stat">
              <dt>Simple steps</dt>
              <dd>4</dd>
            </div>
            <div className="hero-stat">
              <dt>Chat with the expert</dt>
              <dd>Direct</dd>
            </div>
          </dl>
          <p className="hero-trust hero-trust-light hero-anim" style={{ animationDelay: '0.55s' }}>
            Education-first · No guaranteed returns · Talk before you decide
          </p>
        </div>
        <figure className="hero-float-card hero-anim" style={{ animationDelay: '0.5s' }}>
          <img
            src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Smiling professional — illustrative stock photo of a community member, not the expert"
            loading="lazy"
          />
          <figcaption>Learn with a community — illustrative photo, not the expert.</figcaption>
        </figure>
      </div>
    </section>
  )
}
