import testimonials from '../content/testimonials.json'

export default function Testimonials() {
  return (
    <div id="testimonials">
      <p className="eyebrow">Trusted by Traders —</p>
      <h2>What Our Community Says</h2>
      <p className="section-sub">Real experiences from our growing trading community.</p>
      <div className="testimonial-list">
        {testimonials.map((t) => (
          <blockquote className="testimonial-card" key={t.id}>
            <span className="sample-badge">SAMPLE</span>
            <p>“{t.text}”</p>
            <footer>
              <strong>{t.name}</strong>
              <span>{t.role}</span>
            </footer>
          </blockquote>
        ))}
      </div>
      <p className="disclaimer">
        Testimonials reflect individual experiences. They are not a promise of future results. Sample cards are
        shown until real testimonials (real names, real words, with permission) are supplied.
      </p>
      <a href="#testimonials" className="btn btn-outline-green">
        Read More Reviews →
      </a>
    </div>
  )
}
