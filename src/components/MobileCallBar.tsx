import Link from 'next/link'
import PhoneLink from './PhoneLink'

export default function MobileCallBar() {
  return (
    <div className="mobile-call-bar" aria-label="Quick contact actions">
      <PhoneLink className="mobile-call-bar-btn mobile-call-bar-btn-call">Call or text</PhoneLink>
      <Link href="/book" className="mobile-call-bar-btn mobile-call-bar-btn-reserve">
        Reserve dates
      </Link>
    </div>
  )
}
