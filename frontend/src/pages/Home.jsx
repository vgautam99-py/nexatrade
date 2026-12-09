import Hero from '../components/Hero'
import MarketStrip from '../components/MarketStrip'
import Services from '../components/Services'
import WhyChooseUs from '../components/WhyChooseUs'
import ExpertCard from '../components/ExpertCard'
import HowItWorks from '../components/HowItWorks'
import StayConnected from '../components/StayConnected'
import Testimonials from '../components/Testimonials'
import Faq from '../components/Faq'

// Section order is fixed to PRD v1.2 §5.1 (TradeVista layout, NexaTrade branding).
export default function Home() {
  return (
    <main>
      <Hero />
      <MarketStrip />
      <Services />
      <WhyChooseUs />
      <ExpertCard />
      <HowItWorks />
      <StayConnected />
      <section className="section split-section">
        <div className="container split-grid">
          <Testimonials />
          <Faq />
        </div>
      </section>
    </main>
  )
}
