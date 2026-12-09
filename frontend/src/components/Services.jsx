import { Link } from 'react-router-dom'
import services from '../content/services.json'
import { IconArrow, IconBook, IconCandles, IconCap, IconPeople, IconTrend } from './Icons'
import { WhatsAppButton } from './CtaButton'

const ICONS = {
  intraday: IconCandles,
  swing: IconTrend,
  technical: IconBook,
  education: IconCap,
  community: IconPeople,
}

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container services-layout">
        <div className="section-intro">
          <p className="eyebrow">Our Services —</p>
          <h2>What We Offer</h2>
          <p>
            Comprehensive trading and market analysis services to help you stay ahead. Every service is
            education-first — no guaranteed returns, ever.
          </p>
          <Link to="/contact" className="btn btn-outline-green">
            Explore All Services <IconArrow />
          </Link>
        </div>
        <div className="services-grid">
          {services.map((s) => {
            const Icon = ICONS[s.id] || IconBook
            return (
              <article className="service-card" id={`service-${s.id}`} key={s.id}>
                <span className="service-icon" aria-hidden="true">
                  <Icon />
                </span>
                <h3>{s.title}</h3>
                <p>{s.line}</p>
                <p className="service-detail">{s.detail}</p>
                <WhatsAppButton source="services" service={s.title} variant="outline" className="service-cta">
                  Ask on WhatsApp <IconArrow />
                </WhatsAppButton>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
