import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'

// Terms & Conditions — honest and generic. NexaTrade gives trading
// education and market insights only. Nothing here is investment advice,
// and no returns are ever guaranteed.
export default function Terms({ onContact }) {
  return (
    <main className="section legal-page">
      <div className="container legal-narrow">
        <Reveal>
          <p className="eyebrow">NexaTrade —</p>
          <h1>Terms &amp; Conditions</h1>
          <p className="section-sub">Last updated: December 2026</p>

          <h2>What NexaTrade is</h2>
          <p>
            NexaTrade is the website of trading expert Vikash Gautam. It offers trading education, market
            insights and a trading community. You cannot place trades or buy or sell shares on this website.
          </p>

          <h2>Education, not investment advice</h2>
          <p>
            Everything on this site — services, insights, charts, examples and community discussion — is
            educational content only. It is not investment advice, not a recommendation to buy or sell any
            security, and not personalised advice for your situation. NexaTrade does not claim to be a
            SEBI-registered investment adviser. For personalised advice, consult a SEBI-registered
            investment adviser.
          </p>

          <h2>No guaranteed returns</h2>
          <p>
            Trading and investing in the stock market involve risk, including the loss of capital. NexaTrade
            does not promise guaranteed profits, risk-free trading, any specific returns, or any particular
            outcome from following the education shared here. Past performance does not guarantee future
            results. Always do your own research before making any trading or investment decision.
          </p>

          <h2>Services</h2>
          <p>The services described on this site are:</p>
          <ul>
            <li>Intraday Trading — concepts, market insights and risk awareness</li>
            <li>Swing Trading — medium-term trading concepts</li>
            <li>Technical Analysis — charts, indicators and patterns</li>
            <li>Trading Education — market fundamentals and trading concepts</li>
            <li>Trading Community — a community of learners on WhatsApp and Telegram</li>
          </ul>
          <p>
            Service descriptions, availability and any fees are as shared directly by the expert on
            WhatsApp or Telegram. Nothing on this site is a contract or an offer to sell a financial
            product.
          </p>

          <h2>Testimonials</h2>
          <p>
            Testimonials on this site reflect individual experiences only. They are not a promise of future
            results, and sample testimonials are clearly marked as SAMPLE until real testimonials with
            permission are supplied. By posting a testimonial through the form on this site, you confirm
            the words are your own honest experience and you allow them to be shown on the site.
          </p>

          <h2>Using the forms</h2>
          <p>
            When you use the contact or testimonial form, please share honest information and do not use
            the forms for spam, abuse or misleading content. We may remove testimonials that are abusive,
            misleading or off-topic.
          </p>

          <h2>Changes to these terms</h2>
          <p>
            These terms may be updated from time to time, and the latest version on this page applies.
            If you have a question about these terms, reach out through WhatsApp, Telegram, or the contact
            form below.
          </p>
          <div className="legal-ctas">
            <button type="button" className="btn btn-whatsapp" onClick={onContact}>
              Send us a message
            </button>
            <Link to="/" className="btn btn-outline-green">
              Back to Home
            </Link>
          </div>
        </Reveal>
      </div>
    </main>
  )
}
