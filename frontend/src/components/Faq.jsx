import { useState } from 'react'
import faqs from '../content/faqs.json'

export default function Faq() {
  const [openId, setOpenId] = useState(faqs[0]?.id || null)
  return (
    <div id="faq">
      <p className="eyebrow">Frequently Asked Questions</p>
      <h2>Got Questions?</h2>
      <p className="section-sub">Find answers to common queries.</p>
      <div className="faq-list">
        {faqs.map((f) => (
          <div className="faq-item" key={f.id}>
            <button
              type="button"
              className="faq-q"
              aria-expanded={openId === f.id}
              onClick={() => setOpenId(openId === f.id ? null : f.id)}
            >
              {f.q}
              <span aria-hidden="true">{openId === f.id ? '−' : '+'}</span>
            </button>
            {openId === f.id && <p className="faq-a">{f.a}</p>}
          </div>
        ))}
      </div>
      <a href="#faq" className="faq-more">
        View All FAQs →
      </a>
    </div>
  )
}
