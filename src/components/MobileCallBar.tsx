import Link from 'next/link'
import { useRouter } from 'next/router'
import PhoneLink, { TextPhotoLink } from './PhoneLink'

export default function MobileCallBar() {
  const router = useRouter()
  const onBook = router.pathname.startsWith('/book') || router.pathname.startsWith('/contact')

  if (router.pathname === '/') return null

  return (
    <div className={`mobile-call-bar${onBook ? ' is-book' : ''}`} aria-label="Quick contact actions">
      <PhoneLink className="mobile-call-bar-btn mobile-call-bar-btn-call">Call or text</PhoneLink>
      <TextPhotoLink className="mobile-call-bar-btn mobile-call-bar-btn-photo">Text a photo</TextPhotoLink>
      {onBook ? null : (
        <Link href="/book" className="mobile-call-bar-btn mobile-call-bar-btn-reserve">
          Book dates
        </Link>
      )}
    </div>
  )
}
