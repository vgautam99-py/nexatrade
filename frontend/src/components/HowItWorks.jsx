import { IconBell, IconChart, IconPeople, IconSearch } from './Icons'
import Reveal from './Reveal'

const STEPS = [
  { icon: IconSearch, title: 'Explore Our Services', text: 'Learn about our trading services and insights.' },
  { icon: IconPeople, title: 'Join Our Community', text: 'Connect on WhatsApp or Telegram.' },
  { icon: IconBell, title: 'Get Daily Updates', text: 'Receive timely updates and analysis on WhatsApp / Telegram.' },
  { icon: IconChart, title: 'Make Informed Decisions', text: 'Use the insights to trade smarter.' },
]

export default function HowItWorks() {
  return (
    <section className="section how-section" id="how-it-works">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Get Started —</p>
          <h2>How It Works?</h2>
          <p className="section-sub">Join in just a few simple steps and start your trading journey.</p>
        </Reveal>
        <ol className="steps">
          {STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 90} className="step-reveal">
              <div className="step step-card">
                <span className="step-num" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="step-icon" aria-hidden="true">
                  <step.icon />
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
