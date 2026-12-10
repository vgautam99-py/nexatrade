import { useState } from 'react'
import { useToast } from './Toast'
import { sendForm } from '../utils/formSubmit'
import { useFormValidation, validateContactValues } from '../utils/formValidation'
import { markContactSubmitted } from '../utils/contactSubmitted'
import { TelegramButton, WhatsAppButton } from './CtaButton'

// Inline "Get in Touch" section on the home page, right after
// "Meet the Expert" — the contact form as a visible page section, not a
// modal. This is the ONLY contact form now: every "Contact" / "Talk to
// Expert" action scrolls here (see App.jsx openContact). Same fields,
// validation, sending and toasts as the auto-popup form. The expert's
// email address is in code only and is never displayed anywhere on the
// site. Error ids use the "section-" prefix so they can never collide
// with the popup's "popup-" ids when both are in the DOM.
export default function ContactSection() {
  const showToast = useToast()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [profession, setProfession] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const { errors, fieldRefs, validateAll, revalidateField, focusFirstInvalid, resetValidation } =
    useFormValidation(validateContactValues)

  const values = () => ({ name, phone, email, message })

  // Update a field; if it already shows an error, re-validate it live
  // so the message clears as the user fixes it.
  const change = (field, setter) => (e) => {
    const v = e.target.value
    setter(v)
    if (errors[field]) revalidateField(field, { ...values(), [field]: v })
  }

  const reset = () => {
    setName('')
    setPhone('')
    setEmail('')
    setProfession('')
    setMessage('')
    resetValidation()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const { isValid, firstInvalid } = validateAll(values())
    if (!isValid) {
      focusFirstInvalid(firstInvalid)
      return
    }
    setSending(true)
    try {
      // Fire-and-forget via sendBeacon — no waiting on FormSubmit's slow
      // response. Falls back to a 20s-timeout fetch if the beacon fails.
      const sent = await sendForm({
        name: name.trim(),
        phone: phone.trim() || '—',
        email: email.trim(),
        profession: profession.trim() || '—',
        message: message.trim(),
        _replyto: email.trim(),
        _subject: 'New NexaTrade contact message',
        _template: 'table',
        _captcha: 'false',
      })
      if (!sent) throw new Error('FormSubmit send failed')
      // Sent — the auto-popup must never appear again, in any session.
      markContactSubmitted()
      showToast('Message sent')
      reset()
    } catch {
      // Keep the form open with the data intact — nothing is lost.
      showToast('Could not send — please try WhatsApp instead')
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-grid">
        <div className="contact-intro">
          <p className="eyebrow">Contact —</p>
          <h2>Get in Touch</h2>
          <p className="section-sub">
            Have a question about trading? Fill this in — your message goes straight to the expert.
          </p>
          <p className="section-sub">
            Prefer to chat instead? Reach the expert directly on WhatsApp or Telegram.
          </p>
          <div className="contact-ctas">
            <WhatsAppButton source="contact-section">Chat on WhatsApp</WhatsAppButton>
            <TelegramButton source="contact-section">Chat on Telegram</TelegramButton>
          </div>
        </div>
        <form className="contact-card" onSubmit={handleSubmit} noValidate aria-label="Send us a message">
          <h3>Send us a message</h3>
          <label className="form-field">
            <span>Name *</span>
            <input
              type="text"
              required
              ref={(el) => {
                fieldRefs.current.name = el
              }}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'section-name-error' : undefined}
              className={errors.name ? 'field-invalid' : ''}
              value={name}
              onChange={change('name', setName)}
              placeholder="Your name"
              maxLength={60}
            />
            {errors.name && (
              <span className="field-error" id="section-name-error" role="alert">
                {errors.name}
              </span>
            )}
          </label>
          <div className="form-row">
            <label className="form-field">
              <span>Contact Number</span>
              <input
                type="tel"
                ref={(el) => {
                  fieldRefs.current.phone = el
                }}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? 'section-phone-error' : undefined}
                className={errors.phone ? 'field-invalid' : ''}
                value={phone}
                onChange={change('phone', setPhone)}
                placeholder="e.g. +91 98XXX XXXXX"
                maxLength={20}
              />
              {errors.phone && (
                <span className="field-error" id="section-phone-error" role="alert">
                  {errors.phone}
                </span>
              )}
            </label>
            <label className="form-field">
              <span>Email *</span>
              <input
                type="email"
                required
                ref={(el) => {
                  fieldRefs.current.email = el
                }}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'section-email-error' : undefined}
                className={errors.email ? 'field-invalid' : ''}
                value={email}
                onChange={change('email', setEmail)}
                placeholder="you@example.com"
                maxLength={80}
              />
              {errors.email && (
                <span className="field-error" id="section-email-error" role="alert">
                  {errors.email}
                </span>
              )}
            </label>
          </div>
          <label className="form-field">
            <span>Profession</span>
            <input
              type="text"
              value={profession}
              onChange={(e) => setProfession(e.target.value)}
              placeholder="e.g. Trader, Student"
              maxLength={60}
            />
          </label>
          <label className="form-field">
            <span>Message *</span>
            <textarea
              required
              ref={(el) => {
                fieldRefs.current.message = el
              }}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'section-message-error' : undefined}
              className={errors.message ? 'field-invalid' : ''}
              value={message}
              onChange={change('message', setMessage)}
              placeholder="What do you want to ask?"
              rows={6}
              maxLength={500}
            />
            {errors.message && (
              <span className="field-error" id="section-message-error" role="alert">
                {errors.message}
              </span>
            )}
          </label>
          <button type="submit" className="btn btn-whatsapp form-submit" disabled={sending}>
            {sending ? 'Sending…' : 'Send Message'}
          </button>
          <p className="form-note">Sent to the expert by email. For a faster reply, use WhatsApp.</p>
        </form>
      </div>
    </section>
  )
}
