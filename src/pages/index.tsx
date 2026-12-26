import Seo from '../components/Seo'
import HomeHeader from '../components/HomeHeader'
import HomeFooter from '../components/HomeFooter'
import HomeFleet from '../components/HomeFleet'
import FaqList from '../components/FaqList'
import PhoneLink from '../components/PhoneLink'
import ReserveButton from '../components/ReserveButton'
import {
  ATTACHMENTS,
  SITE_ADDRESS,
  SITE_CONSTRUCTION_URL,
  SITE_DELIVERY_LINE,
  SITE_HOURS,
  SITE_NAME,
  SITE_OWNER,
  SITE_PHONE_DISPLAY,
  SITE_WEEKLY_DAYS,
  formatUsd,
} from '../config/site'

const HOME_ATTACHMENTS = ATTACHMENTS.slice(0, 8)

const HOME_FAQS = [
  {
    question: 'Which machines are on the homepage fleet?',
    answer:
      'Cat 242D3, Cat 305.5E, Genie Z-34/22, MQ RAMMAX 1575, Third Coast SP210, Third Coast CT36, Husqvarna FS 400, Texas Fresno & Bull Float, Knee Boards, and Finishing Tools.',
  },
  {
    question: 'Do attachments come with the skid steer?',
    answer:
      'The standard bucket is included. Other attachments have their own day and week rates and are reserved with the skid steer.',
  },
  {
    question: 'How do pickup and delivery work?',
    answer: `Yard pickup is free at ${SITE_ADDRESS}. ${SITE_DELIVERY_LINE} Farther out, call for a quote.`,
  },
  {
    question: 'What truck do I need to haul a machine?',
    answer:
      'Minimum 3/4-ton truck (2500/250/2500HD), 14,000 lb GVWR trailer, 2-5/16 in. ball or pintle hitch that matches the coupler, and a working electric brake controller with a 7-way plug.',
  },
  {
    question: 'How many hours are included?',
    answer:
      '10 hours per day and 40 hours per week. Extra hours bill prorated at 1/8 of the daily rate.',
  },
] as const

export default function Home() {
  return (
    <div className="home-page">
      <Seo
        title={`${SITE_NAME} | Equipment Rental in Anaconda & Butte, MT`}
        description={`Neal Warner rents a skid steer, mini excavator, boom lift, compaction, and concrete tools from Anaconda, MT. ${SITE_DELIVERY_LINE}`}
        path="/"
      />
      <HomeHeader />
      <main id="main">
        <section className="hero home-hero" aria-labelledby="hero-heading">
          <h1 id="hero-heading" className="hero-title metal-text">
            Heavy Equipment Rental in Anaconda, MT
          </h1>
          <p className="hero-lead">
            Cat skid steers, mini excavators, boom lifts, compaction, and concrete finishing tools. Direct from Neal Warner&apos;s yard—no broker fees, no sales tax.
          </p>
          <div className="hero-actions">
            <ReserveButton className="btn-primary">Check Availability</ReserveButton>
            <PhoneLink className="btn-secondary">{`Call or Text ${SITE_PHONE_DISPLAY}`}</PhoneLink>
          </div>
          <ul className="home-trust-strip" aria-label="Yard details">
            <li>2121 Garfield St, Anaconda</li>
            <li>Mon–Sat 7:00 AM–5:30 PM</li>
            <li>$95 Local Delivery (Anaconda, Butte, Philipsburg)</li>
            <li>Insured · ARA Member</li>
          </ul>
        </section>

        <section className="section" id="fleet" aria-labelledby="fleet-heading">
          <div className="section-shell">
            <div className="section-head">
              <h2 id="fleet-heading" className="section-title">The Fleet</h2>
              <p className="section-intro">
                All rates are tax-free. Security deposits are refundable card holds released after inspection.
              </p>
            </div>
            <HomeFleet />
          </div>
        </section>

        <section className="section" id="attachments" aria-labelledby="attach-heading">
          <div className="section-shell">
            <div className="section-head">
              <h2 id="attach-heading" className="section-title">Skid Steer Attachments</h2>
            </div>
            <div className="home-attach-grid">
              {HOME_ATTACHMENTS.map((item) => (
                <div className="home-attach-row" key={item.name}>
                  <strong>{item.name}</strong>
                  <span>
                    {item.dailyRate == null
                      ? 'Included'
                      : `${formatUsd(item.dailyRate)}/day · ${formatUsd(item.dailyRate * SITE_WEEKLY_DAYS)}/wk`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="how-it-works" aria-labelledby="how-heading">
          <div className="section-shell">
            <div className="section-head">
              <h2 id="how-heading" className="section-title">How It Works</h2>
            </div>
            <div className="steps home-steps">
              <article className="step">
                <h3>Pick Equipment & Dates</h3>
                <p>Select your machines and attachments on the calendar for an instant quote.</p>
              </article>
              <article className="step">
                <h3>Confirm & Hold</h3>
                <p>Submit your request online (no account needed). Neal confirms availability and sends a Stripe deposit link.</p>
              </article>
              <article className="step">
                <h3>Pickup or Delivery</h3>
                <p>Free load-out at 2121 Garfield St, or $95 delivery to Anaconda, Butte, and Philipsburg.</p>
              </article>
            </div>
            <div className="home-policy-bar">
              <article>
                <h3>Hold Window</h3>
                <p>2-hour hold on request; free cancel up to 24 hrs prior.</p>
              </article>
              <article>
                <h3>Late Cancel</h3>
                <p>Inside 24 hrs may incur 1-day charge.</p>
              </article>
              <article>
                <h3>Deposit & ID</h3>
                <p>Valid ID + contract at pickup; business ID for contractors.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="neal-heading">
          <div className="section-shell home-about">
            <div>
              <h2 id="neal-heading" className="section-title">Run by {SITE_OWNER}</h2>
              <p>
                Crown Rentals operates out of Anaconda with well-maintained Cat, Genie, MQ, and Husqvarna equipment. When Neal drops off a machine, he walks you through the controls before leaving the jobsite.
              </p>
              <p>Member of the American Rental Association (ARA).</p>
              <p>{SITE_HOURS}</p>
            </div>
            <aside className="home-construction-card">
              <p>
                Need the crew instead of the machine? Crown Construction of Montana handles foundations, slabs, waterproofing, and site work out of the same yard.
              </p>
              <a className="btn-secondary" href={SITE_CONSTRUCTION_URL}>
                Get a construction estimate
              </a>
            </aside>
          </div>
        </section>

        <section className="section" aria-labelledby="faq-heading">
          <div className="section-shell">
            <div className="section-head">
              <h2 id="faq-heading" className="section-title">FAQ</h2>
            </div>
            <FaqList items={HOME_FAQS} />
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  )
}
