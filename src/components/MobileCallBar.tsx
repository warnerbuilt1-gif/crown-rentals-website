import Link from 'next/link'
import { useRouter } from 'next/router'
import PhoneLink, { TextPhotoLink } from './PhoneLink'

export default function MobileCallBar() {
  const router = useRouter()
  const onBook = router.pathname.startsWith('/book')

  return (
    <div className={`mobile-call-bar${onBook ? ' is-book' : ''}`} aria-label="Quick contact actions">
      <PhoneLink className="mobile-call-bar-btn mobile-call-bar-btn-call">Call</PhoneLink>
      <TextPhotoLink className="mobile-call-bar-btn mobile-call-bar-btn-photo">Text Photo</TextPhotoLink>
      {onBook ? null : (
        <Link href="/book" className="mobile-call-bar-btn mobile-call-bar-btn-reserve">
          Book Dates
        </Link>
      )}
    </div>
  )
}
