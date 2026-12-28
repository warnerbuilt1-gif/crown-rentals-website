import Seo from '../components/Seo'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import ServiceMap from '../components/ServiceMap'
import Reveal from '../components/Reveal'
import { SITE_ADDRESS, SITE_CITY, SITE_HOURS, SITE_NAME, SITE_OWNER, SITE_TAGLINE } from '../config/site'

export default function About() {
  return (
    <>
      <Seo
        title={`About Crown Rentals in Anaconda, MT | ${SITE_NAME}`}
        description="Crown Rentals is Neal Warner's equipment yard at 2121 Garfield St, Anaconda, MT. Call (406) 595-4472."
        path="/about/"
      />
      <Header />
      <main id="main">
        <section className="page-hero">
          <p className="kicker">{SITE_CITY}, Montana · Run by {SITE_OWNER}</p>
          <h1>About Crown Rentals in Anaconda, MT</h1>
          <p>
            {SITE_TAGLINE}
          </p>
        </section>

        <section className="about-grid">
          <Reveal>
            <div className="about-panel">
              <h2 className="panel-title">The yard</h2>
              <p>
                Crown Rentals is {SITE_OWNER}&apos;s equipment yard at {SITE_ADDRESS}. Rent the machine, take the attachments for the job, and return it when the work is done.
              </p>
              <p>
                The fleet is a skid steer with attachments, a Cat 305.5E mini excavator, a Genie Z-34/22 boom lift, compaction equipment, and concrete tools: power trowel, Texas fresno with a bull float, knee boards, finishing kit, and a saw.
              </p>
              <p>
                Hours are {SITE_HOURS}.
              </p>
              <div className="about-yard-photo">
                <Image
                  src="/jobsite-cats.jpg"
                  alt="Cat mini excavator and skid steers on a jobsite"
                  width={1600}
                  height={1199}
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <div className="about-panel">
              <h2 className="panel-title">How we rent</h2>
              <p>
                Call or text with the job, the site, and the dates. Neal confirms the machine, attachments, and pickup from the {SITE_CITY} yard.
              </p>
              <p>
                Book the skid steer with the attachments for brush, holes, demo, or snow. The mini excavator, Genie Z-34/22, compaction, and concrete tools rent on their own.
              </p>
              <p>Years of hands-on heavy equipment experience and jobsite knowledge. When Neal delivers a machine, he walks you through the controls before he leaves.</p>
              <p>Member of the American Rental Association (ARA).</p>
              <Link href="/book/" className="btn-primary">Book dates</Link>
            </div>
          </Reveal>
        </section>

        <section className="section">
          <div className="section-shell">
            <Reveal>
              <ServiceMap />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
