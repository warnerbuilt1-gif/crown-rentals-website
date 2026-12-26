import Image from 'next/image'
import Link from 'next/link'
import PhoneLink from './PhoneLink'
import { CTA_PRIMARY, CTA_SECONDARY } from '../config/catalog'
import { SITE_CITY, SITE_OWNER, SITE_SLOGAN, SITE_TAGLINE } from '../config/site'

export default function Hero() {
  return (
    <section className="hero hero-ad" aria-labelledby="hero-heading">
      <p className="hero-locale">{SITE_SLOGAN} · {SITE_CITY}, Montana · Run by {SITE_OWNER}</p>
      <div className="hero-lockup">
        <Image
          src="/logo-hero.webp"
          alt="Crown Rentals — crown mark with skid steer and Z-boom"
          width={704}
          height={704}
          sizes="(max-width: 700px) 78vw, 420px"
          priority
          className="hero-logo"
        />
      </div>
      <h1 id="hero-heading" className="hero-title metal-text">
        Equipment rental in Anaconda, MT
      </h1>
      <p className="hero-lead">
        {SITE_TAGLINE} Rent a Cat 242D3 with attachments, a Cat 305.5E, a Genie Z-34/22, compaction, and concrete finishing tools
        from Neal&apos;s yard in {SITE_CITY}.
      </p>
      <div className="hero-actions">
        <Link href="/book" className="btn-primary">
          {CTA_PRIMARY}
        </Link>
        <PhoneLink className="btn-secondary">{CTA_SECONDARY}</PhoneLink>
      </div>
      <p className="hero-note">Skid steer · Mini excavator · Genie Z-34/22 · Compaction · Concrete tools</p>
    </section>
  )
}
