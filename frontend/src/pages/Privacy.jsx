import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'

// Privacy Policy — honest and generic. This site has no accounts, no
// logins and no payments. The only personal information collected is what
// a visitor types into the two forms, and it is never sold.
export default function Privacy({ onContact }) {
  return (
    <main className="section legal-page">
      <div className="container legal-narrow">
        <Reveal>
          <p className="eyebrow">NexaTrade —</p>
          <h1>Privacy Policy</h1>
          <p className="section-sub">Last updated: December 2026</p>

          <h2>What this site is</h2>
          <p>
            NexaTrade is a simple information website about a stock trading expert&apos;s education services
            and community. There are no accounts, no logins, no payments and no in-website chat. You can
            browse the whole site without giving us any personal information.
          </p>

          <h2>Information you share with us</h2>
          <p>
            The only personal information we receive is what you type into the two forms on this site:
          </p>
          <ul>
            <li>
              <strong>Contact form</strong> — your name, contact number, email address, profession and
              message. It is sent to the expert by email so he can reply to you.
            </li>
            <li>
              <strong>Testimonial form</strong> — your name, profession, place, star rating and message. It
              is saved in your own browser and shown on this device, and it is also emailed to the expert.
            </li>
          </ul>
          <p>
            Forms are delivered by FormSubmit, a third-party form-delivery service. When you submit a form,
            your answers pass through FormSubmit&apos;s servers on the way to the expert&apos;s inbox.
          </p>

          <h2>What we do not collect</h2>
          <p>
            We do not run our own analytics or advertising trackers, and we do not collect your location,
            device details or browsing history ourselves. The site does load fonts from Google Fonts and
            photos from Pexels; those services receive your IP address and browser details as part of
            loading those files, as with any website that loads external content.
          </p>

          <h2>How your information is used</h2>
          <p>
            Form submissions are used only to reply to you and, for testimonials you choose to share, to
            show your words on the site. Your information is never sold, rented or shared with advertisers.
            Testimonials you post are stored in your own browser — clearing your browser&apos;s site data
            removes them from your device.
          </p>

          <h2>Your choices</h2>
          <p>
            You do not have to use either form. If you would rather not share your email address, you can
            reach the expert directly on WhatsApp or Telegram instead — no form needed.
          </p>

          <h2>Questions about privacy</h2>
          <p>
            If you have a question about your information, reach out through WhatsApp, Telegram, or the
            contact form below.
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
