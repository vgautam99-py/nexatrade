import Hero from '../components/Hero'
import Services from '../components/Services'
import WhyChooseUs from '../components/WhyChooseUs'
import ExpertCard from '../components/ExpertCard'
import ContactSection from '../components/ContactSection'
import HowItWorks from '../components/HowItWorks'
import StayConnected from '../components/StayConnected'
import Testimonials from '../components/Testimonials'
import Faq from '../components/Faq'
import Reveal from '../components/Reveal'

// Section order is fixed to PRD v1.2 §5.1 (TradeVista layout, NexaTrade branding).
// Testimonials run full-width as a marquee, so FAQ gets its own section.
// onContact scrolls to the Get in Touch section (there is no /contact page).
export default function Home({ onContact }) {
  return (
    <main>
      <Hero onContact={onContact} />
      <Services onContact={onContact} />
      <WhyChooseUs />
      <Reveal className="expert-reveal">
        <ExpertCard />
      </Reveal>
      <Reveal>
        <ContactSection />
      </Reveal>
      <HowItWorks />
      <StayConnected />
      <section className="section split-section testimonials-section">
        <div className="container">
          <Reveal>
            <Testimonials />
          </Reveal>
        </div>
      </section>
      <section className="section faq-section">
        <div className="container faq-narrow">
          <Reveal>
            <Faq />
          </Reveal>
        </div>
      </section>
    </main>
  )
}
