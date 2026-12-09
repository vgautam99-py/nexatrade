import { useEffect, useRef, useState } from 'react'
import samples from '../content/testimonials.json'
import TestimonialForm, { loadSubmitted } from './TestimonialForm'

// Testimonials as a right-to-left auto-moving marquee (keeps moving —
// no pause on hover, so it never freezes when it scrolls into view).
// Card design follows the reference template: white card, circular avatar
// top-left, bold name, grey profession + place line, divider, quote, and
// STARS at the bottom (where the reference had "Watch on YouTube").
// The list is duplicated so the loop is seamless. Sample cards keep their
// SAMPLE badge — no real names or reviews are invented. Testimonials a
// visitor posts through the "Say Something" form are saved in their own
// browser (localStorage) and appear in the marquee without a SAMPLE badge.
const AVATAR_COLORS = ['#0d223b', '#08a65a', '#2563eb', '#7c3aed', '#db2777', '#ea580c']

function initials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const first = parts[0] ? parts[0][0] : '?'
  const second = parts[1] ? parts[1][0] : ''
  return (first + second).toUpperCase()
}

function avatarColor(name) {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0
  return AVATAR_COLORS[hash % AVATAR_COLORS.length]
}

function Stars({ rating }) {
  const value = Math.max(0, Math.min(5, rating || 0))
  return (
    <span className="t-stars" aria-label={`Rated ${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= value ? 'star-filled' : 'star-empty'} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  )
}

function TestimonialCard({ t, ariaHidden, highlight }) {
  const sub = [t.profession, t.place].filter((v) => v && v !== '—').join(' · ')
  return (
    <blockquote
      className={`testimonial-card testimonial-marquee-card${highlight ? ' t-new' : ''}`}
      aria-hidden={ariaHidden}
    >
      {t.sample && <span className="sample-badge">SAMPLE</span>}
      <div className="t-head">
        <span className="t-avatar" style={{ background: avatarColor(t.name) }} aria-hidden="true">
          {initials(t.name)}
        </span>
        <div className="t-who">
          <strong>{t.name}</strong>
          {sub && <span className="t-sub">{sub}</span>}
        </div>
      </div>
      <p className="t-quote">“{t.text}”</p>
      <footer className="t-foot">
        <Stars rating={t.rating} />
      </footer>
    </blockquote>
  )
}

export default function Testimonials() {
  const [submitted, setSubmitted] = useState(loadSubmitted)
  const [formOpen, setFormOpen] = useState(false)
  const [highlightId, setHighlightId] = useState(null)
  const sectionRef = useRef(null)
  const highlightTimer = useRef(null)

  // Visitor submissions first, then the SAMPLE slots.
  const all = [...submitted, ...samples]
  const loop = [...all, ...all]

  // Clear the new-card glow after ~4 seconds.
  useEffect(() => {
    if (!highlightId) return
    highlightTimer.current = setTimeout(() => setHighlightId(null), 4000)
    return () => clearTimeout(highlightTimer.current)
  }, [highlightId])

  const handlePosted = (testimonial) => {
    setSubmitted((prev) => [...prev, testimonial])
    setHighlightId(testimonial.id)
    // Bring the testimonials into view so the user SEES their card post.
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div id="testimonials" ref={sectionRef}>
      <p className="eyebrow">Trusted by Traders —</p>
      <h2>What Our Community Says</h2>
      <p className="section-sub">Real experiences from our growing trading community.</p>
      <div className="testimonial-marquee" role="region" aria-label="Testimonials — scrolling">
        <div className="testimonial-track">
          {loop.map((t, i) => (
            <TestimonialCard
              key={`${t.id}-${i}`}
              t={t}
              ariaHidden={i >= all.length}
              highlight={t.id === highlightId}
            />
          ))}
        </div>
      </div>
      <div className="say-something-row">
        <button type="button" className="btn btn-say" onClick={() => setFormOpen(true)}>
          Say Something
        </button>
      </div>
      <p className="disclaimer">
        Testimonials reflect individual experiences. They are not a promise of future results. Sample cards are
        shown until real testimonials (real names, real words, with permission) are supplied. Testimonials you
        post here are saved in your browser and emailed to the expert, and appear on this device.
      </p>
      <TestimonialForm open={formOpen} onClose={() => setFormOpen(false)} onPosted={handlePosted} />
    </div>
  )
}
