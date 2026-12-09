import services from '../content/services.json'
import { IconArrow, IconBook, IconCandles, IconCap, IconDoc, IconPeople, IconTelegram, IconTrend, IconWhatsApp } from './Icons'
import { buildWhatsAppUrl } from '../config/contact'
import { useContact } from '../config/ContactContext'
import { useToast } from './Toast'
import Reveal from './Reveal'

const ICONS = {
  intraday: IconCandles,
  swing: IconTrend,
  technical: IconBook,
  education: IconCap,
  community: IconPeople,
  ipo: IconDoc,
}

// Illustrative photo per service — only the three verified Pexels URLs.
// Photos are decorative; the card text is the service itself.
const IMAGES = {
  intraday:
    'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800',
  swing:
    'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
  technical:
    'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800',
  education:
    'https://images.pexels.com/photos/775358/pexels-photo-775358.jpeg?auto=compress&cs=tinysrgb&w=800',
  community:
    'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
  ipo:
    'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800',
}

// The bottom CTA opens the contact-form modal (no /contact page).
// Cards are <article>s, not anchors: two links (WhatsApp + Telegram) cannot
// be nested inside one anchor. The whole card still opens the WhatsApp chat
// (click handler, keyboard accessible); the Telegram link inside it is a
// separate, explicit action. WhatsApp stays the primary action.
export default function Services({ onContact }) {
  const showToast = useToast()
  const { telegramUrl } = useContact()
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <Reveal>
          <div className="section-intro-wide">
            <p className="eyebrow">Our Services —</p>
            <h2>What We Offer</h2>
            <p className="section-sub">
              Comprehensive trading and market analysis services to help you stay ahead. Every service is
              education-first — no guaranteed returns, ever. Tap a card to ask about it on WhatsApp, or reach
              the expert on Telegram.
            </p>
          </div>
        </Reveal>
        <div className="services-grid services-grid-cards">
          {services.map((s, i) => {
            const Icon = ICONS[s.id] || IconBook
            const href = buildWhatsAppUrl('services', s.title)
            const openWhatsApp = () => {
              showToast('Opening WhatsApp…')
              window.open(href, '_blank', 'noopener,noreferrer')
            }
            return (
              <Reveal key={s.id} delay={(i % 3) * 70}>
                <article
                  className="service-card service-card-link"
                  id={`service-${s.id}`}
                  role="link"
                  tabIndex={0}
                  aria-label={`${s.title} — ask about this service on WhatsApp`}
                  onClick={(e) => {
                    if (e.target.closest('a')) return
                    openWhatsApp()
                  }}
                  onKeyDown={(e) => {
                    if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('a')) {
                      e.preventDefault()
                      openWhatsApp()
                    }
                  }}
                >
                  <span className="service-img-wrap" aria-hidden="true">
                    <img src={IMAGES[s.id]} alt="" loading="lazy" />
                  </span>
                  {/* Icon sits OUTSIDE the image wrap: the wrap has
                      overflow:hidden (to clip the photo zoom), which cut
                      off the bottom 24px of the icon when it lived inside
                      it (bottom:-24px). Positioned against the card instead,
                      it straddles the photo/body edge fully visible. */}
                  <span className="service-icon service-icon-float" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="service-body">
                    <h3>{s.title}</h3>
                    <p>{s.line}</p>
                    <p className="service-detail">{s.detail}</p>
                    <span className="service-actions">
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-whatsapp service-cta"
                        onClick={() => showToast('Opening WhatsApp…')}
                      >
                        <IconWhatsApp /> Chat on WhatsApp <IconArrow />
                      </a>
                      {telegramUrl ? (
                        <a
                          href={telegramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-telegram service-cta"
                          onClick={() => showToast('Opening Telegram…')}
                        >
                          <IconTelegram /> Chat on Telegram <IconArrow />
                        </a>
                      ) : null}
                    </span>
                  </span>
                </article>
              </Reveal>
            )
          })}
        </div>
        <Reveal className="services-more">
          <button type="button" className="btn btn-outline-green" onClick={onContact}>
            Ask About Our Services <IconArrow />
          </button>
        </Reveal>
      </div>
    </section>
  )
}
