import { useEffect, useState } from 'react'
import { IconClose } from './Icons'
import { useToast } from './Toast'
import { FORMSUBMIT_URL } from './TestimonialForm'
import { useFormValidation, validateContactValues } from '../utils/formValidation'
import { markContactSubmitted } from '../utils/contactSubmitted'

// Auto-popup contact form — same fields, same FormSubmit send and same
// validation as the ContactForm modal. It is shown once per browser
// session by App.jsx (10s after the home page loads); closing it never
// shows it again this session. Once the visitor successfully submits
// this form (or the contact form), a persistent localStorage flag stops
// the popup from ever appearing again. The expert's email address is in
// code only and is never displayed anywhere on the site.
export default function PopupForm({ open, onClose }) {
  const showToast = useToast()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [profession, setProfession] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const { errors, fieldRefs, validateAll, revalidateField, focusFirstInvalid, resetValidation } =
    useFormValidation(validateContactValues)

  // Close on Escape, and lock page scroll while the modal is open.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose])

  if (!open) return null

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
      const res = await fetch(FORMSUBMIT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim() || '—',
          email: email.trim(),
          profession: profession.trim() || '—',
          message: message.trim(),
          _replyto: email.trim(),
          _subject: 'New NexaTrade contact message',
          _template: 'table',
          _captcha: 'false',
        }),
      })
      if (!res.ok) throw new Error(`FormSubmit ${res.status}`)
      // Sent — the auto-popup must never appear again, in any session.
      markContactSubmitted()
      showToast('Message sent')
      reset()
      onClose()
    } catch {
      // Keep the form open with the data intact — nothing is lost.
      showToast('Could not send — please try WhatsApp instead')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Send us a message"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close form">
          <IconClose />
        </button>
        <h3>Send us a message</h3>
        <p className="modal-sub">
          Have a question about trading? Fill this in — your message goes straight to the expert.
        </p>
        <form onSubmit={handleSubmit} noValidate>
          <label className="form-field">
            <span>Name *</span>
            <input
              type="text"
              required
              ref={(el) => {
                fieldRefs.current.name = el
              }}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'popup-name-error' : undefined}
              className={errors.name ? 'field-invalid' : ''}
              value={name}
              onChange={change('name', setName)}
              placeholder="Your name"
              maxLength={60}
            />
            {errors.name && (
              <span className="field-error" id="popup-name-error" role="alert">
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
                aria-describedby={errors.phone ? 'popup-phone-error' : undefined}
                className={errors.phone ? 'field-invalid' : ''}
                value={phone}
                onChange={change('phone', setPhone)}
                placeholder="e.g. +91 98XXX XXXXX"
                maxLength={20}
              />
              {errors.phone && (
                <span className="field-error" id="popup-phone-error" role="alert">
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
                aria-describedby={errors.email ? 'popup-email-error' : undefined}
                className={errors.email ? 'field-invalid' : ''}
                value={email}
                onChange={change('email', setEmail)}
                placeholder="you@example.com"
                maxLength={80}
              />
              {errors.email && (
                <span className="field-error" id="popup-email-error" role="alert">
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
              aria-describedby={errors.message ? 'popup-message-error' : undefined}
              className={errors.message ? 'field-invalid' : ''}
              value={message}
              onChange={change('message', setMessage)}
              placeholder="What do you want to ask?"
              rows={4}
              maxLength={500}
            />
            {errors.message && (
              <span className="field-error" id="popup-message-error" role="alert">
                {errors.message}
              </span>
            )}
          </label>
          <button type="submit" className="btn btn-whatsapp form-submit" disabled={sending}>
            {sending ? 'Sending…' : 'Submit'}
          </button>
          <p className="form-note">Sent to the expert by email. For a faster reply, use WhatsApp above.</p>
        </form>
      </div>
    </div>
  )
}
