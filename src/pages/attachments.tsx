import Seo from '../components/Seo'
import Image from 'next/image'
import Link from 'next/link'
import Header from '../components/Header'
import Footer from '../components/Footer'
import TextPhotoHelper from '../components/TextPhotoHelper'
import { ATTACHMENTS, SITE_NAME, attachmentRateLabel } from '../config/site'

export default function Attachments() {
  return (
    <>
      <Seo
        title={`Skid Steer Attachments in Anaconda, MT | ${SITE_NAME}`}
        description="Skid steer attachments in Anaconda, MT. Buckets, forks, auger, and breaker. Reserve with the machine."
        path="/attachments/"
      />
      <Header />
      <main id="main">
        <section className="page-hero">
          <p className="kicker">Skid steer rack</p>
          <h1>Skid steer attachments in Anaconda, MT</h1>
          <p>
            Book the skid steer with the attachment for dirt, brush, holes, demo, snow, or finish grade.
          </p>
        </section>

        <section className="section section-flush">
          <div className="section-shell">
            <div className="attach-photo attach-photo-wide attach-photo-lead">
                <Image
                  src="/skid-steer-attachments.jpg"
                  alt="Skid steer bucket, forks, grapple, auger, trencher, and breaker"
                  width={1600}
                  height={900}
                />
            </div>
            <div className="attach-photo attach-photo-wide attach-photo-job">
                <Image
                  src="/skid-steer-grapple.jpg"
                  alt="Cat 242D3 skid steer with a grapple"
                  width={1600}
                  height={900}
                />
            </div>
            <div className="attach-grid attach-grid-full">
              {ATTACHMENTS.map((item) => (
                <div className="attach-chip" key={item.name}>
                  <strong>{item.name}</strong>
                  <span>{item.use}</span>
                  <span className="attach-rate">{attachmentRateLabel(item.dailyRate)}</span>
                </div>
              ))}
            </div>
            <div className="hero-actions page-actions">
              <Link href="/book/?item=skid-steer" className="btn-primary">Book dates</Link>
              <Link href="/equipment" className="btn-secondary">See the skid steer</Link>
            </div>
            <TextPhotoHelper />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
