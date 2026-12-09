import { WhatsAppButton } from './CtaButton'
import { TelegramButton } from './CtaButton'
import { useContact } from '../config/ContactContext'
import { IconArrow } from './Icons'

const HERO_BG =
  'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1600'

// Full-screen hero: candlestick-chart photo under a dark navy gradient
// overlay so white text stays readable. Entrance animation is CSS only
// (staggered .hero-anim delays, one element after another).
// The stats row uses only verifiable facts: 5 services, 4 steps, direct
// chat — no invented community size, no returns, no market numbers.
// No "Market Updates" badge and no market strip anywhere on the page.
// "Talk to Expert" opens the contact-form modal (no /contact page).
export default function Hero({ onContact }) {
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
          <h1 className="hero-anim" style={{ animationDelay: '0.1s' }}>
            Trade the Markets.
            <span className="hero-accent"> Grow Your Wealth.</span>
          </h1>
          <p className="hero-sub hero-sub-light hero-anim" style={{ animationDelay: '0.2s' }}>
            Get expert insights, technical analysis and trading education to make informed decisions in the
            stock market — then talk to the expert directly, one tap away.
          </p>
          <div className="hero-ctas hero-anim" style={{ animationDelay: '0.3s' }}>
            <WhatsAppButton source="hero">
              Join on WhatsApp <IconArrow />
            </WhatsAppButton>
            {telegramUrl ? (
              <TelegramButton source="hero">
                Join Telegram <IconArrow />
              </TelegramButton>
            ) : null}
            <button type="button" className="btn btn-hero-ghost" onClick={onContact}>
              Talk to Expert <IconArrow />
            </button>
          </div>
          <dl className="hero-stats hero-anim" style={{ animationDelay: '0.4s' }}>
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
          <p className="hero-trust hero-trust-light hero-anim" style={{ animationDelay: '0.45s' }}>
            Education-first · No guaranteed returns · Talk before you decide
          </p>
        </div>
        <figure className="hero-float-card hero-anim" style={{ animationDelay: '0.45s' }}>
          <img
            src="https://images.pexels.com/photos/937481/pexels-photo-937481.jpeg?auto=compress&cs=tinysrgb&w=800"
            alt="Professional man in a suit — illustrative stock photo, not the expert"
            loading="lazy"
          />
          <figcaption>Trade with confidence — illustrative photo, not the expert.</figcaption>
        </figure>
      </div>
    </section>
  )
}
