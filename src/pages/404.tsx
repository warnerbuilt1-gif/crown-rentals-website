import Head from 'next/head'
import Seo from '../components/Seo'
import Link from 'next/link'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PhoneLink from '../components/PhoneLink'
import { SITE_NAME } from '../config/site'

export default function NotFound() {
  return (
    <>
      <Seo title={`Page not found | ${SITE_NAME}`} description="That page is not on the Crown Rentals site." path="/404/" />
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <Header />
      <main id="main">
        <section className="page-hero">
          <p className="kicker">404</p>
          <h1>Page not found</h1>
          <p>Open equipment, book dates, or call or text Neal.</p>
          <div className="hero-actions">
            <Link href="/" className="btn-primary">Home</Link>
            <Link href="/equipment" className="btn-secondary">Equipment</Link>
            <Link href="/book" className="btn-secondary">Book dates</Link>
            <PhoneLink className="btn-secondary" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
