import { useEffect, useState } from 'react'
import { IconClose } from './Icons'
import { useToast } from './Toast'

export const STORAGE_KEY = 'nexatrade-testimonials'

// "Say Something" modal — lets a visitor post their own testimonial.
// There is no backend/database in this project, so submissions are saved
// in the visitor's own browser (localStorage) and appear on that device
// only — AND emailed to the expert via FormSubmit (no backend needed).
// The email send never blocks the on-site post: if it fails, the
// testimonial still appears locally and the toast still shows.
export const FORMSUBMIT_URL = 'https://formsubmit.co/ajax/vikas1726gh@gmail.com'

export function emailTestimonial(testimonial) {
  // Fire-and-forget: the on-site post does not wait for this.
  return fetch(FORMSUBMIT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      name: testimonial.name,
      profession: testimonial.profession || '—',
      place: testimonial.place || '—',
      stars: `${testimonial.rating} / 5`,
      message: testimonial.text,
      _subject: 'New NexaTrade testimonial',
      _template: 'table',
      _captcha: 'false',
    }),
  }).catch(() => null)
}
export function loadSubmitted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export default function TestimonialForm({ open, onClose, onPosted }) {
  const showToast = useToast()
  const [name, setName] = useState('')
  const [profession, setProfession] = useState('')
  const [place, setPlace] = useState('')
  const [rating, setRating] = useState(5)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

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
    setProfession('')
    setPlace('')
    setRating(5)
    setMessage('')
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !message.trim()) {
      setError('Please add your name and your message.')
      return
    }
    const testimonial = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      profession: profession.trim(),
      place: place.trim(),
      rating,
      text: message.trim(),
      sample: false,
    }
    const existing = loadSubmitted()
    existing.push(testimonial)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existing))
    } catch {
      // Storage full/blocked — still show it for this visit.
    }
    onPosted(testimonial)
    emailTestimonial(testimonial)
    showToast('Message posted')
    reset()
    onClose()
  }

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="Share your testimonial"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close form">
          <IconClose />
        </button>
        <h3>Say Something</h3>
        <p className="modal-sub">Share your experience with NexaTrade — it will appear in the testimonials below.</p>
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
              <span>Place</span>
              <input
                type="text"
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                placeholder="e.g. Jaipur"
                maxLength={60}
              />
            </label>
          </div>
          <div className="form-field">
            <span id="rating-label">Your rating</span>
            <div className="star-picker" role="radiogroup" aria-labelledby="rating-label">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={rating === n}
                  aria-label={`${n} star${n > 1 ? 's' : ''}`}
                  className={n <= rating ? 'star-btn star-on' : 'star-btn'}
                  onClick={() => setRating(n)}
                >
                  ★
                </button>
              ))}
            </div>
          </div>
          <label className="form-field">
            <span>Message *</span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What do you want to say about NexaTrade?"
              rows={4}
              maxLength={500}
            />
          </label>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="btn btn-whatsapp form-submit">
            Post testimonial
          </button>
          <p className="form-note">
            Posted on this device and emailed to the expert. It is not shared with other visitors&apos; browsers.
          </p>
        </form>
      </div>
    </div>
  )
}
