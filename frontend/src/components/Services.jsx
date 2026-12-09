import services from '../content/services.json'
import { IconArrow, IconBook, IconCandles, IconCap, IconPeople, IconTrend } from './Icons'
import { buildWhatsAppUrl } from '../config/contact'
import { useToast } from './Toast'
import Reveal from './Reveal'

const ICONS = {
  intraday: IconCandles,
  swing: IconTrend,
  technical: IconBook,
  education: IconCap,
  community: IconPeople,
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
}

// The bottom CTA opens the contact-form modal (no /contact page).
export default function Services({ onContact }) {
  const showToast = useToast()
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <Reveal>
          <div className="section-intro-wide">
            <p className="eyebrow">Our Services —</p>
            <h2>What We Offer</h2>
            <p className="section-sub">
              Comprehensive trading and market analysis services to help you stay ahead. Every service is
              education-first — no guaranteed returns, ever. Tap any card to ask about it on WhatsApp.
            </p>
          </div>
        </Reveal>
        <div className="services-grid services-grid-cards">
          {services.map((s, i) => {
            const Icon = ICONS[s.id] || IconBook
            const href = buildWhatsAppUrl('services', s.title)
            return (
              <Reveal key={s.id} delay={(i % 5) * 70}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="service-card service-card-link"
                  id={`service-${s.id}`}
                  onClick={() => showToast('Opening WhatsApp…')}
                  aria-label={`${s.title} — ask about this service on WhatsApp`}
                >
                  <span className="service-img-wrap" aria-hidden="true">
                    <img src={IMAGES[s.id]} alt="" loading="lazy" />
                    <span className="service-icon service-icon-float">
                      <Icon />
                    </span>
                  </span>
                  <span className="service-body">
                    <h3>{s.title}</h3>
                    <p>{s.line}</p>
                    <p className="service-detail">{s.detail}</p>
                    <span className="service-cta-link">
                      Chat on WhatsApp <IconArrow />
                    </span>
                  </span>
                </a>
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
