import expert from '../content/expert.json'
import { TelegramButton, WhatsAppButton } from './CtaButton'
import { IconArrow } from './Icons'

// Expert card — the user asked for a professional man-in-a-suit photo here
// so the expert looks professional. This is a stock photo placeholder:
// when Vikash supplies his REAL photo, set expert.json "photo" to its
// path and this renders that instead.
// No email is shown anywhere on the site (owner's request).
export default function ExpertCard() {
  return (
    <section className="section expert-section" id="expert">
      <div className="container">
        <p className="eyebrow">About —</p>
        <h2>Meet the Expert</h2>
        <article className="expert-card">
          {expert.photo ? (
            <img src={expert.photo} alt={`Photo of ${expert.name}`} className="expert-photo" />
          ) : (
            <span className="expert-avatar" aria-hidden="true">
              VG
            </span>
          )}
          <div className="expert-info">
            <h3>{expert.name}</h3>
            <p className="expert-role">{expert.role}</p>
            <p>{expert.bio}</p>
            <ul className="expert-highlights">
              {expert.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className="expert-ctas">
              <WhatsAppButton source="expert">
                Talk to {expert.name.split(' ')[0]} on WhatsApp <IconArrow />
              </WhatsAppButton>
              <TelegramButton source="expert">
                Chat on Telegram <IconArrow />
              </TelegramButton>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
