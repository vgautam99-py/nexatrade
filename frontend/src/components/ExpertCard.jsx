import expert from '../content/expert.json'
import { WhatsAppButton } from './CtaButton'
import { IconCopy, IconArrow } from './Icons'
import { useToast } from './Toast'

// Expert card — initials avatar "VG" only. A stock person's photo is
// NEVER presented as Vikash Gautam (PRD v1.2 §1.3). When Vikash supplies a
// real photo, set expert.json "photo" to its path and this renders it.
export default function ExpertCard() {
  const showToast = useToast()

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(expert.email)
      showToast('Email copied')
    } catch {
      showToast('Email: ' + expert.email)
    }
  }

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
            <p className="expert-email">
              <a href={`mailto:${expert.email}`}>{expert.email}</a>
              <button type="button" className="copy-btn" onClick={copyEmail} aria-label="Copy email address">
                <IconCopy /> Copy email
              </button>
            </p>
            <WhatsAppButton source="expert">
              Talk to {expert.name.split(' ')[0]} on WhatsApp <IconArrow />
            </WhatsAppButton>
          </div>
        </article>
      </div>
    </section>
  )
}
