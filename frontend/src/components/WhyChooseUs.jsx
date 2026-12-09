import { Link } from 'react-router-dom'
import { IconBell, IconBook, IconChart, IconPeople, IconShield, IconArrow } from './Icons'
import Reveal from './Reveal'

const ITEMS = [
  { icon: IconShield, title: 'Expert Insights', text: 'Research-driven market analysis.' },
  { icon: IconChart, title: 'Real-Time Updates', text: 'Stay ahead with timely market news.' },
  { icon: IconBook, title: 'Educational Content', text: 'Learn and improve your trading skills.' },
  { icon: IconPeople, title: 'Supportive Community', text: 'Be part of a like-minded trading community.' },
]

export default function WhyChooseUs() {
  return (
    <section className="section why" id="why-choose-us">
      <div className="container why-grid">
        <Reveal>
          <p className="eyebrow light">Why Choose Us —</p>
          <h2>
            Your Trusted <span className="hero-accent">Trading Partner</span>
          </h2>
          <p className="why-sub">
            We provide reliable market insights, education and a supportive community to help you trade smarter.
          </p>
          <Link to="/contact" className="btn btn-whatsapp">
            Learn More <IconArrow />
          </Link>
          <p className="why-note">
            “Real-Time Updates” means timely updates shared on WhatsApp / Telegram — this site does not run a
            live price feed.
          </p>
        </Reveal>
        <div className="why-items">
          {ITEMS.map((item, i) => (
            <Reveal key={item.title} delay={i * 70} className="why-item-reveal">
              <div className="why-item why-item-card">
                <span className="why-icon" aria-hidden="true">
                  <item.icon />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
          <Reveal delay={280} className="why-img-reveal">
            <img
              src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="People discussing charts and reports around a table — illustrative community photo"
              className="why-img"
              loading="lazy"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
