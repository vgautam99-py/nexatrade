import testimonials from '../content/testimonials.json'

// Testimonials as a right-to-left auto-moving marquee (pauses on hover).
// The list is duplicated so the loop is seamless. Every card keeps its
// SAMPLE badge — no real names or reviews are invented.
export default function Testimonials() {
  const loop = [...testimonials, ...testimonials]
  return (
    <div id="testimonials">
      <p className="eyebrow">Trusted by Traders —</p>
      <h2>What Our Community Says</h2>
      <p className="section-sub">Real experiences from our growing trading community.</p>
      <div
        className="testimonial-marquee"
        role="region"
        aria-label="Sample testimonials — scrolling"
      >
        <div className="testimonial-track">
          {loop.map((t, i) => (
            <blockquote
              className="testimonial-card testimonial-marquee-card"
              key={`${t.id}-${i}`}
              aria-hidden={i >= testimonials.length}
            >
              <span className="sample-badge">SAMPLE</span>
              <p>“{t.text}”</p>
              <footer>
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
      <p className="disclaimer">
        Testimonials reflect individual experiences. They are not a promise of future results. Sample cards are
        shown until real testimonials (real names, real words, with permission) are supplied.
      </p>
    </div>
  )
}
