import { useEffect, useState } from 'react'
import { IconClose } from './Icons'
import { useToast } from './Toast'
import { FORMSUBMIT_URL } from './TestimonialForm'

// "Prefer email?" modal — sends a contact message to the expert via
// FormSubmit (no backend needed). The expert's email address is in code
// only and is never displayed anywhere on the site.
export default function ContactForm({ open, onClose }) {
  const showToast = useToast()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [profession, setProfession] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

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

  const reset = () => {
    setName('')
    setPhone('')
    setEmail('')
    setProfession('')
    setMessage('')
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please add your name, email and message.')
      return
    }
    setError('')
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
          Prefer email? Fill this in — your message goes straight to the expert.
        </p>
        <form onSubmit={handleSubmit} noValidate>
          <label className="form-field">
            <span>Name *</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              maxLength={60}
            />
          </label>
          <div className="form-row">
            <label className="form-field">
              <span>Contact Number</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +91 98XXX XXXXX"
                maxLength={20}
              />
            </label>
            <label className="form-field">
              <span>Email *</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                maxLength={80}
              />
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
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What do you want to ask?"
              rows={4}
              maxLength={500}
            />
          </label>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="btn btn-whatsapp form-submit" disabled={sending}>
            {sending ? 'Sending…' : 'Submit'}
          </button>
          <p className="form-note">Sent to the expert by email. For a faster reply, use WhatsApp above.</p>
        </form>
      </div>
    </div>
  )
}
