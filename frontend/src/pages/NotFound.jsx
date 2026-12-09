import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { IconArrow } from '../components/Icons'

// 404 page — also the catch-all for removed routes such as /contact.
export default function NotFound({ onContact }) {
  return (
    <main className="section notfound-page">
      <div className="container notfound-inner">
        <Reveal>
          <p className="notfound-code" aria-hidden="true">
            404
          </p>
          <h1>Page not found</h1>
          <p className="section-sub notfound-sub">
            The page you&apos;re looking for doesn&apos;t exist or was moved. The home page has everything
            about NexaTrade — services, the expert, testimonials and how to get in touch.
          </p>
          <div className="legal-ctas notfound-ctas">
            <Link to="/" className="btn btn-whatsapp">
              Back to Home <IconArrow />
            </Link>
            <button type="button" className="btn btn-outline-green" onClick={onContact}>
              Talk to Expert
            </button>
          </div>
        </Reveal>
      </div>
    </main>
  )
}
